# MonPhy: architecture

> **Hosting now:** MonPhy runs on **Cloudflare**: one Worker serves the app, the API (`/api/...`) and MonPhy AI,
> and D1 (SQLite) replaces DynamoDB ([decision 0018](decisions/0018-cloudflare-hosting.md),
> [cloudflare-setup.md](cloudflare-setup.md)). The diagram below shows the AWS design, which is kept and still works;
> the app, the security rules and the data split are the same on both.

## 1. The big picture

```mermaid
flowchart LR
  subgraph Device["Student's phone or computer (browser / installed PWA)"]
    App["MonPhy app<br/>React + TypeScript"]
    Store[("On-device storage<br/>chat history · favourites · saved posters<br/>(own Gemini key, if used: encrypted)")]
    App <--> Store
  end
  Google["Google sign-in<br/>(Google Identity Services)"]
  Gemini["Google Gemini API"]
  subgraph AWS["AWS (ap-northeast-2, Seoul)"]
    CF["CloudFront + S3<br/>app files and posters"]
    API["API Gateway (HTTP API)<br/>+ Google-token authorizer"]
    L["Lambda functions<br/>images · formulas · progress · usage"]
    AI["MonPhy AI Lambda<br/>(streaming function URL)"]
    SSM[("SSM Parameter Store<br/>MonPhy's Gemini key")]
    DB[("DynamoDB<br/>Images · Formulas · Progress · Usage")]
    API --> L --> DB
    AI --> DB
    AI --> SSM
  end
  App -- "1 sign in" --> Google
  App -- "2 load app and posters" --> CF
  App -- "3 content + progress<br/>(Google ID token)" --> API
  App -- "4a AI Teacher (default)<br/>(Google ID token)" --> AI
  AI -- "MonPhy's key" --> Gemini
  App -. "4b AI Teacher (option)<br/>(student's own key)" .-> Gemini
```

There are two AI paths (decision 0016):
- **4a, MonPhy AI (default):** the app sends the question to the MonPhy AI function. It checks the
  Google token, takes one question from the student's plan (atomic counter in DynamoDB), builds the
  instructions itself, calls Gemini with **MonPhy's key** from Parameter Store and streams the answer back.
  Questions and answers are not stored or logged; only token counts are logged for cost.
- **4b, own key (option):** the request goes **directly from the device to Google** with the student's own
  key. MonPhy's servers are not on this path and set no limits.

## 2. Parts

| Part | Technology | Job |
|---|---|---|
| App (frontend) | React 19, TypeScript, Vite, Tailwind CSS, react-router | All screens; works as a website and as an installable app (PWA) |
| Languages | react-i18next | Mongolian (default) and English; every text in `src/i18n/mn.json` and `en.json` |
| Maths | KaTeX | Fast, offline rendering of formulas |
| Sign-in | Google Identity Services | Gives a signed Google **ID token** that proves who the student is |
| AI | Gemini API: `gemini-3.5-flash-lite` for the free plan; `gemini-3.8-flash` (newest Flash, better Mongolian) for Pro/Max questions (monthly share) and all animations | AI Teacher answers, photo questions, diagrams, animations |
| MonPhy AI | Lambda function URL with response streaming | Checks the token and the plan, calls Gemini with MonPhy's key, streams the answer |
| API | AWS API Gateway (HTTP API) + Lambda (Node.js 22) | `GET /images`, `GET /formulas`, `GET/PUT /progress`, `GET /usage` |
| Database | DynamoDB (on-demand) | Image and formula catalogue; each student's favourites, progress, plan and question counts |
| Secrets | SSM Parameter Store (SecureString) | MonPhy's Gemini key, readable only by the AI function |
| Files | S3 + CloudFront (Origin Access Control) | The app and the poster images, served over HTTPS from a private bucket |
| Infrastructure as code | AWS SAM (`infra/template.yaml`) | The whole backend is created by one command |
| Development | Docker / docker-compose, DynamoDB Local | Same environment on every computer; the backend runs locally for free |

## 3. Data: what lives where

| Data | Where | Who can read it |
|---|---|---|
| MonPhy's Gemini key | AWS SSM Parameter Store, encrypted | Only the MonPhy AI function |
| Student's own Gemini key (option) | The student's device only, **encrypted** (AES-GCM, non-extractable device key in IndexedDB) | Only the app on that device, only for that Google user |
| Questions and photos sent to MonPhy AI | Passed through to Gemini, **not stored, not logged** | Nobody after the answer |
| Plan and question counts | DynamoDB `Usage` table (daily counters delete themselves after 3 days) | The student (Plans screen) and MonPhy |
| AI Teacher chats | The student's device (IndexedDB), per user | Only that student on that device; deleted on sign-out |
| Google ID token | Memory only (never saved to disk) | Sent to MonPhy's API to prove identity |
| Profile (name, email, photo) | Device (localStorage) | Shown in the app |
| Favourites, last opened item | Device + DynamoDB `Progress` table | The student, on any of their devices |
| Posters, formulas, dictionary | Built into the app, and in S3/DynamoDB | Everyone (public learning content) |

## 4. Content works even without the server

Every content screen asks the API first and **falls back to the data built into the app** if the API is not
set, slow (over 1.5 s for a token), or failing (then it uses built-in data for 60 s before trying again).
So the app works:
- before AWS is deployed,
- offline (the app and fonts are cached by a service worker; posters can be saved from Settings),
- when the API has a problem.

## 5. Security layers

| Risk | Protection |
|---|---|
| Someone steals a student's own Gemini key from MonPhy | MonPhy never receives it; the backend also **rejects** any request containing something that looks like a Google API key |
| MonPhy's own key leaks | Kept in Parameter Store, read only by the AI function, never sent to the app or logged |
| Someone uses MonPhy's key as a free chatbot | Only `chat` / `diagram` / `animation` requests; the server builds the instructions; unknown fields refused |
| One student or a flood of students costs too much | Per-student daily/monthly limits (atomic), a daily cap on all free questions, size and token limits |
| Another person on the same device uses the key | The stored key is tied to the Google user id and deleted on sign-out |
| A fake user calls the API | Lambda authorizer checks the Google ID token signature (Google's public keys), issuer, audience and expiry |
| AI writes harmful code (diagrams/animations) | SVG cleaned with DOMPurify and shown only as an `<img>`; animations run in a sandboxed iframe with no same-origin access and a strict Content-Security-Policy (see `visuals-security.md`) |
| Too many requests / cost spikes | API throttling (20 req/s, burst 50); DynamoDB on-demand; AWS budget alert |
| Bad input to the API | Strict validation: unknown fields rejected, sizes limited |
| Secrets in the code | `.env` files are git-ignored; no keys in the repository |

## 6. Folder layout

```
monphy/
├─ frontend/            the app
│  ├─ src/screens/      one file per screen (images, formulas, tools, teacher, settings…)
│  ├─ src/components/   shared UI pieces
│  ├─ src/content/      posters, formulas (generated), dictionary, daily tips, SI units
│  ├─ src/lib/          Gemini client, key storage, API client, theme, offline
│  ├─ src/teacher/      AI Teacher logic (prompt, chat storage)
│  ├─ src/visuals/      AI diagrams and animations + their safety code
│  ├─ src/tools/        calculator engine, unit conversion, dictionary search
│  └─ scripts/          formula library generator (Python)
├─ backend/             Lambda handlers, validation, seed scripts, local server
├─ infra/template.yaml  AWS SAM template
├─ docs/                these documents and guides
└─ docker-compose.yml   local environment
```
