import {
  ANALYTICS_PRODUCTION_HOST,
  foldRawEvents,
  rankAnalyticsCounts,
  type RawAnalyticsEventItem,
} from '../analytics/types';
import { ALERT_SEVERITIES, type Alert, type AlertSeverity, type AlertStatus } from '../support-bot/types';

// Feature 1 — Daily Analytics Report (docs/supportability-features-plan.md).
// A scheduled (EventBridge) Lambda that emails production analytics once a day,
// mirroring /admin/analytics. Both reports fold host-filtered raw events: the
// legacy aggregates mix dev and prod for event/page/referrer dimensions.
// "Last 24h" covers the UTC calendar dates the window touches (today +
// yesterday), not an exact 24-hour slice. Marked automation is excluded.
// DAU / Subjects / Devices remain out of scope for this anonymous stream.

export const ANALYTICS_REPORT_WINDOW_MS = 24 * 60 * 60 * 1000;
export const ANALYTICS_REPORT_TOP_PAGES = 10;
export const ANALYTICS_REPORT_TOP_REFERRERS = 5;
export const ANALYTICS_REPORT_DEFAULT_HOST = ANALYTICS_PRODUCTION_HOST;

// --- S6: Open Alerts section (docs/support-bot-plan.md §9 Q9 — decided YES) ---
// The daily email gains an "Open Alerts" section: count by severity + the top
// N newest unresolved alerts. Read from octav-support-alerts via the optional
// OpenAlertsReader seam — wired only when SUPPORT_ALERTS_TABLE is set, so the
// feature is absent (not an error) in dev/dummy/e2e.

/** "Unresolved" per the report: open + acknowledged (resolved/muted are closed). */
export const UNRESOLVED_ALERT_STATUSES: readonly AlertStatus[] = ['open', 'acknowledged'];

/** How many of the newest unresolved alerts the email lists (plan: top 3). */
export const OPEN_ALERTS_TOP = 3;

/** The folded Open Alerts section — every value in the section derives from this. */
export interface OpenAlertsSummary {
  /** Total unresolved alerts (open + acknowledged). */
  total: number;
  /** Per-severity unresolved counts (all four severities, 0-filled). */
  bySeverity: Record<AlertSeverity, number>;
  /** The newest OPEN_ALERTS_TOP unresolved alerts, newest first. */
  top: Array<{ severity: AlertSeverity; title: string; age: string }>;
}

/**
 * Read-only seam over octav-support-alerts (S6). Wired from SUPPORT_ALERTS_TABLE
 * in deps.ts; when the env var is absent the section no-ops silently.
 */
export interface OpenAlertsReader {
  /** All alerts with status "open" or "acknowledged" (GSI1, newest-first). */
  listUnresolvedAlerts(): Promise<Array<Pick<Alert, 'severity' | 'title' | 'status' | 'createdAt'>>>;
}

/** Compact age label for the email: "5m" / "7h" / "3d" (never negative). */
export function formatAlertAge(ageMs: number): string {
  const mins = Math.max(0, Math.floor(ageMs / 60_000));
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 48) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
}

/**
 * Fold alert rows into the Open Alerts section. PURE (the buildReport
 * discipline): it filters to the unresolved statuses itself, so an adapter
 * handing it extra rows and one pre-filtering by GSI can never diverge.
 */
export function buildOpenAlertsSummary(
  alerts: Array<Pick<Alert, 'severity' | 'title' | 'status' | 'createdAt'>>,
  opts: { nowMs: number; top?: number }
): OpenAlertsSummary {
  const top = opts.top ?? OPEN_ALERTS_TOP;
  const unresolved = alerts
    .filter((a) => UNRESOLVED_ALERT_STATUSES.includes(a.status))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || a.title.localeCompare(b.title));

  const bySeverity = Object.fromEntries(ALERT_SEVERITIES.map((s) => [s, 0])) as Record<AlertSeverity, number>;
  for (const a of unresolved) bySeverity[a.severity] += 1;

  return {
    total: unresolved.length,
    bySeverity,
    top: unresolved.slice(0, top).map((a) => ({
      severity: a.severity,
      title: a.title,
      age: formatAlertAge(opts.nowMs - Date.parse(a.createdAt)),
    })),
  };
}

