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
import { plannedPages } from '@/lib/routes'

const copy = {
  en: {
    label: 'Cookie choices',
    title: 'Okay with cookies?',
    body: 'I’m always trying to learn and get better. For that I need cookies, so I can measure what works.',
    more: 'Read more',
    accept: 'Sure',
    decline: 'No thanks',
  },
  sv: {
    label: 'Cookieval',
    title: 'Okej med cookies?',
    body: 'Jag försöker alltid lära mig och bli bättre. För det behövs cookies, så att jag kan mäta vad som funkar.',
    more: 'Läs mer',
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
      <p className="cookie-consent-body">
        {t.body} <a href={plannedPages.privacy.url[lang]}>{t.more}</a>
      </p>
      <div className="cookie-consent-actions">
        <button type="button" onClick={() => choose('denied')}>{t.decline}</button>
        <button type="button" onClick={() => choose('granted')}>{t.accept}</button>
      </div>
    </section>
  )
}
