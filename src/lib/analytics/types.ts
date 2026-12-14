import { z } from 'zod';
import type { SessionRecord, UserRecord } from '../auth/types';
import { LEADERBOARD_SCOPES, WEEK_KEY_RE } from '../leaderboard/types';
import { PAGE_PERFORMANCE_METRICS, PAGE_PERFORMANCE_NAVIGATION_TYPES } from './performance';

// Phase A — analytics types (docs/phase-a-analytics-plan.md — the
// authoritative design). Single-table data model on octav-analytics-events
// (PK `k`, SK `s`):
//   k="ev"   s="<date>#<ts>#<uuid>"       raw event (TTL 90d)
//   k="agg"  s="<date>#<kind>#<key>"      daily aggregate counter (TTL 400d),
//                                         kind ∈ event|page|referrer|host
// The ingest rate budget reuses octav-rate-limits with the auth stack's
// fixed-window bucket pattern (window epoch in the key).
// This stream stays anonymous: per-tab sessionStorage id, no userId/fingerprint.
// Explicitly opted-in learning journeys use the separate journey.ts contract.

// --- Budgets / constants --------------------------------------------------------

export const ANALYTICS_MAX_STRING = 120;
export const ANALYTICS_MAX_URL = 2048;
export const ANALYTICS_MAX_BODY_BYTES = 4096;
export const ANALYTICS_MAX_UA = 80;
export const ANALYTICS_EVENTS_PER_WINDOW = 120;
export const ANALYTICS_WINDOW_SECONDS = 600; // 10 minutes
export const ANALYTICS_RAW_TTL_DAYS = 90;
export const ANALYTICS_AGG_TTL_DAYS = 400; // 12-month reporting + margin
export const ANALYTICS_ADMIN_DAYS = [7, 30, 90] as const;
export const ANALYTICS_PRODUCTION_HOST = 'octavlearning.com';
export const ANALYTICS_TOP_PAGES = 20;
export const ANALYTICS_TOP_REFERRERS = 10;

// The §5.3 taxonomy (architecture-evolution-plan.md) — locked decision 2:
// the full event set, one enum.
export const ANALYTICS_EVENT_NAMES = [
  'page_view',
  'page_performance',
  'quiz_started',
  'quiz_question_answered',
  'quiz_completed',
  'quiz_review_opened',
  'quiz_retry_started',
  'quiz_similar_started',
  'weak_area_test_started',
  'revision_sheet_printed',
  'flashcard_session_started',
  'flashcard_session_completed',
  'diagnostic_started',
  'diagnostic_completed',
  'exam_started',
  'exam_completed',
  'paper_marked_with_ai',
  'ai_mark_quota_exceeded',
  'error',
  'ai_help_requested',
  'ai_help_succeeded',
  'ai_help_failed',
  'ai_help_rated',
  'ai_help_retry_outcome',
  'cta_clicked',
  'search_performed',
  'auth_otp_requested',
  'auth_login_completed',
  'auth_logout',
  'pwa_installed',
  'pwa_offline_banner_shown',
  // Phase D8 (docs/leaderboard-plan.md §9): leaderboard engagement.
  'leaderboard_viewed',
  'leaderboard_membership_changed',
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENT_NAMES)[number];

export type AnalyticsAggregateKind = 'event' | 'page' | 'referrer' | 'host';
export const ANALYTICS_AGGREGATE_KINDS: AnalyticsAggregateKind[] = ['event', 'page', 'referrer', 'host'];

// --- Wire schema (POST /api/analytics/event) ------------------------------------

// Client clocks are untrusted: a far-future clientTs would bucket events into
// a future date forever. Allow 24h of skew, reject the rest (same guard as the
// progress payload dates).
const MAX_CLOCK_SKEW_MS = 24 * 60 * 60 * 1000;
const clientTs = () =>
  z.iso.datetime().refine((d) => new Date(d).getTime() <= Date.now() + MAX_CLOCK_SKEW_MS, {
    message: 'clientTs is too far in the future',
  });

// Charset-restricted identifiers (subjectId/topicId/courseId/paperId): same
// rule as the progress payload ids.
const idField = () => z.string().regex(/^[A-Za-z0-9_-]+$/).min(1).max(64);

