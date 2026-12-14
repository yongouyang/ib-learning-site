import type { MetadataRoute } from 'next';
import { AI_CRAWLER_ROBOTS_TOKENS } from '@/lib/ai-crawlers';
import { SITE } from '@/lib/seo/site';

// Static by nature; force-static lets `output: 'export'` emit it (unchanged from today).
export const dynamic = 'force-static';

// Google and Bing stay open. Applebot and facebookexternalhit also stay open
// for Apple search and link previews; their AI-training counterparts do not.

/** Non-pages. Disallow here; page-shaped surfaces use meta robots (see plan §4.2). */
const NEVER_CRAWLED = [
  '/api/',            // auth/progress/analytics/feedback/leaderboard/contact Lambdas + _health probes
  '/admin/',          // analytics + dynamodb consoles
  '/offline',         // SW offline shell
  '/_next/',          // hashed bundles + RSC payloads
  '/progress',
  '/account',
  '/login',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: NEVER_CRAWLED },
      { userAgent: AI_CRAWLER_ROBOTS_TOKENS, disallow: '/' },
    ],
    // Single entry point; the index lists the curriculum-split children.
    sitemap: `${SITE.origin}/sitemap/index.xml`,
    host: SITE.origin,
  };
}
