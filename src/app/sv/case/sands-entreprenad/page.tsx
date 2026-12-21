import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import ScrollReveal from '@/components/ScrollReveal'
import SandsCaseView from '@/components/work/SandsCase'
import { translations } from '@/lib/translations'
import { caseJsonLd } from '@/lib/work'
import { plainTitle } from '@/lib/mentimeter'
import { sandsCase } from '@/lib/sands'

const t = translations.sv
const data = sandsCase.sv
const SITE_URL = 'https://greow.digital'
const EN_URL = `${SITE_URL}/work/sands-entreprenad/`
const SV_URL = `${SITE_URL}/sv/case/sands-entreprenad/`
const OG_IMAGE = { url: `${SITE_URL}${data.heroImage.src}`, width: 1200, height: 630, alt: data.heroImage.alt }

export const metadata: Metadata = {
  title: data.seo.title,
  description: data.seo.description,
  alternates: {
    canonical: SV_URL,
    languages: { en: EN_URL, sv: SV_URL, 'x-default': EN_URL },
  },
  openGraph: {
    title: data.seo.title,
    description: data.seo.description,
    url: SV_URL,
    type: 'article',
    locale: 'sv_SE',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: data.seo.title,
    description: data.seo.description,
    images: [OG_IMAGE],
  },
}

export default function SandsCaseSv() {
  const jsonLd = caseJsonLd('sv', { ...data, title: plainTitle(data.title) })
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav t={t.nav} lang="sv" />
      <main id="main">
        <SandsCaseView t={t} lang="sv" data={data} />
      </main>
      <ScrollReveal />
    </>
  )
}