const boundedString = (max = ANALYTICS_MAX_STRING) => z.string().min(1).max(max);
const boundedCount = (max: number) => z.number().int().min(0).max(max);
const quizSource = () => z.enum(['topic_page', 'vocabulary_quiz', 'diagnostic', 'mixed_review', 'ladder', 'custom_test']);
const quizContext = {
  subjectId: idField(),
  topicId: idField(),
  source: quizSource(),
  // Optional so a Lambda deployed before the static site still accepts old clients.
  attemptId: idField().optional(),
  sourceTopicId: idField().optional(),
};
const aiHelpContext = {
  action: z.enum(['simpler', 'hint', 'worked-example', 'why-wrong']),
  subjectId: idField(),
  topicId: idField(),
};

// Per-name props from architecture-evolution-plan.md §5.3, bounded: strings
// ≤120 chars, counts sane-capped, no free-form PII-shaped fields.
// auth_otp_requested carries the email DOMAIN only — a full address ('@')
// is rejected so an email can never leak through analytics.
const perNameProps: Record<AnalyticsEventName, z.ZodTypeAny> = {
  page_view: z.object({}),
  page_performance: z.object({
    metric: z.enum(PAGE_PERFORMANCE_METRICS),
    value: z.number().finite().min(0).max(120_000),
    rating: z.enum(['good', 'needs-improvement', 'poor']),
    navigationType: z.enum(PAGE_PERFORMANCE_NAVIGATION_TYPES),
    navigationTiming: z.object({
      redirectCount: boundedCount(20),
      workerStartMs: z.number().finite().min(0).max(120_000),
      fetchStartMs: z.number().finite().min(0).max(120_000),
      dnsMs: z.number().finite().min(0).max(120_000),
      connectMs: z.number().finite().min(0).max(120_000),
      tlsMs: z.number().finite().min(0).max(120_000),
      requestMs: z.number().finite().min(0).max(120_000),
      responseMs: z.number().finite().min(0).max(120_000),
      transferSizeBytes: boundedCount(100_000_000),
    }).optional(),
  }),
  quiz_started: z.object({ ...quizContext, kind: z.enum(['initial', 'mistakes', 'all']).optional() }),
  quiz_question_answered: z.object({
    ...quizContext,
    questionNumber: z.number().int().min(1).max(500),
    totalCount: z.number().int().min(1).max(500),
    correct: z.boolean(),
  }),
  quiz_completed: z.object({
    subjectId: idField(),
    topicId: idField(),
    attemptId: idField().optional(),
    correctCount: boundedCount(500),
    totalCount: boundedCount(500),
    durationSeconds: boundedCount(86_400),
  }),
  quiz_review_opened: z.object({ ...quizContext, questionCount: boundedCount(500) }),
  quiz_retry_started: z.object({
    ...quizContext,
    questionCount: boundedCount(500),
    kind: z.enum(['mistakes', 'all']),
  }),
  quiz_similar_started: z.object({ ...quizContext, questionCount: boundedCount(500) }),
  weak_area_test_started: z.object({ topicCount: z.number().int().min(1).max(40) }),
  revision_sheet_printed: z.object({ mistakeCount: boundedCount(10_000), topicCount: boundedCount(1_000) }),
  flashcard_session_started: z.object({
    subjectId: idField(),
    topicId: idField(),
    filter: z.enum(['all', 'learning', 'due']),
  }),
  flashcard_session_completed: z.object({
    subjectId: idField(),
    topicId: idField(),
    cardsReviewed: boundedCount(10_000),
    knownCount: boundedCount(10_000),
    learningCount: boundedCount(10_000),
  }),
  diagnostic_started: z.object({ courseId: idField() }),
  diagnostic_completed: z.object({
    courseId: idField(),
    topicCount: boundedCount(1_000),
    weakAreaCount: boundedCount(1_000),
  }),
  exam_started: z.object({ courseId: idField(), paperId: idField() }),
  exam_completed: z.object({
    courseId: idField(),
    paperId: idField(),
    correctCount: boundedCount(500),
    totalCount: boundedCount(500),
    secondsUsed: boundedCount(86_400),
    timedOut: z.boolean(),
  }),
  paper_marked_with_ai: z.object({
    courseId: idField(),
    paperId: idField(),
    questionCount: boundedCount(10_000),
    totalMarks: boundedCount(10_000),
  }),
  ai_mark_quota_exceeded: z.object({}),
  error: z.object({ kind: z.enum(['runtime', 'unhandled_rejection']) }),
  ai_help_requested: z.object({
    action: aiHelpContext.action,
    subjectId: idField().optional(),
    topicId: idField().optional(),
  }),
  ai_help_succeeded: z.object({
    ...aiHelpContext,
    latencyMs: boundedCount(120_000),
    helpChars: z.number().int().min(1).max(2_000),
  }),
  ai_help_failed: z.object({
    ...aiHelpContext,
    latencyMs: boundedCount(120_000),
    reason: z.enum(['login_required', 'quota_exceeded', 'provider', 'network']),
  }),
  ai_help_rated: z.object({ ...aiHelpContext, rating: z.enum(['helpful', 'not_helpful']) }),
  ai_help_retry_outcome: z.object({ ...aiHelpContext, correct: z.boolean() }),
  cta_clicked: z.object({ ctaId: boundedString() }),
  search_performed: z.object({ query: boundedString(), resultCount: boundedCount(10_000) }),
  auth_otp_requested: z.object({
    emailDomain: z.string().regex(/^[A-Za-z0-9.-]+$/).min(1).max(ANALYTICS_MAX_STRING),
  }),
  auth_login_completed: z.object({ role: z.enum(['parent', 'student']) }),
  auth_logout: z.object({}),
  pwa_installed: z.object({}),
  pwa_offline_banner_shown: z.object({}),
  // Phase D8 (docs/leaderboard-plan.md §9): scope is one of the leaderboard
  // scopes (stage boards + the deferred global); week is an ISO week key
  // ("2026-W35"). membership_changed uses ONE event with an action prop (plan
  // §9's opt_in/opt_out pair).
  leaderboard_viewed: z.object({
    scope: z.enum(LEADERBOARD_SCOPES),
    week: z.string().regex(WEEK_KEY_RE),
  }),
  leaderboard_membership_changed: z.object({
    action: z.enum(['join', 'leave']),
    scope: z.enum(LEADERBOARD_SCOPES),
  }),
};

