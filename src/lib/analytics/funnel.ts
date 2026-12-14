export interface FunnelEvent {
  name: string;
  props: Record<string, unknown>;
  sessionId: string;
  ua: string;
  s: string;
  test?: boolean;
  crawler?: boolean;
}

export interface FunnelBucket {
  attempts: number;
  startEvents: number;
  reachedFirstQuestion: number;
  completed: number;
  completionRate: number | null;
  uniqueSessions: number;
  furthestQuestion: Record<string, number>;
}

export interface TopicFunnelBucket {
  attempts: number;
  uniqueSessions: number;
  startedFirst: number;
  firstQuestionAnswered: number;
  firstQuestionCorrect: number;
  answeredQuestions: number;
  incorrectQuestions: number;
}

export interface QuizFunnel {
  attempts: number;
  testEventsExcluded: number;
  crawlerEventsExcluded: number;
  includesTest: boolean;
  linkedAttempts: number;
  legacyAttempts: number;
  uniqueSessions: number;
  linkedSessions: number;
  legacySessions: number;
  bySource: Record<string, FunnelBucket>;
  byDevice: Record<string, FunnelBucket>;
  byTopic: Record<string, TopicFunnelBucket>;
  legacyBySource: Record<string, FunnelBucket>;
  legacyByDevice: Record<string, FunnelBucket>;
}

interface Attempt {
  source: string;
  device: string;
  sessionId: string;
  topicId: string;
  startEvents: number;
  maxQuestion: number;
  completed: boolean;
  firstSourceTopicId?: string;
  firstAnsweredTopicId?: string;
  firstAnsweredCorrect?: boolean;
  topics: Map<string, { answeredQuestions: number; incorrectQuestions: number }>;
}

function deviceOf(ua: string): string {
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Android';
  return 'Desktop/other';
}

function emptyBucket(): FunnelBucket {
  return {
    attempts: 0,
    startEvents: 0,
    reachedFirstQuestion: 0,
    completed: 0,
    completionRate: null,
    uniqueSessions: 0,
    furthestQuestion: {},
  };
}

function emptyTopicBucket(): TopicFunnelBucket {
  return {
    attempts: 0,
    uniqueSessions: 0,
    startedFirst: 0,
    firstQuestionAnswered: 0,
    firstQuestionCorrect: 0,
    answeredQuestions: 0,
    incorrectQuestions: 0,
  };
}

