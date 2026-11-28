# Auth API module (docs/architecture-evolution-plan.md §6): Lambda + Function URL
# for the email-OTP accounts feature. The function is a thin adapter around
# src/lib/auth/http-handler.ts — same contract as the Next routes. Env vars it
# consumes (src/lib/auth/deps.ts): AUTH_STORAGE/AUTH_EMAIL select the real
# (dynamodb/ses) wiring, AUTH_USERS_TABLE/AUTH_SESSIONS_TABLE/AUTH_OTP_TABLE/
# AUTH_PROGRESS_TABLE name the tables, AUTH_SES_REGION + SES_FROM_ADDRESS the
# email sender. Phase D5 (docs/leaderboard-plan.md §7): LEADERBOARD_TABLE
# enables leaderboard row erasure (opt-out + account deletion — Query on the
# user-index GSI + DeleteItem grant below). Deploys fine unconfigured
# (AUTH_STORAGE/AUTH_EMAIL default to
# the dummies), but production always sets the real wiring via merge in envs/prod.

variable "name_prefix" {
  type    = string
  default = "iblearn"
}

variable "zip_path" {
  description = "Path to the bundled Lambda zip (npm run build:lambda)."
  type        = string
}

variable "environment" {
  description = "Lambda env vars: AUTH_STORAGE / AUTH_EMAIL / AUTH_USERS_TABLE / AUTH_SESSIONS_TABLE / AUTH_OTP_TABLE / AUTH_PROGRESS_TABLE / AUTH_SES_REGION / SES_FROM_ADDRESS (see src/lib/auth/deps.ts). Empty = dummy wiring."
  type        = map(string)
  default     = {}
  sensitive   = true
}

variable "cors_allow_origins" {
  description = "Function URL CORS origins (the CloudFront site URLs; requests are same-origin via the /api/auth/* behavior, so this is belt-and-braces)."
  type        = list(string)
}

variable "users_table_arn" {
  description = "DynamoDB ARN of the users table (octav-users)."
  type        = string
}

variable "sessions_table_arn" {
  description = "DynamoDB ARN of the sessions table (octav-sessions)."
  type        = string
}

variable "otp_codes_table_arn" {
  description = "DynamoDB ARN of the OTP codes table (octav-otp-codes)."
  type        = string
}

variable "progress_table_arn" {
  description = "DynamoDB ARN of the progress table (octav-progress)."
  type        = string
}

variable "rate_limits_table_arn" {
  description = "DynamoDB ARN of the rate-limits table (octav-rate-limits) — the durable per-email request-otp counter (docs/architecture-evolution-plan.md §2.5). No GSI, so only the bare ARN is granted."
  type        = string
}

variable "learning_journey_events_table_arn" {
  description = "DynamoDB ARN of the opted-in learning journey events table for export and erasure."
  type        = string
}

variable "leaderboard_table_arn" {
  description = "DynamoDB ARN of the leaderboard table (octav-leaderboard) — D5 opt-out erasure + account-deletion erasure (docs/leaderboard-plan.md §6/§7: Query the user-index GSI, DeleteItem per row; one grant, two callers)."
  type        = string
}

variable "ses_from_address" {
  description = "Verified FROM address (e.g. noreply@octavlearning.com) — the ses:FromAddress condition value the Lambda's ses:SendEmail is restricted to."
  type        = string
}

variable "reserved_concurrent_executions" {
  description = "Reserved concurrency for the auth Lambda (brute-force/cost cap; set to 10 in terraform/envs/prod on 2026-09-18). Default null = unmanaged (shares the account pool — fine now that the ap-east-1 concurrent-executions quota (L-B99A9384) was raised 10 → 1000 in Sep 2026, which removed the reason this was forced to stay null). A non-null value both CAPS this function and GUARANTEES it that capacity, so set one only to isolate blast radius deliberately."
  type        = number
  default     = null
}

variable "alert_topic_arn" {
  description = "Existing operations SNS topic for journey-erasure failures. Empty leaves the CloudWatch alarm without notifications."
  type        = string
  default     = ""
}

data "aws_caller_identity" "current" {}
# Declared for symmetry with other modules; not currently referenced.
data "aws_region" "current" {}

# --- IAM ----------------------------------------------------------------------

