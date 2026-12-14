terraform {
  required_providers {
    aws = {
      source                = "hashicorp/aws"
      configuration_aliases = [aws.us_east_1]
    }
  }
}

# Site module (docs/aws-deployment-plan.md §4): private S3 bucket behind CloudFront
# with Origin Access Control. Cache headers are NOT set here — the deploy
# (`aws s3 sync` with cache-control splits, plan §6 step 5) writes them as S3
# object metadata and the CachingOptimized policy honors them:
#   sw.js / manifest.webmanifest → no-cache; /_next/static/* → immutable.

variable "name_prefix" {
  description = "Prefix for resource names (bucket gets the account ID appended for global uniqueness)."
  type        = string
  default     = "iblearn"
}

variable "price_class" {
  description = "CloudFront price class. 200 includes Hong Kong and other Asian edges for the target learners without South America/Oceania edge costs."
  type        = string
  default     = "PriceClass_200"
}

variable "feedback_origin_domain" {
  description = "Lambda Function URL domain for the feedback API (feedback_api module output). When set, adds the /api/* behavior; empty = API not wired."
  type        = string
  default     = ""
}

variable "auth_origin_domain" {
  description = "Lambda Function URL domain for the auth API (auth_api module output). When set, adds the /api/auth/* behavior; empty = API not wired."
  type        = string
  default     = ""
}

variable "progress_origin_domain" {
  description = "Lambda Function URL domain for the progress API (progress_api module output). When set, adds the /api/progress/* behavior; empty = API not wired."
  type        = string
  default     = ""
}

variable "analytics_origin_domain" {
  description = "Lambda Function URL domain for the analytics API (analytics_api module output). When set, adds the /api/analytics/* behavior; empty = API not wired."
  type        = string
  default     = ""
}

variable "admin_origin_domain" {
  description = "Lambda Function URL domain for the admin API (admin_api module output). When set, adds the /api/admin/* behavior; empty = API not wired."
  type        = string
  default     = ""
}

variable "leaderboard_origin_domain" {
  description = "Lambda Function URL domain for the leaderboard API (leaderboard_api module output). When set, adds the /api/leaderboard/* behavior; empty = API not wired."
  type        = string
  default     = ""
}

variable "contact_origin_domain" {
  description = "Lambda Function URL domain for the contact API (contact_api module output). When set, adds the /api/contact + /api/contact/* behaviors; empty = API not wired."
  type        = string
  default     = ""
}

variable "content_origin_domain" {
  description = "Lambda Function URL domain for the content API (content_api module output). When set, adds the /api/content/premium/* (never cached), /api/content/public/* (edge-cached) and /api/content/* behaviors; empty = content API not wired."
  type        = string
  default     = ""
}

variable "subscriptions_origin_domain" {
  description = "Lambda Function URL domain for the subscriptions API (subscriptions_api module output). When set, adds the /api/subscriptions + /api/subscriptions/* behaviors; empty = billing not wired. The EXACT path matters: Stripe's webhook POSTs the bare path, which a /*-only pattern would NOT match."
  type        = string
  default     = ""
}

variable "domain_names" {
  description = "Custom domain aliases (apex + www). Empty = cloudfront.net default cert only. First entry is the canonical host."
  type        = list(string)
  default     = []
}

variable "acm_certificate_arn" {
  description = "ACM cert ARN (must be us-east-1). Required when domain_names is non-empty; must be ISSUED before apply."
  type        = string
  default     = ""
}

variable "redirect_from_host" {
  description = "Host to 301-redirect to the first domain_names entry (e.g. www → apex). Empty = no redirect (DEV keeps today's behavior)."
  type        = string
  default     = ""
}

variable "dev_brand_rewrite" {
  description = "DEV only: the url_rewrite Function also maps the PWA manifest + head icon paths to their DEV-badged variants, so dev installs/tabs are visually distinct from prod. Replaces the old client-side head mutation in DevEnvironmentIndicator, which fought Next's head reconciliation and left duplicate <link rel=\"manifest\"> tags. Prod keeps this false (byte-identical function code)."
  type        = bool
  default     = false
}

variable "env_label" {
  description = "This distribution's environment label, stamped into the X-Octav-Env header on every /api/* request (dev|prod). It is the ONLY signal the shared Lambdas have for which environment a request came from, and it now gates money: a `prod` label is what authorises the LIVE Stripe key set (plan §6.1), while anything else resolves test. Passed EXPLICITLY per instance — it used to be derived from dev_brand_rewrite (a PWA-branding flag), which meant dropping that branding flag would silently relabel DEV as prod and let dev requests resolve live keys. Default 'prod' is the fail-safe: a caller that forgets the variable gets the stricter side, and every non-prod distribution must opt in explicitly."
  type        = string
  default     = "prod"

  validation {
    condition     = contains(["dev", "prod"], var.env_label)
    error_message = "env_label must be exactly \"dev\" or \"prod\" — the Lambda compares the header to the literal string, and a typo would silently resolve the test key set."
  }
}

