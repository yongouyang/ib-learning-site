import { describe, it, expect } from 'vitest';
import {
  ANALYTICS_EVENT_NAMES,
  aggregateSortKey,
  analyticsDateOf,
  analyticsEventSchema,
  buildSummary,
  parseAggregateKey,
  utcDate,
} from '@/lib/analytics/types';

// Schema-edge tests for the wire envelope + the pure summary math shared by
// both storage implementations (the parity lesson: one fold function).

const NOW_MS = Date.parse('2026-08-16T12:00:00.000Z');

function envelope(overrides: Record<string, unknown> = {}): unknown {
  return {
    name: 'page_view',
    props: {},
    url: 'https://octavlearning.com/subjects/math',
    referrer: 'https://www.google.com/',
    sessionId: 'abc-123_XY',
    clientTs: '2026-08-15T10:00:00.000Z',
    ...overrides,
  };
}

const validProps: Record<(typeof ANALYTICS_EVENT_NAMES)[number], Record<string, unknown>> = {
  page_view: {},
  page_performance: { metric: 'LCP', value: 1234.5, rating: 'good', navigationType: 'navigate' },
  quiz_started: { subjectId: 'math', topicId: 'math-yr7-algebra-1', source: 'topic_page' },
  quiz_question_answered: { subjectId: 'math', topicId: 'math-yr7-algebra-1', source: 'topic_page', questionNumber: 1, totalCount: 10, correct: true },
  quiz_completed: { subjectId: 'math', topicId: 'math-yr7-algebra-1', correctCount: 8, totalCount: 10, durationSeconds: 42 },
  quiz_review_opened: { subjectId: 'math', topicId: 'math-yr7-algebra-1', source: 'topic_page', attemptId: 'attempt-1', questionCount: 10 },
  quiz_retry_started: { subjectId: 'math', topicId: 'math-yr7-algebra-1', source: 'topic_page', attemptId: 'attempt-2', questionCount: 2, kind: 'mistakes' },
  quiz_similar_started: { subjectId: 'math', topicId: 'math-yr7-algebra-1', source: 'topic_page', attemptId: 'attempt-1', questionCount: 2 },
  weak_area_test_started: { topicCount: 3 },
  revision_sheet_printed: { mistakeCount: 4, topicCount: 2 },
  flashcard_session_started: { subjectId: 'biology', topicId: 'bio-cell-1', filter: 'due' },
  flashcard_session_completed: { subjectId: 'biology', topicId: 'bio-cell-1', cardsReviewed: 12, knownCount: 9, learningCount: 3 },
  diagnostic_started: { courseId: 'math-y7' },
  diagnostic_completed: { courseId: 'math-y7', topicCount: 5, weakAreaCount: 2 },
  exam_started: { courseId: 'math-y7', paperId: 'math-y7-set-1' },
  exam_completed: { courseId: 'math-y7', paperId: 'math-y7-set-1', correctCount: 15, totalCount: 20, secondsUsed: 900, timedOut: false },
  paper_marked_with_ai: { courseId: 'math-y7', paperId: 'math-y7-set-1', questionCount: 20, totalMarks: 40 },
  ai_mark_quota_exceeded: {},
  error: { kind: 'runtime' },
  ai_help_requested: { action: 'why-wrong' },
  ai_help_succeeded: { action: 'why-wrong', subjectId: 'math', topicId: 'math-yr7-algebra-1', latencyMs: 800, helpChars: 120 },
  ai_help_failed: { action: 'hint', subjectId: 'math', topicId: 'math-yr7-algebra-1', latencyMs: 500, reason: 'provider' },
  ai_help_rated: { action: 'simpler', subjectId: 'math', topicId: 'math-yr7-algebra-1', rating: 'helpful' },
  ai_help_retry_outcome: { action: 'simpler', subjectId: 'math', topicId: 'math-yr7-algebra-1', correct: true },
  cta_clicked: { ctaId: 'hero_diagnostic' },
  search_performed: { query: 'algebra', resultCount: 3 },
  auth_otp_requested: { emailDomain: 'example.com' },
  auth_login_completed: { role: 'parent' },
  auth_logout: {},
  pwa_installed: {},
  pwa_offline_banner_shown: {},
  leaderboard_viewed: { scope: 'stage:ks3', week: '2026-W34' },
  leaderboard_membership_changed: { action: 'join', scope: 'stage:ks3' },
};

