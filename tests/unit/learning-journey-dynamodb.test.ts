import { describe, expect, it } from 'vitest';
import type { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { DynamoLearningJourneyStorage } from '@/lib/analytics/journey-dynamodb';
import type { LearningJourneyEventInput } from '@/lib/analytics/journey';

const NOW = Date.parse('2026-11-27T12:00:00.000Z');

interface CommandLike {
  constructor: { name: string };
  input: Record<string, unknown>;
}

function client(handler: (command: CommandLike) => unknown): DynamoDBDocumentClient {
  return { send: async (command: unknown) => handler(command as CommandLike) } as unknown as DynamoDBDocumentClient;
}

function input(overrides: Partial<LearningJourneyEventInput> = {}): LearningJourneyEventInput {
  return {
    userId: 'user-1',
    profileId: 'profile-1',
    eventId: '11111111-1111-4111-8111-111111111111',
    name: 'quiz_completed',
    props: { subjectId: 'math', topicId: 'algebra', attemptId: 'attempt-1', correctCount: 3, totalCount: 4 },
    urlPath: '/subjects/math/algebra/quiz',
    host: 'octavlearning.com',
    sessionId: 'session-1',
    occurredAt: '2026-11-26T10:00:00.000Z',
    test: false,
    ...overrides,
  };
}

describe('DynamoLearningJourneyStorage', () => {
  it('conditionally puts only the minimized item with server timestamps and TTL', async () => {
    const calls: CommandLike[] = [];
    const storage = new DynamoLearningJourneyStorage(client((command) => {
      calls.push(command);
      return {};
    }), 'octav-learning-journey-events', () => NOW);

    expect(await storage.recordJourneyEvent(input())).toBe(true);
    expect(calls).toHaveLength(1);
    expect(calls[0].constructor.name).toBe('PutCommand');
    expect(calls[0].input).toMatchObject({
      TableName: 'octav-learning-journey-events',
      ConditionExpression: 'attribute_not_exists(userId)',
      Item: {
        userId: 'user-1',
        profileId: 'profile-1',
        eventKey: '2026-11-26T10:00:00.000Z#11111111-1111-4111-8111-111111111111',
        eventId: '11111111-1111-4111-8111-111111111111',
        receivedAt: '2026-11-27T12:00:00.000Z',
        schemaVersion: 1,
        expiresAt: Math.floor(NOW / 1000) + 90 * 86_400,
      },
    });
    const stored = calls[0].input.Item as Record<string, unknown>;
    for (const forbidden of ['email', 'ip', 'referrer', 'ua', 'textAnswer', 'helpResponse']) {
      expect(stored).not.toHaveProperty(forbidden);
    }
  });

  it('returns false for a duplicate and rethrows real database errors', async () => {
    const duplicate = new DynamoLearningJourneyStorage(client(() => {
      const error = new Error('duplicate');
      error.name = 'ConditionalCheckFailedException';
      throw error;
    }), 'journey');
    expect(await duplicate.recordJourneyEvent(input())).toBe(false);

    const broken = new DynamoLearningJourneyStorage(client(() => {
      throw new Error('AccessDeniedException');
    }), 'journey');
    await expect(broken.recordJourneyEvent(input())).rejects.toThrow('AccessDeniedException');
  });

  it('queries a user time range consistently and follows every page', async () => {
    const queries: CommandLike[] = [];
    const storage = new DynamoLearningJourneyStorage(client((command) => {
      queries.push(command);
      if (queries.length === 1) {
        return { Items: [{ userId: 'user-1', eventKey: 'a' }], LastEvaluatedKey: { userId: 'user-1', eventKey: 'a' } };
      }
      return { Items: [{ userId: 'user-1', eventKey: 'b' }] };
    }), 'journey');

    const items = await storage.listJourneyEventsByUser('user-1', { from: 'a', to: 'z' });
    expect(items.map((item) => item.eventKey)).toEqual(['a', 'b']);
    expect(queries).toHaveLength(2);
    expect(queries[0].input).toMatchObject({
      TableName: 'journey',
      KeyConditionExpression: 'userId = :userId AND eventKey BETWEEN :from AND :to',
      ExpressionAttributeValues: { ':userId': 'user-1', ':from': 'a', ':to': 'z' },
      ConsistentRead: true,
    });
    expect(queries[1].input.ExclusiveStartKey).toEqual({ userId: 'user-1', eventKey: 'a' });
  });

  it('deletes queried keys in bounded batches', async () => {
    const calls: CommandLike[] = [];
    const storage = new DynamoLearningJourneyStorage(client((command) => {
      calls.push(command);
      if (command.constructor.name === 'QueryCommand') {
        return { Items: [
          { userId: 'user-1', eventKey: 'a' },
          { userId: 'user-1', eventKey: 'b' },
        ] };
      }
      return {};
    }), 'journey');

    await storage.deleteJourneyEventsByUser('user-1');
    expect(calls.map((call) => call.constructor.name)).toEqual(['QueryCommand', 'BatchWriteCommand']);
    expect(calls[0].input).toMatchObject({ ConsistentRead: true, Limit: 100 });
    expect(calls[1].input.RequestItems).toEqual({
      journey: [
        { DeleteRequest: { Key: { userId: 'user-1', eventKey: 'a' } } },
        { DeleteRequest: { Key: { userId: 'user-1', eventKey: 'b' } } },
      ],
    });
  });

  it('pages export results with a strongly consistent cursor query and deletes one targeted key', async () => {
    const calls: CommandLike[] = [];
    const storage = new DynamoLearningJourneyStorage(client((command) => {
      calls.push(command);
      if (command.constructor.name === 'QueryCommand') {
        return {
          Items: [{ userId: 'user-1', eventKey: 'b' }],
          LastEvaluatedKey: { userId: 'user-1', eventKey: 'b' },
        };
      }
      return {};
    }), 'journey');

    const page = await storage.listJourneyEventsPageByUser('user-1', { after: 'a', limit: 500 });
    expect(page.nextCursor).toBe('b');
    expect(calls[0].input).toMatchObject({
      KeyConditionExpression: 'userId = :userId AND eventKey > :after',
      ExpressionAttributeValues: { ':userId': 'user-1', ':after': 'a' },
      ConsistentRead: true,
      Limit: 500,
    });

    await storage.deleteJourneyEvent('user-1', 'b');
    expect(calls[1].constructor.name).toBe('DeleteCommand');
    expect(calls[1].input).toEqual({ TableName: 'journey', Key: { userId: 'user-1', eventKey: 'b' } });
  });

  it('erases 1,205 paged keys without skips and retries unprocessed batch items', async () => {
    interface Key { userId: string; eventKey: string }
    interface DeleteRequest { DeleteRequest: { Key: Key } }
    const allKeys: Key[] = Array.from({ length: 1205 }, (_, index) => ({
      userId: 'user-1',
      eventKey: `event-${String(index).padStart(4, '0')}`,
    }));
    const remaining = new Set(allKeys.map((key) => key.eventKey));
    const batches: DeleteRequest[][] = [];
    let queryCount = 0;
    let injectedUnprocessed = false;

    const storage = new DynamoLearningJourneyStorage(client((command) => {
      if (command.constructor.name === 'QueryCommand') {
        queryCount += 1;
        const startKey = command.input.ExclusiveStartKey as Key | undefined;
        const start = startKey ? allKeys.findIndex((key) => key.eventKey === startKey.eventKey) + 1 : 0;
        const candidates = allKeys.slice(start).filter((key) => remaining.has(key.eventKey));
        const items = candidates.slice(0, 100);
        const last = items.at(-1);
        const hasMore = last
          ? allKeys.some((key) => key.eventKey > last.eventKey && remaining.has(key.eventKey))
          : false;
        return { Items: items, ...(hasMore ? { LastEvaluatedKey: last } : {}) };
      }
      if (command.constructor.name === 'BatchWriteCommand') {
        const requestItems = command.input.RequestItems as Record<string, DeleteRequest[]>;
        const requests = requestItems.journey;
        batches.push(requests);
        const unprocessed = injectedUnprocessed ? [] : requests.slice(0, 1);
        injectedUnprocessed = true;
        for (const request of requests.slice(unprocessed.length)) {
          remaining.delete(request.DeleteRequest.Key.eventKey);
        }
        return unprocessed.length > 0 ? { UnprocessedItems: { journey: unprocessed } } : {};
      }
      throw new Error(`Unexpected ${command.constructor.name}`);
    }), 'journey', () => NOW, async () => {});

    await storage.deleteJourneyEventsByUser('user-1');

    expect(remaining.size).toBe(0);
    expect(queryCount).toBe(13);
    expect(batches).toHaveLength(50);
    expect(batches.every((batch) => batch.length > 0 && batch.length <= 25)).toBe(true);
    expect(batches.flat()).toHaveLength(1206);
  });

  it('fails after bounded retries when DynamoDB leaves items unprocessed', async () => {
    const delays: number[] = [];
    let batchCalls = 0;
    const storage = new DynamoLearningJourneyStorage(client((command) => {
      if (command.constructor.name === 'QueryCommand') {
        return { Items: [{ userId: 'user-1', eventKey: 'a' }] };
      }
      batchCalls += 1;
      return {
        UnprocessedItems: {
          journey: [{ DeleteRequest: { Key: { userId: 'user-1', eventKey: 'a' } } }],
        },
      };
    }), 'journey', () => NOW, async (ms) => { delays.push(ms); });

    await expect(storage.deleteJourneyEventsByUser('user-1')).rejects.toThrow('left 1 unprocessed items');
    expect(batchCalls).toBe(6);
    expect(delays).toEqual([25, 50, 100, 200, 400]);
  });

  it('health-probes the journey table with a bounded query', async () => {
    const calls: CommandLike[] = [];
    const storage = new DynamoLearningJourneyStorage(client((command) => {
      calls.push(command);
      return {};
    }), 'journey');
    await storage.probeJourneyStorage();
    expect(calls[0].input).toEqual({
      TableName: 'journey',
      KeyConditionExpression: 'userId = :probe',
      ExpressionAttributeValues: { ':probe': '__health_probe_nonexistent__' },
      Limit: 1,
    });
  });
});
