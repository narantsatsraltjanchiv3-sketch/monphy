# AWS setup and deploy (MonPhy backend)

What you will create: a private **S3** bucket for images behind **CloudFront**, four **DynamoDB**
tables (Images, Formulas, Progress, Usage), five **Lambda** functions behind an **API Gateway HTTP API**
that only accepts students signed in with Google, and the **MonPhy AI** function (its own streaming URL)
that answers with MonPhy's paid Gemini key. All defined in `infra/template.yaml` (AWS SAM).

- MonPhy's own Gemini key lives in **SSM Parameter Store** (encrypted). It is never in the app or in git.
- A student's **own** Gemini key (the option in Settings) never comes to the backend.
- Questions and answers are never stored or logged; only how many were asked (see decision 0016).

> **Never paste AWS keys, passwords or secret keys into chat, code or `.env` files that you commit.**
> The AWS CLI keeps them in `~/.aws/` on your computer.

---

## 0. Try it locally first (free, no AWS account)
```sh
make backend                 # DynamoDB Local + local API on http://localhost:3001, loads all content
```
Then in `frontend/.env` set `VITE_API_BASE_URL=http://localhost:3001`, run `make restart`, open
http://localhost:5173 and sign in. Images, formulas and your favorites now come from the local API.
Remove the line (empty value) to go back to built-in data. `make backend-down` stops it.

**MonPhy AI locally:** copy `backend/.env.example` to `backend/.env` and type your Gemini key after
`GEMINI_API_KEY=` yourself (the file is git-ignored and only the local API container reads it). Then
`docker compose --profile backend up -d --force-recreate api`. With `VITE_API_BASE_URL` set, the AI Teacher
uses `http://localhost:3001/ai` and counts questions in DynamoDB Local.
Give yourself a plan to test Pro/Max: `cd backend && npm run plan -- --user <your id> --plan pro`
(your id is on the Plans screen).

---

## 1. Create the AWS account safely
1. Go to <https://aws.amazon.com> → **Create an AWS account**. Use an email only for this (for example a
   new Gmail). Choose the **Free** plan if offered (new accounts get free credits).
2. Sign in as the **root user** → top-right menu → **Security credentials** →
   **Assign MFA device** → use an authenticator app (Google Authenticator, Authy). **Do this now.**
3. Pick one region and always use it: **Asia Pacific (Seoul) `ap-northeast-2`** is close to Mongolia.
   (Tokyo `ap-northeast-1` is also fine.) Switch to it in the top-right region menu.

## 2. Billing alert (so you are never surprised)
1. Search **Billing and Cost Management** → **Budgets** → **Create budget**.
2. Choose the template **Monthly cost budget**, amount **5 USD**, your email → **Create**.
3. Also create a **Zero spend budget** (template) to get an email if anything at all is charged.

Expected AWS cost for a school pilot: **≈ 0–2 USD/month** (Lambda, DynamoDB on-demand and CloudFront are
mostly within free tiers at small scale). The **Gemini** bill comes from Google separately: about
$0.003 per free question (see decision 0016), capped by the daily budget guard.

## 3. Create an IAM user for deploying (don't use root for daily work)
1. Search **IAM** → **Users** → **Create user** → name `monphy-admin`.
2. Tick **Provide user access to the AWS Management Console** → **I want to create an IAM user** →
   set a password.
3. **Permissions** → **Attach policies directly** → `AdministratorAccess` → **Create user**.
   (Needed to create the stack. Keep this user for yourself only.)
4. Open the user → **Security credentials** → **Assign MFA device** (again).
5. **Create access key** → use case **Command Line Interface (CLI)** → copy the **Access key ID** and
   **Secret access key** into the next step only. Do not save them in files or send them to anyone.

## 4. Install the tools (macOS)
1. **AWS CLI v2:** download and run <https://awscli.amazonaws.com/AWSCLIV2.pkg>.
2. **AWS SAM CLI:** download and run the macOS installer for your Mac from
   <https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html>
   (Apple Silicon = `arm64`).
3. Check in a new terminal:
   ```sh
   aws --version
   sam --version
   ```

## 5. Configure the AWS CLI
```sh
aws configure
# AWS Access Key ID:     (paste from step 3.5)
# AWS Secret Access Key: (paste from step 3.5)
# Default region name:   ap-northeast-2
# Default output format: json
aws sts get-caller-identity     # should show your account and user/monphy-admin
```

## 6. Store MonPhy's Gemini key in Parameter Store (once)
Use the **paid** Google AI Studio key for MonPhy (a new one; never a key that was ever pasted in a chat).
1. AWS console (region **Seoul**) → search **Systems Manager** → **Parameter Store** → **Create parameter**.
2. Name: `/monphy/dev/gemini-api-key` · Tier: **Standard** (free) · Type: **SecureString** ·
   KMS key: `alias/aws/ssm` (default) · Value: paste the key → **Create parameter**.
