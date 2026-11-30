import { QueryCommand, type DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import type { RawAnalyticsEventItem } from '../analytics/types';
import type { AnalyticsReportStorage } from './types';

// Production adapter for the daily analytics report. Host-scoped reporting
// needs raw events because the legacy event/page/referrer aggregates mix dev
// and prod. The pure builder applies the host, window and automation filters.
export class DynamoAnalyticsReportStorage implements AnalyticsReportStorage {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string
  ) {}

  async getEventsBetween(fromDate: string, toDate: string): Promise<RawAnalyticsEventItem[]> {
    const items: RawAnalyticsEventItem[] = [];
    let lastKey: Record<string, unknown> | undefined;
    do {
      const res = await this.client.send(
        new QueryCommand({
          TableName: this.tableName,
          KeyConditionExpression: 'k = :k AND s BETWEEN :from AND :to',
          ExpressionAttributeValues: { ':k': 'ev', ':from': `${fromDate}#`, ':to': `${toDate}#~` },
          ...(lastKey ? { ExclusiveStartKey: lastKey } : {}),
        })
      );
      items.push(...((res.Items ?? []) as RawAnalyticsEventItem[]));
      lastKey = res.LastEvaluatedKey;
    } while (lastKey);
    return items;
  }
}
