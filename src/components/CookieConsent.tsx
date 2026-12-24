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
    title: 'Can I count your visit?',
    body: 'I use Google Analytics to see which pages get read. It sets cookies that last up to two years, and only if you accept. You can change your mind under Cookies in the footer.',
    accept: 'Accept',
    decline: 'Decline',
  },
  sv: {
    label: 'Cookieval',
    title: 'Får jag räkna ditt besök?',
    body: 'Jag använder Google Analytics för att se vilka sidor som blir lästa. Det sätter cookies som sparas i upp till två år, och bara om du godkänner. Du kan ändra dig under Cookies i sidfoten.',
    accept: 'Godkänn',
    decline: 'Avböj',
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