// Envelope fields shared by every branch. url is reduced to path-only
// server-side (before write); referrer is reduced to host-only or "direct".
const envelopeFields = {
  url: z.string().min(1).max(ANALYTICS_MAX_URL),
  referrer: z.string().max(ANALYTICS_MAX_URL).optional().default(''),
  sessionId: z.string().regex(/^[A-Za-z0-9_-]+$/).min(1).max(64),
  eventId: z.uuid().optional(),
  profileId: idField().optional(),
  clientTs: clientTs(),
  test: z.boolean().optional().default(false),
};

export interface AnalyticsEvent {
  name: AnalyticsEventName;
  props: Record<string, unknown>;
  url: string;
  referrer: string;
  sessionId: string;
  eventId?: string;
  profileId?: string;
  clientTs: string;
  test: boolean;
}

// Envelope + per-name props validation (zod v4's discriminatedUnion typing
// cannot express a programmatically-built tuple, so the props are
// validated in a superRefine against the per-name schemas above — the same
// outcome, one error message).
export const analyticsEventSchema: z.ZodType<AnalyticsEvent> = z
  .object({
    name: z.enum(ANALYTICS_EVENT_NAMES),
    props: z.record(z.string(), z.unknown()).optional().default({}),
    ...envelopeFields,
  })
  .superRefine((val, ctx) => {
    const result = perNameProps[val.name].safeParse(val.props);
    if (!result.success) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Invalid props for event', path: ['props'] });
    }
  }) as unknown as z.ZodType<AnalyticsEvent>;

// --- Storage items --------------------------------------------------------------

/** Raw event row: k="ev", s="<date>#<ts>#<uuid>". */
export interface RawAnalyticsEventItem {
  k: 'ev';
  s: string;
  name: string;
  props: Record<string, unknown>;
  /** Optional because raw rows predate the 2026-11-24 path fix. */
  urlPath?: string;
  /** Optional because raw rows predating production-only reports omitted it. */
  referrer?: string;
  host: string;
  sessionId: string;
  ua: string; // truncated to ANALYTICS_MAX_UA
  test?: boolean;
  crawler?: boolean;
  expiresAt: number; // epoch seconds — DynamoDB TTL
}