describe('analyticsEventSchema', () => {
  it('accepts every taxonomy name with valid props', () => {
    for (const name of ANALYTICS_EVENT_NAMES) {
      const result = analyticsEventSchema.safeParse(envelope({ name, props: validProps[name] }));
      expect(result.success, `name ${name} should parse`).toBe(true);
    }
  });

  it('accepts the vocabulary quiz source', () => {
    const props = { ...validProps.quiz_started, source: 'vocabulary_quiz' };
    expect(analyticsEventSchema.safeParse(envelope({ name: 'quiz_started', props })).success).toBe(true);
  });

  it('accepts bounded source topics for custom tests without requiring them for old clients', () => {
    const started = { ...validProps.quiz_started, topicId: 'custom-test', source: 'custom_test', sourceTopicId: 'math-yr7-decimals' };
    const answered = { ...validProps.quiz_question_answered, topicId: 'custom-test', source: 'custom_test', sourceTopicId: 'math-yr7-decimals' };
    expect(analyticsEventSchema.safeParse(envelope({ name: 'quiz_started', props: started })).success).toBe(true);
    expect(analyticsEventSchema.safeParse(envelope({ name: 'quiz_question_answered', props: answered })).success).toBe(true);
    expect(analyticsEventSchema.safeParse(envelope({ name: 'quiz_started', props: { ...started, sourceTopicId: 'not a topic id' } })).success).toBe(false);
  });

  it('rejects an unknown event name', () => {
    expect(analyticsEventSchema.safeParse(envelope({ name: 'nope' })).success).toBe(false);
  });

  it('rejects props that do not match the event name', () => {
    // quiz_started requires subjectId/topicId/source; page_view takes nothing.
    expect(analyticsEventSchema.safeParse(envelope({ name: 'quiz_started', props: {} })).success).toBe(false);
    expect(analyticsEventSchema.safeParse(envelope({ name: 'quiz_started', props: validProps.quiz_started, sessionId: 'x' })).success).toBe(true);
    expect(
      analyticsEventSchema.safeParse(
        envelope({ name: 'quiz_completed', props: { ...validProps.quiz_completed, correctCount: -1 } })
      ).success
    ).toBe(false);
    // A full email must never pass the domain-only auth_otp_requested field.
    expect(
      analyticsEventSchema.safeParse(envelope({ name: 'auth_otp_requested', props: { emailDomain: 'user@example.com' } })).success
    ).toBe(false);
    expect(
      analyticsEventSchema.safeParse(envelope({ name: 'auth_otp_requested', props: { emailDomain: 'example.com' } })).success
    ).toBe(true);
  });

  it('bounds performance metrics and rejects unknown measurements', () => {
    const valid = validProps.page_performance;
    const accepted = (props: Record<string, unknown>) =>
      analyticsEventSchema.safeParse(envelope({ name: 'page_performance', props })).success;
    expect(accepted(valid)).toBe(true);
    expect(accepted({ ...valid, metric: 'Next.js-hydration' })).toBe(false);
    expect(accepted({ ...valid, value: -1 })).toBe(false);
    expect(accepted({ ...valid, value: Number.NaN })).toBe(false);
    expect(accepted({ ...valid, rating: 'unknown' })).toBe(false);
    expect(accepted({ ...valid, navigationType: 'unknown' })).toBe(false);
    const navigationTiming = {
      redirectCount: 0,
      workerStartMs: 0,
      fetchStartMs: 5,
      dnsMs: 10,
      connectMs: 20,
      tlsMs: 15,
      requestMs: 300,
      responseMs: 5,
      transferSizeBytes: 1000,
    };
    expect(accepted({ ...valid, navigationTiming })).toBe(true);
    expect(accepted({ ...valid, navigationTiming: { ...navigationTiming, requestMs: -1 } })).toBe(false);
  });

  it('leaderboard events (D8): rejects bad scope, week key and action', () => {
    const viewed = (props: Record<string, unknown>) =>
      analyticsEventSchema.safeParse(envelope({ name: 'leaderboard_viewed', props })).success;
    expect(viewed({ scope: 'stage:ks3', week: '2026-W34' })).toBe(true);
    expect(viewed({ scope: 'global', week: '2026-W01' })).toBe(true);
    expect(viewed({ scope: 'ks3', week: '2026-W34' })).toBe(false); // not a scope
    expect(viewed({ scope: 'stage:ks3', week: '2026-08-19' })).toBe(false); // not a week key
    expect(viewed({ scope: 'stage:ks3', week: '2026-W1' })).toBe(false); // unpadded
    expect(viewed({ week: '2026-W34' })).toBe(false); // scope required

    const membership = (props: Record<string, unknown>) =>
      analyticsEventSchema.safeParse(envelope({ name: 'leaderboard_membership_changed', props })).success;
    expect(membership({ action: 'join', scope: 'stage:dp' })).toBe(true);
    expect(membership({ action: 'leave', scope: 'stage:igcse' })).toBe(true);
    expect(membership({ action: 'opt_in', scope: 'stage:ks3' })).toBe(false); // plan §9: join|leave
    expect(membership({ action: 'join', scope: 'nope' })).toBe(false);
    expect(membership({ action: 'join' })).toBe(false); // scope required
  });

  it('rejects oversized strings and insane counts', () => {
    expect(
      analyticsEventSchema.safeParse(envelope({ name: 'cta_clicked', props: { ctaId: 'x'.repeat(121) } })).success
    ).toBe(false);
    expect(
      analyticsEventSchema.safeParse(
        envelope({ name: 'quiz_completed', props: { ...validProps.quiz_completed, correctCount: 501 } })
      ).success
    ).toBe(false);
  });

  it('rejects a bad sessionId charset and an empty url', () => {
    expect(analyticsEventSchema.safeParse(envelope({ sessionId: 'has space' })).success).toBe(false);
    expect(analyticsEventSchema.safeParse(envelope({ sessionId: '' })).success).toBe(false);
    expect(analyticsEventSchema.safeParse(envelope({ url: '' })).success).toBe(false);
    expect(analyticsEventSchema.safeParse(envelope({ url: 'https://x.test/' + 'a'.repeat(2048) })).success).toBe(false);
  });

  it('defaults a missing referrer to the empty string', () => {
    const parsed = analyticsEventSchema.safeParse(envelope({ referrer: undefined }));
    expect(parsed.success).toBe(true);
    if (parsed.success) expect(parsed.data.referrer).toBe('');
  });

  it('rejects a far-future clientTs (24h skew guard) but accepts near-now and past', () => {
    expect(analyticsEventSchema.safeParse(envelope({ clientTs: '9999-01-01T00:00:00.000Z' })).success).toBe(false);
    expect(analyticsEventSchema.safeParse(envelope({ clientTs: 'not-a-date' })).success).toBe(false);
    expect(
      analyticsEventSchema.safeParse(envelope({ clientTs: new Date(Date.now() + 60 * 60 * 1000).toISOString() })).success
    ).toBe(true);
    expect(analyticsEventSchema.safeParse(envelope({ clientTs: '2026-01-01T00:00:00.000Z' })).success).toBe(true);
  });
});

