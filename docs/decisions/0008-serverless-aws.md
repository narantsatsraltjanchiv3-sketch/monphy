# 0008. Serverless AWS backend

- **Status:** Accepted. Built and tested locally; not yet deployed.
- **Date:** 2026-12-01

## Context
The backend has a small job: serve the poster and formula catalogue and save each student's favourites.
Traffic will be uneven (busy before exams, quiet in holidays). A student project needs near-zero cost
when nobody is using it.

## Decision
| Part | Choice | Why |
|---|---|---|
| API | API Gateway **HTTP API** + **Lambda** (Node.js 22, TypeScript) | Pay only per request; no server to patch |
| Database | **DynamoDB**, on-demand billing | Pay per request; no idle cost |
| Files | **S3** (private) + **CloudFront** with Origin Access Control | Fast HTTPS delivery in Asia; bucket not public |
| Auth | Lambda **authorizer** that verifies Google ID tokens | No extra identity service |
| Infrastructure | **AWS SAM** template (`infra/template.yaml`) | The whole backend is code; one command deploys it; validated with cfn-lint and `sam validate` |
| Region | **ap-northeast-2 (Seoul)** | Close to Mongolia |
| Limits | Throttling 20 req/s (burst 50), log retention, budget alert | Protects against cost spikes |

Local development uses **DynamoDB Local** and a small local server, so the backend can be developed and
tested for free without an AWS account.

## Options considered
| Option | Why not chosen |
|---|---|
| A rented server (EC2 / VPS) with a database | Costs money even when idle; needs patching and backups |
| Firebase | Fine choice too, but AWS was required by the project plan and gives transferable cloud skills |

## Consequences
- ✅ Expected cost for a school-sized user base is very low (mostly within AWS free tiers).
- ✅ Scales automatically before exams.
- ❌ More moving parts than a single server; mitigated by infrastructure as code and local emulation.
- ❌ Not deployed yet: needs the owner's AWS account (steps in `docs/aws-setup.md`).
