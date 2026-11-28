import {
  BatchWriteCommand,
  DeleteCommand,
  PutCommand,
  QueryCommand,
  type DynamoDBDocumentClient,
} from '@aws-sdk/lib-dynamodb';
import {
  makeLearningJourneyEventItem,
  type LearningJourneyEventInput,
  type LearningJourneyEventItem,
  type LearningJourneyPage,
  type LearningJourneyRange,
  type LearningJourneyStorage,
} from './journey';

function isConditionalFailure(err: unknown): boolean {
  return (err as { name?: string } | null)?.name === 'ConditionalCheckFailedException';
}

type JourneyKey = Pick<LearningJourneyEventItem, 'userId' | 'eventKey'>;

const ERASURE_PAGE_SIZE = 100;
const ERASURE_BATCH_SIZE = 25;
const ERASURE_CONCURRENCY = 4;
const ERASURE_MAX_ATTEMPTS = 6;

async function mapWithConcurrency<T>(items: T[], limit: number, worker: (item: T) => Promise<void>): Promise<void> {
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const item = items[next];
      next += 1;
      await worker(item);
    }
  });
  await Promise.all(workers);
}

export class DynamoLearningJourneyStorage implements LearningJourneyStorage {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
    private readonly clock: () => number = Date.now,
    private readonly sleep: (ms: number) => Promise<void> = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  ) {}

  async recordJourneyEvent(event: LearningJourneyEventInput): Promise<boolean> {
    const item = makeLearningJourneyEventItem(event, this.clock());
    try {
      await this.client.send(new PutCommand({
        TableName: this.tableName,
        Item: item,
        ConditionExpression: 'attribute_not_exists(userId)',
      }));
      return true;
    } catch (err) {
      if (isConditionalFailure(err)) return false;
      throw err;
    }
  }

  async deleteJourneyEvent(userId: string, eventKey: string): Promise<void> {
    await this.client.send(new DeleteCommand({
      TableName: this.tableName,
      Key: { userId, eventKey },
    }));
  }

  async listJourneyEventsByUser(
    userId: string,
    range?: LearningJourneyRange
  ): Promise<LearningJourneyEventItem[]> {
    const items: LearningJourneyEventItem[] = [];
    let lastKey: Record<string, unknown> | undefined;
    do {
      const response = await this.client.send(new QueryCommand({
        TableName: this.tableName,
        KeyConditionExpression: range
          ? 'userId = :userId AND eventKey BETWEEN :from AND :to'
          : 'userId = :userId',
        ExpressionAttributeValues: range
          ? { ':userId': userId, ':from': range.from, ':to': range.to }
          : { ':userId': userId },
        ConsistentRead: true,
        ...(lastKey ? { ExclusiveStartKey: lastKey } : {}),
      }));
      items.push(...((response.Items ?? []) as LearningJourneyEventItem[]));
      lastKey = response.LastEvaluatedKey;
    } while (lastKey);
    return items;
  }

  async listJourneyEventsPageByUser(
    userId: string,
    options: { after?: string; limit: number }
  ): Promise<LearningJourneyPage> {
    const response = await this.client.send(new QueryCommand({
      TableName: this.tableName,
      KeyConditionExpression: options.after
        ? 'userId = :userId AND eventKey > :after'
        : 'userId = :userId',
      ExpressionAttributeValues: options.after
        ? { ':userId': userId, ':after': options.after }
        : { ':userId': userId },
      Limit: options.limit,
      ConsistentRead: true,
    }));
    const nextCursor = response.LastEvaluatedKey?.eventKey as string | undefined;
    return {
      items: (response.Items ?? []) as LearningJourneyEventItem[],
      ...(nextCursor ? { nextCursor } : {}),
    };
  }

  async probeJourneyStorage(): Promise<void> {
    await this.client.send(new QueryCommand({
      TableName: this.tableName,
      KeyConditionExpression: 'userId = :probe',
      ExpressionAttributeValues: { ':probe': '__health_probe_nonexistent__' },
      Limit: 1,
    }));
  }

  async deleteJourneyEventsByUser(userId: string): Promise<void> {
    let lastKey: Record<string, unknown> | undefined;
    do {
      const response = await this.client.send(new QueryCommand({
        TableName: this.tableName,
        KeyConditionExpression: 'userId = :userId',
        ExpressionAttributeValues: { ':userId': userId },
        ProjectionExpression: 'userId,eventKey',
        Limit: ERASURE_PAGE_SIZE,
        ConsistentRead: true,
        ...(lastKey ? { ExclusiveStartKey: lastKey } : {}),
      }));
      const keys = (response.Items ?? []) as JourneyKey[];
      const batches: JourneyKey[][] = [];
      for (let index = 0; index < keys.length; index += ERASURE_BATCH_SIZE) {
        batches.push(keys.slice(index, index + ERASURE_BATCH_SIZE));
      }
      await mapWithConcurrency(batches, ERASURE_CONCURRENCY, (batch) => this.deleteBatchWithRetry(batch));
      lastKey = response.LastEvaluatedKey as Record<string, unknown> | undefined;
    } while (lastKey);
  }

  private async deleteBatchWithRetry(batch: JourneyKey[]): Promise<void> {
    let pending = batch;
    for (let attempt = 0; attempt < ERASURE_MAX_ATTEMPTS && pending.length > 0; attempt += 1) {
      if (attempt > 0) await this.sleep(25 * 2 ** (attempt - 1));
      const response = await this.client.send(new BatchWriteCommand({
        RequestItems: {
          [this.tableName]: pending.map((Key) => ({ DeleteRequest: { Key } })),
        },
      }));
      pending = (response.UnprocessedItems?.[this.tableName] ?? []).flatMap((request) =>
        request.DeleteRequest?.Key ? [request.DeleteRequest.Key as JourneyKey] : []
      );
    }
    if (pending.length > 0) {
      throw new Error(`Journey erasure left ${pending.length} unprocessed items`);
    }
  }
}
