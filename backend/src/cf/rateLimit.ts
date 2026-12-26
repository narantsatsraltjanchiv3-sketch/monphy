/**
 * Short-term limits against scripts and floods (wrangler.jsonc "ratelimits"). Daily/monthly AI limits are in ai/usage.ts.
 *   RATE_ADDRESS  per internet address, checked before anything else. High on purpose: a whole school shares one address.
 *   RATE_STUDENT  per student, all signed-in calls
 *   RATE_AI       per student, AI questions: also keeps many questions at the same moment from passing the money budget
 * Cloudflare counts per data centre and approximately: good against floods, not an exact count.
 */
export type RateLimiter = { limit(options: { key: string }): Promise<{ success: boolean }> }

/** true = go on. If the limiter itself is missing (tests) or fails, students are not locked out. */
export async function allowed(limiter: unknown, key: string): Promise<boolean> {
  if (!limiter) return true
  try {
    return (await (limiter as RateLimiter).limit({ key })).success
  } catch {
    return true
  }
}