3. To change the key later: open the parameter → **Edit** → new value. The AI function picks it up within
   10 minutes; nothing needs to be redeployed.

Also set a **spending cap** in Google AI Studio / Google Cloud Billing for that key's project, as a
second safety net next to the AWS budget.

## 7. Deploy
```sh
cd infra
sam build
sam deploy --guided
```
Answer the questions:

| Question | Answer |
|---|---|
| Stack Name | `monphy-dev` |
| AWS Region | `ap-northeast-2` |
| Parameter Stage | `dev` |
| Parameter GoogleClientId | your Client ID (same as `VITE_GOOGLE_CLIENT_ID`) |
| Parameter AllowedOrigins | `http://localhost:5173,http://localhost:8080` (add your domain later) |
| Parameter GeminiKeyParam | `/monphy/dev/gemini-api-key` (the name from step 6, not the key!) |
| Parameter AiStandardModel | `gemini-3.5-flash-lite` (Enter = default: free plan) |
| Parameter AiBestModel | `gemini-3.8-flash` (Enter = default: Pro/Max and animations) |
| Parameter GlobalFreeDailyLimit | `20` with a free Gemini key · `3000` with a paid key (all free-plan questions per day, together) |
| Confirm changes before deploy | `Y` |
| Allow SAM CLI IAM role creation | `Y` |
| Disable rollback | `N` |
| Save arguments to configuration file | `Y` (next time just run `sam deploy`) |

The first deploy takes **5–10 minutes** (CloudFront is slow to create). At the end SAM prints the
**Outputs**: `ApiUrl`, `AiUrl`, `ImagesCdnUrl`, `ImagesBucketName`, table names. You can see them again with:
```sh
aws cloudformation describe-stacks --stack-name monphy-dev --query "Stacks[0].Outputs" --output table
```

## 8. Load the content into AWS
```sh
cd backend
IMAGES_BUCKET=<ImagesBucketName> IMAGES_TABLE=monphy-images-dev FORMULAS_TABLE=monphy-formulas-dev npm run seed:aws
```
This uploads the real posters (grades 6–9) and the placeholder images (grades 10–12) to S3, and writes all
image topics and posters (95 rows) and all formula topics and formulas (278 rows, 265 formulas) to
DynamoDB. Run it again any time content changes (it overwrites).

## 9. Point the app at AWS
In `frontend/.env`:
```
VITE_API_BASE_URL=<ApiUrl>        # e.g. https://abc123.execute-api.ap-northeast-2.amazonaws.com
VITE_AI_URL=<AiUrl>               # e.g. https://xyz.lambda-url.ap-northeast-2.on.aws/
```
Run `make restart`, open http://localhost:5173, sign in. Check: images load from `…cloudfront.net`
(right-click an image → Open in new tab), favorites follow you to another browser, and the AI Teacher
shows "10/10 асуулт" and answers without a key.

## 10. Give a student a plan (until QPay is connected)
The student opens **Plans** and sends you their ID. Then:
```sh
cd backend
USAGE_TABLE=monphy-usage-dev npm run plan -- --aws --user <ID> --plan pro --months 1 --note "paid 5$ 2026-12-05"
```
`--plan free` takes it back. The plan ends by itself after the months you gave.

## Everyday commands
```sh
cd infra && sam build && sam deploy     # deploy changes
sam logs --stack-name monphy-dev --tail # live logs (no tokens, keys, questions or answers are logged)
sam logs --stack-name monphy-dev --name AiFunction --tail   # AI token counts per answer (for cost)
sam delete --stack-name monphy-dev      # remove everything (the Progress table is kept on purpose)
```

## Troubleshooting
| Symptom | Fix |
|---|---|
| App still shows built-in data | `VITE_API_BASE_URL` empty or app not restarted; or you're not signed in (the API needs your Google token) |
| `401` from the API | No token sent: sign out and in again |
| `403` from the API | Token rejected: `GoogleClientId` in the stack must equal `VITE_GOOGLE_CLIENT_ID` exactly |
| Browser console: CORS error | Your page's address (e.g. `http://localhost:5173`) is missing from `AllowedOrigins`; redeploy with it |
| `sam build` fails about esbuild | Run `npm install` in `backend/` first |
| Images 403 from CloudFront | Seed not run yet, or wait ~5 minutes after the first deploy |
| AI Teacher: "MonPhy AI is very busy" for everyone | Today's free budget guard is full (`GlobalFreeDailyLimit`), or Google's quota for the key: check the AI logs |
| AI answers fail with `503` | The parameter from step 6 is missing or its name differs from `GeminiKeyParam` |
| AI function URL returns `403 Forbidden` to every request | New AWS rule for public function URLs: in the Lambda console → `monphy-ai-dev` → Configuration → Permissions, make sure both `lambda:InvokeFunctionUrl` and `lambda:InvokeFunction` are allowed for everyone (`*`). Tell Claude and the template will get both |