export function buildQuizFunnel(events: FunnelEvent[], includeTest = false): QuizFunnel {
  const attempts = new Map<string, Attempt>();
  const funnelEvents = events.filter((event) => ['quiz_started', 'quiz_question_answered', 'quiz_completed'].includes(event.name));
  const nonCrawlerEvents = funnelEvents.filter((event) => event.crawler !== true);
  const includedEvents = includeTest ? nonCrawlerEvents : nonCrawlerEvents.filter((event) => event.test !== true);
  const sorted = [...includedEvents].sort((a, b) => a.s.localeCompare(b.s));
  const linkedSessions = new Set<string>();
  const legacySessions = new Set<string>();

  for (const event of sorted) {
    const attemptId = typeof event.props.attemptId === 'string' ? event.props.attemptId : null;
    if (attemptId) linkedSessions.add(event.sessionId);
    else legacySessions.add(event.sessionId);
    const topicId = typeof event.props.topicId === 'string' ? event.props.topicId : 'unknown';
    const key = attemptId ?? `legacy:${event.sessionId}:${topicId}`;
    const source = typeof event.props.source === 'string' ? event.props.source : topicId === 'mixed-review' ? 'mixed_review' : 'unknown';
    const current = attempts.get(key) ?? {
      source,
      device: deviceOf(event.ua),
      sessionId: event.sessionId,
      topicId,
      startEvents: 0,
      maxQuestion: 0,
      completed: false,
      topics: new Map<string, { answeredQuestions: number; incorrectQuestions: number }>(),
    };

    if (event.name === 'quiz_started') {
      current.startEvents += 1;
      const sourceTopicId = typeof event.props.sourceTopicId === 'string'
        ? event.props.sourceTopicId
        : source === 'custom_test' ? undefined : current.topicId;
      if (sourceTopicId) {
        current.firstSourceTopicId ??= sourceTopicId;
        if (!current.topics.has(sourceTopicId)) current.topics.set(sourceTopicId, { answeredQuestions: 0, incorrectQuestions: 0 });
      }
    }

    if (event.name === 'quiz_question_answered' && typeof event.props.questionNumber === 'number') {
      const questionNumber = event.props.questionNumber;
      current.maxQuestion = Math.max(current.maxQuestion, questionNumber);
      const sourceTopicId = typeof event.props.sourceTopicId === 'string'
        ? event.props.sourceTopicId
        : source === 'custom_test' ? undefined : current.topicId;
      if (sourceTopicId) {
        const topic = current.topics.get(sourceTopicId) ?? { answeredQuestions: 0, incorrectQuestions: 0 };
        topic.answeredQuestions += 1;
        if (event.props.correct === false) topic.incorrectQuestions += 1;
        current.topics.set(sourceTopicId, topic);
        if (questionNumber === 1) {
          current.firstAnsweredTopicId = sourceTopicId;
          current.firstAnsweredCorrect = event.props.correct === true;
        }
      }
    }
    if (event.name === 'quiz_completed') current.completed = true;
    attempts.set(key, current);
  }

  const bySource: Record<string, FunnelBucket> = {};
  const byDevice: Record<string, FunnelBucket> = {};
  const byTopic: Record<string, TopicFunnelBucket> = {};
  const legacyBySource: Record<string, FunnelBucket> = {};
  const legacyByDevice: Record<string, FunnelBucket> = {};
  const bucketSessions = new Map<FunnelBucket, Set<string>>();
  const topicSessions = new Map<string, Set<string>>();
  let legacyAttempts = 0;

  const addAttempt = (bucket: FunnelBucket, attempt: Attempt): void => {
    bucket.attempts += 1;
    bucket.startEvents += attempt.startEvents;
    if (attempt.maxQuestion > 0) bucket.reachedFirstQuestion += 1;
    if (attempt.completed) bucket.completed += 1;
    const furthest = String(attempt.maxQuestion);
    bucket.furthestQuestion[furthest] = (bucket.furthestQuestion[furthest] ?? 0) + 1;
    bucket.completionRate = Math.round((bucket.completed / bucket.attempts) * 1000) / 10;
    const sessions = bucketSessions.get(bucket) ?? new Set<string>();
    sessions.add(attempt.sessionId);
    bucketSessions.set(bucket, sessions);
    bucket.uniqueSessions = sessions.size;
  };

  for (const [key, attempt] of attempts) {
    const legacy = key.startsWith('legacy:');
    if (legacy) legacyAttempts += 1;
    const sourceBuckets = legacy ? legacyBySource : bySource;
    const deviceBuckets = legacy ? legacyByDevice : byDevice;
    const source = sourceBuckets[attempt.source] ?? (sourceBuckets[attempt.source] = emptyBucket());
    const device = deviceBuckets[attempt.device] ?? (deviceBuckets[attempt.device] = emptyBucket());
    addAttempt(source, attempt);
    addAttempt(device, attempt);
    if (legacy) continue;

    for (const [topicId, topic] of attempt.topics) {
      const bucket = byTopic[topicId] ?? (byTopic[topicId] = emptyTopicBucket());
      bucket.attempts += 1;
      bucket.answeredQuestions += topic.answeredQuestions;
      bucket.incorrectQuestions += topic.incorrectQuestions;
      if (attempt.firstSourceTopicId === topicId) {
        bucket.startedFirst += 1;
        if (attempt.firstAnsweredTopicId === topicId) {
          bucket.firstQuestionAnswered += 1;
          if (attempt.firstAnsweredCorrect) bucket.firstQuestionCorrect += 1;
        }
      }
      const sessions = topicSessions.get(topicId) ?? new Set<string>();
      sessions.add(attempt.sessionId);
      topicSessions.set(topicId, sessions);
      bucket.uniqueSessions = sessions.size;
    }
  }

  return {
    attempts: attempts.size,
    testEventsExcluded: includeTest ? 0 : nonCrawlerEvents.length - includedEvents.length,
    crawlerEventsExcluded: funnelEvents.length - nonCrawlerEvents.length,
    includesTest: includeTest,
    linkedAttempts: attempts.size - legacyAttempts,
    legacyAttempts,
    uniqueSessions: new Set([...linkedSessions, ...legacySessions]).size,
    linkedSessions: linkedSessions.size,
    legacySessions: legacySessions.size,
    bySource,
    byDevice,
    byTopic,
    legacyBySource,
    legacyByDevice,
  };
}

export function buildCtaClicks(
  events: FunnelEvent[],
  includeTest = false,
): Record<string, { clicks: number; uniqueSessions: number }> {
  const sessions = new Map<string, Set<string>>();
  const clicks: Record<string, number> = {};
  for (const event of events) {
    if (event.name !== 'cta_clicked' || event.crawler === true || (!includeTest && event.test === true)) continue;
    const ctaId = typeof event.props.ctaId === 'string' ? event.props.ctaId : '';
    if (!ctaId) continue;
    clicks[ctaId] = (clicks[ctaId] ?? 0) + 1;
    const ctaSessions = sessions.get(ctaId) ?? new Set<string>();
    ctaSessions.add(event.sessionId);
    sessions.set(ctaId, ctaSessions);
  }
  return Object.fromEntries(
    Object.entries(clicks)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([ctaId, count]) => [ctaId, { clicks: count, uniqueSessions: sessions.get(ctaId)!.size }]),
  );
}
