'use client';

import { useReportWebVitals } from 'next/web-vitals';
import { trackEvent } from '@/lib/analytics';
import { PAGE_PERFORMANCE_METRICS, type PagePerformanceMetric } from '@/lib/analytics/performance';

type ReportWebVitalsCallback = Parameters<typeof useReportWebVitals>[0];

function duration(start: number, end: number): number {
  return Math.max(0, end - start);
}

function navigationTiming(metricName: string) {
  if (metricName !== 'TTFB' || typeof performance === 'undefined') return undefined;
  const entry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (!entry) return undefined;
  return {
    redirectCount: entry.redirectCount,
    workerStartMs: entry.workerStart,
    fetchStartMs: entry.fetchStart,
    dnsMs: duration(entry.domainLookupStart, entry.domainLookupEnd),
    connectMs: duration(entry.connectStart, entry.connectEnd),
    tlsMs: entry.secureConnectionStart > 0 ? duration(entry.secureConnectionStart, entry.connectEnd) : 0,
    requestMs: duration(entry.requestStart, entry.responseStart),
    responseMs: duration(entry.responseStart, entry.responseEnd),
    transferSizeBytes: entry.transferSize,
  };
}

const reportWebVitals: ReportWebVitalsCallback = (metric) => {
  if (!PAGE_PERFORMANCE_METRICS.includes(metric.name as PagePerformanceMetric)) return;
  try {
    if (new URL(metric.navigationURL).pathname.startsWith('/admin')) return;
  } catch {
    return;
  }
  const timing = navigationTiming(metric.name);
  trackEvent('page_performance', {
    metric: metric.name,
    value: metric.value,
    rating: metric.rating,
    navigationType: metric.navigationType,
    ...(timing ? { navigationTiming: timing } : {}),
  }, { url: metric.navigationURL });
};

export function WebVitals() {
  useReportWebVitals(reportWebVitals);
  return null;
}
