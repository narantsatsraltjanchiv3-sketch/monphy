# Google sign-in setup (OAuth Client ID)

MonPhy uses **Sign in with Google** to know who the student is. You need one free
**OAuth Client ID** from Google Cloud. It takes about 10 minutes.

> The Client ID is not secret (it is visible in the browser), but keep it in `frontend/.env`
> anyway so each environment can use its own. You do **not** need a client secret.

## 1. Create a Google Cloud project
1. Open <https://console.cloud.google.com/> and sign in with the Google account that will own MonPhy.
2. Top bar → project picker → **New project**.
3. Name: `MonPhy` → **Create**. Make sure the new project is selected in the top bar.

## 2. Set up the consent screen (Google Auth Platform)
1. Left menu → **APIs & Services** → **OAuth consent screen** (also shown as **Google Auth Platform**).
2. Click **Get started**.
3. **App information:** App name `MonPhy`, user support email = your email.
4. **Audience:** choose **External**.
5. **Contact information:** your email.
6. Agree to the policy → **Create**.
7. Go to **Audience** → while testing, the app is in **Testing** mode. Under **Test users** click
   **Add users** and add every Google account you will test with (yours, a friend's).
   Only these accounts can sign in until you publish the app.
8. **Data access** (scopes): you don't need to add anything. Sign in with Google only uses
   `openid`, `email` and `profile`, which are allowed by default.

## 3. Create the OAuth Client ID
1. Left menu → **Clients** (or **APIs & Services → Credentials → Create credentials → OAuth client ID**).
2. **Create client**.
3. **Application type:** `Web application`.
4. **Name:** `MonPhy web (local)`.
5. **Authorized JavaScript origins** → **Add URI**, add all three:
   - `http://localhost`
   - `http://localhost:5173`  ← dev server (`make up` / `npm run dev`)
   - `http://localhost:8080`  ← production preview (`make prod`)
6. **Authorized redirect URIs:** leave empty (MonPhy uses the popup flow).
7. **Create**. Copy the **Client ID**. It looks like
   `123456789012-abc123def456.apps.googleusercontent.com`.
   Ignore the client secret; MonPhy does not use it.

## 4. Put the Client ID in MonPhy
1. Open `frontend/.env` (create it by copying `.env.example` if it doesn't exist).
2. Set:
   ```
   VITE_GOOGLE_CLIENT_ID=123456789012-abc123def456.apps.googleusercontent.com
   ```
3. Restart the app so it reads the new value:
   ```sh
   make restart        # Docker
   # or: Ctrl+C, then npm run dev
   ```
4. Open <http://localhost:5173>. The **Continue with Google** button should appear.

`frontend/.env` is in `.gitignore`, so it is never committed.

## 5. Later: production
When MonPhy has a real domain (Prompt 12), add `https://your-domain` to **Authorized JavaScript
origins**, and on the **Audience** page click **Publish app** so any Google account can sign in.

## Troubleshooting
| Message | Fix |
|---|---|
| "Google sign-in is not set up yet" in MonPhy | `VITE_GOOGLE_CLIENT_ID` is empty. Do step 4, then restart. |
| Google popup: **Error 400: origin_mismatch** / "not a valid origin" | The exact address in the browser bar (including the port) is missing from step 3.5. Changes can take ~5 minutes. |
| Google popup: **Error 403: access_denied** / "has not completed the Google verification process" | Your account is not in **Test users** (step 2.7). |
| Google popup: **invalid_client** | The Client ID was copied wrong. Copy it again. |
| Button never appears, "Could not reach Google" | No internet, or a browser ad blocker is blocking `accounts.google.com`. |
| Popup closes and nothing happens | Allow pop-ups for localhost, and turn off "Block third-party sign-in" for this site. |

## What MonPhy stores
- **In memory only (gone when you close the tab):** the Google ID token. Used later to call the MonPhy API.
- **In localStorage:** name, email, profile photo URL and Google user ID. Nothing else.
- **Never:** passwords, Google access tokens or the client secret.
