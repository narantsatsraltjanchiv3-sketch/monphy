# 0002. The Gemini key stays encrypted on the device, never on our server

- **Status:** Accepted
- **Date:** 2026-11-30

> **Update 2026-12-05:** this applies to the student's **own** key (an option since
> [0016](0016-monphy-ai-plans.md)). MonPhy's own key lives in AWS SSM Parameter Store, never in the app.

## Context
The Gemini key is like a password: anyone who has it can use the student's quota. If MonPhy stored keys
on a server, a single breach would leak every student's key.

## Decision
- The key is stored **only in the student's browser**, encrypted with **AES-GCM 256**.
- The encryption key ("device key") is created with the Web Crypto API as **non-extractable**: JavaScript
  can use it but can never read it out. It lives in IndexedDB.
- The stored record is tied to the signed-in Google user id; another student on the same device cannot use it.
- Signing out deletes the key and the chat history from the device.
- The key is sent in the `x-goog-api-key` **header**, never in a URL (URLs end up in logs and history).
- The backend actively **rejects** any request body that contains something that looks like a Google API
  key (`AIza…`), so it cannot be stored even by mistake.

## Options considered
| Option | Why not chosen |
|---|---|
| Store keys in our database | One breach leaks all keys; we become responsible for securing them |
| Plain `localStorage` | Any script or browser extension bug exposes the key in plain text |
| Ask for the key every time | Annoying; students would stop using the AI Teacher |

## Consequences
- ✅ A server breach cannot leak any key, because there are none on the server.
- ❌ A student on a new phone must paste the key again. (A later plan, Prompt 15, describes an optional
  PIN-encrypted backup that the server could hold but not open.)
- ❌ Encryption on the device protects against casual access, not against malware on the device itself.
