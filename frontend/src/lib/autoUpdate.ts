/**
 * After a deploy, the service worker first shows the saved (old) app and downloads the new one in the background.
 * When the new one takes over, load it right away, but only if the student hasn't touched the page yet:
 * a reload must never interrupt a sign-in, a question or a calculation. Otherwise the next opening shows it.
 */
export function startAutoUpdate(reload: () => void = () => window.location.reload()) {
  const sw = navigator.serviceWorker
  // No controller = first visit: the page is already the newest version
  if (!sw?.controller) return

  let touched = false
  const touch = () => {
    touched = true
  }
  // blur: a tap on the Google button (it is an iframe, so its taps don't reach us) or its popup
  for (const event of ['pointerdown', 'keydown', 'blur'])
    window.addEventListener(event, touch, { once: true, capture: true })

  sw.addEventListener(
    'controllerchange',
    () => {
      if (!touched) reload()
    },
    { once: true },
  )
}
