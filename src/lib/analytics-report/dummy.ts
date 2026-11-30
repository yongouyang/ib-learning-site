import { InMemoryAnalyticsStorage } from '../analytics/dummy';
import type { RawAnalyticsEventItem } from '../analytics/types';
import type { AnalyticsReportStorage } from './types';

// Reads the same shared in-memory universe as the ingest endpoint, mirroring
// the report Lambda's read from the table written by the analytics Lambda.
export class InMemoryAnalyticsReportStorage implements AnalyticsReportStorage {
  constructor(private readonly universe: InMemoryAnalyticsStorage) {}

  async getEventsBetween(fromDate: string, toDate: string): Promise<RawAnalyticsEventItem[]> {
    return this.universe.getRawEventsBetween(fromDate, toDate);
  }
}
