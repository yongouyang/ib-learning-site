import { createHash, randomBytes, randomInt, randomUUID, timingSafeEqual } from 'node:crypto';
import {
  OTP_MAX_ATTEMPTS,
  OTP_REQUESTS_PER_EMAIL_PER_WINDOW,
  OTP_REQUESTS_PER_IP_PER_WINDOW,
  OTP_TTL_SECONDS,
  RATE_WINDOW_MS,
  SESSION_MAX_AGE_SECONDS,
  VERIFY_OTP_REQUESTS_PER_EMAIL_PER_WINDOW,
  VERIFY_OTP_REQUESTS_PER_IP_PER_WINDOW,
  accountUpdateSchema,
  hashSessionToken,
  requestOtpSchema,
  revokeSessionSchema,
  verifyOtpSchema,
  type AuthDeps,
  type ChildProfile,
  type PublicUser,
  type SessionRecord,
  type UserRecord,
} from './types';
import { getAuthDeps } from './deps';
import {
  clearedCookieValue,
  resolveSession,
  sessionCookieValue,
  sessionTokenFromCookie,
} from './session';
import { devGateDenied, devGateDeniesEmail, DEV_GATE_ERROR } from './dev-gate';
import { featuresForTier } from '../entitlements/features';
import { handleForProfile } from '../leaderboard/handles';

// Phase B — framework-agnostic auth handler. The single source of truth for
// the /api/auth/* contract (docs/architecture-evolution-plan.md §2.4):
// the Next routes (src/app/api/auth/*, dev/e2e path) and the production
// Lambda (lambda/auth, behind the CloudFront /api/auth/* behavior) both
// delegate here. Dependencies (storage + email) are injected so unit tests
// pass fresh in-memory dummies; the route/lambda call sites use getAuthDeps().
//
// Security measures (§2.5 + review fixes): OTP 6 digits, 10-min TTL, max 5
// attempts enforced by an ATOMIC counter increment (H2), a durable
// DynamoDB-backed per-email request-otp budget (H3), in-memory per-IP lines
// keyed on the LAST X-Forwarded-For entry (H1 — CloudFront appends the real
// viewer IP), no email enumeration, httpOnly+Secure+SameSite=Lax 30-day
// sliding cookie (refreshed on access, M7), sessions keyed by sha256(token)
// at rest (M2), first-account creation serialized by a uniqueness claim
// (M3), SHA-256(OTP) with per-code salt, constant-time comparison, and
// Cache-Control: no-store on every response (M7).

const DUMMY_TEST_CODE = '123456'; // deterministic default under test mode + dummy deps
const EMAIL_CLAIM_RETRIES = 5; // GSI propagation retries after losing the creation claim (M3)

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// --- Rate limiting -------------------------------------------------------------
// In-memory per-IP + verify-otp windows (per-instance, first line — the
// durable per-EMAIL request-otp budget lives in the storage layer, H3).

const ipRequestWindow = new Map<string, number[]>();
const verifyEmailWindow = new Map<string, number[]>();
const verifyIpWindow = new Map<string, number[]>();

function isWindowLimited(map: Map<string, number[]>, key: string, limit: number, now: number): boolean {
  const hits = (map.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length === 0 && map.has(key)) map.delete(key); // evict idle keys
  if (hits.length >= limit) {
    map.set(key, hits);
    return true;
  }
  hits.push(now);
  map.set(key, hits);
  return false;
}

// Under test mode with dummy deps the e2e suite shares one server IP for
// every test — relax the coarse per-IP lines so unrelated tests never 429.
function relaxedIpLimit(deps: AuthDeps, base: number): number {
  return deps.testMode && deps.dummyMode ? 10_000 : base;
}

// --- Request plumbing ---------------------------------------------------------