# Account ID keeps the bucket name globally unique without hardcoding it.
data "aws_caller_identity" "current" {}

# --- Static site bucket (private) --------------------------------------------

# No website hosting, no public access — the bucket is a pure CloudFront
# origin; every request arrives via the distribution below.
resource "aws_s3_bucket" "site" {
  bucket = "${var.name_prefix}-site-${data.aws_caller_identity.current.account_id}"
}

# Encrypt site objects at rest with S3-managed keys.
resource "aws_s3_bucket_server_side_encryption_configuration" "site" {
  bucket = aws_s3_bucket.site.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

# Bucket stays fully private — the only reader is CloudFront, authorized by
# the bucket policy further down (not by ACLs or public settings).
resource "aws_s3_bucket_public_access_block" "site" {
  bucket                  = aws_s3_bucket.site.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# --- CloudFront access logs (30-day retention) --------------------------------

resource "aws_s3_bucket" "logs" {
  bucket = "${var.name_prefix}-site-logs-${data.aws_caller_identity.current.account_id}"
}

# Standard logging v2 supports this opt-in region through CloudWatch delivery;
# unlike legacy logging, no S3 ACLs are required.

resource "aws_s3_bucket_public_access_block" "logs" {
  bucket                  = aws_s3_bucket.logs.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "logs" {
  bucket = aws_s3_bucket.logs.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_lifecycle_configuration" "logs" {
  bucket = aws_s3_bucket.logs.id
  rule {
    id     = "expire-cloudfront-logs-after-30-days"
    status = "Enabled"
    filter {
      prefix = "AWSLogs/"
    }
    expiration {
      days = 30
    }
  }
}

data "aws_iam_policy_document" "logs" {
  statement {
    sid       = "AllowCloudWatchDeliveryAclCheck"
    actions   = ["s3:GetBucketAcl"]
    resources = [aws_s3_bucket.logs.arn]
    principals {
      type        = "Service"
      identifiers = ["delivery.logs.amazonaws.com"]
    }
    condition {
      test     = "StringEquals"
      variable = "aws:SourceAccount"
      values   = [data.aws_caller_identity.current.account_id]
    }
    condition {
      test     = "StringEquals"
      variable = "aws:SourceArn"
      values   = ["arn:aws:logs:us-east-1:${data.aws_caller_identity.current.account_id}:delivery-source:${var.name_prefix}-cloudfront-access-logs"]
    }
  }
  statement {
    sid       = "AllowCloudWatchDeliveryWrite"
    actions   = ["s3:PutObject"]
    resources = ["${aws_s3_bucket.logs.arn}/*"]
    principals {
      type        = "Service"
      identifiers = ["delivery.logs.amazonaws.com"]
    }
    condition {
      test     = "StringEquals"
      variable = "aws:SourceAccount"
      values   = [data.aws_caller_identity.current.account_id]
    }
    condition {
      test     = "StringEquals"
      variable = "aws:SourceArn"
      values   = ["arn:aws:logs:us-east-1:${data.aws_caller_identity.current.account_id}:delivery-source:${var.name_prefix}-cloudfront-access-logs"]
    }
  }
  statement {
    sid       = "DenyInsecureTransport"
    effect    = "Deny"
    actions   = ["s3:*"]
    resources = [aws_s3_bucket.logs.arn, "${aws_s3_bucket.logs.arn}/*"]
    principals {
      type        = "*"
      identifiers = ["*"]
    }
    condition {
      test     = "Bool"
      variable = "aws:SecureTransport"
      values   = ["false"]
    }
  }
}

resource "aws_s3_bucket_policy" "logs" {
  bucket = aws_s3_bucket.logs.id
  policy = data.aws_iam_policy_document.logs.json
}

resource "aws_cloudwatch_log_delivery_source" "cloudfront" {
  provider     = aws.us_east_1
  name         = "${var.name_prefix}-cloudfront-access-logs"
  resource_arn = aws_cloudfront_distribution.site.arn
  log_type     = "ACCESS_LOGS"
}

resource "aws_cloudwatch_log_delivery_destination" "s3" {
  provider      = aws.us_east_1
  name          = "${var.name_prefix}-cloudfront-access-logs-s3"
  output_format = "w3c"
  delivery_destination_configuration {
    destination_resource_arn = aws_s3_bucket.logs.arn
  }
  depends_on = [aws_s3_bucket_policy.logs]
}

resource "aws_cloudwatch_log_delivery" "cloudfront_s3" {
  provider                 = aws.us_east_1
  delivery_source_name     = aws_cloudwatch_log_delivery_source.cloudfront.name
  delivery_destination_arn = aws_cloudwatch_log_delivery_destination.s3.arn
  record_fields = [
    "date", "time", "x-edge-location", "sc-bytes", "c-ip", "cs-method",
    "cs(Host)", "cs-uri-stem", "sc-status", "cs(Referer)", "cs(User-Agent)",
    "cs-uri-query", "x-edge-result-type", "x-edge-request-id", "x-host-header",
    "cs-protocol", "cs-bytes", "time-taken", "x-forwarded-for", "ssl-protocol",
    "ssl-cipher", "x-edge-response-result-type", "cs-protocol-version", "fle-status",
    "fle-encrypted-fields", "c-port", "time-to-first-byte", "x-edge-detailed-result-type",
    "sc-content-type", "sc-content-len",
  ]
}

# --- Origin Access Control ----------------------------------------------------

# OAC is how CloudFront authenticates to S3: every origin request is signed
# with SigV4 (successor to the legacy Origin Access Identity).
resource "aws_cloudfront_origin_access_control" "site" {
  name                              = "${var.name_prefix}-site-oac"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

# Allow the CloudFront service to read objects — but only when the request
# comes from THIS distribution (SourceArn condition), so other distributions
# in any account can't use the bucket as an origin.
data "aws_iam_policy_document" "site" {
  statement {
    sid       = "AllowCloudFrontOAC"
    actions   = ["s3:GetObject"]
    resources = ["${aws_s3_bucket.site.arn}/*"]

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.site.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "site" {
  bucket = aws_s3_bucket.site.id
  policy = data.aws_iam_policy_document.site.json
}

# Shared with src/app/robots.ts and analytics ingestion. robots.txt stays
# readable so cooperative crawlers can learn the disallow; everything else 403s.
locals {
  ai_crawler_tokens = [
    for crawler in jsondecode(file("${path.module}/../../../src/lib/ai-crawlers.json")).crawlers :
    crawler.userAgentToken if crawler.userAgentToken != ""
  ]
  ai_crawler_block = templatefile("${path.module}/ai-crawler-block.js", {
    tokens = jsonencode(local.ai_crawler_tokens)
  })
}

# --- URL rewrite: extensionless URLs → page.html ------------------------------
# Next export emits `subjects/math.html`-style files (Session 1 decision,
# plan §3.4). S3 doesn't resolve extensionless URLs or index documents, so
# this Function maps /foo → /foo.html and /foo/ → /foo.html as well (the
# export has no dir/index.html pages; only the root has one).

# When redirect_from_host is set (PROD custom domain), the same Function also
# 301s that host (www) to the apex BEFORE the rewrite, preserving path and
# query string. request.querystring is an object in CloudFront Functions and
# must be serialized entry-by-entry (multiValue included).

# Runs on the viewer-request event of the default behavior, before the cache
# lookup, so the cache key already contains the rewritten .html URI.

# www → apex 301 snippet, injected into the Function code only when
# redirect_from_host is set. Empty for DEV, which keeps the emitted code
# byte-identical to the pre-cutover function (zero-diff guarantee). Kept as a
# separate local because `%{if}` directives leak their line's leading
# whitespace into the output.
#
# dev_brand is the same pattern for the DEV-badged PWA manifest/icon rewrite
# (dev_brand_rewrite variable): empty for PROD, so its function code stays
# byte-identical to the pre-dev-brand one.
locals {
  dev_brand = (
    var.dev_brand_rewrite ? <<-JS
      // DEV brand rewrite (dev_brand_rewrite): serve the DEV-badged variants
      // of the PWA manifest + head icons so an installed dev PWA and dev
      // browser tabs are visually distinct from prod. Runs before the .html
      // mapping; all mapped paths contain a dot, so they pass through it.
      var devBrandMap = {
        '/manifest.webmanifest': '/manifest-dev.webmanifest',
        '/icons/icon-favicon-app-icon.svg': '/icons/icon-favicon-app-icon-dev.svg',
        '/icons/icon-192.png': '/icons/icon-192-dev.png',
        '/icons/icon-512.png': '/icons/icon-512-dev.png',
        '/icons/icon-maskable-512.png': '/icons/icon-maskable-512-dev.png',
        '/icons/apple-touch-icon.png': '/icons/apple-touch-icon-dev.png'
      };
      if (devBrandMap[request.uri]) {
        request.uri = devBrandMap[request.uri];
      }
    JS
    : ""
  )
  www_redirect = (
    var.redirect_from_host != "" ? <<-JS
      // ${var.redirect_from_host} → apex 301 (custom domain cutover, plan §2).
      var host = request.headers.host.value;
      if (host === '${var.redirect_from_host}') {
        var qs = [];
        for (var key in request.querystring) {
          var entry = request.querystring[key];
          if (entry.multiValue) {
            for (var i = 0; i < entry.multiValue.length; i++) {
              qs.push(key + '=' + encodeURIComponent(entry.multiValue[i].value));
            }
          } else {
            qs.push(key + '=' + encodeURIComponent(entry.value));
          }
        }
        return {
          statusCode: 301,
          statusDescription: 'Moved Permanently',
          headers: { location: { value: 'https://${var.domain_names[0]}' + request.uri + (qs.length ? '?' + qs.join('&') : '') } }
        };
      }
    JS
    : ""
  )
}

# --- DEV noindex (viewer-response Function; DEV distribution only) -------------
# dev.octavlearning.com serves a full clone of the site (~800 pages) on its own bucket and
# distribution with NO indexability control, so every ranking signal is split across two
# hosts — and staging can be indexed before prod. Fixed at the edge, on the dev instance
# only, gated by the same dev_brand_rewrite flag as the PWA branding rewrite: the build
# artefact stays identical between environments (docs/seo-technical-plan.md §4.3).
#
# Deliberately an HTTP header and NOT a robots.txt Disallow: `noindex` only works if a
# crawler can FETCH the page, and the robots.txt object is shared with prod (which must keep
# advertising the sitemap). Also not a client-side head mutation — a crawler that does not
# run JS would never see it, and the 2026-08-28 duplicate-manifest incident is the precedent
# for keeping DevEnvironmentIndicator out of head management.
resource "aws_cloudfront_function" "dev_noindex" {
  count   = var.dev_brand_rewrite ? 1 : 0
  name    = "${var.name_prefix}-dev-noindex"
  runtime = "cloudfront-js-2.0"
  comment = "DEV only: X-Robots-Tag noindex,follow so the dev environment never enters the search indexes"
  publish = true

  # Header keys in the CloudFront Functions headers object are lowercase; an absent entry is
  # created by assignment, so no pre-existing x-robots-tag is required.
  code = <<-EOT
    function handler(event) {
      var response = event.response;
      response.headers['x-robots-tag'] = { value: "noindex, follow" };
      return response;
    }
  EOT
}

resource "aws_cloudfront_function" "ai_crawler_block" {
  name    = "${var.name_prefix}-ai-crawler-block"
  runtime = "cloudfront-js-2.0"
  comment = "Return 403 to identified AI training/search crawlers; robots.txt remains readable"
  publish = true

  code = <<-EOT
    function handler(event) {
      var request = event.request;
    ${local.ai_crawler_block}  return request;
    }
  EOT
}

resource "aws_cloudfront_function" "url_rewrite" {
  name    = "${var.name_prefix}-url-rewrite"
  runtime = "cloudfront-js-2.0"
  comment = "AI crawler block + extensionless URLs → .html (Next static export)"
  publish = true

  code = <<-EOT
    function handler(event) {
      var request = event.request;
    ${local.ai_crawler_block}${local.dev_brand}${local.www_redirect}  var uri = request.uri;
      if (uri !== '/' && uri.endsWith('/')) {
        // No dir/index.html in this export — map /foo/ → /foo.html.
        request.uri = uri.slice(0, -1) + '.html';
      } else if (uri === '/') {
        request.uri = '/index.html';
      } else if (!uri.includes('.')) {
        request.uri += '.html';
      }
      return request;
    }
  EOT
}

# The analytics handler derives the viewer host (dev vs prod traffic split)
# from X-Forwarded-Host, but the AllViewerExceptHostHeader origin request
# policy does NOT make CloudFront deliver the original viewer Host — verified
# on dev 2026-08-24: every analytics event was attributed to the
# *.lambda-url.* origin domain, so the split collapsed to one host. This
# viewer-request Function copies the viewer's Host into X-Forwarded-Host
# (which the policy then forwards, since it is not Host), restoring the real
# dev/prod attribution. Associated ONLY with /api/analytics/* — no other API
# handler reads the viewer host.
resource "aws_cloudfront_function" "api_host_header" {
  name    = "${var.name_prefix}-api-host-header"
  runtime = "cloudfront-js-2.0"
  comment = "Preserve the viewer Host as X-Forwarded-Host for /api/analytics/*"
  publish = true

  code = <<-EOT
    function handler(event) {
      var request = event.request;
    ${local.ai_crawler_block}  request.headers['x-forwarded-host'] = { value: request.headers.host.value };
      return request;
    }
  EOT
}

# --- Distribution -------------------------------------------------------------

# AWS managed cache policy IDs (global constants, not region-specific).
locals {
  cache_policy_caching_optimized = "658327ea-f89d-4fab-a63d-7e88639e58f6"
  cache_policy_caching_disabled  = "4135ea2d-6df8-44a3-9df3-4b5a84be39ad"
  # Origin request policy: forward everything except Host (the Function URL
  # requires its own Host header).
  origin_request_all_except_host = "b689b0a8-53d0-40ab-baf2-68738e2966ac"
  # This distribution's environment label, injected into the api_env_header
  # Function below. Set EXPLICITLY via var.env_label — see that variable for why
  # it must not be derived from a branding flag.
  env_label = var.env_label
}

# DEV/PROD environment marker for the /api/* handlers
# (docs/stripe-subscriptions-plan.md §6.8).
#
# The DEV and PROD distributions are served by the SAME Lambdas, so a handler
# cannot otherwise tell which environment a request came from — and the DEV
# allowlist gate must not be spoofable. This viewer-request Function sets
# X-Octav-Env to this distribution's label, OVERWRITING any client-supplied
# value.
#
# The overwrite is the whole point, in both directions:
#   - without it on DEV, a client sends "x-octav-env: prod" and walks straight
#     past the DEV allowlist gate;
#   - without it on PROD, a client sends "x-octav-env: dev" and every
#     non-allowlisted user gets a 403 — a trivially triggerable outage on
#     production. So BOTH distributions get this Function, not just dev.
resource "aws_cloudfront_function" "api_env_header" {
  name    = "${var.name_prefix}-api-env-header"
  runtime = "cloudfront-js-2.0"
  comment = "Set X-Octav-Env to this distribution's environment label (dev|prod), overwriting client values"
  publish = true

  code = <<-EOT
    function handler(event) {
      var request = event.request;
    ${local.ai_crawler_block}  // Unconditional assignment: creates the entry when absent and REPLACES
      // it when the client supplied one. Header keys are lowercase.
      request.headers['x-octav-env'] = { value: "${local.env_label}" };
      return request;
    }
  EOT
}

resource "aws_cloudfront_distribution" "site" {
  comment             = "${var.name_prefix} static site"
  enabled             = true
  is_ipv6_enabled     = true
  http_version        = "http2and3"
  price_class         = var.price_class
  default_root_object = "index.html"
  aliases             = var.domain_names


  # Origin 1: the private S3 bucket (static site), reached via OAC signing.
  origin {
    origin_id                = "s3-site"
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  # Origin 2 (optional): feedback Lambda Function URL (Session 3) — created
  # only once the API is wired (feedback_origin_domain non-empty).
  dynamic "origin" {
    for_each = var.feedback_origin_domain != "" ? [var.feedback_origin_domain] : []
    content {
      origin_id   = "lambda-feedback"
      domain_name = origin.value
      custom_origin_config {
        http_port              = 80
        https_port             = 443
        origin_protocol_policy = "https-only"
        origin_ssl_protocols   = ["TLSv1.2"]
      }
    }
  }

  # Origin 3 (optional): auth Lambda Function URL (Phase B) — created only
  # once the API is wired (auth_origin_domain non-empty).
  dynamic "origin" {
    for_each = var.auth_origin_domain != "" ? [var.auth_origin_domain] : []
    content {
      origin_id   = "lambda-auth"
      domain_name = origin.value
      custom_origin_config {
        http_port              = 80
        https_port             = 443
        origin_protocol_policy = "https-only"
        origin_ssl_protocols   = ["TLSv1.2"]
      }
    }
  }

  # Origin 4 (optional): progress Lambda Function URL (Phase C) — created only
  # once the API is wired (progress_origin_domain non-empty).
  dynamic "origin" {
    for_each = var.progress_origin_domain != "" ? [var.progress_origin_domain] : []
    content {
      origin_id   = "lambda-progress"
      domain_name = origin.value
      custom_origin_config {
        http_port              = 80
        https_port             = 443
        origin_protocol_policy = "https-only"
        origin_ssl_protocols   = ["TLSv1.2"]
      }
    }
  }

  # Origin 5 (optional): analytics Lambda Function URL (Phase A) — created only
  # once the API is wired (analytics_origin_domain non-empty).
  dynamic "origin" {
    for_each = var.analytics_origin_domain != "" ? [var.analytics_origin_domain] : []
    content {
      origin_id   = "lambda-analytics"
      domain_name = origin.value
      custom_origin_config {
        http_port              = 80
        https_port             = 443
        origin_protocol_policy = "https-only"
        origin_ssl_protocols   = ["TLSv1.2"]
      }
    }
  }

  # Origin 6 (optional): admin Lambda Function URL (Feature 2) — created only
  # once the API is wired (admin_origin_domain non-empty).
  dynamic "origin" {
    for_each = var.admin_origin_domain != "" ? [var.admin_origin_domain] : []
    content {
      origin_id   = "lambda-admin"
      domain_name = origin.value
      custom_origin_config {
        http_port              = 80
        https_port             = 443
        origin_protocol_policy = "https-only"
        origin_ssl_protocols   = ["TLSv1.2"]
      }
    }
  }

  # Origin 7 (optional): leaderboard Lambda Function URL (Phase D) — created
  # only once the API is wired (leaderboard_origin_domain non-empty).
  dynamic "origin" {
    for_each = var.leaderboard_origin_domain != "" ? [var.leaderboard_origin_domain] : []
    content {
      origin_id   = "lambda-leaderboard"
      domain_name = origin.value
      custom_origin_config {
        http_port              = 80
        https_port             = 443
        origin_protocol_policy = "https-only"
        origin_ssl_protocols   = ["TLSv1.2"]
      }
    }
  }

  # Origin 8 (optional): contact Lambda Function URL (Feature 3) — created
  # only once the API is wired (contact_origin_domain non-empty).
  dynamic "origin" {
    for_each = var.contact_origin_domain != "" ? [var.contact_origin_domain] : []
    content {
      origin_id   = "lambda-contact"
      domain_name = origin.value
      custom_origin_config {
        http_port              = 80
        https_port             = 443
        origin_protocol_policy = "https-only"
        origin_ssl_protocols   = ["TLSv1.2"]
      }
    }
  }

  # Origin 9 (optional): subscriptions Lambda Function URL (E4.2) — created
  # only once the API is wired (subscriptions_origin_domain non-empty).
  dynamic "origin" {
    for_each = var.subscriptions_origin_domain != "" ? [var.subscriptions_origin_domain] : []
    content {
      origin_id   = "lambda-subscriptions"
      domain_name = origin.value
      custom_origin_config {
        http_port              = 80
        https_port             = 443
        origin_protocol_policy = "https-only"
        origin_ssl_protocols   = ["TLSv1.2"]
      }
    }
  }

  # Origin 10 (optional): content Lambda Function URL (Phase 1b) — created only once the API is
  # wired (content_origin_domain non-empty).
  dynamic "origin" {
    for_each = var.content_origin_domain != "" ? [var.content_origin_domain] : []
    content {
      origin_id   = "lambda-content"
      domain_name = origin.value
      custom_origin_config {
        http_port              = 80
        https_port             = 443
        origin_protocol_policy = "https-only"
        origin_ssl_protocols   = ["TLSv1.2"]
      }
    }
  }

  # /api/content/premium/* → content Lambda, NEVER CACHED. This is the behavior that decides
  # whether paid mark schemes can leak: if a premium response ever shared the public cache policy
  # below, CloudFront would serve it to anonymous viewers from cache (plan §6.1 — the one mistake
  # that would leak paid content site-wide). Separate prefix, separate behavior, caching disabled,
  # and the handler also sets `Cache-Control: private, no-store`.
  dynamic "ordered_cache_behavior" {
    for_each = var.content_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/content/premium/*"
      target_origin_id         = "lambda-content"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.ai_crawler_block.arn
      }
    }
  }

  # /api/content/public/* → content Lambda, EDGE-CACHED. Free content only (topic questions), never
  # personalised, which is exactly why a shared cached copy is safe — and why the per-IP budget in
  # the handler runs on ORIGIN MISSES only: a cache hit never invokes the function, so the budget
  # throttles a first-seen bulk harvest without taxing normal users. The draw seed and the weak-topic
  # ids ride in the PATH (not a query string), so the cache key covers every response-varying input
  # under the managed CachingOptimized policy, which ignores query strings.
  dynamic "ordered_cache_behavior" {
    for_each = var.content_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/content/public/*"
      target_origin_id         = "lambda-content"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_optimized
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.ai_crawler_block.arn
      }
    }
  }

  # /api/content/* → content Lambda (the `_health` smoke probe and any future route), never cached.
  # Listed AFTER the two specific patterns above (CloudFront matches ordered behaviors top-down) and
  # BEFORE /api/*, or the probe would fall through to the FEEDBACK Lambda and answer
  # `{"configured":true}` — a probe that cannot fail is worse than no probe.
  dynamic "ordered_cache_behavior" {
    for_each = var.content_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/content/*"
      target_origin_id         = "lambda-content"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.ai_crawler_block.arn
      }
    }
  }

  # /api/auth/* → auth Lambda, never cached, all viewer data forwarded. This
  # more specific pattern MUST precede the /api/* behavior below — CloudFront
  # matches ordered behaviors top-down, so /api/auth/* must win over /api/*.
  dynamic "ordered_cache_behavior" {
    for_each = var.auth_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/auth/*"
      target_origin_id         = "lambda-auth"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # Bare /api/progress (exact path, no wildcard) → progress Lambda. A
  # "/api/progress/*" pattern requires the trailing slash segment, so without
  # this behavior the bare path falls through to /api/* → the FEEDBACK Lambda
  # (silently breaking GET /api/progress merge-on-login snapshots in prod/dev
  # since Phase C — surfaced by the Phase D7 smoke, 2026-08-24). Listed
  # immediately before its /* sibling; both must precede /api/*.
  dynamic "ordered_cache_behavior" {
    for_each = var.progress_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/progress"
      target_origin_id         = "lambda-progress"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # /api/progress/* → progress Lambda, never cached, all viewer data forwarded.
  # Same specificity as /api/auth/* — both are more specific than /api/* and
  # must be listed before it; their order relative to each other doesn't
  # matter (the patterns don't overlap), so progress follows auth.
  dynamic "ordered_cache_behavior" {
    for_each = var.progress_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/progress/*"
      target_origin_id         = "lambda-progress"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # /api/analytics/* → analytics Lambda, never cached, all viewer data
  # forwarded. More specific than /api/* and must be listed BEFORE it
  # (CloudFront matches ordered behaviors top-down). The api_host_header
  # viewer-request Function preserves the viewer Host as X-Forwarded-Host so
  # the analytics handler records the real dev/prod host (the managed
  # AllViewerExceptHostHeader policy alone does not deliver it).
  dynamic "ordered_cache_behavior" {
    for_each = var.analytics_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/analytics/*"
      target_origin_id         = "lambda-analytics"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      # Exactly ONE viewer-request function is allowed per cache behavior (AWS:
      # "each event type … can have only one edge function association"). This
      # behavior needs api_host_header, which preserves the viewer Host as
      # X-Forwarded-Host so analytics records the real dev/prod host — verified
      # on 2026-08-24, because the managed AllViewerExceptHostHeader origin
      # request policy alone does not deliver it. The analytics handler does NOT
      # read X-Octav-Env (only the auth/subscriptions dev gate does), so an
      # api_env_header association here was both redundant and invalid. It was
      # also harmless-looking trap: CloudFront silently keeps just one of the
      # two, so every plan re-proposed the missing one forever (a permanent
      # one-attribute diff that never converges).
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_host_header.arn
      }
    }
  }

  # Bare /api/leaderboard (exact path) → leaderboard Lambda. Same fall-through
  # bug as /api/progress: without it, the board endpoint GET /api/leaderboard
  # hits the feedback Lambda (surfaced by the Phase D7 smoke, 2026-08-24).
  dynamic "ordered_cache_behavior" {
    for_each = var.leaderboard_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/leaderboard"
      target_origin_id         = "lambda-leaderboard"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # /api/admin/* → admin Lambda, never cached, all viewer data forwarded. More
  # specific than /api/* and must be listed BEFORE it (Feature 2).
  dynamic "ordered_cache_behavior" {
    for_each = var.admin_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/admin/*"
      target_origin_id         = "lambda-admin"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # /api/leaderboard/* → leaderboard Lambda, never cached, all viewer data
  # forwarded. More specific than /api/* and must be listed BEFORE it
  # (CloudFront matches ordered behaviors top-down).
  dynamic "ordered_cache_behavior" {
    for_each = var.leaderboard_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/leaderboard/*"
      target_origin_id         = "lambda-leaderboard"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # Bare /api/contact (exact path) → contact Lambda. Same fall-through bug
  # class as /api/progress and /api/leaderboard: a "/api/contact/*" pattern
  # requires the trailing slash segment, so without this behavior the bare
  # POST /api/contact (the form's submit target) would fall through to /api/*
  # → the FEEDBACK Lambda (surfaced by the Phase D7 smoke, 2026-08-24).
  dynamic "ordered_cache_behavior" {
    for_each = var.contact_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/contact"
      target_origin_id         = "lambda-contact"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # /api/contact/* → contact Lambda, never cached, all viewer data forwarded.
  # More specific than /api/* and must be listed BEFORE it (CloudFront matches
  # ordered behaviors top-down). No api_host_header association: the contact
  # handler rate-limits per IP via x-forwarded-for — CloudFront APPENDS the
  # real viewer IP to XFF on origin requests automatically (the handler reads
  # the LAST entry, the analytics rule), so no viewer-request Function is
  # needed (unlike analytics, it never reads the viewer host).
  dynamic "ordered_cache_behavior" {
    for_each = var.contact_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/contact/*"
      target_origin_id         = "lambda-contact"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # Bare /api/subscriptions (exact path) → subscriptions Lambda. This is where
  # STRIPE POSTS ITS WEBHOOK, and a "/api/subscriptions/*" pattern requires the
  # trailing slash segment — so without this behavior every webhook delivery
  # would fall through to /api/* → the FEEDBACK Lambda (the same fall-through
  # that broke the bare /api/contact form target, Phase D7 smoke, 2026-08-24).
  # The api_env_header Function sets X-Octav-Env here too: it is what selects
  # the test vs live Stripe key set per request (plan §6.1), so a prod webhook
  # verifies against the live signing secret and a dev one against test.
  dynamic "ordered_cache_behavior" {
    for_each = var.subscriptions_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/subscriptions"
      target_origin_id         = "lambda-subscriptions"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # /api/subscriptions/* → subscriptions Lambda (checkout / portal / status /
  # _health). More specific than /api/* and must be listed BEFORE it (CloudFront
  # matches ordered behaviors top-down). No api_host_header association: billing
  # never reads the viewer host — return URLs come from the X-Octav-Env marker
  # (originForRequest), precisely because CloudFront does not forward Host here.
  dynamic "ordered_cache_behavior" {
    for_each = var.subscriptions_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/subscriptions/*"
      target_origin_id         = "lambda-subscriptions"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # /api/* → feedback Lambda, never cached, all viewer data forwarded.
  # Ordered behaviors are evaluated before the default behavior.
  dynamic "ordered_cache_behavior" {
    for_each = var.feedback_origin_domain != "" ? [1] : []
    content {
      path_pattern             = "/api/*"
      target_origin_id         = "lambda-feedback"
      viewer_protocol_policy   = "redirect-to-https"
      allowed_methods          = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
      cached_methods           = ["GET", "HEAD"]
      compress                 = true
      cache_policy_id          = local.cache_policy_caching_disabled
      origin_request_policy_id = local.origin_request_all_except_host
      function_association {
        event_type   = "viewer-request"
        function_arn = aws_cloudfront_function.api_env_header.arn
      }
    }
  }

  # Everything else → S3. CachingOptimized honors the per-object cache-control
  # metadata written by the deploy sync; the rewrite Function runs first.
  default_cache_behavior {
    target_origin_id       = "s3-site"
    viewer_protocol_policy = "redirect-to-https"
    allowed_methods        = ["GET", "HEAD", "OPTIONS"]
    cached_methods         = ["GET", "HEAD"]
    compress               = true
    cache_policy_id        = local.cache_policy_caching_optimized

    function_association {
      event_type   = "viewer-request"
      function_arn = aws_cloudfront_function.url_rewrite.arn
    }

    # DEV only: X-Robots-Tag on every page the default behavior serves. /api/* behaviors are
    # separate and deliberately untouched — they are APIs, not indexable documents.
    dynamic "function_association" {
      for_each = var.dev_brand_rewrite ? [aws_cloudfront_function.dev_noindex[0].arn] : []
      content {
        event_type   = "viewer-response"
        function_arn = function_association.value
      }
    }
  }

  # S3 returns 403 (not 404) for missing keys when listing is denied — map
  # both to the app 404 page, preserving the 404 status (plan §8).
  custom_error_response {
    error_code         = 403
    response_code      = 404
    response_page_path = "/404.html"
  }

  custom_error_response {
    error_code         = 404
    response_code      = 404
    response_page_path = "/404.html"
  }

  # No geo-blocking — serve all countries.
  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  # TLS: ACM cert (us-east-1) when a custom domain is attached, otherwise the
  # default *.cloudfront.net certificate. Two mutually exclusive dynamic
  # blocks — a single block with acm_certificate_arn = "" alongside
  # cloudfront_default_certificate = true risks a provider validation error.
  dynamic "viewer_certificate" {
    for_each = length(var.domain_names) > 0 ? [1] : []
    content {
      acm_certificate_arn      = var.acm_certificate_arn
      ssl_support_method       = "sni-only"
      minimum_protocol_version = "TLSv1.2_2021"
    }
  }
  dynamic "viewer_certificate" {
    for_each = length(var.domain_names) == 0 ? [1] : []
    content {
      cloudfront_default_certificate = true
    }
  }

}

output "bucket_name" {
  value = aws_s3_bucket.site.bucket
}

output "log_bucket_name" {
  value = aws_s3_bucket.logs.bucket
}

output "distribution_id" {
  value = aws_cloudfront_distribution.site.id
}

output "distribution_domain_name" {
  value = aws_cloudfront_distribution.site.domain_name
}

# Full public URL — used in the deploy smoke checks.
output "site_url" {
  value = "https://${aws_cloudfront_distribution.site.domain_name}"
}
