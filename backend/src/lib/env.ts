/** Configuration comes only from environment variables (set by the SAM template or docker-compose). */
const read = (name: string, fallback = '') => (process.env[name] ?? fallback).trim()

export const env = {
  get googleClientId() {
    // Same Client ID as the frontend (VITE_GOOGLE_CLIENT_ID) when running locally
    return read('GOOGLE_CLIENT_ID') || read('VITE_GOOGLE_CLIENT_ID')
  },
  get imagesTable() {
    return read('IMAGES_TABLE', 'monphy-images')
  },
  get formulasTable() {
    return read('FORMULAS_TABLE', 'monphy-formulas')
  },
  get progressTable() {
    return read('PROGRESS_TABLE', 'monphy-progress')
  },
  /** CloudFront URL in front of the images bucket, e.g. https://d123.cloudfront.net */
  get imagesBaseUrl() {
    return read('IMAGES_BASE_URL').replace(/\/+$/, '')
  },
  get usageTable() {
    return read('USAGE_TABLE', 'monphy-usage')
  },
  /**
   * MonPhy's own Gemini key. LOCAL DEVELOPMENT ONLY (backend/.env, git-ignored).
   * On AWS the key is read from SSM Parameter Store (GEMINI_KEY_PARAM), never from an env variable.
   */
  get geminiApiKey() {
    return read('GEMINI_API_KEY')
  },
  /** Name of the SecureString parameter that holds the Gemini key, e.g. /monphy/dev/gemini-api-key */
  get geminiKeyParam() {
    return read('GEMINI_KEY_PARAM')
  },
  /** Standard (cheaper, fast) model: free plan, Pro/Max after their monthly best-model share, and backup. */
  get standardModel() {
    return read('AI_STANDARD_MODEL') || 'gemini-3.5-flash-lite'
  },
  /** Smart model choice (Pro/Max): easy questions → standard model. 'off' = every question uses the best model. */
  get smartRouting() {
    return read('AI_SMART_ROUTING', 'on') !== 'off'
  },
  /** If the best model hasn't started answering after this long, use the standard model (ms). */
  get firstTextTimeoutMs() {
    const n = Number(read('AI_FIRST_TEXT_TIMEOUT_MS', '20000'))
    return Number.isFinite(n) && n >= 0 ? n : 20000
  },
  /** Best model: newest Flash, understands Mongolian physics better. Pro/Max and all animations. */
  get bestModel() {
    return read('AI_BEST_MODEL') || 'gemini-3.8-flash'
  },
  /**
   * Budget guard: free questions for ALL students together per day (0 = no limit).
   * Default 20 = safe for a FREE Gemini key (Google's free daily quota is small). With a paid key, raise it
   * (e.g. 3000 ≈ $9/day at most).
   */
  get globalFreeDailyLimit() {
    const n = Number(read('AI_GLOBAL_FREE_DAILY_LIMIT', '20'))
    return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 20
  },
  /**
   * Exchange rate, tugrik per US dollar. The ONE place to change it: Gemini prices are in dollars, plan
   * budgets in tugrik (ai/plans.ts). Override without code: MNT_PER_USD in wrangler.jsonc "vars".
   */
  get mntPerUsd() {
    const n = Number(read('MNT_PER_USD', '3450'))
    return Number.isFinite(n) && n > 0 ? n : 3450
  },
  /** Websites allowed to call the AI function URL (comma separated). */
  get allowedOrigins() {
    return read('ALLOWED_ORIGINS', 'http://localhost:5173,http://localhost:8080')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  },
  /** Set only for DynamoDB Local. */
  get dynamoEndpoint() {
    return read('DYNAMODB_ENDPOINT')
  },
}
