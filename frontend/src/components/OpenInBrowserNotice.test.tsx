import { screen } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { chromeIntentUrl, isInAppBrowser } from '../lib/inAppBrowser'
import { TEST_CLIENT_ID, installFakeGoogle, renderApp } from '../test/helpers'

const ANDROID_CHROME =
  'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36'
const ANDROID_MESSENGER =
  'Mozilla/5.0 (Linux; Android 15; SM-A155F Build/AP3A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/143.0.0.0 Mobile Safari/537.36 [FB_IAB/Orca-Android;FBAV/530.0.0.0;]'
const IPHONE_SAFARI =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
const IPHONE_CHROME = IPHONE_SAFARI.replace('Version/18.0', 'CriOS/143.0.0.0')
const IPHONE_MESSENGER =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/MessengerLiteForiOS;FBAV/530.0.0]'
const IPHONE_INSTAGRAM =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 400.0.0'

const setBrowser = (userAgent: string) => vi.stubGlobal('navigator', { ...navigator, userAgent })

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('in-app browsers', () => {
  test.each([ANDROID_MESSENGER, IPHONE_MESSENGER, IPHONE_INSTAGRAM])('detects %s', (ua) =>
    expect(isInAppBrowser(ua)).toBe(true),
  )
  test.each([ANDROID_CHROME, IPHONE_SAFARI, IPHONE_CHROME])('leaves %s alone', (ua) =>
    expect(isInAppBrowser(ua)).toBe(false),
  )

  test('the Chrome link keeps the address and has a fallback', () => {
    expect(chromeIntentUrl('https://a.dev/')).toBe(
      'intent://a.dev/#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=https%3A%2F%2Fa.dev%2F;end',
    )
  })

  test('Messenger on Android: a Chrome button instead of the Google button', () => {
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', TEST_CLIENT_ID)
    installFakeGoogle()
    setBrowser(ANDROID_MESSENGER)
    renderApp('/welcome')
    expect(screen.getByRole('link', { name: 'Chrome-оор нээх' })).toHaveAttribute(
      'href',
      expect.stringMatching(/^intent:/),
    )
    expect(screen.queryByTestId('google-button')).not.toBeInTheDocument()
  })

  test('Messenger on iPhone: steps for Safari, no Chrome button', () => {
    setBrowser(IPHONE_MESSENGER)
    renderApp('/welcome')
    expect(screen.getByRole('heading', { name: 'Safari-аар нээнэ үү' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Chrome-оор нээх' })).not.toBeInTheDocument()
  })
})
