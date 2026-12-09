# 0018. Host on Cloudflare (Workers + D1) instead of AWS

- **Status:** Accepted. Changes where [0008](0008-serverless-aws.md) runs; the AWS design is kept.
- **Date:** 2026-12-09

## Context
The backend was designed for AWS (SAM: Lambda, API Gateway, DynamoDB, S3, CloudFront, SSM). The only AWS
account available belongs to a school AWS Organization. Its service control policy (SCP) denies the services
MonPhy needs. An explicit deny from the organization overrides every permission inside the account,
AdministratorAccess included, so it can't be fixed from that account.

## Decision
Run MonPhy on Cloudflare: one Worker serves the built app (static assets), the API under `/api` and MonPhy AI
(streaming), with data in D1 (SQLite). Setup: [cloudflare-setup.md](../cloudflare-setup.md).

The business logic is shared, not copied. Storage sits behind a small interface (`store/usageStore.ts`, DynamoDB or
D1), the API answers come from shared functions (`content/views.ts`), and the AWS-only parts (DynamoDB, SSM)
load only in the AWS entry points. So the Worker bundle has no AWS SDK, and the AWS version still works.

## Consequences
- Works now, free to start (Workers free plan), no school permission needed.
- App and API share one address: no CORS in production, simpler sign-in setup.
- Counting stays atomic: one SQL statement adds 1 only while under the limit, like DynamoDB's conditional update.
- Image files ship with the app instead of S3 + CloudFront.
- Free plan CPU limit (10 ms per request) is the main risk for MonPhy AI; Workers Paid is $5 a month if needed.
- Two deploy targets to keep working: the tests cover both (AWS handlers with mocked DynamoDB, the Worker on SQLite).
