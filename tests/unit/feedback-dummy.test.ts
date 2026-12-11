import { describe, it, expect, afterEach, vi } from 'vitest';
import { DummyFeedbackProvider, InMemoryFeedbackStorage, dummyDefaultFromEnv } from '@/lib/feedback/dummy';
import { enforceMarkDependencies, markResultSchema, marksFromPerPoint, type MarkResult } from '@/lib/feedback/types';

const REQ = {
  stem: 'Work out $347 + 586$.',
  markscheme: ['M1: correct column-addition method', 'A1: 933'],
  modelAnswer: 'Column addition gives 933.',
  studentAnswer: '933',
  maxMarks: 2,
};

describe('DummyFeedbackProvider', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('returns a schema-valid default with all points awarded', async () => {
    const result = await new DummyFeedbackProvider().markAnswer(REQ);
    expect(markResultSchema.safeParse(result).success).toBe(true);
    expect(result.perPoint).toHaveLength(REQ.markscheme.length);
    expect(marksFromPerPoint(result)).toBe(REQ.maxMarks);
    expect(result.feedback).toContain('Dummy marker');
  });

  it('uses a custom default from FEEDBACK_DUMMY_RESPONSE', async () => {
    const custom = {
      marks: 0,
      perPoint: [
        { point: 'M1: correct column-addition method', awarded: false, comment: 'custom' },
        { point: 'A1: 933', awarded: false, comment: 'custom' },
      ],
      feedback: 'custom default',
    };
    vi.stubEnv('FEEDBACK_DUMMY_RESPONSE', JSON.stringify(custom));
    const result = await new DummyFeedbackProvider(dummyDefaultFromEnv()).markAnswer(REQ);
    expect(result).toEqual(custom);
  });

  it('falls back to the built-in default when the env JSON is invalid', () => {
    vi.stubEnv('FEEDBACK_DUMMY_RESPONSE', '{broken');
    expect(dummyDefaultFromEnv()).toBeUndefined();
  });
});

describe('InMemoryFeedbackStorage — monthly AI-mark quota (E2)', () => {
  it('allows up to the limit, then denies; the month key separates windows', async () => {
    const storage = new InMemoryFeedbackStorage();
    expect(await storage.incrementAiMarkCount('u1', 2, '2026-08')).toBe(true);
    expect(await storage.incrementAiMarkCount('u1', 2, '2026-08')).toBe(true);
    expect(await storage.incrementAiMarkCount('u1', 2, '2026-08')).toBe(false); // August spent
    expect(await storage.getAiMarkCount('u1', '2026-08')).toBe(2);
    // The month key is IN the bucket — September is a fresh window.
    expect(await storage.incrementAiMarkCount('u1', 2, '2026-09')).toBe(true);
    expect(await storage.getAiMarkCount('u1', '2026-09')).toBe(1);
    expect(await storage.getAiMarkCount('u1', '2026-10')).toBe(0);
  });

  it('setAiMarkCount forces the counter (test hook for quota-exhaustion e2e)', async () => {
    const storage = new InMemoryFeedbackStorage();
    await storage.setAiMarkCount('u1', '2026-08', 30);
    expect(await storage.getAiMarkCount('u1', '2026-08')).toBe(30);
    expect(await storage.incrementAiMarkCount('u1', 30, '2026-08')).toBe(false);
    await storage.setAiMarkCount('u1', '2026-08', 0);
    expect(await storage.incrementAiMarkCount('u1', 30, '2026-08')).toBe(true);
  });
});

describe('mark dependencies', () => {
  const result = (points: string[], awarded: boolean[]): MarkResult => ({
    marks: 0,
    perPoint: points.map((point, index) => ({ point, awarded: awarded[index], comment: 'provider comment' })),
    feedback: 'Feedback.',
  });

  it('withholds an accuracy award when no preceding method was awarded', () => {
    const normalized = enforceMarkDependencies(result(['M1: method', 'A1: answer'], [false, true]));
    expect(normalized.perPoint.map((point) => point.awarded)).toEqual([false, false]);
    expect(normalized.marks).toBe(0);
    expect(normalized.perPoint[1].comment).toContain('method mark was not awarded');
  });

  it('uses the nearest preceding method and leaves independent B points alone', () => {
    const normalized = enforceMarkDependencies(result(
      ['M1: first method', 'A1: first answer', 'B1: independent fact', 'M2: second method', 'A2: second answer'],
      [true, true, true, false, true]
    ));
    expect(normalized.perPoint.map((point) => point.awarded)).toEqual([true, true, true, false, false]);
    expect(normalized.marks).toBe(3);
  });
});
