import { describe, it, expect } from 'vitest';
import {
  buildOpenAlertsSummary,
  buildReport,
  formatAlertAge,
  ANALYTICS_REPORT_EVENT_LABELS,
  ANALYTICS_REPORT_TOP_PAGES,
  OPEN_ALERTS_TOP,
  UNRESOLVED_ALERT_STATUSES,
} from '@/lib/analytics-report/types';
import type { RawAnalyticsEventItem } from '@/lib/analytics/types';
import type { Alert } from '@/lib/support-bot/types';

// PURE buildReport math — production-only folding shared with the dashboard.

const NOW_MS = Date.parse('2026-08-16T12:00:00.000Z');

function raw(name: string, date: string, overrides: Partial<RawAnalyticsEventItem> = {}): RawAnalyticsEventItem {
  return {
    k: 'ev', s: `${date}#1234567890#id`, name, props: {}, urlPath: '/', referrer: 'direct',
    host: 'octavlearning.com', sessionId: 'session', ua: 'agent', expiresAt: 1,
    ...overrides,
  };
}

function copies(name: string, date: string, count: number, overrides: Partial<RawAnalyticsEventItem> = {}) {
  return Array.from({ length: count }, () => raw(name, date, overrides));
}

const ROWS = [
  ...copies('page_view', '2026-08-15', 2, { referrer: 'google.com' }),
  ...copies('page_view', '2026-08-16', 3, { urlPath: '/subjects/math' }),
  raw('quiz_completed', '2026-08-16', { urlPath: '/quiz' }),
  raw('page_view', '2026-08-16', { host: 'dev.octavlearning.com' }),
  raw('page_view', '2026-08-16', { test: true }),
  raw('page_view', '2026-08-14'),
  raw('page_view', '2026-08-17'),
];

const OPTS = { fromDate: '2026-08-15', toDate: '2026-08-16', host: 'octavlearning.com', nowMs: NOW_MS };

describe('buildReport', () => {
  it('folds only production non-test events and ranks pages by page views', () => {
    const data = buildReport(ROWS, OPTS);
    expect(data.totals).toEqual({ page_view: 5, quiz_completed: 1 });
    expect(data.topPages).toEqual([{ path: '/subjects/math', count: 3 }, { path: '/', count: 2 }]);
    expect(data.topReferrers).toEqual([{ referrer: 'direct', count: 4 }, { referrer: 'google.com', count: 2 }]);
    expect(data.hosts).toEqual({ 'octavlearning.com': 6 });
    expect(data.testEventsExcluded).toBe(1);
    expect(data.generatedAt).toBe('2026-08-16T12:00:00.000Z');
  });

  it('reports only the configured production host total', () => {
    const data = buildReport(ROWS, OPTS);
    expect(data.prodEvents).toBe(6);
    expect(data.totalEvents).toBe(6);
  });

  it('caps top pages at the configured limit (default 10)', () => {
    const rows = Array.from({ length: 15 }, (_, i) =>
      copies('page_view', '2026-08-16', 15 - i, { urlPath: `/p${i}` })
    ).flat();
    const data = buildReport(rows, OPTS);
    expect(data.topPages).toHaveLength(10);
    expect(ANALYTICS_REPORT_TOP_PAGES).toBe(10);
    expect(data.topPages[0]).toEqual({ path: '/p0', count: 15 });
    expect(data.topPages[9]).toEqual({ path: '/p9', count: 6 });
  });

  it('respects explicit topPages/topReferrers limits', () => {
    const data = buildReport(ROWS, { ...OPTS, topPages: 1, topReferrers: 1 });
    expect(data.topPages).toEqual([{ path: '/subjects/math', count: 3 }]);
    expect(data.topReferrers).toEqual([{ referrer: 'direct', count: 4 }]);
  });

  it('renders an empty production report', () => {
    const data = buildReport([], OPTS);
    expect(data.totals).toEqual({});
    expect(data.topPages).toEqual([]);
    expect(data.topReferrers).toEqual([]);
    expect(data.hosts).toEqual({});
    expect(data.prodEvents).toBe(0);
    expect(data.totalEvents).toBe(0);
  });

  it('orders event-name ties deterministically', () => {
    const data = buildReport([
      raw('auth_logout', '2026-08-16'),
      raw('auth_login_completed', '2026-08-16'),
      raw('page_view', '2026-08-16'),
    ], OPTS);
    expect(Object.keys(data.totals)).toEqual(['auth_login_completed', 'auth_logout', 'page_view']);
  });
});