describe('pure helpers', () => {
  it('analyticsDateOf takes the date part of an ISO clientTs', () => {
    expect(analyticsDateOf('2026-08-15T10:00:00.000Z')).toBe('2026-08-15');
  });

  it('utcDate formats epoch ms as YYYY-MM-DD UTC', () => {
    expect(utcDate(NOW_MS)).toBe('2026-08-16');
    expect(utcDate(Date.parse('2026-01-02T23:59:00.000Z'))).toBe('2026-01-02');
  });

  it('aggregateSortKey/parseAggregateKey round-trip, joining stray # back into the key', () => {
    const s = aggregateSortKey('2026-08-16', 'page', '/subjects/math');
    expect(s).toBe('2026-08-16#page#/subjects/math');
    expect(parseAggregateKey(s)).toEqual({ date: '2026-08-16', kind: 'page', key: '/subjects/math' });
    expect(parseAggregateKey('2026-08-16#page#/a#b')).toEqual({ date: '2026-08-16', kind: 'page', key: '/a#b' });
  });
});

describe('buildSummary', () => {
  type SummaryEvent = Parameters<typeof buildSummary>[0][number];
  const raw = (name: string, date: string, overrides: Partial<SummaryEvent> = {}): SummaryEvent => ({
    s: `${date}#1234567890#id`,
    name,
    urlPath: '/subjects',
    referrer: 'direct',
    host: 'octavlearning.com',
    ...overrides,
  });

  it('folds one production host and ranks top pages by page views only', () => {
    const summary = buildSummary([
      raw('quiz_started', '2026-08-15'),
      raw('quiz_started', '2026-08-15'),
      raw('quiz_started', '2026-08-16'),
      raw('page_view', '2026-08-15', { referrer: 'google.com' }),
      raw('page_performance', '2026-08-16', { urlPath: '/performance-is-not-a-view' }),
    ], 7, NOW_MS);

    expect(summary.days).toBe(7);
    expect(summary.host).toBe('octavlearning.com');
    expect(summary.dailySeries.quiz_started).toEqual({ '2026-08-15': 2, '2026-08-16': 1 });
    expect(summary.totals).toEqual({ page_performance: 1, page_view: 1, quiz_started: 3 });
    expect(summary.topPages).toEqual([{ path: '/subjects', count: 1 }]);
    expect(summary.topReferrers).toEqual([{ referrer: 'direct', count: 4 }, { referrer: 'google.com', count: 1 }]);
    expect(summary.hosts).toEqual({ 'octavlearning.com': 5 });
  });

  it('excludes other hosts, marked automation and dates outside the window', () => {
    const summary = buildSummary([
      raw('page_view', '2026-08-16'),
      raw('page_view', '2026-08-09'),
      raw('page_view', '2026-08-17'),
      raw('page_view', '2026-08-16', { host: 'dev.octavlearning.com' }),
      raw('page_view', '2026-08-16', { test: true }),
    ], 7, NOW_MS);
    expect(summary.totals.page_view).toBe(1);
    expect(summary.testEventsExcluded).toBe(1);
    expect(summary.hosts).toEqual({ 'octavlearning.com': 1 });
  });

  it('excludes crawlers from learner reports and retains their operational count', () => {
    const summary = buildSummary([
      raw('page_view', '2026-08-16'),
      raw('page_view', '2026-08-16', { crawler: true }),
      raw('page_performance', '2026-08-16', { crawler: true }),
    ], 7, NOW_MS);
    expect(summary.totals).toEqual({ page_view: 1 });
    expect(summary.crawlerEventsExcluded).toBe(2);
    expect(summary.testEventsExcluded).toBe(0);
  });

  it('keeps legacy page views in totals without inventing paths or referrers', () => {
    const summary = buildSummary([
      raw('page_view', '2026-08-16', { urlPath: undefined, referrer: undefined }),
    ], 7, NOW_MS);
    expect(summary.totals.page_view).toBe(1);
    expect(summary.topPages).toEqual([]);
    expect(summary.topReferrers).toEqual([]);
    expect(summary.missingPathPageViews).toBe(1);
    expect(summary.missingReferrerEvents).toBe(1);
  });

  it('caps topPages at 20 and topReferrers at 10, count-desc then key-asc', () => {
    const pages = Array.from({ length: 25 }, (_, i) =>
      Array.from({ length: i + 1 }, () => raw('page_view', '2026-08-16', { urlPath: `/p${String(i).padStart(2, '0')}`, referrer: undefined }))
    ).flat();
    const referrers = Array.from({ length: 12 }, (_, i) =>
      Array.from({ length: i + 1 }, () => raw('quiz_started', '2026-08-16', { referrer: `r${String(i).padStart(2, '0')}.com` }))
    ).flat();
    const summary = buildSummary([...pages, ...referrers], 7, NOW_MS);

    expect(summary.topPages).toHaveLength(20);
    expect(summary.topPages[0]).toEqual({ path: '/p24', count: 25 });
    expect(summary.topPages[19].count).toBe(6);
    expect(summary.topReferrers).toHaveLength(10);
    expect(summary.topReferrers[0]).toEqual({ referrer: 'r11.com', count: 12 });
    expect(summary.topReferrers[9].count).toBe(3);
  });

  it('returns an empty-but-shaped production summary', () => {
    expect(buildSummary([], 30, NOW_MS)).toEqual({
      days: 30,
      host: 'octavlearning.com',
      dailySeries: {},
      topPages: [],
      topReferrers: [],
      totals: {},
      hosts: {},
      testEventsExcluded: 0,
      crawlerEventsExcluded: 0,
      missingPathPageViews: 0,
      missingReferrerEvents: 0,
    });
  });
});
