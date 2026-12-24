// Google Tag Manager, loaded only after the visitor has accepted statistics
// cookies. The container (GTM-MXN8CPV2) holds the GA4 tag, so nothing else on
// the site needs to know about GA4.

export const GTM_ID = 'GTM-MXN8CPV2'

// Previews and localhost show the banner but never load the container, so test
// traffic stays out of GA4.
const LIVE_HOSTS = ['greow.digital', 'www.greow.digital']

const STORAGE_KEY = 'greow-consent'
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000 // ask again after a year

/** Fired by the footer's cookie link to bring the banner back. */
export const OPEN_CONSENT_EVENT = 'greow:open-consent'

export type Consent = 'granted' | 'denied'

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

export function readConsent(): Consent | null {
  try {
    const { value, at } = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    if ((value !== 'granted' && value !== 'denied') || !(Date.now() - at < MAX_AGE_MS)) return null
    return value
  } catch {
    return null
  }
}

export function saveConsent(value: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, at: Date.now() }))
  } catch {
    // Storage blocked: the choice applies to this page view only.
  }
}

// Consent commands must be pushed as an `arguments` object, not an array.
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || []
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments)
}

let loaded = false

export function loadGtm() {
  if (loaded || !LIVE_HOSTS.includes(window.location.hostname)) return
  loaded = true

  // The banner only asks about statistics, so advertising stays denied.
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.dataLayer!.push({ 'gtm.start': Date.now(), event: 'gtm.js' })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
  document.head.appendChild(script)
}

/** Withdraw: remove the GA cookies and reload, so the running tag is gone too. */
export function withdrawAnalytics() {
  if (!loaded) return
  gtag('consent', 'update', { analytics_storage: 'denied' })
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0]
    if (name !== '_ga' && !name.startsWith('_ga_')) continue
    for (const domain of ['', '; domain=greow.digital']) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`
    }
  }
  window.location.reload()
}