describe('ANALYTICS_REPORT_EVENT_LABELS', () => {
  it('mirrors the dashboard labels incl. the Phase D8 leaderboard events', () => {
    expect(ANALYTICS_REPORT_EVENT_LABELS.leaderboard_viewed).toBe('Leaderboard views');
    expect(ANALYTICS_REPORT_EVENT_LABELS.leaderboard_membership_changed).toBe('Leaderboard joins/leaves');
  });
});

// --- S6: Open Alerts section (docs/support-bot-plan.md §9 Q9) ---------------

function alertRow(
  overrides: Partial<Pick<Alert, 'severity' | 'title' | 'status' | 'createdAt'>> = {}
): Pick<Alert, 'severity' | 'title' | 'status' | 'createdAt'> {
  return {
    severity: 'low',
    title: 'Something happened',
    status: 'open',
    createdAt: '2026-08-16T11:00:00.000Z',
    ...overrides,
  };
}

describe('buildOpenAlertsSummary', () => {
  it('counts unresolved alerts by severity, treating open AND acknowledged as unresolved', () => {
    const summary = buildOpenAlertsSummary(
      [
        alertRow({ severity: 'critical', status: 'open' }),
        alertRow({ severity: 'high', status: 'acknowledged' }),
        alertRow({ severity: 'high', status: 'open' }),
        alertRow({ severity: 'low', status: 'resolved' }), // closed — excluded
        alertRow({ severity: 'medium', status: 'muted' }), // closed — excluded
      ],
      { nowMs: NOW_MS }
    );
    expect(summary.total).toBe(3);
    expect(summary.bySeverity).toEqual({ critical: 1, high: 2, medium: 0, low: 0 });
    expect(UNRESOLVED_ALERT_STATUSES).toEqual(['open', 'acknowledged']);
  });

  it('lists the newest OPEN_ALERTS_TOP (3) unresolved alerts, newest first', () => {
    const alerts = [4, 3, 2, 1, 0].map((hoursAgo) =>
      alertRow({
        title: `alert ${hoursAgo}h old`,
        createdAt: new Date(NOW_MS - hoursAgo * 3_600_000).toISOString(),
      })
    );
    const summary = buildOpenAlertsSummary(alerts, { nowMs: NOW_MS });
    expect(OPEN_ALERTS_TOP).toBe(3);
    expect(summary.total).toBe(5);
    expect(summary.top.map((a) => a.title)).toEqual(['alert 0h old', 'alert 1h old', 'alert 2h old']);
    expect(summary.top.map((a) => a.age)).toEqual(['0m', '1h', '2h']);
  });

  it('renders an empty summary for no alerts', () => {
    const summary = buildOpenAlertsSummary([], { nowMs: NOW_MS });
    expect(summary.total).toBe(0);
    expect(summary.bySeverity).toEqual({ critical: 0, high: 0, medium: 0, low: 0 });
    expect(summary.top).toEqual([]);
  });
});

describe('formatAlertAge', () => {
  it('labels minutes below 1h, hours below 48h, days beyond, and clamps negative ages', () => {
    expect(formatAlertAge(0)).toBe('0m');
    expect(formatAlertAge(59 * 60_000)).toBe('59m');
    expect(formatAlertAge(60 * 60_000)).toBe('1h');
    expect(formatAlertAge(47 * 3_600_000)).toBe('47h');
    expect(formatAlertAge(48 * 3_600_000)).toBe('2d');
    expect(formatAlertAge(9 * 86_400_000)).toBe('9d');
    expect(formatAlertAge(-1)).toBe('0m'); // clock skew — never negative
  });
});
