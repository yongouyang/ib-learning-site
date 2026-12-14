export const PAGE_PERFORMANCE_METRICS = ['TTFB', 'FCP', 'LCP', 'CLS', 'INP'] as const;
export const PAGE_PERFORMANCE_NAVIGATION_TYPES = [
  'navigate',
  'reload',
  'prerender',
  'back-forward',
  'back-forward-cache',
  'restore',
  'soft-navigation',
] as const;

export type PagePerformanceMetric = (typeof PAGE_PERFORMANCE_METRICS)[number];

export const TTFB_TIMING_FIELDS = [
  'redirectCount',
  'workerStartMs',
  'fetchStartMs',
  'dnsMs',
  'connectMs',
  'tlsMs',
  'requestMs',
  'responseMs',
  'transferSizeBytes',
] as const;

export type TtfbTimingField = (typeof TTFB_TIMING_FIELDS)[number];
export type NavigationTiming = Record<TtfbTimingField, number>;

export interface PagePerformanceEvent {
  name: string;
  props: Record<string, unknown>;
  urlPath?: string;
  test?: boolean;
  crawler?: boolean;
}

export interface PagePerformanceStats {
  count: number;
  p50: number;
  p75: number;
  p95: number;
  good: number;
  needsImprovement: number;
  poor: number;
}

type MetricStats = Partial<Record<PagePerformanceMetric, PagePerformanceStats>>;

export interface TimingStats {
  count: number;
  p50: number;
  p75: number;
  p95: number;
}

type TtfbTimingStats = Partial<Record<TtfbTimingField, TimingStats>>;

export interface PagePerformanceReport {
  samples: number;
  testEventsExcluded: number;
  crawlerEventsExcluded: number;
  includesTest: boolean;
  units: Record<PagePerformanceMetric, 'ms' | 'score'>;
  byMetric: MetricStats;
  byNavigation: Record<string, MetricStats>;
  byPath: Record<string, MetricStats>;
  ttfbTiming: {
    overall: TtfbTimingStats;
    byNavigation: Record<string, TtfbTimingStats>;
  };
}

interface Sample {
  metric: PagePerformanceMetric;
  value: number;
  rating: string;
  navigationType: string;
  path: string | null;
  navigationTiming?: NavigationTiming;
}

function percentile(values: number[], fraction: number): number {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.max(0, Math.ceil(sorted.length * fraction) - 1)];
}

function rounded(metric: PagePerformanceMetric, value: number): number {
  return metric === 'CLS' ? Math.round(value * 1000) / 1000 : Math.round(value);
}

function summarise(samples: Sample[]): PagePerformanceStats | undefined {
  if (samples.length === 0) return undefined;
  const metric = samples[0].metric;
  const values = samples.map((sample) => sample.value);
  return {
    count: samples.length,
    p50: rounded(metric, percentile(values, 0.5)),
    p75: rounded(metric, percentile(values, 0.75)),
    p95: rounded(metric, percentile(values, 0.95)),
    good: samples.filter((sample) => sample.rating === 'good').length,
    needsImprovement: samples.filter((sample) => sample.rating === 'needs-improvement').length,
    poor: samples.filter((sample) => sample.rating === 'poor').length,
  };
}

function addMetric(target: MetricStats, samples: Sample[]): void {
  for (const metric of PAGE_PERFORMANCE_METRICS) {
    const stats = summarise(samples.filter((sample) => sample.metric === metric));
    if (stats) target[metric] = stats;
  }
}

function addTiming(target: TtfbTimingStats, samples: Sample[]): void {
  for (const field of TTFB_TIMING_FIELDS) {
    const values = samples
      .map((sample) => sample.navigationTiming?.[field])
      .filter((value): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0);
    if (values.length === 0) continue;
    target[field] = {
      count: values.length,
      p50: Math.round(percentile(values, 0.5)),
      p75: Math.round(percentile(values, 0.75)),
      p95: Math.round(percentile(values, 0.95)),
    };
  }
}

function timingFrom(props: Record<string, unknown>): NavigationTiming | undefined {
  const timing = props.navigationTiming;
  if (!timing || typeof timing !== 'object') return undefined;
  const values = timing as Record<string, unknown>;
  if (!TTFB_TIMING_FIELDS.every((field) => typeof values[field] === 'number' && Number.isFinite(values[field]) && values[field] >= 0)) {
    return undefined;
  }
  return Object.fromEntries(TTFB_TIMING_FIELDS.map((field) => [field, values[field]])) as NavigationTiming;
}

export function buildPerformanceReport(events: PagePerformanceEvent[], pathLimit = 20, includeTest = false): PagePerformanceReport {
  const performanceEvents = events.filter((event) => event.name === 'page_performance');
  const nonCrawlerEvents = performanceEvents.filter((event) => event.crawler !== true);
  const includedEvents = includeTest ? nonCrawlerEvents : nonCrawlerEvents.filter((event) => event.test !== true);
  const samples: Sample[] = [];
  for (const event of includedEvents) {
    if (event.name !== 'page_performance') continue;
    const { metric, value, rating, navigationType } = event.props;
    if (
      !PAGE_PERFORMANCE_METRICS.includes(metric as PagePerformanceMetric) ||
      typeof value !== 'number' ||
      !Number.isFinite(value) ||
      value < 0 ||
      typeof rating !== 'string' ||
      typeof navigationType !== 'string'
    ) continue;
    samples.push({
      metric: metric as PagePerformanceMetric,
      value,
      rating,
      navigationType,
      path: typeof event.urlPath === 'string' ? event.urlPath : null,
      navigationTiming: timingFrom(event.props),
    });
  }

  const report: PagePerformanceReport = {
    samples: samples.length,
    testEventsExcluded: includeTest ? 0 : nonCrawlerEvents.length - includedEvents.length,
    crawlerEventsExcluded: performanceEvents.length - nonCrawlerEvents.length,
    includesTest: includeTest,
    units: { TTFB: 'ms', FCP: 'ms', LCP: 'ms', CLS: 'score', INP: 'ms' },
    byMetric: {},
    byNavigation: {},
    byPath: {},
    ttfbTiming: { overall: {}, byNavigation: {} },
  };
  addMetric(report.byMetric, samples);
  const ttfbSamples = samples.filter((sample) => sample.metric === 'TTFB');
  addTiming(report.ttfbTiming.overall, ttfbSamples);

  const navigations = [...new Set(samples.map((sample) => sample.navigationType))].sort();
  for (const navigation of navigations) {
    const target: MetricStats = {};
    addMetric(target, samples.filter((sample) => sample.navigationType === navigation));
    report.byNavigation[navigation] = target;
    const timingTarget: TtfbTimingStats = {};
    addTiming(timingTarget, ttfbSamples.filter((sample) => sample.navigationType === navigation));
    if (Object.keys(timingTarget).length > 0) report.ttfbTiming.byNavigation[navigation] = timingTarget;
  }

  const paths = [...new Set(samples.map((sample) => sample.path).filter((path): path is string => path !== null))]
    .sort((a, b) => {
      const aLcp = summarise(samples.filter((sample) => sample.path === a && sample.metric === 'LCP'))?.p75 ?? -1;
      const bLcp = summarise(samples.filter((sample) => sample.path === b && sample.metric === 'LCP'))?.p75 ?? -1;
      return bLcp - aLcp || a.localeCompare(b);
    })
    .slice(0, pathLimit);
  for (const path of paths) {
    const target: MetricStats = {};
    addMetric(target, samples.filter((sample) => sample.path === path));
    report.byPath[path] = target;
  }
  return report;
}
