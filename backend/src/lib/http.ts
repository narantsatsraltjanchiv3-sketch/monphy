import type { APIGatewayProxyStructuredResultV2 } from 'aws-lambda'

const SECURITY_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
}

export function json(statusCode: number, body: unknown, headers: Record<string, string> = {}): APIGatewayProxyStructuredResultV2 {
  return { statusCode, headers: { ...SECURITY_HEADERS, 'cache-control': 'no-store', ...headers }, body: JSON.stringify(body) }
}

/** Public content (same for every student): let browsers/CDN cache it for 5 minutes. */
export const cacheable = { 'cache-control': 'private, max-age=300' }

export const badRequest = (message: string) => json(400, { error: 'bad_request', message })
export const serverError = () => json(500, { error: 'server_error', message: 'Something went wrong. Please try again.' })

/** Log an error WITHOUT request bodies or headers (they may contain tokens). */
export function logError(where: string, e: unknown) {
  const err = e as { name?: string; message?: string }
  console.error(JSON.stringify({ level: 'error', where, name: err?.name, message: err?.message }))
}