/** Daily aggregate counter row: k="agg", s="<date>#<kind>#<key>". */
export interface AnalyticsAggregateItem {
  k: 'agg';
  s: string;
  count: number;
  expiresAt?: number; // epoch seconds — DynamoDB TTL
}

/**
 * The event shape storage receives — ALREADY normalized by the handler
 * (url → path-only, referrer → host-only or "direct", host from the request,
 * ua truncated). The date bucketing derives from the client's `clientTs`.
 */
export interface NormalizedAnalyticsEvent {
  name: AnalyticsEventName;
  props: Record<string, unknown>;
  urlPath: string;
  referrer: string; // host-only or "direct"
  host: string;
  sessionId: string;
  ua: string;
  clientTs: string;
  test: boolean;
  crawler: boolean;
}

// Operational alerts read day-keyed aggregates, which otherwise mix hosts and
// QA. Keep those two aggregate streams production-only; raw events are unaffected.
export function shouldAggregateAnalyticsEvent(
  event: Pick<NormalizedAnalyticsEvent, 'name' | 'host' | 'test' | 'crawler'>
): boolean {
  if (event.crawler) return false;
  if (event.name !== 'error' && event.name !== 'ai_mark_quota_exceeded') return true;
  return event.host === ANALYTICS_PRODUCTION_HOST && !event.test;
}

// --- Summary shape (GET /api/analytics/summary) ----------------------------------

export interface AnalyticsSummary {
  days: number;
  host: string;
  /** Per event name → per date (YYYY-MM-DD) → count. Sparse: only dates with events. */
  dailySeries: Record<string, Record<string, number>>;
  /** Ranked by page_view only; performance and interaction events do not inflate paths. */
  topPages: Array<{ path: string; count: number }>;
  topReferrers: Array<{ referrer: string; count: number }>;
  totals: Record<string, number>;
  hosts: Record<string, number>;
  testEventsExcluded: number;
  crawlerEventsExcluded: number;
  missingPathPageViews: number;
  missingReferrerEvents: number;
}

// --- Storage interface ----------------------------------------------------------

// Session-validation subset (one source of truth: src/lib/auth/session.ts)
// plus the analytics ops. The dummy implements everything in one in-memory
// universe; the DynamoDB adapter delegates the session subset to
// DynamoSessionStorage.
export interface AnalyticsStorage {
  getSession(sessionId: string): Promise<SessionRecord | null>;
  getUserById(userId: string): Promise<UserRecord | null>;
  updateSession(sessionId: string, updates: { lastAccessedAt: string; expiresAt: number }): Promise<void>;
  deleteSession(sessionId: string): Promise<void>;

  /** One raw Put + one aggregate ADD per kind. */
  recordEvent(event: NormalizedAnalyticsEvent): Promise<void>;
  /**
   * Fixed-window ingest budget (octav-rate-limits): true = within budget,
   * false = limit reached for the current window.
   */
  incrementAnalyticsEventCount(ip: string, limit: number, windowSeconds: number): Promise<boolean>;
  /** Production-host raw events for the last `days` days, excluding marked automation. */
  getSummary(days: number, host?: string): Promise<AnalyticsSummary>;
  /** CI smoke probe: unauthenticated Limit-1 Query. The dummy resolves immediately. */
  probeAnalyticsTable(): Promise<void>;
}

// --- Pure helpers (shared by BOTH storage implementations — the parity lesson) ---

/** The UTC date part of an ISO clientTs ("YYYY-MM-DD"). */
export function analyticsDateOf(clientTs: string): string {
  return clientTs.slice(0, 10);
}

/** UTC "YYYY-MM-DD" for an epoch-ms instant. */
export function utcDate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/** "<date>#<kind>#<key>" — keys never contain '#' (enum names, paths, hostnames). */
export function aggregateSortKey(date: string, kind: AnalyticsAggregateKind, key: string): string {
  return `${date}#${kind}#${key}`;
}

/** Split a sort key back into its parts (joins any stray '#' back into the key). */
export function parseAggregateKey(s: string): { date: string; kind: AnalyticsAggregateKind; key: string } {
  const [date, kind, ...keyParts] = s.split('#');
  return { date, kind: kind as AnalyticsAggregateKind, key: keyParts.join('#') };
}

