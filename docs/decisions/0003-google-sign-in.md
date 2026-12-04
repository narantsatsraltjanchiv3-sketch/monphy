# 0003. Google sign-in only, token kept in memory

- **Status:** Accepted
- **Date:** 2026-11-30

## Context
MonPhy needs to know who a student is (to save favourites across devices and to tie the key to one
person). Building our own accounts means storing passwords, password resets and email verification.
Students need a Google account anyway to get a Gemini key.

## Decision
Use **Google Identity Services**. Google gives the app a signed **ID token**. The app:
- keeps the token **in memory only** (not in localStorage), and stores only a small profile (name, email, photo);
- silently refreshes the token after a page reload;
- sends the token to MonPhy's API, where a Lambda **authorizer** checks the signature with Google's public
  keys, the issuer, the audience (our client id) and the expiry.

No client secret is used or needed in the app.

## Options considered
| Option | Why not chosen |
|---|---|
| Our own username/password | We would store passwords; more security work; students forget passwords |
| AWS Cognito | Extra service and setup; Google sign-in alone covers our needs |
| Facebook / other logins | Students need a Google account for Gemini anyway |

## Consequences
- ✅ No passwords stored anywhere by MonPhy.
- ✅ The same Google account links sign-in and the Gemini key.
- ❌ Students without a Google account cannot sign in (Google also has its own minimum age; younger
  children need a parent-managed account, e.g. Family Link).
