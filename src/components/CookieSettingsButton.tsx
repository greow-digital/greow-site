'use client'

import { OPEN_CONSENT_EVENT } from '@/lib/analytics'

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      className="footer-cookie-btn"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      Cookies
    </button>
  )
}