# Trust policy: only the Lambda service may assume the execution role.
data "aws_iam_policy_document" "lambda_assume" {
  statement {
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

# Execution role — what the function's code is allowed to do at runtime.
resource "aws_iam_role" "auth" {
  name               = "${var.name_prefix}-auth-lambda"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume.json
}

# AWS-managed basic policy: CloudWatch Logs write access only.
resource "aws_iam_role_policy_attachment" "auth_basic" {
  role       = aws_iam_role.auth.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

# Least-privilege data policy: the four accounts-feature tables (Get/Put/
# Update/Delete/Query — no scans or table-level ops) plus SendEmail restricted
# to the verified FROM address (resource "*" — SES sandbox authorizes against
# the recipient identity ARN too; see the statement comment). Query targets
# GSI1 (getUserByEmail on users,
# listSessionsByUser on sessions), and DynamoDB authorizes index queries
# against <table-arn>/index/<name>, so every table also grants its /index/*
# ARN (all four for symmetry — otp-codes/progress have no GSI). The
# rate-limits table has no GSI, so only its bare ARN is granted. Inline so
# there is no standalone policy ARN to manage or leak into other roles.
data "aws_iam_policy_document" "auth" {
  statement {
    actions = [
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:UpdateItem",
      "dynamodb:DeleteItem",
      "dynamodb:Query",
    ]
    resources = [
      var.users_table_arn,
      "${var.users_table_arn}/index/*",
      var.sessions_table_arn,
      "${var.sessions_table_arn}/index/*",
      var.otp_codes_table_arn,
      "${var.otp_codes_table_arn}/index/*",
      var.progress_table_arn,
      "${var.progress_table_arn}/index/*",
      var.rate_limits_table_arn,
    ]
  }

  # Learning journey export and erasure: strongly consistent per-user Query,
  # then bounded BatchWriteItem deletes. Ingest writes live on analytics Lambda.
  statement {
    actions = [
      "dynamodb:Query",
      "dynamodb:BatchWriteItem",
    ]
    resources = [
      var.learning_journey_events_table_arn,
    ]
  }

  # leaderboard — Phase D erasure (docs/leaderboard-plan.md §6/§7), one grant
  # pair for both callers: account deletion and the D5 opt-out both run
  # deleteEntriesByUser — a paginated Query on the user-index GSI, then
  # DeleteItem per matching row on the table. This Lambda never reads boards
  # (the leaderboard Lambda's job) and never writes XP (the progress Lambda's
  # job), so no table-level Query/GetItem/UpdateItem.
  statement {
    actions = [
      "dynamodb:Query",
    ]
    resources = [
      "${var.leaderboard_table_arn}/index/*",
    ]
  }

  statement {
    actions = [
      "dynamodb:DeleteItem",
    ]
    resources = [
      var.leaderboard_table_arn,
    ]
  }

  statement {
    actions   = ["ses:SendEmail"]
    resources = ["*"]
    # Resource "*" is required: in SES sandbox mode, SendEmail authorization is
    # evaluated against the RECIPIENT identity ARN as well as the sender's, so
    # scoping resources to the domain identity ARN made every sandbox send fail
    # with AccessDenied (2026-08-19 incident). The FromAddress condition keeps
    # the policy least-privilege on the sender side — the role can only send
    # from the verified noreply address.
    condition {
      test     = "StringEquals"
      variable = "ses:FromAddress"
      values   = [var.ses_from_address]
    }
  }
}

resource "aws_iam_role_policy" "auth" {
  name   = "auth"
  role   = aws_iam_role.auth.name
  policy = data.aws_iam_policy_document.auth.json
}

# --- Logs ---------------------------------------------------------------------

# Created explicitly (rather than letting Lambda auto-create it) so the
# retention is capped — 14 days of logs, then they expire.
resource "aws_cloudwatch_log_group" "auth" {
  name              = "/aws/lambda/${var.name_prefix}-auth"
  retention_in_days = 14
}

# --- Lambda -------------------------------------------------------------------

resource "aws_lambda_function" "auth" {
  function_name = "${var.name_prefix}-auth"
  role          = aws_iam_role.auth.arn
  # nodejs24.x (available since 2025-11) — requires AWS provider ~> 6.0;
  # provider 5.x's runtime enum ended at nodejs22.x.
  runtime       = "nodejs24.x"
  architectures = ["arm64"]
  handler       = "index.handler"
  memory_size   = 256
  timeout       = 10
  # Caps concurrent instances so a runaway OTP-bomb wave can't multiply the
  # in-memory per-IP line (docs/architecture-evolution-plan.md §2.5).
  # null by default — see the variable's description (account quota is 10).
  reserved_concurrent_executions = var.reserved_concurrent_executions
  filename                       = var.zip_path
  # Hash of the zip: Terraform only pushes new code when the bundle changes.
  source_code_hash = filebase64sha256(var.zip_path)

  # Accounts-feature wiring (storage + email sender config).
  environment {
    variables = var.environment
  }

  # Ensure the role can write logs, the data/SES policy is attached, and the
  # log group exists before the first invocation.
  depends_on = [
    aws_iam_role_policy_attachment.auth_basic,
    aws_iam_role_policy.auth,
    aws_cloudwatch_log_group.auth,
  ]
}

# --- Function URL (no API Gateway — one endpoint, plan §6) --------------------

# Public HTTPS endpoint for the function. Fronted by CloudFront's /api/auth/*
# behavior in production, so direct hits are possible but not the normal path.
resource "aws_lambda_function_url" "auth" {
  function_name      = aws_lambda_function.auth.function_name
  authorization_type = "NONE"

  cors {
    allow_origins = var.cors_allow_origins
    allow_methods = ["GET", "POST"]
    allow_headers = ["content-type"]
  }
}

# NONE auth needs explicit public invoke permissions — since 2026 BOTH
# actions are required (urls-auth docs): InvokeFunctionUrl plus
# InvokeFunction with the InvokedViaFunctionUrl condition. The pinned provider
# 6.x CAN express the second statement natively (invoked_via_function_url is
# in aws_lambda_permission's schema — verified against the 6.58.0 provider
# schema, round 3; aws_lambda_function_url with NONE auth auto-adds the
# statement on creation), but the CLI provisioner is retained deliberately:
# it matches the deployed state and its remove-then-add is idempotent.
# TRACKED MIGRATION (docs/PROGRESS.md "Next"): switch to the native attribute
# — existing out-of-band statements need state surgery first. statement-id is
# per-function; add-permission alone would fail with ResourceConflictException
# on an existing statement.
resource "aws_lambda_permission" "function_url" {
  action                 = "lambda:InvokeFunctionUrl"
  function_name          = aws_lambda_function.auth.function_name
  principal              = "*"
  function_url_auth_type = "NONE"
}

resource "terraform_data" "function_url_invoke_permission" {
  # `triggers_replace` (NOT `input`) on last_modified: changing `input` is an
  # in-place update and create-time local-exec provisioners NEVER run on
  # in-place updates, so a Lambda recreated under the same name would lose the
  # InvokedViaFunctionUrl statement and 403 the Function URL. triggers_replace
  # REPLACES this resource whenever the function changes, forcing the
  # provisioner to re-run; the remove-then-add keeps every re-run idempotent.
  triggers_replace = aws_lambda_function.auth.last_modified

  provisioner "local-exec" {
    command = <<-EOT
      aws lambda remove-permission \
        --function-name ${aws_lambda_function.auth.function_name} \
        --statement-id AllowInvokeViaFunctionUrl >/dev/null 2>&1 || true
      aws lambda add-permission \
        --function-name ${aws_lambda_function.auth.function_name} \
        --statement-id AllowInvokeViaFunctionUrl \
        --action lambda:InvokeFunction \
        --principal "*" \
        --invoked-via-function-url
    EOT
  }
}

resource "aws_cloudwatch_log_metric_filter" "journey_erasure_failures" {
  name           = "${var.name_prefix}-journey-erasure-failures"
  log_group_name = aws_cloudwatch_log_group.auth.name
  pattern        = "\"learning journey erasure failed\""

  metric_transformation {
    namespace = "Octav/LearningJourney"
    name      = "ErasureFailures"
    value     = "1"
  }
}

resource "aws_cloudwatch_metric_alarm" "journey_erasure_failures" {
  alarm_name          = "${var.name_prefix}-journey-erasure-failures"
  alarm_description   = "Journey opt-out or account erasure failed. The account is opted out; retry erasure and check /aws/lambda/${var.name_prefix}-auth."
  namespace           = "Octav/LearningJourney"
  metric_name         = "ErasureFailures"
  statistic           = "Sum"
  period              = 300
  evaluation_periods  = 1
  threshold           = 1
  comparison_operator = "GreaterThanOrEqualToThreshold"
  treat_missing_data  = "notBreaching"
  alarm_actions       = var.alert_topic_arn == "" ? [] : [var.alert_topic_arn]
}

output "function_url" {
  value = aws_lambda_function_url.auth.function_url
}

# CloudFront origin domain for the /api/auth/* behavior (no scheme, no
# trailing /).
output "function_url_domain" {
  value = trimsuffix(replace(aws_lambda_function_url.auth.function_url, "https://", ""), "/")
}

output "function_name" {
  value = aws_lambda_function.auth.function_name
}
