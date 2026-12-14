var aiCrawlerTokens = JSON.parse('${tokens}');
var userAgentHeader = request.headers['user-agent'];
var userAgent = userAgentHeader ? userAgentHeader.value.toLowerCase() : '';
if (request.uri !== '/robots.txt') {
  for (var crawlerIndex = 0; crawlerIndex < aiCrawlerTokens.length; crawlerIndex++) {
    if (userAgent.includes(aiCrawlerTokens[crawlerIndex])) {
      return {
        statusCode: 403,
        statusDescription: 'Forbidden',
        headers: {
          'cache-control': { value: 'no-store' },
          'x-robots-tag': { value: 'noindex, nofollow' }
        }
      };
    }
  }
}