/** Human-readable event labels for the email. */
export const ANALYTICS_REPORT_EVENT_LABELS: Record<string, string> = {
  page_view: 'Page views',
  page_performance: 'Page performance metrics',
  quiz_started: 'Quizzes started',
  quiz_question_answered: 'Quiz questions answered',
  quiz_completed: 'Quizzes completed',
  quiz_review_opened: 'Answer reviews opened',
  quiz_retry_started: 'Quiz retries started',
  quiz_similar_started: 'Similar-question drills started',
  weak_area_test_started: 'Weak-area tests started',
  revision_sheet_printed: 'Revision sheets printed',
  flashcard_session_started: 'Flashcard sessions started',
  flashcard_session_completed: 'Flashcard sessions completed',
  diagnostic_started: 'Diagnostics started',
  diagnostic_completed: 'Diagnostics completed',
  exam_started: 'Exams started',
  exam_completed: 'Exams completed',
  paper_marked_with_ai: 'Papers marked with AI',
  ai_mark_quota_exceeded: 'AI-mark quota exhausted',
  error: 'Runtime errors',
  ai_help_requested: 'AI help requests',
  ai_help_succeeded: 'AI help successes',
  ai_help_failed: 'AI help failures',
  ai_help_rated: 'AI help ratings',
  ai_help_retry_outcome: 'AI help retry outcomes',
  cta_clicked: 'CTA clicks',
  search_performed: 'Searches',
  auth_otp_requested: 'Sign-in codes requested',
  auth_login_completed: 'Sign-ins',
  auth_logout: 'Sign-outs',
  pwa_installed: 'PWA installs',
  pwa_offline_banner_shown: 'Offline banners shown',
  leaderboard_viewed: 'Leaderboard views',
  leaderboard_membership_changed: 'Leaderboard joins/leaves',
};

/** The folded production report — every number in the email derives from this. */
export interface AnalyticsReportData {
  generatedAt: string;
  fromDate: string;
  toDate: string;
  host: string;
  totals: Record<string, number>;
  topPages: Array<{ path: string; count: number }>;
  topReferrers: Array<{ referrer: string; count: number }>;
  hosts: Record<string, number>;
  prodEvents: number;
  /** Included production events; retained in the Lambda result/log contract. */
  totalEvents: number;
  testEventsExcluded: number;
  missingPathPageViews: number;
  missingReferrerEvents: number;
}

export interface AnalyticsReportStorage {
  /** Raw events whose sort-key date is within the inclusive UTC window. */
  getEventsBetween(fromDate: string, toDate: string): Promise<RawAnalyticsEventItem[]>;
}

/** Email delivery seam — the report never calls Resend directly. */
export interface ReportEmailSender {
  send(args: { to: string[]; subject: string; html: string; text: string }): Promise<void>;
}

export function utcDate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

export function buildReport(
  events: RawAnalyticsEventItem[],
  opts: { fromDate: string; toDate: string; host: string; nowMs: number; topPages?: number; topReferrers?: number }
): AnalyticsReportData {
  const { fromDate, toDate, host, nowMs } = opts;
  const fold = foldRawEvents(events, { fromDate, toDate, host });
  return {
    generatedAt: new Date(nowMs).toISOString(),
    fromDate,
    toDate,
    host,
    totals: fold.totals,
    topPages: rankAnalyticsCounts(fold.pages)
      .slice(0, opts.topPages ?? ANALYTICS_REPORT_TOP_PAGES)
      .map(({ key, count }) => ({ path: key, count })),
    topReferrers: rankAnalyticsCounts(fold.referrers)
      .slice(0, opts.topReferrers ?? ANALYTICS_REPORT_TOP_REFERRERS)
      .map(({ key, count }) => ({ referrer: key, count })),
    hosts: fold.hosts,
    prodEvents: fold.totalEvents,
    totalEvents: fold.totalEvents,
    testEventsExcluded: fold.testEventsExcluded,
    missingPathPageViews: fold.missingPathPageViews,
    missingReferrerEvents: fold.missingReferrerEvents,
  };
}
