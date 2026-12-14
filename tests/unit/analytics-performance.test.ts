import { describe, expect, it } from 'vitest';
import { buildPerformanceReport, type NavigationTiming, type PagePerformanceEvent } from '@/lib/analytics/performance';

function event(metric: string, value: number, overrides: {
  path?: string;
  rating?: string;
  navigationType?: string;
  name?: string;
  test?: boolean;
  crawler?: boolean;
  navigationTiming?: NavigationTiming;
} = {}): PagePerformanceEvent {
  return {
    name: overrides.name ?? 'page_performance',
    urlPath: overrides.path ?? '/subjects/math',
    test: overrides.test,
    crawler: overrides.crawler,
    props: {
      metric,
      value,
      rating: overrides.rating ?? 'good',
      navigationType: overrides.navigationType ?? 'navigate',
      ...(overrides.navigationTiming ? { navigationTiming: overrides.navigationTiming } : {}),
    },
  };
}

function timing(requestMs: number): NavigationTiming {
  return {
    redirectCount: 0,
    workerStartMs: 0,
    fetchStartMs: 5,
    dnsMs: 10,
    connectMs: 20,
    tlsMs: 15,
    requestMs,
    responseMs: 5,
    transferSizeBytes: 1000,
  };
}

describe('page performance report', () => {
  it('computes nearest-rank percentiles and rating counts per metric', () => {
    const report = buildPerformanceReport([
      event('LCP', 100),
      event('LCP', 200),
      event('LCP', 300, { rating: 'needs-improvement' }),
      event('LCP', 400, { rating: 'poor' }),
      event('TTFB', 80),
      event('CLS', 0.12345),
    ]);

    expect(report.samples).toBe(6);
    expect(report.byMetric.LCP).toEqual({
      count: 4, p50: 200, p75: 300, p95: 400, good: 2, needsImprovement: 1, poor: 1,
    });
    expect(report.byMetric.TTFB).toMatchObject({ count: 1, p75: 80 });
    expect(report.byMetric.CLS).toMatchObject({ count: 1, p75: 0.123 });
    expect(report.units).toEqual({ TTFB: 'ms', FCP: 'ms', LCP: 'ms', CLS: 'score', INP: 'ms' });
  });

  it('separates navigation types and ranks paths by p75 LCP', () => {
    const report = buildPerformanceReport([
      event('LCP', 1800, { path: '/slow' }),
      event('LCP', 900, { path: '/fast' }),
      event('LCP', 700, { path: '/slow', navigationType: 'soft-navigation' }),
      event('FCP', 500, { path: '/fast' }),
    ]);

    expect(Object.keys(report.byPath)).toEqual(['/slow', '/fast']);
    expect(report.byPath['/slow'].LCP).toMatchObject({ count: 2, p75: 1800 });
    expect(report.byNavigation.navigate.LCP).toMatchObject({ count: 2, p75: 1800 });
    expect(report.byNavigation['soft-navigation'].LCP).toMatchObject({ count: 1, p75: 700 });
  });

  it('honours the path limit and ignores unrelated or malformed events', () => {
    const malformed = event('LCP', 10);
    malformed.props.value = 'not-a-number';
    const report = buildPerformanceReport([
      malformed,
      event('LCP', 10, { name: 'page_view' }),
      event('UNKNOWN', 10),
      event('LCP', 100, { path: '/a' }),
      event('LCP', 200, { path: '/b' }),
    ], 1);

    expect(report.samples).toBe(2);
    expect(Object.keys(report.byPath)).toEqual(['/b']);
    expect(buildPerformanceReport([])).toMatchObject({ samples: 0, byMetric: {}, byNavigation: {}, byPath: {} });
  });

  it('excludes marked automation by default and can include it explicitly', () => {
    const events = [event('LCP', 1000), event('LCP', 9000, { test: true }), event('LCP', 12000, { crawler: true })];

    expect(buildPerformanceReport(events)).toMatchObject({
      samples: 1,
      testEventsExcluded: 1,
      crawlerEventsExcluded: 1,
      includesTest: false,
      byMetric: { LCP: { count: 1, p75: 1000 } },
    });
    expect(buildPerformanceReport(events, 20, true)).toMatchObject({
      samples: 2,
      testEventsExcluded: 0,
      crawlerEventsExcluded: 1,
      includesTest: true,
      byMetric: { LCP: { count: 2, p75: 9000 } },
    });
  });

  it('summarises TTFB phases overall and by navigation type', () => {
    const report = buildPerformanceReport([
      event('TTFB', 450, { navigationTiming: timing(300) }),
      event('TTFB', 650, { navigationTiming: timing(500) }),
      event('TTFB', 80, { navigationType: 'reload', navigationTiming: timing(20) }),
      event('LCP', 900),
    ]);

    expect(report.ttfbTiming.overall.requestMs).toEqual({ count: 3, p50: 300, p75: 500, p95: 500 });
    expect(report.ttfbTiming.overall.dnsMs).toMatchObject({ count: 3, p75: 10 });
    expect(report.ttfbTiming.byNavigation.navigate.requestMs).toMatchObject({ count: 2, p50: 300, p75: 500 });
    expect(report.ttfbTiming.byNavigation.reload.requestMs).toMatchObject({ count: 1, p50: 20 });
  });

  it('keeps legacy raw events in overall totals without inventing a path bucket', () => {
    const legacy = event('TTFB', 500);
    delete legacy.urlPath;
    const report = buildPerformanceReport([legacy]);

    expect(report.samples).toBe(1);
    expect(report.byMetric.TTFB).toMatchObject({ count: 1, p75: 500 });
    expect(report.byPath).toEqual({});
  });
});
