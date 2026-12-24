'use client'

import { useEffect, useState } from 'react'
import {
  OPEN_CONSENT_EVENT,
  loadGtm,
  readConsent,
  saveConsent,
  withdrawAnalytics,
  type Consent,
} from '@/lib/analytics'

const copy = {
  en: {
    label: 'Cookie choices',
    title: 'Okay with cookies?',
    body: 'I’m curious about what gets read here, and I use cookies to find out. You can change your mind in the footer.',
    accept: 'Sure',
    decline: 'No thanks',
  },
  sv: {
    label: 'Cookieval',
    title: 'Okej med cookies?',
    body: 'Jag är nyfiken på vad som blir läst här och använder cookies för att se det. Du kan ändra dig i sidfoten.',
    accept: 'Visst',
    decline: 'Nej tack',
  },
}

export default function CookieConsent({ lang }: { lang: 'en' | 'sv' }) {
  const [open, setOpen] = useState(false)
  const t = copy[lang]

  useEffect(() => {
    const consent = readConsent()
    if (consent === 'granted') loadGtm()
    if (consent === null) setOpen(true)

    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_CONSENT_EVENT, reopen)
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen)
  }, [])

  if (!open) return null

  const choose = (value: Consent) => {
    saveConsent(value)
    setOpen(false)
    if (value === 'granted') loadGtm()
    else withdrawAnalytics()
  }

  return (
    <section className="cookie-consent" aria-label={t.label}>
      <p className="cookie-consent-title">{t.title}</p>
      <p className="cookie-consent-body">{t.body}</p>
      <div className="cookie-consent-actions">
        <button type="button" onClick={() => choose('denied')}>{t.decline}</button>
        <button type="button" onClick={() => choose('granted')}>{t.accept}</button>
      </div>
    </section>
  )
}
