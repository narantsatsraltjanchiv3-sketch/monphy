# Decision records

Each file explains one important choice: the problem, what was decided, the options that were
rejected, and the consequences (good and bad). This format is called an
*Architecture Decision Record* (ADR).

| # | Decision | Status |
|---|---|---|
| [0001](0001-student-brings-own-gemini-key.md) | Each student uses their own Gemini API key | Partly replaced by 0016 (now an option) |
| [0002](0002-key-stays-on-device.md) | The student's own Gemini key stays encrypted on the device, never on our server | Accepted (for the own-key option) |
| [0003](0003-google-sign-in.md) | Google sign-in only, token kept in memory | Accepted |
| [0004](0004-web-app-pwa-first.md) | Build a web app (PWA) first, wrap for mobile later | Accepted |
| [0005](0005-react-typescript-vite.md) | React + TypeScript + Vite + Tailwind | Accepted |
| [0006](0006-bilingual-mongolian-default.md) | Two languages, Mongolian by default | Accepted |
| [0007](0007-katex-for-formulas.md) | KaTeX for formulas | Accepted |
| [0008](0008-serverless-aws.md) | Serverless AWS backend (Lambda, DynamoDB, S3, CloudFront, SAM) | Accepted, not yet deployed |
| [0009](0009-built-in-content-fallback.md) | Content is built into the app; the API is optional | Accepted |
| [0010](0010-sandbox-ai-visuals.md) | AI-generated diagrams and animations are sandboxed | Accepted |
| [0011](0011-docker-development.md) | Docker for the development environment | Accepted |
| [0012](0012-formula-library-generated-from-json.md) | The formula library is generated from JSON files | Accepted |
| [0013](0013-offline-and-dark-mode.md) | Offline mode and dark mode | Accepted |
| [0014](0014-no-quiz-no-ads.md) | No quiz feature, no advertising | Accepted |
| [0015](0015-testing-strategy.md) | Testing strategy | Accepted |
| [0016](0016-monphy-ai-plans.md) | MonPhy AI: our own paid key, 10 free questions a day, monthly Pro/Max plans | Accepted |
| [0017](0017-smart-model-choice.md) | Smart model choice: an ML model sends easy questions to the cheaper AI | Accepted |
| [0018](0018-cloudflare-hosting.md) | Host on Cloudflare (Workers + D1) instead of AWS | Accepted |
