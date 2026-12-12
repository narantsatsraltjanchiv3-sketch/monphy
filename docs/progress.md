# MonPhy: progress report

_Last updated: 2026-12-13_

MonPhy is a bilingual (Mongolian and English) physics learning app for Mongolian students in grades 6–12
and first-year college. It has three parts: **physics posters by grade**, a **formula library by topic**,
and an **AI Teacher**. The AI runs as **MonPhy AI** on MonPhy's own Gemini key (10 free questions a day,
monthly Pro and Max plans), or on the student's own Gemini key if they prefer.

The work followed a 12-step build plan (the "prompts"), plus a list of extra features chosen during the
project. Each step was built, tested and checked in a real browser before the next one started.

## 1. Status at a glance

| # | Step | What it delivers | Status |
|---|---|---|---|
| 1 | Project setup | React + TypeScript + Vite app, lint, format, tests, folder layout | ✅ Done |
| 2 | Docker | One-command development and production builds (`make up`, `make prod`) | ✅ Done |
| 3 | Design system | White, calm UI with one red accent; splash screen; Mongolian/English switch | ✅ Done |
| 4 | Google sign-in | Sign in with Google; token kept in memory only | ✅ Done |
| 5 | Gemini key | Student connects their own key; stored encrypted on the device | ✅ Done |
| 6 | Images | Physics posters by grade and topic, search, zoom | ✅ Done (grades 6–9 real posters; 120 grade 6 animations) |
| 7 | Formulas | Formula library by topic, KaTeX, favourites, copy | ✅ Done |
| 8 | AI Teacher | Streaming chat, grade-aware answers, photo questions, saved history | ✅ Done |
| 9 | Law visuals | AI-drawn diagrams and animations, sandboxed for safety | ✅ Done |
| 10 | Backend | Designed for AWS (Lambda + API Gateway + DynamoDB + S3/CloudFront, SAM); now runs as one Cloudflare Worker + D1 ([decision 0018](decisions/0018-cloudflare-hosting.md)). Both versions are tested | ✅ Done (Cloudflare); AWS version kept |
| — | Extra features | Tools, dictionary, daily tip, dark mode, offline mode, vectors topic, safety page | ✅ Done |
| — | MonPhy AI and plans | AI on MonPhy's key, free 10/day, Pro 15 000₮ / Max 30 000₮ a month with a monthly AI budget (10 000₮ / 20 000₮), usage counter, Plans screen, own-key option | 🟡 Built and tested locally; payments (QPay) not yet |
| 11 | Postman tests | API test collection run with Newman, locally and on GitHub Actions | ✅ Done |
| — | Smart model choice (ML) | Logistic-regression model sends easy questions to the cheaper AI; on unseen questions it catches 100% of hard ones and is right 80.6% of the time overall ([ml-router.md](ml-router.md)); 3 models compared, explained with SHAP | ✅ Done |
| 12 | Release | Deploy, CI/CD, PWA polish, accessibility, privacy page, mobile plan | ⬜ Not started |

## 2. Timeline

| Date | Work | Commit |
|---|---|---|
| 2026-11-30 | Steps 1–2: project setup and Docker | `9bb7570` |
| 2026-11-30 | Step 3: design system and first screens | `d7da3a8` |
| 2026-11-30 | Step 4: Google sign-in | `f3a77e4` |
| 2026-11-30 | Step 5: connect the student's own Gemini key | `9fe47c5` |
| 2026-11-30 | Step 6: physics images by grade | `ead7f6a` |
| 2026-11-30 | Step 7: physics formulas by topic | `a87f26b` |
| 2026-11-30 | Step 8: AI Teacher chat | `7acb2d6` |
| 2026-11-30 | Step 9: law visuals (AI diagrams, sandboxed animations) | `db03ce7` |
| 2026-12-01 | Step 10: AWS backend code, local DynamoDB, seed scripts | `c4bf909` |
| 2026-12-01 → 02 | Real posters for grades 6, 7, 8, 9 (48 posters) | `a8d7186` |
| 2026-12-01 → 02 | Formula library rebuilt from the project's two JSON files + 153 missing formulas | `0b0c29e` |
| 2026-12-02 | Extra features: tools, dictionary, daily tip, dark mode, offline mode, vectors, safety page | `0b0c29e` |
| 2026-12-05 | MonPhy AI: server AI with plans and limits (decision 0016) | `c4bf909`, `0b0c29e` |
| 2026-12-05 | Answer styles and "make an animation" button | `46ef7cd` |
| 2026-12-05 | Step 11: Postman collection + Newman + GitHub Actions | `29dcd36` |
| 2026-12-06 | Smart model choice: easy/hard ML model (decision 0017) | `2ea0ad5` |
| 2026-12-06 | ML router v2: clear labeling rules, 1,069 questions | `8ebfd22` |
| 2026-12-09 | Tap feedback on buttons | `3caf53c` |
| 2026-12-09 | ML router: 3 models compared, SHAP explanation | `89477d7` |
| 2026-12-09 | Move hosting to Cloudflare: one Worker (app + API + streaming AI) and D1 (decision 0018) | `eed8f25` |
| 2026-12-11 | Grade 6 animations (120 short videos) in Images | `7a6c9d8` |

