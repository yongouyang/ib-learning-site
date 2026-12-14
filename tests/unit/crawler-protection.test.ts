import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';
import robots from '@/app/robots';
import {
  AI_CRAWLER_ROBOTS_TOKENS,
  AI_CRAWLER_USER_AGENT_TOKENS,
  isAiCrawlerUserAgent,
} from '@/lib/ai-crawlers';

const siteTf = readFileSync(path.join(process.cwd(), 'terraform/modules/site/main.tf'), 'utf8');
const productionTf = readFileSync(path.join(process.cwd(), 'terraform/envs/prod/main.tf'), 'utf8');
const ciWorkflow = readFileSync(path.join(process.cwd(), '.github/workflows/ci.yml'), 'utf8');
const edgeSnippet = readFileSync(path.join(process.cwd(), 'terraform/modules/site/ai-crawler-block.js'), 'utf8');

function edgeRequest(userAgent?: string, uri = '/') {
  const snippet = edgeSnippet.replace('${tokens}', JSON.stringify(AI_CRAWLER_USER_AGENT_TOKENS));
  const code = `(function run() { var request = ${JSON.stringify({
    uri,
    headers: userAgent ? { 'user-agent': { value: userAgent } } : {},
  })}; ${snippet} return request; })()`;
  return vm.runInNewContext(code) as { statusCode?: number };
}

describe('AI crawler policy', () => {
  it('uses the shared list in robots.txt and keeps search/link-preview bots out of it', () => {
    const rules = robots().rules;
    expect(Array.isArray(rules)).toBe(true);
    if (!Array.isArray(rules)) return;
    const blocked = rules.find((rule) => rule.disallow === '/');
    expect(blocked?.userAgent).toEqual(AI_CRAWLER_ROBOTS_TOKENS);
    for (const allowed of ['Googlebot', 'bingbot', 'Applebot', 'facebookexternalhit']) {
      expect(AI_CRAWLER_ROBOTS_TOKENS).not.toContain(allowed);
    }
    for (const required of ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'meta-externalagent', 'meta-webindexer']) {
      expect(AI_CRAWLER_ROBOTS_TOKENS).toContain(required);
    }
  });

  it('matches crawler user agents case-insensitively without matching ordinary browsers', () => {
    for (const token of AI_CRAWLER_USER_AGENT_TOKENS) {
      expect(isAiCrawlerUserAgent(`Mozilla/5.0 (compatible; ${token.toUpperCase()}/1.1)`)).toBe(true);
    }
    for (const allowed of ['Mozilla/5.0 AppleWebKit/537.36 Chrome/143.0.0.0', 'Googlebot/2.1', 'Applebot/0.1', 'facebookexternalhit/1.1', 'meta-externalads/1.1']) {
      expect(isAiCrawlerUserAgent(allowed)).toBe(false);
    }
  });

  it('returns 403 at the edge for every enforceable token but leaves robots.txt readable', () => {
    for (const token of AI_CRAWLER_USER_AGENT_TOKENS) {
      expect(edgeRequest(`Mozilla/5.0 (compatible; ${token}/1.1)`).statusCode).toBe(403);
      expect(edgeRequest(`Mozilla/5.0 (compatible; ${token}/1.1)`, '/robots.txt').statusCode).toBeUndefined();
    }
    expect(edgeRequest().statusCode).toBeUndefined();
    expect(edgeRequest('Googlebot/2.1').statusCode).toBeUndefined();
    expect(edgeRequest('facebookexternalhit/1.1').statusCode).toBeUndefined();
  });
});

describe('CloudFront crawler wiring and access logs', () => {
  it('embeds the blocker in existing viewer-request functions and covers all content behaviors', () => {
    expect(siteTf.match(/\$\{local\.ai_crawler_block\}/g)).toHaveLength(4);
    expect(siteTf.match(/function_arn = aws_cloudfront_function\.ai_crawler_block\.arn/g)).toHaveLength(3);
    expect(siteTf).toContain('src/lib/ai-crawlers.json');
  });

  it('checks blocking and log delivery configuration in both deploy smoke suites', () => {
    expect(ciWorkflow.match(/meta-webindexer\/1\.1' "\$SITE_URL\/"/g)).toHaveLength(2);
    expect(ciWorkflow.match(/aws logs describe-deliveries --region us-east-1/g)).toHaveLength(2);
  });

  it('uses standard logging v2 because legacy S3 logging does not support ap-east-1', () => {
    expect(siteTf).toContain('resource "aws_cloudwatch_log_delivery_source" "cloudfront"');
    expect(siteTf).toContain('resource "aws_cloudwatch_log_delivery_destination" "s3"');
    expect(siteTf).toContain('resource "aws_cloudwatch_log_delivery" "cloudfront_s3"');
    expect(siteTf).toContain('log_type     = "ACCESS_LOGS"');
    expect(siteTf).toContain('output_format = "w3c"');
    expect(siteTf).not.toContain('logging_config');
    expect(siteTf).not.toContain('log-delivery-write');
    expect(productionTf.match(/aws\.us_east_1 = aws\.us_east_1/g)).toHaveLength(2);
  });

  it('delivers cookie-free access logs to private encrypted 30-day storage', () => {
    expect(siteTf).toContain('resource "aws_s3_bucket" "logs"');
    expect(siteTf).toContain('prefix = "AWSLogs/"');
    expect(siteTf).toContain('days = 30');
    expect(siteTf).toContain('sse_algorithm = "AES256"');
    expect(siteTf).toContain('resource "aws_s3_bucket_public_access_block" "logs"');
    expect(siteTf).toContain('identifiers = ["delivery.logs.amazonaws.com"]');
    expect(siteTf).toContain('actions   = ["s3:PutObject"]');
    expect(siteTf).not.toContain('"cs(Cookie)"');
  });
});