function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (!fwd) return 'local';
  const parts = fwd.split(',').map((p) => p.trim()).filter(Boolean);
  // CloudFront APPENDS the real viewer IP to any client-supplied XFF, so the
  // LAST entry is the trusted value; earlier entries are client-controlled
  // and trivially spoofable (review H1).
  return parts[parts.length - 1] ?? 'local';
}

function withCookie(res: Response, cookie: string): Response {
  res.headers.append('Set-Cookie', cookie);
  return res;
}

/** Every auth response is built here so Cache-Control: no-store is uniform (M7). */
function json(body: unknown, status = 200): Response {
  const res = Response.json(body, { status });
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

async function parseJson(req: Request): Promise<{ body: unknown; error: Response | null }> {
  try {
    return { body: await req.json(), error: null };
  } catch {
    return { body: null, error: json({ error: 'Invalid JSON body' }, 400) };
  }
}

function schemaError(): Response {
  return json({ error: 'Invalid request' }, 400);
}

// --- OTP ----------------------------------------------------------------------

function hashOtp(code: string, salt: string): string {
  return createHash('sha256').update(`${salt}:${code}`).digest('hex');
}

function otpMatches(code: string, record: { codeHash: string; salt: string }): boolean {
  const expected = Buffer.from(record.codeHash, 'hex');
  const actual = Buffer.from(hashOtp(code, record.salt), 'hex');
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

function generateOtpCode(deps: AuthDeps, injected: string | undefined): string {
  if (deps.testMode && deps.dummyMode) {
    if (injected !== undefined) return injected;
    return DUMMY_TEST_CODE;
  }
  return String(randomInt(0, 1_000_000)).padStart(6, '0');
}

// --- Account helpers ----------------------------------------------------------

function publicUser(user: UserRecord): PublicUser {
  const { userId, email, displayName, role, tier, childProfiles } = user;
  return {
    userId,
    email,
    displayName,
    role,
    tier,
    journeyAnalyticsOptIn: user.journeyAnalyticsOptIn === true,
    childProfiles: childProfiles.map((p) => ({ ...p })),
  };
}

function displayNameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? '';
  const cleaned = local.replace(/[^a-zA-Z0-9 ._-]/g, '').trim();
  return (cleaned || 'Learner').slice(0, 40);
}

function defaultChildProfile(): ChildProfile {
  // Q1 resolution: a "student" is a parent with one child profile — "Me"
  // (docs/architecture-evolution-plan.md §2.6 / §9 Q1).
  return { profileId: randomUUID(), displayName: 'Me', stage: 'ks3' };
}

async function newUserFor(email: string, now: string): Promise<UserRecord> {
  return {
    userId: randomUUID(),
    email,
    displayName: displayNameFromEmail(email),
    role: 'parent',
    tier: 'free', // Phase E0 — registration default; upgraded manually until E4
    journeyAnalyticsOptIn: false,
    childProfiles: [defaultChildProfile()],
    createdAt: now,
    lastLoginAt: now,
  };
}

/** Resolve the authenticated user from the request cookie, or return a 401. */
async function requireAuth(
  req: Request,
  deps: AuthDeps
): Promise<
  | { user: UserRecord; session: SessionRecord; refreshCookie: string }
  | { response: Response }
> {
  // Shared session validation (src/lib/auth/session.ts — the progress handler
  // authenticates the same way; ONE source of truth).
  const resolution = await resolveSession(req, deps.storage);
  if (!resolution.ok) {
    return { response: json({ error: 'Not authenticated.' }, 401) };
  }
  if (devGateDenied(req, resolution.user.email)) {
    return { response: json({ error: DEV_GATE_ERROR }, 403) };
  }
  return {
    user: resolution.user,
    session: resolution.session,
    refreshCookie: resolution.refreshCookie,
  };
}

// --- Endpoints (§2.4) ---------------------------------------------------------

/** POST /api/auth/request-otp — always 200, same message (no enumeration). */
export async function handleRequestOtp(req: Request, deps: AuthDeps = getAuthDeps()): Promise<Response> {
  if (deps.testMode && !deps.dummyMode) {
    console.warn('[auth] AUTH_TEST_MODE is on with real dependencies — deterministic codes are DISABLED (dummy deps required).');
  }

  const { body, error } = await parseJson(req);
  if (error) return error;

  const { _testCode, ...requestBody } = (body ?? {}) as Record<string, unknown>;
  const parsed = requestOtpSchema.safeParse(requestBody);
  if (!parsed.success) return schemaError();

  // Test-mode injection path (feedback handler precedent): only honored with
  // dummy deps + AUTH_TEST_MODE=1, and still format-validated.
  let injected: string | undefined;
  if (typeof _testCode === 'string' && /^\d{6}$/.test(_testCode) && deps.testMode && deps.dummyMode) {
    injected = _testCode;
  }

  const email = parsed.data.email;

  // DEV gate: reject a non-allowlisted address BEFORE spending anything (OTP
  // counters, email send). Unlike prod's deliberate "always 200, no
  // enumeration" response, DEV returns an explicit 403 — a private staging
  // environment should fail loudly. See docs/stripe-subscriptions-plan.md §6.8.
  if (devGateDeniesEmail(req, email)) {
    return json({ error: DEV_GATE_ERROR }, 403);
  }

  const now = Date.now();

  // Rate limit before spending anything (sending an email or writing a code).
  // Per-EMAIL budget is the durable DynamoDB counter (H3); per-IP stays the
  // coarse in-memory line.
  const emailAllowed = await deps.storage.incrementOtpRequestCount(
    email,
    OTP_REQUESTS_PER_EMAIL_PER_WINDOW,
    RATE_WINDOW_MS / 1000
  );
  if (!emailAllowed) {
    return json({ error: 'Too many requests. Try again in 10 minutes.' }, 429);
  }
  if (isWindowLimited(ipRequestWindow, `ip:${clientIp(req)}`, relaxedIpLimit(deps, OTP_REQUESTS_PER_IP_PER_WINDOW), now)) {
    return json({ error: 'Too many requests. Try again in 10 minutes.' }, 429);
  }

  const code = generateOtpCode(deps, injected);
  const salt = randomBytes(16).toString('hex');
  await deps.storage.createOtp({
    email,
    codeHash: hashOtp(code, salt),
    salt,
    attempts: 0,
    createdAt: new Date().toISOString(),
    expiresAt: Math.floor(now / 1000) + OTP_TTL_SECONDS,
  });

  try {
    await deps.emailSender.sendOtpEmail({ to: email, code, expiresInMinutes: OTP_TTL_SECONDS / 60 });
  } catch (err) {
    // Don't leave an unsent code behind — the user would get "invalid code".
    await deps.storage.deleteOtp(email);
    console.error('[auth] OTP email failed:', err instanceof Error ? err.message : err);
    return json({ error: 'Could not send your code. Please try again.' }, 502);
  }

  return json({ message: 'If an account exists, a code has been sent.' });
}

/** POST /api/auth/verify-otp — first login auto-creates the account (plan §2.4). */
export async function handleVerifyOtp(req: Request, deps: AuthDeps = getAuthDeps()): Promise<Response> {
  const { body, error } = await parseJson(req);
  if (error) return error;

  const parsed = verifyOtpSchema.safeParse(body);
  if (!parsed.success) return schemaError();
  const { email, otp } = parsed.data;
  const now = Date.now();

  // verify-otp has its own budgets (review H2) — the 5-attempt lockout is per
  // code, so a per-email line stops unlimited code churn against one inbox.
  if (isWindowLimited(verifyEmailWindow, `email:${email}`, VERIFY_OTP_REQUESTS_PER_EMAIL_PER_WINDOW, now)) {
    return json({ error: 'Too many attempts. Try again in 10 minutes.' }, 429);
  }
  if (isWindowLimited(verifyIpWindow, `ip:${clientIp(req)}`, relaxedIpLimit(deps, VERIFY_OTP_REQUESTS_PER_IP_PER_WINDOW), now)) {
    return json({ error: 'Too many attempts. Try again in 10 minutes.' }, 429);
  }

  const record = await deps.storage.getOtp(email);
  if (!record) return json({ error: 'Invalid or expired code.' }, 400);

  const expired = record.expiresAt <= Math.floor(now / 1000);
  const locked = record.attempts >= OTP_MAX_ATTEMPTS;
  if (expired || locked) {
    await deps.storage.deleteOtp(email);
    return expired
      ? json({ error: 'Invalid or expired code.' }, 400)
      : json({ error: 'Too many attempts. Request a new code.' }, 429);
  }

  if (!otpMatches(otp, record)) {
    // Atomic counter increment (review H2): the storage layer's
    // condition-guarded increment makes concurrent guesses share ONE counter
    // instead of N parallel read-then-writes widening the window to ~5×N.
    const attempts = await deps.storage.incrementOtpAttempts(email, OTP_MAX_ATTEMPTS);
    if (attempts === null) {
      // null = record missing OR a user-creation-claim MARKER (round 3): a
      // marker belongs to an in-flight first login — deleting it here would
      // let a concurrent wrong guess destroy the uniqueness claim and reopen
      // the duplicate-account race. A missing OTP is already gone, and a
      // locked one is deleted by the path that set it, so 429 WITHOUT delete.
      return json({ error: 'Too many attempts. Request a new code.' }, 429);
    }
    if (attempts >= OTP_MAX_ATTEMPTS) {
      await deps.storage.deleteOtp(email);
      return json({ error: 'Too many attempts. Request a new code.' }, 429);
    }
    return json({ error: 'Invalid or expired code.' }, 400);
  }

  // Success — the code is single-use.
  await deps.storage.deleteOtp(email);

  const nowIso = new Date().toISOString();
  let user = await deps.storage.getUserByEmail(email);
  if (!user) {
    // First login: serialize account creation with a uniqueness claim (M3) so
    // two concurrent verifies for the same new email cannot create two
    // userIds inside the users-GSI propagation window.
    const claimed = await deps.storage.claimEmailForUserCreation(email);
    if (claimed) {
      user = await newUserFor(email, nowIso);
      await deps.storage.createUser(user);
    } else {
      for (let i = 0; i < EMAIL_CLAIM_RETRIES; i++) {
        await sleep(25 * (i + 1));
        user = await deps.storage.getUserByEmail(email);
        if (user) break;
      }
      if (!user) {
        return json({ error: 'Account is being created. Try again in a moment.' }, 503);
      }
    }
  } else {
    await deps.storage.updateUser(user.userId, { lastLoginAt: nowIso });
  }

  // The cookie carries the raw high-entropy token; storage only sees its
  // sha256 (review M2).
  const token = randomUUID();
  await deps.storage.createSession({
    sessionId: hashSessionToken(token),
    userId: user.userId,
    email: user.email,
    createdAt: nowIso,
    lastAccessedAt: nowIso,
    expiresAt: Math.floor(now / 1000) + SESSION_MAX_AGE_SECONDS,
    userAgent: req.headers.get('user-agent') ?? '',
    ip: clientIp(req),
  });

  return withCookie(
    // Phase E4.4: entitlements ride on the LOGIN response too, exactly as on
    // me(). They used to be derived client-side from `user.tier` after login
    // (`featuresForTier`), which made the client a second source of truth for
    // access — the thing the entitlement policy says must never happen. The
    // server derives them from the ONE map; the client only renders the list.
    json({ user: publicUser(user), entitlements: featuresForTier(user.tier) }),
    sessionCookieValue(token, req)
  );
}

/** POST /api/auth/logout — clears the cookie and deletes the session. */
export async function handleLogout(req: Request, deps: AuthDeps = getAuthDeps()): Promise<Response> {
  const token = sessionTokenFromCookie(req);
  if (token) await deps.storage.deleteSession(hashSessionToken(token));
  return withCookie(json({ message: 'Logged out.' }), clearedCookieValue(req));
}

/** GET /api/auth/me — called on app load to check login state. */
export async function handleMe(req: Request, deps: AuthDeps = getAuthDeps()): Promise<Response> {
  const auth = await requireAuth(req, deps);
  if ('response' in auth) return auth.response;
  // Phase E1: entitlements derived from the user's tier via the E0 map — the
  // server is the ONE source of truth (the client renders gates from this
  // list; every premium API re-checks server-side anyway).
  return withCookie(
    json({ user: publicUser(auth.user), entitlements: featuresForTier(auth.user.tier) }),
    auth.refreshCookie
  );
}

/** The schema-parsed childProfile shape (leaderboard fields optional). */
interface IncomingChildProfile {
  profileId: string;
  displayName: string;
  stage: ChildProfile['stage'];
  leaderboardOptIn?: boolean;
  leaderboardHandle?: string;
}

/**
 * Phase D5 (docs/leaderboard-plan.md §4.3/§7): merge the incoming
 * childProfiles array with the stored leaderboard state.
 *
 * - Carry-over: an incoming profile that omits leaderboardOptIn /
 *   leaderboardHandle keeps the stored values.
 * - Handle ("changeable once"): the effective handle is the provided one
 *   (schema-validated) ?? stored ?? handleForProfile(profileId). A provided
 *   handle that DIFFERS from the stored one is allowed only while no custom
 *   handle was ever set (stored undefined or equal to the deterministic
 *   default) — a second change attempt is rejected ({ handleLocked }). The
 *   handle is stored at opt-in time and KEPT on opt-out, so a profile that
 *   rejoins keeps its identity (it restarts from 0 XP — rows were erased).
 * - Erasure: profiles that flipped true→false, or were REMOVED from the array
 *   while opted in, are reported in erasedProfileIds — the caller deletes
 *   their leaderboard rows (plan §7: leaving deletes rows immediately; a
 *   removed profile must not linger on a board either).
 */
function mergeLeaderboardFields(
  incoming: IncomingChildProfile[],
  stored: ChildProfile[]
): { profiles: ChildProfile[]; erasedProfileIds: string[] } | { handleLocked: true } {
  const profiles: ChildProfile[] = [];
  const erasedProfileIds: string[] = [];

  for (const p of incoming) {
    const prior = stored.find((s) => s.profileId === p.profileId);
    const storedOptIn = prior?.leaderboardOptIn ?? false;
    const storedHandle = prior?.leaderboardHandle;

    const optIn = p.leaderboardOptIn ?? storedOptIn;

    let handle = storedHandle;
    if (p.leaderboardHandle !== undefined && p.leaderboardHandle !== storedHandle) {
      // One change ever: a stored CUSTOM handle (anything other than the
      // deterministic default) is locked. Re-submitting the SAME handle is a
      // no-op, not a change.
      if (storedHandle !== undefined && storedHandle !== handleForProfile(p.profileId)) {
        return { handleLocked: true };
      }
      handle = p.leaderboardHandle;
    }
    if (optIn && handle === undefined) handle = handleForProfile(p.profileId);

    if (storedOptIn && !optIn) erasedProfileIds.push(p.profileId);

    profiles.push({
      profileId: p.profileId,
      displayName: p.displayName,
      stage: p.stage,
      ...(optIn ? { leaderboardOptIn: true } : {}),
      ...(handle !== undefined ? { leaderboardHandle: handle } : {}),
    });
  }

  // A profile REMOVED from the array while opted in is erased too — otherwise
  // its rows would linger on the board until TTL with no way to remove them.
  for (const s of stored) {
    if (s.leaderboardOptIn === true && !incoming.some((p) => p.profileId === s.profileId)) {
      erasedProfileIds.push(s.profileId);
    }
  }

  return { profiles, erasedProfileIds };
}

/** POST /api/auth/account — update profile fields and journey analytics preference. */
export async function handleAccountPost(req: Request, deps: AuthDeps = getAuthDeps()): Promise<Response> {
  const auth = await requireAuth(req, deps);
  if ('response' in auth) return auth.response;

  const { body, error } = await parseJson(req);
  if (error) return error;

  const parsed = accountUpdateSchema.safeParse(body);
  if (!parsed.success) return schemaError();
  if (
    !parsed.data.displayName &&
    !parsed.data.childProfiles &&
    parsed.data.journeyAnalyticsOptIn === undefined
  ) {
    return json({ error: 'Nothing to update.' }, 400);
  }

  // Phase D5 (docs/leaderboard-plan.md §4.3/§7): the childProfiles write is a
  // full REPLACE, so the leaderboard fields are merged with the stored values
  // first — a save that doesn't touch the leaderboard must never silently
  // wipe a profile's opt-in or handle.
  let childProfiles: ChildProfile[] | undefined;
  let erasedProfileIds: string[] = [];
  if (parsed.data.childProfiles) {
    const merged = mergeLeaderboardFields(parsed.data.childProfiles, auth.user.childProfiles);
    if ('handleLocked' in merged) {
      return json({ error: 'This leaderboard handle has already been changed once and cannot be changed again.' }, 400);
    }
    childProfiles = merged.profiles;
    erasedProfileIds = merged.erasedProfileIds;
  }

  const user = await deps.storage.updateUser(auth.user.userId, {
    displayName: parsed.data.displayName,
    childProfiles,
    journeyAnalyticsOptIn: parsed.data.journeyAnalyticsOptIn,
  });
  if (!user) return json({ error: 'Not authenticated.' }, 401);

  if (parsed.data.journeyAnalyticsOptIn === false) {
    if (!deps.journeyStorage) {
      return withCookie(json({ error: 'Journey analytics is off, but saved events could not be deleted. Please try again.' }, 500), auth.refreshCookie);
    }
    try {
      await deps.journeyStorage.deleteJourneyEventsByUser(auth.user.userId);
    } catch (err) {
      console.error('[auth] learning journey erasure failed:', err instanceof Error ? err.message : err);
      return withCookie(json({ error: 'Journey analytics is off, but saved events could not be deleted. Please try again.' }, 500), auth.refreshCookie);
    }
  }

  // Opt-out erasure (plan §7): a profile that left the leaderboard (or was
  // removed while opted in) loses its leaderboard rows immediately. Erasure
  // failure must NOT fail the account update (same tolerance as the D4 award
  // hook) — the opt-out state is durable and rows can be cleaned up later.
  if (deps.leaderboardStorage) {
    for (const profileId of erasedProfileIds) {
      try {
        await deps.leaderboardStorage.deleteEntriesByUser(auth.user.userId, profileId);
      } catch (err) {
        console.error('[auth] leaderboard opt-out erasure failed:', err instanceof Error ? err.message : err);
      }
    }
  }

  return withCookie(json({ user: publicUser(user) }), auth.refreshCookie);
}

/** GET /api/auth/sessions — the user's devices via the sessions GSI (plan §2.2). */
export async function handleSessionsGet(req: Request, deps: AuthDeps = getAuthDeps()): Promise<Response> {
  const auth = await requireAuth(req, deps);
  if ('response' in auth) return auth.response;

  const sessions = await deps.storage.listSessionsByUser(auth.user.userId);
  const currentToken = sessionTokenFromCookie(req);
  const currentHash = currentToken ? hashSessionToken(currentToken) : null;
  const sorted = [...sessions].sort((a, b) => b.lastAccessedAt.localeCompare(a.lastAccessedAt));

  const res = json({
    sessions: sorted.map((s) => ({
      // The stored id is the sha256 of the cookie token (M2) — safe to expose
      // (it cannot be used as a cookie) and stable for revocation.
      sessionId: s.sessionId,
      createdAt: s.createdAt,
      lastAccessedAt: s.lastAccessedAt,
      userAgent: s.userAgent,
      current: s.sessionId === currentHash,
    })),
  });
  return withCookie(res, auth.refreshCookie);
}

/** POST /api/auth/sessions/revoke — revoke a session; clearing the current one logs out. */
export async function handleRevokeSession(req: Request, deps: AuthDeps = getAuthDeps()): Promise<Response> {
  const auth = await requireAuth(req, deps);
  if ('response' in auth) return auth.response;

  const { body, error } = await parseJson(req);
  if (error) return error;

  const parsed = revokeSessionSchema.safeParse(body);
  if (!parsed.success) return schemaError();

  // The client sends the stored (hashed) id it got from GET /sessions.
  const target = await deps.storage.getSession(parsed.data.sessionId);
  if (!target || target.userId !== auth.user.userId) {
    return json({ error: 'Session not found.' }, 404);
  }
  await deps.storage.deleteSession(target.sessionId);

  const currentToken = sessionTokenFromCookie(req);
  const isCurrent = currentToken !== null && target.sessionId === hashSessionToken(currentToken);
  let res = json({ message: 'Session revoked.' });
  res = withCookie(res, isCurrent ? clearedCookieValue(req) : auth.refreshCookie);
  return res;
}

export const JOURNEY_EXPORT_PAGE_SIZE = 500;

/** GET /api/auth/export — one data-portability page; the client follows journey cursors. */
export async function handleExportGet(req: Request, deps: AuthDeps = getAuthDeps()): Promise<Response> {
  const auth = await requireAuth(req, deps);
  if ('response' in auth) return auth.response;

  const journeyAfter = new URL(req.url).searchParams.get('journeyAfter') ?? undefined;
  const [sessions, progress, journeyPage] = await Promise.all([
    deps.storage.listSessionsByUser(auth.user.userId),
    deps.storage.listProgressByUser(auth.user.userId),
    deps.journeyStorage?.listJourneyEventsPageByUser(auth.user.userId, {
      after: journeyAfter,
      limit: JOURNEY_EXPORT_PAGE_SIZE,
    }) ?? Promise.resolve({ items: [], nextCursor: undefined }),
  ]);

  // Session ids are deliberately EXCLUDED (review M2): the export must not be
  // a credential bundle — live ids have no business in a downloadable file.
  const res = json({
    exportedAt: new Date().toISOString(),
    user: auth.user,
    sessions: sessions.map((s) => ({
      createdAt: s.createdAt,
      lastAccessedAt: s.lastAccessedAt,
      userAgent: s.userAgent,
      ip: s.ip,
    })),
    progress,
    journeyEvents: journeyPage.items,
    ...(journeyPage.nextCursor ? { journeyEventsNextCursor: journeyPage.nextCursor } : {}),
  });
  return withCookie(res, auth.refreshCookie);
}

/** POST /api/auth/delete — right to erasure (§9 Q8): account + all data. */
export async function handleDeleteAccount(req: Request, deps: AuthDeps = getAuthDeps()): Promise<Response> {
  const auth = await requireAuth(req, deps);
  if ('response' in auth) return auth.response;

  await deps.storage.updateUser(auth.user.userId, { journeyAnalyticsOptIn: false });
  try {
    const sessions = await deps.storage.listSessionsByUser(auth.user.userId);
    await Promise.all(sessions.map((s) => deps.storage.deleteSession(s.sessionId)));
    await deps.storage.deleteOtp(auth.user.email);
    await deps.storage.deleteProgressByUser(auth.user.userId);
    await deps.journeyStorage?.deleteJourneyEventsByUser(auth.user.userId);
    await deps.storage.deleteUser(auth.user.userId);
  } catch (err) {
    console.error('[auth] learning journey erasure failed:', err instanceof Error ? err.message : err);
    throw err;
  }

  return withCookie(json({ message: 'Account deleted.' }), clearedCookieValue(req));
}
