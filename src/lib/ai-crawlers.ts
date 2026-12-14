import config from './ai-crawlers.json';

export const AI_CRAWLER_ROBOTS_TOKENS = config.crawlers.map((crawler) => crawler.token);
export const AI_CRAWLER_USER_AGENT_TOKENS = config.crawlers
  .map((crawler) => crawler.userAgentToken)
  .filter((token) => token.length > 0);

export function isAiCrawlerUserAgent(userAgent: string): boolean {
  const normalized = userAgent.toLowerCase();
  return AI_CRAWLER_USER_AGENT_TOKENS.some((token) => normalized.includes(token));
}
