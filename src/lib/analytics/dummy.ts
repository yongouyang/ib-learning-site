import { InMemoryProgressStorage } from '../progress/dummy';
import {
  makeLearningJourneyEventItem,
  type LearningJourneyEventInput,
  type LearningJourneyEventItem,
  type LearningJourneyRange,
  type LearningJourneyStorage,
} from './journey';
import type {
  AnalyticsAggregateKind,
  AnalyticsStorage,
  AnalyticsSummary,
  NormalizedAnalyticsEvent,
  RawAnalyticsEventItem,
} from './types';
import {
  ANALYTICS_AGGREGATE_KINDS,
  ANALYTICS_PRODUCTION_HOST,
  ANALYTICS_RAW_TTL_DAYS,
  aggregateSortKey,
  analyticsDateOf,
  buildSummary,
  shouldAggregateAnalyticsEvent,
} from './types';

// In-memory analytics dummy — the controllable-dummy directive (AGENTS.md):
// dev and e2e run against this with zero AWS resources. It EXTENDS the
// progress dummy (which extends the auth dummy), so the ONE shared in-memory
// universe serves auth sessions, progress items AND analytics events —
// the dev/e2e stand-in for the shared DynamoDB tables. Every write mirrors
// the DynamoDB adapter's semantics EXACTLY (same aggregate ADD outcomes,
// same fixed-window budget allow/deny) — the parity test drives both against
// a simulated DynamoDB implementation.

export class InMemoryAnalyticsStorage extends InMemoryProgressStorage implements AnalyticsStorage, LearningJourneyStorage {
  private readonly rawEvents: RawAnalyticsEventItem[] = [];
  private readonly journeyEvents = new Map<string, LearningJourneyEventItem>();
  private readonly aggregates = new Map<string, number>(); // sort key → count
  private readonly ingestCounters = new Map<string, number>(); // bucket key → count
  // The base class's clock is private — keep our own copy (seeded with the
  // SAME clock so inherited fixed-window limiter and these ops stay aligned).
  private readonly clockFn: () => number;

  constructor(clock: () => number = Date.now) {
    super(clock);
    this.clockFn = clock;
  }

  async recordEvent(event: NormalizedAnalyticsEvent): Promise<void> {
    const nowMs = this.clockFn();
    const date = analyticsDateOf(event.clientTs);
    const rawS = `${date}#${Date.parse(event.clientTs)}#${crypto.randomUUID()}`;
    this.rawEvents.push({
      k: 'ev',
      s: rawS,
      name: event.name,
      props: { ...event.props },
      urlPath: event.urlPath,
      referrer: event.referrer || 'direct',
      host: event.host,
      sessionId: event.sessionId,
      ua: event.ua,
      ...(event.test ? { test: true } : {}),
      ...(event.crawler ? { crawler: true } : {}),
      expiresAt: Math.floor(nowMs / 1000) + ANALYTICS_RAW_TTL_DAYS * 86_400,
    });

    // Mirrors the DynamoDB ADD upsert: one counter per (date, kind, key).
    if (!shouldAggregateAnalyticsEvent(event)) return;
    for (const kind of ANALYTICS_AGGREGATE_KINDS) {
      const key = this.aggregateKeyFor(event, kind);
      const s = aggregateSortKey(date, kind, key);
      this.aggregates.set(s, (this.aggregates.get(s) ?? 0) + 1);
    }
  }

  async recordJourneyEvent(event: LearningJourneyEventInput): Promise<boolean> {
    const item = makeLearningJourneyEventItem(event, this.clockFn());
    const key = `${item.userId}#${item.eventKey}`;
    if (this.journeyEvents.has(key)) return false;
    this.journeyEvents.set(key, item);
    return true;
  }

  async deleteJourneyEvent(userId: string, eventKey: string): Promise<void> {
    this.journeyEvents.delete(`${userId}#${eventKey}`);
  }

  async listJourneyEventsByUser(
    userId: string,
    range?: LearningJourneyRange
  ): Promise<LearningJourneyEventItem[]> {
    return [...this.journeyEvents.values()]
      .filter((event) => event.userId === userId)
      .filter((event) => !range || (event.eventKey >= range.from && event.eventKey <= range.to))
      .sort((a, b) => a.eventKey.localeCompare(b.eventKey))
      .map((event) => ({ ...event, props: { ...event.props } }));
  }

  async listJourneyEventsPageByUser(
    userId: string,
    options: { after?: string; limit: number }
  ): Promise<{ items: LearningJourneyEventItem[]; nextCursor?: string }> {
    const matching = (await this.listJourneyEventsByUser(userId))
      .filter((event) => !options.after || event.eventKey > options.after);
    const items = matching.slice(0, options.limit);
    return {
      items,
      ...(matching.length > items.length ? { nextCursor: items.at(-1)?.eventKey } : {}),
    };
  }

  async deleteJourneyEventsByUser(userId: string): Promise<void> {
    for (const [key, event] of this.journeyEvents) {
      if (event.userId === userId) this.journeyEvents.delete(key);
    }
  }

  async probeJourneyStorage(): Promise<void> {}

  async incrementAnalyticsEventCount(ip: string, limit: number, windowSeconds: number): Promise<boolean> {
    // Fixed-window budget with the window epoch IN the key — mirrors the auth
    // limiter and the DynamoDB bucket design: the counter resets atomically
    // when the window rolls (the previous bucket is simply never read again).
    const windowMs = windowSeconds * 1000;
    const epoch = Math.floor(this.clockFn() / windowMs);
    const key = `analytics:${ip}:${epoch}`;
    const count = this.ingestCounters.get(key) ?? 0;
    if (count >= limit) return false;
    this.ingestCounters.set(key, count + 1);
    return true;
  }

  async getSummary(days: number, host = ANALYTICS_PRODUCTION_HOST): Promise<AnalyticsSummary> {
    return buildSummary(this.rawEvents, days, this.clockFn(), host);
  }

  async getRawEventsBetween(fromDate: string, toDate: string): Promise<RawAnalyticsEventItem[]> {
    return this.rawEvents
      .filter((event) => {
        const date = event.s.slice(0, 10);
        return date >= fromDate && date <= toDate;
      })
      .map((event) => ({ ...event, props: { ...event.props } }));
  }

  /**
   * Raw aggregate rows whose sort-key date is within [fromDate, toDate]
   * (inclusive, UTC "YYYY-MM-DD") — the Feature 1 analytics-report read (and
   * the support bot's anomaly poll). The DynamoDB adapter pre-filters with
   * BETWEEN; the dummy returns everything in the window — idempotent either
   * way (parity). Async so subclasses can implement the Promise-returning
   * storage contracts over it (the support-bot dummy's override).
   */
  async getAggregatesBetween(fromDate: string, toDate: string): Promise<Array<{ s: string; count: number }>> {
    return [...this.aggregates.entries()]
      .map(([s, count]) => ({ s, count }))
      .filter(({ s }) => {
        const date = s.split('#')[0];
        return date >= fromDate && date <= toDate;
      });
  }

  async probeAnalyticsTable(): Promise<void> {
    // The in-memory dummy has no IAM/table to fail — the probe is a no-op
    // (its DynamoDB counterpart performs the Limit-1 Query).
  }

  // --- Internals ---------------------------------------------------------------

  private aggregateKeyFor(event: NormalizedAnalyticsEvent, kind: AnalyticsAggregateKind): string {
    switch (kind) {
      case 'event':
        return event.name;
      case 'page':
        return event.urlPath;
      case 'referrer':
        return event.referrer || 'direct';
      case 'host':
        return event.host;
    }
  }
}
