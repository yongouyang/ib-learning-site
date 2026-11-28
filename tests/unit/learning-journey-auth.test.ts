import { describe, expect, it, vi } from 'vitest';
import { DummyEmailSender } from '@/lib/auth/dummy';
import {
  handleAccountPost,
  handleDeleteAccount,
  handleExportGet,
  handleRequestOtp,
  handleVerifyOtp,
} from '@/lib/auth/http-handler';
import type { AuthDeps } from '@/lib/auth/types';
import { InMemoryAnalyticsStorage } from '@/lib/analytics/dummy';
import type { LearningJourneyEventInput } from '@/lib/analytics/journey';
import { handleAnalyticsEvent } from '@/lib/analytics/http-handler';

let counter = 0;

function request(method: string, path: string, body?: unknown, cookie = ''): Request {
  return new Request(`https://octavlearning.com${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(cookie ? { cookie } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

function makeDeps() {
  const storage = new InMemoryAnalyticsStorage();
  const deps: AuthDeps = {
    storage,
    journeyStorage: storage,
    emailSender: new DummyEmailSender(),
    testMode: true,
    dummyMode: true,
  };
  return { storage, deps };
}

async function login(deps: AuthDeps) {
  const email = `journey-auth-${++counter}@example.com`;
  await handleRequestOtp(request('POST', '/api/auth/request-otp', { email }), deps);
  const response = await handleVerifyOtp(request('POST', '/api/auth/verify-otp', { email, otp: '123456' }), deps);
  const token = response.headers.get('set-cookie')?.split(';')[0].split('=')[1];
  const body = await response.json();
  return { cookie: `octav_session=${token}`, user: body.user };
}

function journeyEvent(userId: string, profileId: string): LearningJourneyEventInput {
  return {
    userId,
    profileId,
    eventId: '11111111-1111-4111-8111-111111111111',
    name: 'quiz_completed',
    props: { subjectId: 'math', topicId: 'algebra', attemptId: 'attempt-1', correctCount: 3, totalCount: 4 },
    urlPath: '/subjects/math/algebra/quiz',
    host: 'octavlearning.com',
    sessionId: 'session-1',
    occurredAt: new Date().toISOString(),
    test: false,
  };
}

function pageViewBody(profileId: string) {
  return {
    name: 'page_view',
    props: {},
    url: 'https://octavlearning.com/subjects/math',
    sessionId: 'session-1',
    profileId,
    eventId: '11111111-1111-4111-8111-111111111111',
    clientTs: new Date().toISOString(),
  };
}

describe('learning journey account preference, export and erasure', () => {
  it('defaults off, opts in explicitly, exports journey rows and deletes them on opt-out', async () => {
    const { storage, deps } = makeDeps();
    const session = await login(deps);
    expect(session.user.journeyAnalyticsOptIn).toBe(false);

    const enabled = await handleAccountPost(
      request('POST', '/api/auth/account', { journeyAnalyticsOptIn: true }, session.cookie),
      deps
    );
    expect(enabled.status).toBe(200);
    expect((await enabled.json()).user.journeyAnalyticsOptIn).toBe(true);

    await storage.recordJourneyEvent(journeyEvent(session.user.userId, session.user.childProfiles[0].profileId));
    const exported = await handleExportGet(request('GET', '/api/auth/export', undefined, session.cookie), deps);
    const exportedBody = await exported.json();
    expect(exportedBody.journeyEvents).toHaveLength(1);
    expect(exportedBody.journeyEvents[0].userId).toBe(session.user.userId);

    const disabled = await handleAccountPost(
      request('POST', '/api/auth/account', { journeyAnalyticsOptIn: false }, session.cookie),
      deps
    );
    expect(disabled.status).toBe(200);
    expect((await disabled.json()).user.journeyAnalyticsOptIn).toBe(false);
    expect(await storage.listJourneyEventsByUser(session.user.userId)).toEqual([]);
  });

  it('keeps the opt-out durable when deletion fails and allows a retry to finish erasure', async () => {
    const { storage, deps } = makeDeps();
    const session = await login(deps);
    await storage.updateUser(session.user.userId, { journeyAnalyticsOptIn: true });
    await storage.recordJourneyEvent(journeyEvent(session.user.userId, session.user.childProfiles[0].profileId));
    const deletion = vi.spyOn(storage, 'deleteJourneyEventsByUser').mockRejectedValueOnce(new Error('database unavailable'));

    const failed = await handleAccountPost(
      request('POST', '/api/auth/account', { journeyAnalyticsOptIn: false }, session.cookie),
      deps
    );
    expect(failed.status).toBe(500);
    expect((await storage.getUserById(session.user.userId))?.journeyAnalyticsOptIn).toBe(false);

    deletion.mockRestore();
    const retried = await handleAccountPost(
      request('POST', '/api/auth/account', { journeyAnalyticsOptIn: false }, session.cookie),
      deps
    );
    expect(retried.status).toBe(200);
    expect(await storage.listJourneyEventsByUser(session.user.userId)).toEqual([]);
  });

  it('cleans up an event whose write finishes after opt-out erasure', async () => {
    const { storage, deps } = makeDeps();
    const session = await login(deps);
    const profileId = session.user.childProfiles[0].profileId;
    await storage.updateUser(session.user.userId, { journeyAnalyticsOptIn: true });
    const original = storage.recordJourneyEvent.bind(storage);
    let markStarted!: () => void;
    let releaseWrite!: () => void;
    const started = new Promise<void>((resolve) => { markStarted = resolve; });
    const gate = new Promise<void>((resolve) => { releaseWrite = resolve; });
    vi.spyOn(storage, 'recordJourneyEvent').mockImplementation(async (event) => {
      markStarted();
      await gate;
      return original(event);
    });

    const ingest = handleAnalyticsEvent(
      request('POST', '/api/analytics/event', pageViewBody(profileId), session.cookie),
      { storage, journeyStorage: storage, adminEmails: '' }
    );
    await started;
    const disabled = await handleAccountPost(
      request('POST', '/api/auth/account', { journeyAnalyticsOptIn: false }, session.cookie),
      deps
    );
    expect(disabled.status).toBe(200);
    releaseWrite();

    expect((await ingest).status).toBe(204);
    expect(await storage.listJourneyEventsByUser(session.user.userId)).toEqual([]);
  });

  it('cleans up an event whose write finishes during account deletion', async () => {
    const { storage, deps } = makeDeps();
    const session = await login(deps);
    const profileId = session.user.childProfiles[0].profileId;
    await storage.updateUser(session.user.userId, { journeyAnalyticsOptIn: true });
    const original = storage.recordJourneyEvent.bind(storage);
    let markStarted!: () => void;
    let releaseWrite!: () => void;
    const started = new Promise<void>((resolve) => { markStarted = resolve; });
    const gate = new Promise<void>((resolve) => { releaseWrite = resolve; });
    vi.spyOn(storage, 'recordJourneyEvent').mockImplementation(async (event) => {
      markStarted();
      await gate;
      return original(event);
    });

    const ingest = handleAnalyticsEvent(
      request('POST', '/api/analytics/event', pageViewBody(profileId), session.cookie),
      { storage, journeyStorage: storage, adminEmails: '' }
    );
    await started;
    const deleted = await handleDeleteAccount(request('POST', '/api/auth/delete', undefined, session.cookie), deps);
    expect(deleted.status).toBe(200);
    releaseWrite();

    expect((await ingest).status).toBe(204);
    expect(await storage.getUserById(session.user.userId)).toBeNull();
    expect(await storage.listJourneyEventsByUser(session.user.userId)).toEqual([]);
  });

  it('logs account-deletion failures for the erasure alarm after disabling collection', async () => {
    const { storage, deps } = makeDeps();
    const session = await login(deps);
    await storage.updateUser(session.user.userId, { journeyAnalyticsOptIn: true });
    vi.spyOn(storage, 'deleteProgressByUser').mockRejectedValue(new Error('progress unavailable'));
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});

    await expect(handleDeleteAccount(request('POST', '/api/auth/delete', undefined, session.cookie), deps))
      .rejects.toThrow('progress unavailable');

    expect((await storage.getUserById(session.user.userId))?.journeyAnalyticsOptIn).toBe(false);
    expect(error).toHaveBeenCalledWith('[auth] learning journey erasure failed:', 'progress unavailable');
  });

  it('pages and erases a 1,205-event history without truncating export', async () => {
    const { storage, deps } = makeDeps();
    const session = await login(deps);
    const profileId = session.user.childProfiles[0].profileId;
    await storage.updateUser(session.user.userId, { journeyAnalyticsOptIn: true });
    const start = Date.parse('2026-11-01T00:00:00.000Z');
    for (let index = 0; index < 1205; index += 1) {
      await storage.recordJourneyEvent({
        ...journeyEvent(session.user.userId, profileId),
        eventId: crypto.randomUUID(),
        occurredAt: new Date(start + index * 1000).toISOString(),
      });
    }

    const eventIds = new Set<string>();
    const pageSizes: number[] = [];
    let cursor = '';
    do {
      const suffix = cursor ? `?journeyAfter=${encodeURIComponent(cursor)}` : '';
      const response = await handleExportGet(request('GET', `/api/auth/export${suffix}`, undefined, session.cookie), deps);
      expect(response.status).toBe(200);
      const body = await response.json();
      pageSizes.push(body.journeyEvents.length);
      for (const event of body.journeyEvents) eventIds.add(event.eventId);
      cursor = body.journeyEventsNextCursor ?? '';
    } while (cursor);

    expect(pageSizes).toEqual([500, 500, 205]);
    expect(eventIds.size).toBe(1205);

    const disabled = await handleAccountPost(
      request('POST', '/api/auth/account', { journeyAnalyticsOptIn: false }, session.cookie),
      deps
    );
    expect(disabled.status).toBe(200);
    expect(await storage.listJourneyEventsByUser(session.user.userId)).toEqual([]);
  });

  it('deletes journey events with the account and isolates other accounts', async () => {
    const { storage, deps } = makeDeps();
    const session = await login(deps);
    const other = await login(deps);
    await storage.recordJourneyEvent(journeyEvent(session.user.userId, session.user.childProfiles[0].profileId));
    await storage.recordJourneyEvent(journeyEvent(other.user.userId, other.user.childProfiles[0].profileId));

    const deleted = await handleDeleteAccount(request('POST', '/api/auth/delete', undefined, session.cookie), deps);
    expect(deleted.status).toBe(200);
    expect(await storage.listJourneyEventsByUser(session.user.userId)).toEqual([]);
    expect(await storage.listJourneyEventsByUser(other.user.userId)).toHaveLength(1);
    expect(await storage.getUserById(session.user.userId)).toBeNull();
  });
});
