import { describe, expect, it } from 'vitest';
import { buildCtaClicks, buildQuizFunnel, type FunnelEvent } from '@/lib/analytics/funnel';

function event(name: string, props: Record<string, unknown>, overrides: Partial<FunnelEvent> = {}): FunnelEvent {
  return {
    name,
    props,
    sessionId: 'tab-1',
    ua: 'Mozilla/5.0 (iPhone)',
    s: '2026-11-09#1000#event',
    ...overrides,
  };
}

describe('quiz funnel', () => {
  it('joins start, question positions and completion by attempt id', () => {
    const result = buildQuizFunnel([
      event('quiz_started', { attemptId: 'a1', source: 'custom_test', topicId: 'custom-test' }),
      event('quiz_question_answered', { attemptId: 'a1', source: 'custom_test', questionNumber: 1 }),
      event('quiz_question_answered', { attemptId: 'a1', source: 'custom_test', questionNumber: 3 }),
      event('quiz_completed', { attemptId: 'a1', topicId: 'custom-test' }),
      event('quiz_started', { attemptId: 'a2', source: 'custom_test', topicId: 'custom-test' }, { sessionId: 'tab-2', ua: 'Desktop' }),
      event('quiz_question_answered', { attemptId: 'a2', source: 'custom_test', questionNumber: 1 }, { sessionId: 'tab-2', ua: 'Desktop' }),
    ]);
    expect(result.attempts).toBe(2);
    expect(result.linkedAttempts).toBe(2);
    expect(result.bySource.custom_test).toEqual({
      attempts: 2,
      startEvents: 2,
      reachedFirstQuestion: 2,
      completed: 1,
      completionRate: 50,
      uniqueSessions: 2,
      furthestQuestion: { '1': 1, '3': 1 },
    });
    expect(result.byDevice.iPhone.completed).toBe(1);
    expect(result.byDevice['Desktop/other'].completed).toBe(0);
  });

  it('keeps legacy tab/topic groups separate from attempt-linked data and exposes duplicate starts', () => {
    const result = buildQuizFunnel([
      event('quiz_started', { source: 'topic_page', topicId: 'math-1' }),
      event('quiz_started', { source: 'topic_page', topicId: 'math-1' }),
      event('quiz_question_answered', { source: 'topic_page', topicId: 'math-1', questionNumber: 2 }),
      event('quiz_completed', { topicId: 'math-1' }),
    ]);
    expect(result).toMatchObject({ attempts: 1, linkedAttempts: 0, legacyAttempts: 1 });
    expect(result.bySource).toEqual({});
    expect(result.byDevice).toEqual({});
    expect(result.legacyBySource.topic_page).toMatchObject({
      startEvents: 2,
      reachedFirstQuestion: 1,
      completed: 1,
    });
    expect(result.legacyByDevice.iPhone.completed).toBe(1);
  });

  it('attributes custom-test starts and answers to source topics without inventing missing topic data', () => {
    const result = buildQuizFunnel([
      event('quiz_started', { attemptId: 'a1', source: 'custom_test', topicId: 'custom-test', sourceTopicId: 'math-1' }),
      event('quiz_question_answered', { attemptId: 'a1', source: 'custom_test', topicId: 'custom-test', sourceTopicId: 'math-1', questionNumber: 1, correct: false }),
      event('quiz_question_answered', { attemptId: 'a1', source: 'custom_test', topicId: 'custom-test', sourceTopicId: 'math-2', questionNumber: 2, correct: true }),
      event('quiz_started', { attemptId: 'a2', source: 'custom_test', topicId: 'custom-test', sourceTopicId: 'math-1' }, { sessionId: 'tab-2', s: '2026-11-09#1001#event' }),
      event('quiz_started', { attemptId: 'unattributed', source: 'custom_test', topicId: 'custom-test' }, { sessionId: 'tab-3', s: '2026-11-09#1002#event' }),
    ]);

    expect(result).toMatchObject({ attempts: 3, uniqueSessions: 3, linkedSessions: 3, legacySessions: 0 });
    expect(result.byTopic['math-1']).toEqual({
      attempts: 2,
      uniqueSessions: 2,
      startedFirst: 2,
      firstQuestionAnswered: 1,
      firstQuestionCorrect: 0,
      answeredQuestions: 1,
      incorrectQuestions: 1,
    });
    expect(result.byTopic['math-2']).toEqual({
      attempts: 1,
      uniqueSessions: 1,
      startedFirst: 0,
      firstQuestionAnswered: 0,
      firstQuestionCorrect: 0,
      answeredQuestions: 1,
      incorrectQuestions: 0,
    });
    expect(result.byTopic['custom-test']).toBeUndefined();
  });

  it('excludes marked automation by default and can include it explicitly', () => {
    const events = [
      event('quiz_started', { attemptId: 'learner', source: 'topic_page', topicId: 'math-1' }),
      event('quiz_started', { attemptId: 'qa', source: 'topic_page', topicId: 'math-1' }, { test: true }),
      event('quiz_completed', { attemptId: 'qa', topicId: 'math-1' }, { test: true }),
      event('page_view', {}, { test: true }),
      event('quiz_started', { attemptId: 'crawler', source: 'topic_page', topicId: 'math-1' }, { crawler: true }),
    ];

    expect(buildQuizFunnel(events)).toMatchObject({
      attempts: 1,
      linkedAttempts: 1,
      testEventsExcluded: 2,
      crawlerEventsExcluded: 1,
      includesTest: false,
      bySource: { topic_page: { completed: 0 } },
    });
    expect(buildQuizFunnel(events, true)).toMatchObject({
      attempts: 2,
      linkedAttempts: 2,
      testEventsExcluded: 0,
      crawlerEventsExcluded: 1,
      includesTest: true,
      bySource: { topic_page: { completed: 1 } },
    });
  });

  it('counts CTA clicks by stable id and independent sessions while excluding marked automation', () => {
    const events = [
      event('cta_clicked', { ctaId: 'ks3_math_y7_custom_test' }),
      event('cta_clicked', { ctaId: 'ks3_math_y7_custom_test' }, { s: '2026-11-09#1001#event' }),
      event('cta_clicked', { ctaId: 'ks3_chemistry_mixtures' }, { sessionId: 'tab-2' }),
      event('cta_clicked', { ctaId: 'ks3_chemistry_mixtures' }, { sessionId: 'tab-3', test: true }),
      event('cta_clicked', {}, { sessionId: 'tab-4' }),
      event('cta_clicked', { ctaId: 'crawler_click' }, { sessionId: 'tab-5', crawler: true }),
    ];

    expect(buildCtaClicks(events)).toEqual({
      ks3_chemistry_mixtures: { clicks: 1, uniqueSessions: 1 },
      ks3_math_y7_custom_test: { clicks: 2, uniqueSessions: 1 },
    });
    expect(buildCtaClicks(events, true).ks3_chemistry_mixtures).toEqual({ clicks: 2, uniqueSessions: 2 });
  });

  it('does not count legacy completions or missing question positions in the linked funnel', () => {
    const result = buildQuizFunnel([
      event('quiz_started', { source: 'topic_page', topicId: 'math-1' }),
      event('quiz_completed', { topicId: 'math-1' }),
      event('quiz_started', { attemptId: 'a1', source: 'topic_page', topicId: 'math-1' }),
      event('quiz_question_answered', { attemptId: 'a1', source: 'topic_page', questionNumber: 1 }),
    ]);
    expect(result).toMatchObject({ attempts: 2, linkedAttempts: 1, legacyAttempts: 1 });
    expect(result.bySource.topic_page).toMatchObject({
      attempts: 1,
      reachedFirstQuestion: 1,
      completed: 0,
      completionRate: 0,
    });
    expect(result.legacyBySource.topic_page).toMatchObject({
      attempts: 1,
      reachedFirstQuestion: 0,
      completed: 1,
      completionRate: 100,
    });
  });
});