export interface AnalyticsEventFold {
  host: string;
  dailySeries: Record<string, Record<string, number>>;
  pages: Map<string, number>;
  referrers: Map<string, number>;
  totals: Record<string, number>;
  hosts: Record<string, number>;
  totalEvents: number;
  testEventsExcluded: number;
  crawlerEventsExcluded: number;
  missingPathPageViews: number;
  missingReferrerEvents: number;
}

/**
 * Fold raw events for ONE host. The legacy aggregates cannot answer this:
 * their event/page/referrer keys mix dev and prod. Missing legacy paths and
 * referrers stay explicitly unavailable rather than being attributed by guesswork.
 */
export function foldRawEvents(
  events: Array<Pick<RawAnalyticsEventItem, 's' | 'name' | 'urlPath' | 'referrer' | 'host' | 'test' | 'crawler'>>,
  opts: { fromDate: string; toDate: string; host: string; includeTest?: boolean }
): AnalyticsEventFold {
  const includeTest = opts.includeTest ?? false;
  const dailySeries: Record<string, Record<string, number>> = {};
  const pages = new Map<string, number>();
  const referrers = new Map<string, number>();
  let totalEvents = 0;
  let testEventsExcluded = 0;
  let crawlerEventsExcluded = 0;
  let missingPathPageViews = 0;
  let missingReferrerEvents = 0;

  for (const event of [...events].sort((a, b) => a.s.localeCompare(b.s))) {
    const date = event.s.slice(0, 10);
    if (date < opts.fromDate || date > opts.toDate || event.host !== opts.host) continue;
    if (event.crawler === true) {
      crawlerEventsExcluded += 1;
      continue;
    }
    if (!includeTest && event.test === true) {
      testEventsExcluded += 1;
      continue;
    }

    totalEvents += 1;
    const byDate = dailySeries[event.name] ?? (dailySeries[event.name] = {});
    byDate[date] = (byDate[date] ?? 0) + 1;

    if (event.name === 'page_view') {
      if (typeof event.urlPath === 'string' && event.urlPath.length > 0) {
        pages.set(event.urlPath, (pages.get(event.urlPath) ?? 0) + 1);
      } else {
        missingPathPageViews += 1;
      }
    }
    if (typeof event.referrer === 'string') {
      const referrer = event.referrer || 'direct';
      referrers.set(referrer, (referrers.get(referrer) ?? 0) + 1);
    } else {
      missingReferrerEvents += 1;
    }
  }

  const totals: Record<string, number> = {};
  for (const name of Object.keys(dailySeries).sort()) {
    totals[name] = Object.values(dailySeries[name]).reduce((sum, count) => sum + count, 0);
  }

  return {
    host: opts.host,
    dailySeries,
    pages,
    referrers,
    totals,
    hosts: totalEvents > 0 ? { [opts.host]: totalEvents } : {},
    totalEvents,
    testEventsExcluded,
    crawlerEventsExcluded,
    missingPathPageViews,
    missingReferrerEvents,
  };
}

export function rankAnalyticsCounts(map: Map<string, number>): Array<{ key: string; count: number }> {
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([key, count]) => ({ key, count }));
}

export function buildSummary(
  events: Array<Pick<RawAnalyticsEventItem, 's' | 'name' | 'urlPath' | 'referrer' | 'host' | 'test' | 'crawler'>>,
  days: number,
  nowMs: number,
  host = ANALYTICS_PRODUCTION_HOST
): AnalyticsSummary {
  const fold = foldRawEvents(events, {
    fromDate: utcDate(nowMs - (days - 1) * 86_400_000),
    toDate: utcDate(nowMs),
    host,
  });
  return {
    days,
    host,
    dailySeries: fold.dailySeries,
    topPages: rankAnalyticsCounts(fold.pages)
      .slice(0, ANALYTICS_TOP_PAGES)
      .map(({ key, count }) => ({ path: key, count })),
    topReferrers: rankAnalyticsCounts(fold.referrers)
      .slice(0, ANALYTICS_TOP_REFERRERS)
      .map(({ key, count }) => ({ referrer: key, count })),
    totals: fold.totals,
    hosts: fold.hosts,
    testEventsExcluded: fold.testEventsExcluded,
    crawlerEventsExcluded: fold.crawlerEventsExcluded,
    missingPathPageViews: fold.missingPathPageViews,
    missingReferrerEvents: fold.missingReferrerEvents,
  };
}