## 3. What the app contains today

| Area | Content |
|---|---|
| Posters | 48 real posters: grade 6 (9 topics), grade 7 (3 topics, 12 posters), grade 8 (4 topics, 14 posters), grade 9 (4 topics, 13 posters). Grades 10–12 use generated placeholders. Every poster has a title and explanation in both languages. Grade 6 also has 120 short animations. |
| Formulas | **265 formulas** in **13 topics**, 12 physical constants, an SI units table. Each formula has its variables, units and meaning in both languages. |
| Dictionary | 145 physics terms, Mongolian ⇄ English, with short definitions |
| Daily content | 30 tips and 30 short problems (grades 6–12), one per day |
| Tools | Unit converter (14 quantities), scientific calculator |
| AI Teacher | MonPhy AI (no key needed) or the student's own Gemini; knows the student's grade; accepts photos of homework; draws diagrams and animations |
| Plans | Free: 10 questions a day · Pro 15 000₮: 30 a day + 30 animations a month, AI budget 10 000₮ · Max 30 000₮: 80 a day + 100 animations a month, AI budget 20 000₮ |

## 4. Quality measures

| Measure | Result |
|---|---|
| Frontend automated tests | **774 passing** (Vitest + Testing Library, 24 test files) |
| Backend automated tests | **93 passing** (6 test files, including the Cloudflare Worker on a real SQLite database) |
| API tests (Postman + Newman) | **21 requests, 80 checks passing** on the local API (85 with a real AI question); also run on GitHub Actions |
| AI limits on a real database | Against DynamoDB Local: 11 questions at the same moment → exactly 10 answered; failed answers refunded; free budget guard stops at its cap: **8/8 checks passed** |
| Linting / type checks / formatting | All clean (oxlint, TypeScript strict, Prettier) |
| Formula rendering | All 249 formulas checked in real Chrome in both languages (498 pages): all render, none too wide for a phone; the 16 new vector formulas pass the same KaTeX test in the test suite |
| Security test of AI animations | A deliberately malicious animation was run in Chrome: reading storage, the key, cookies, network requests, pop-ups were **all blocked; 0 requests reached the network** |
| Offline test | 2026-12-13, headless Chrome, production build with the web server stopped after the first visit: all 24 poster topic pages of grades 6–9 load every image, formulas render in Mongolian and English, the calculator works (12×3+4 = 40). Posters are precached at install (80 files, ≈6.3 MB); animation videos are not precached yet |
| Mobile layout | Every screen checked at phone width (390 px), light and dark mode |
| Code size | About 11 700 lines of app code (103 files), 2 500 lines of tests, 700 lines of backend code |

## 5. What is left

| Task | Why it is not done yet | What is needed |
|---|---|---|
| Put it online (Cloudflare) | The school AWS account blocks the needed services (decision 0018), so MonPhy moved to Cloudflare | Follow `docs/cloudflare-setup.md`: MonPhy's Gemini key as a Worker secret, then `npm run cf:deploy`. AWS stays possible with `docs/aws-setup.md` |
| Payments for plans | Needs a registered business and a QPay merchant account | QPay invoice + webhook; until then plans are given by hand (`npm run plan`) |
| Terms of use, privacy policy, parent consent | Needed before selling plans to under-18 students | Part of step 12 |
| Release (step 12) | Depends on the deploy | CI/CD, Lighthouse check, privacy page, mobile plan |
| Posters for grades 10–12 | Waiting for the poster files | Same process as grades 6–9 (`docs/adding-images.md`) |
| Teacher review of content | Some Mongolian terms and formula details need an expert check | Lists in `docs/formula-review.md` and below |
| Gemini age rule | Google's Gemini API terms may require users to be 18+ | Check the current terms; see decision 0001 |

### Content that a physics teacher should review
- Formula issues found in the source JSON files (listed in `docs/formula-review.md`).
- A few dictionary terms: "Буцлалт / Буцалт", "Хайлахын хувийн дулаан", "Уур үүсэхийн хувийн дулаан",
  "Термоцөмийн урвал", "Дулааны цацаргалт", "Амперын / Амперийн".
- Mistakes printed on some posters (for example, grade 9 poster 4.3 shows a spoon as a mirror, which is
  reflection, not refraction; poster 4.4 says "Сэдэвчилсэн дүрс" instead of "хуурмаг дүрс").

## 6. Related documents
- [Architecture](architecture.md): how the parts fit together
- [Decision records](decisions/README.md): why each important choice was made
- [Defense Q&A](defense-qa.md): likely questions and short answers
- Guides: [Cloudflare setup](cloudflare-setup.md), [AWS setup](aws-setup.md), [Google setup](google-setup.md), [Adding images](adding-images.md),
  [Adding animations](adding-animations.md), [Formula review](formula-review.md), [Visuals security](visuals-security.md), [ML router](ml-router.md)
