import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ErrorTracker } from '@/components/ErrorTracker';

const trackEvent = vi.fn();
vi.mock('@/lib/analytics', () => ({
  trackEvent: (...args: unknown[]) => trackEvent(...args),
}));

describe('ErrorTracker', () => {
  beforeEach(() => trackEvent.mockReset());

  it('reports bounded categories without error messages or rejection reasons', () => {
    const { unmount } = render(<ErrorTracker />);

    window.dispatchEvent(new ErrorEvent('error', { message: 'sensitive runtime text' }));
    window.dispatchEvent(new Event('unhandledrejection'));

    expect(trackEvent.mock.calls).toEqual([
      ['error', { kind: 'runtime' }],
      ['error', { kind: 'unhandled_rejection' }],
    ]);
    expect(JSON.stringify(trackEvent.mock.calls)).not.toContain('sensitive runtime text');

    unmount();
    window.dispatchEvent(new ErrorEvent('error', { message: 'after unmount' }));
    expect(trackEvent).toHaveBeenCalledTimes(2);
  });
});
