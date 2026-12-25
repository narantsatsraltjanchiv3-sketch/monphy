# Defense: likely questions and short answers

Short answers for the project defense. Each one links to the document with the details.

## The idea

**What problem does MonPhy solve?**
Mongolian students have few physics resources in their own language, and most AI tools answer in English
without knowing the Mongolian curriculum. MonPhy puts posters by grade, a bilingual formula library, a
dictionary and an AI teacher that knows the student's grade into one free app.

**Who is it for?**
Students in grades 6–12 and first-year college, on phones first.

**What is new compared with existing apps?**
- Fully bilingual, with Mongolian as the default and Mongolian units and notation.
- Content follows the Mongolian school grades.
- The AI Teacher works right after sign-in (10 free questions a day), with monthly plans for more.
- It works offline.

## AI and cost

**Who pays for the AI?**
MonPhy pays Google for MonPhy AI. Free students get 10 questions a month on a cheap model (about $0.003 a
question). Pro (15 000₮) and Max (30 000₮) are monthly plans with more questions and animations. Each has a
monthly AI budget (10 000₮ and 20 000₮ of Gemini cost), so even the heaviest user costs less than their plan, and a daily cap protects the free budget. Students can
also use their own Gemini key without limits. → [ADR 0016](decisions/0016-monphy-ai-plans.md)

**Why did you change from "each student brings a key"?**
Creating a key was too hard for most teenagers, and Google's terms may require key owners to be 18+.
Now MonPhy, as the adult business, owns the key. The old way stays as an option.
→ [ADR 0016](decisions/0016-monphy-ai-plans.md), [ADR 0001](decisions/0001-student-brings-own-gemini-key.md)

**How do you stop students from using more than their plan?**
The server counts every question in DynamoDB with one atomic update: "add 1 only if under the limit".
We tested 11 requests at the same moment: exactly 10 were answered. If Gemini fails, the question is given
back. → [ADR 0016](decisions/0016-monphy-ai-plans.md)

**Where is MonPhy's Gemini key? Could someone steal it?**
In AWS Parameter Store, encrypted, readable only by the AI function. It never goes to the app and is
never logged. The app can only ask for a physics answer, a diagram or an animation, and the server
writes the instructions itself, so the key can't be used as a free general chatbot.

**Isn't it risky to handle students' own API keys?**
MonPhy never receives them. An own key is stored encrypted on the device (AES-GCM with a non-extractable
device key), tied to the Google user, and deleted on sign-out. The server even rejects anything that looks
like a key. → [ADR 0002](decisions/0002-key-stays-on-device.md)

**What if the AI gives a wrong answer?**
- The system prompt limits answers to the student's grade.
- Answers show the formula, the steps and the units, so the student can check them.
- The safety page tells students to check important answers with their textbook or teacher.
- The formula library and posters give trusted reference material next to the chat.

**Gemini's terms say users must be 18+. Your users are children.**
With MonPhy AI, MonPhy (an adult business) owns the key and accepts Google's terms, not each child. For
the own-key option, the app tells under-18 students that a parent should create and manage the key. Before
selling plans we still need terms of use, a privacy policy and parent consent for payments.
→ [ADR 0016](decisions/0016-monphy-ai-plans.md)

**Do you store the students' questions?**
No. Questions and photos pass through the server to Gemini and are not stored or logged; only the number
of questions and the token counts are kept. Chats are saved only on the student's device.

**The AI writes code for animations. Isn't that dangerous?**
Yes, so it is sandboxed:
- Diagrams are cleaned and shown only as images.
- Animations run in an isolated iframe with no network access and no access to the app's data.
- A deliberately malicious animation was tested in Chrome, and nothing got out.

→ [ADR 0010](decisions/0010-sandbox-ai-visuals.md), [visuals-security.md](visuals-security.md)

## Technology

**Why a web app and not a native app?**
One code base works on Android, iPhone and computers. Updates reach students immediately, and the app
installs as a PWA. A native wrapper (Capacitor) is planned. → [ADR 0004](decisions/0004-web-app-pwa-first.md)

**Why AWS serverless?**
- MonPhy pays only per request, so the cost is near zero when nobody is using it.
- There is no server to maintain.
- It scales automatically before exams.
- The whole backend is defined as code in one template.

→ [ADR 0008](decisions/0008-serverless-aws.md)

**Why Cloudflare and not AWS in the end?**
The only AWS account available belongs to the school, and the school's AWS rules block the services MonPhy
needs; nobody inside that account can override them. So MonPhy runs as one Cloudflare Worker with a D1
database. The business logic is shared, so the AWS version still works and is still tested.
→ [ADR 0018](decisions/0018-cloudflare-hosting.md), [cloudflare-setup.md](cloudflare-setup.md)

**What happens if the server is down or the internet is slow?**
The app keeps working. All content is built into the app, so it falls back to that data. The app and
saved posters also work fully offline.
→ [ADR 0009](decisions/0009-built-in-content-fallback.md), [ADR 0013](decisions/0013-offline-and-dark-mode.md)

**How do you sign users in? Do you store passwords?**
No passwords are stored. Sign-in uses Google. The ID token stays in memory, and the backend verifies it
with Google's public keys. → [ADR 0003](decisions/0003-google-sign-in.md)

**What personal data do you keep?**
The server keeps favourite formulas, the last opened item, the plan and the question counts. Chats stay
on the device; an own key stays encrypted on the device. → [architecture.md §3](architecture.md#3-data-what-lives-where)

## Quality

**How do you know it works?**
- 774 frontend tests and 93 backend tests (the backend tests cover both the AWS and the Cloudflare version).
- The plan limits were tested on a real (local) DynamoDB, including 11 requests at the same moment.
- 21 Postman API requests with about 80 checks (status, schema, under 1 second, refused without sign-in),
  run with Newman locally and on every push in GitHub Actions. → [postman.md](postman.md)
- Strict type checks and linting.
- Every formula is rendered in both languages by the tests.
- Real-browser checks at phone width in light and dark mode, and offline.

→ [ADR 0015](decisions/0015-testing-strategy.md), [progress.md](progress.md)

**How correct is the physics content?**
- The formulas come from the project's own two JSON files.
- The generator stops if a translation or unit is missing.
- Problems found in the source files are listed for a physics teacher to review.
- The daily problems were checked by hand.

Teacher review is the next step. → [formula-review.md](formula-review.md)

## Limits and future work

**What are the main limitations?**
- The AI needs internet and the MonPhy server (or the student's own key).
- Payments (QPay) are not connected yet; plans are given by hand.
- AI costs are estimates until the first month of real use.
- Grades 10–12 still use placeholder posters.
- The free Cloudflare plan has a small CPU limit per request; Workers Paid ($5 a month) if MonPhy AI needs more.
- The content needs a teacher's review.

**What comes next?**
- Release: CI/CD, accessibility check and privacy page (Prompt 12).
- Mobile store apps through Capacitor.
- Later features from the plan: wallpaper, profile picture, key backup, Gemini usage screen and answer
  styles (Prompts 13–18).

→ [progress.md §5](progress.md#5-what-is-left)

**How could it make money without ads?**
The main way is the MonPhy AI plans: Pro 15 000₮ and Max 30 000₮ a month. Other options:
- school licences;
- exam-prep packs;
- printable posters;
- local payment methods (QPay, SocialPay, Monpay).

→ [ADR 0014](decisions/0014-no-quiz-no-ads.md)
