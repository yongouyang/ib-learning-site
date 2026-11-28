// Phase B — client-side auth API wrapper. Thin fetch helpers over the
// /api/auth/* contract (see src/lib/auth/http-handler.ts for the server side).
// Plain fetch with same-origin credentials (the session cookie) and JSON bodies.

import type { FeatureId, Tier } from '@/lib/entitlements/features';

export type Stage = 'ks3' | 'igcse' | 'dp';

export interface ChildProfile {
  profileId: string;
  displayName: string;
  stage: Stage;
  /** Phase D5 (docs/leaderboard-plan.md §4.3): per-profile leaderboard opt-in.
   *  Absent = not opted in. The handle is present once set (deterministic
   *  default stored at opt-in; changeable once). */
  leaderboardOptIn?: boolean;
  leaderboardHandle?: string;
}

export interface AuthUser {
  userId: string;
  email: string;
  displayName: string;
  role: 'parent' | 'student';
  tier: Tier;
  journeyAnalyticsOptIn: boolean;
  childProfiles: ChildProfile[];
}

export interface SessionInfo {
  sessionId: string;
  createdAt: string;
  lastAccessedAt: string;
  userAgent: string;
  current: boolean;
}

/** Non-2xx API response with the server's `{error}` message surfaced. */
export class AuthApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'AuthApiError';
    this.status = status;
  }
}

// Mid-session expiry notification (review M5a): any authenticated call that
// comes back 401 clears the local login state via this handler. AuthContext
// registers it on mount; it stays null outside the provider (plain fetch
// callers, tests).
type UnauthorizedHandler = () => void;
let onUnauthorized: UnauthorizedHandler | null = null;

export function setOnUnauthorized(handler: UnauthorizedHandler | null): void {
  onUnauthorized = handler;
}

async function parseError(res: Response): Promise<AuthApiError> {
  let message = 'Something went wrong. Please try again.';
  try {
    const body = (await res.json()) as { error?: string };
    if (body?.error) message = body.error;
  } catch {
    // Non-JSON error body — fall through to the generic message.
  }
  return new AuthApiError(message, res.status);
}

/** JSON request helper: throws AuthApiError on any non-ok status. */
async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    credentials: 'same-origin',
    ...init,
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
  });
  if (!res.ok) {
    if (res.status === 401) onUnauthorized?.();
    throw await parseError(res);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

/** POST /api/auth/request-otp — always 200 (anti-enumeration); 429 / 502 on limits/failure. */
export async function requestOtp(email: string): Promise<{ message: string }> {
  return requestJson<{ message: string }>('/api/auth/request-otp', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

/** POST /api/auth/verify-otp — first login auto-creates the account.
 *  Returns the SERVER-derived entitlements alongside the user (E4.4), so a
 *  fresh login renders gates from the same list me() provides rather than
 *  re-deriving them from `tier` on the client. */
export async function verifyOtp(
  email: string,
  otp: string
): Promise<{ user: AuthUser; entitlements: FeatureId[] }> {
  return requestJson<{ user: AuthUser; entitlements: FeatureId[] }>('/api/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ email, otp }),
  });
}

/** POST /api/auth/logout — clears the session cookie. */
export async function logout(): Promise<void> {
  await requestJson<{ message: string }>('/api/auth/logout', { method: 'POST' });
}

/**
 * GET /api/auth/me payload (Phase E1): the user plus their entitlements —
 * the server derives the list from the tier and is the single source of truth.
 */
export interface MeResult {
  user: AuthUser;
  entitlements: FeatureId[];
}

/** GET /api/auth/me — resolves null when unauthenticated (401). */
export async function me(): Promise<MeResult | null> {
  const res = await fetch('/api/auth/me', { credentials: 'same-origin' });
  if (res.status === 401) return null;
  if (!res.ok) throw await parseError(res);
  return (await res.json()) as MeResult;
}

/** POST /api/auth/account — profile fields and optional journey analytics preference. */
export async function updateAccount(payload: {
  displayName?: string;
  childProfiles?: ChildProfile[];
  journeyAnalyticsOptIn?: boolean;
}): Promise<AuthUser> {
  const body = await requestJson<{ user: AuthUser }>('/api/auth/account', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return body.user;
}

/** GET /api/auth/sessions — the user's active sessions/devices. */
export async function listSessions(): Promise<SessionInfo[]> {
  const body = await requestJson<{ sessions: SessionInfo[] }>('/api/auth/sessions');
  return body.sessions;
}

/** POST /api/auth/sessions/revoke — revoking the current session clears the cookie. */
export async function revokeSession(sessionId: string): Promise<void> {
  await requestJson<{ message: string }>('/api/auth/sessions/revoke', {
    method: 'POST',
    body: JSON.stringify({ sessionId }),
  });
}

interface ExportPage {
  journeyEvents?: unknown[];
  journeyEventsNextCursor?: string;
  [key: string]: unknown;
}

/** GET /api/auth/export — full data-portability payload. */
export async function exportData(): Promise<unknown> {
  const first = await requestJson<ExportPage>('/api/auth/export');
  if (!first.journeyEventsNextCursor) return first;

  const journeyEvents = [...(first.journeyEvents ?? [])];
  const seen = new Set<string>();
  let cursor = first.journeyEventsNextCursor;
  while (cursor) {
    if (seen.has(cursor)) throw new Error('Export pagination did not advance. Please try again.');
    seen.add(cursor);
    const page = await requestJson<ExportPage>(`/api/auth/export?journeyAfter=${encodeURIComponent(cursor)}`);
    journeyEvents.push(...(page.journeyEvents ?? []));
    cursor = page.journeyEventsNextCursor ?? '';
  }
  const exportFields = { ...first };
  delete exportFields.journeyEventsNextCursor;
  return { ...exportFields, journeyEvents };
}

/** POST /api/auth/delete — erases the account and clears the cookie. */
export async function deleteAccount(): Promise<void> {
  await requestJson<{ message: string }>('/api/auth/delete', { method: 'POST' });
}
