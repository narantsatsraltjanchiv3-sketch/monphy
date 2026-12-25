/**
 * Links tapped in Messenger, Facebook, Instagram… open in that app's own small browser. Google sign-in can't
 * finish there (its popup stays a white page), so we ask the student to open MonPhy in Chrome or Safari.
 */
const IN_APP =
  /FBAN|FBAV|FB_IAB|Messenger|Instagram|musical_ly|BytedanceWebview|TikTok|\bLine\/|; wv\)/i

export const isInAppBrowser = (ua = navigator.userAgent) => IN_APP.test(ua)

export const isAndroid = (ua = navigator.userAgent) => /Android/i.test(ua)

/** Android only: a link that leaves the in-app browser and opens the address in Chrome. */
export function chromeIntentUrl(address: string): string {
  const url = new URL(address)
  return (
    `intent://${url.host}${url.pathname}${url.search}#Intent;scheme=${url.protocol.replace(':', '')};` +
    `package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(address)};end`
  )
}
