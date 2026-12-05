'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

export function ErrorTracker() {
  useEffect(() => {
    const onError = () => trackEvent('error', { kind: 'runtime' });
    const onUnhandledRejection = () => trackEvent('error', { kind: 'unhandled_rejection' });
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onUnhandledRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onUnhandledRejection);
    };
  }, []);

  return null;
}
