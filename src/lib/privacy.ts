import type { Lang } from './work'
import { SITE_URL } from './alternates'
import { business, businessAddressLine } from './business'
import { plannedPages } from './routes'

// Privacy policy copy (EN + SV). Keep it in step with what the site does:
// analytics.ts (statistics), CalEmbed.tsx (booking), FooterMap.tsx (map) and
// WorkIndex.tsx (YouTube thumbnails). Bump `updated` when the text changes.

export interface PrivacyTable {
  head: string[]
  rows: string[][]
}

export type PrivacyBlock = { html: string } | { table: PrivacyTable }

export interface PrivacyContent {
  meta: { title: string; description: string }
  kicker: string
  h1: string
  sub: string
  updated: string
  sections: { heading: string; blocks: PrivacyBlock[] }[]
}

const mail = `<a href="mailto:${business.email}">${business.email}</a>`
const ext = (href: string, label: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`

const urls = {
  gaIp: 'https://support.google.com/analytics/answer/12017362',
  pages: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages',
  dpf: 'https://www.dataprivacyframework.gov/',
  imy: 'https://www.imy.se/',
}

export const privacy: Record<Lang, PrivacyContent> = {
  sv: {
    meta: {
      title: 'Integritetspolicy: så hanterar jag dina uppgifter | Greow',
      description:
        'Vilka personuppgifter jag samlar in på greow.digital, varför jag behöver dem, hur länge jag sparar dem och vad du kan be mig göra med dem.',
    },
    kicker: 'Integritet',
    h1: 'Integritetspolicy',
    sub: 'Jag samlar in så lite som möjligt om dig som besöker sajten. Här står vilka uppgifter det gäller, varför jag behöver dem och vad du kan be mig göra med dem.',
    updated: 'Senast uppdaterad 24 december 2026',
    sections: [
      {
        heading: 'Vem som ansvarar',
        blocks: [
          {
            html: `<p>${business.legalName}, som drivs av Erik Oliva Werner, är personuppgiftsansvarig.</p><p>${business.legalName}, org.nr ${business.orgNumber}<br>${businessAddressLine}<br>${mail}</p>`,
          },
        ],
      },
      {
        heading: 'Vilka uppgifter jag hanterar',
        blocks: [
          {
            table: {
              head: ['När', 'Uppgifter', 'Varför', 'Rättslig grund', 'Hur länge'],
              rows: [
                ['Du bokar ett samtal', 'Namn, e-post, vald tid och det du själv skriver', 'För att hålla och förbereda samtalet', 'Berättigat intresse av att kunna svara dig, eller åtgärder inför ett avtal med dig', '12 månader efter senaste kontakt'],
                ['Du mejlar mig', 'Namn, e-post och innehållet i mejlet', 'För att svara dig', 'Berättigat intresse av att kunna svara dig, eller åtgärder inför ett avtal med dig', '12 månader efter senaste kontakt'],
                ['Du blir kund', 'Kontakt- och fakturauppgifter', 'För att utföra uppdraget och sköta bokföringen', 'Avtal, berättigat intresse och rättslig förpliktelse', 'Så länge uppdraget pågår. Bokföring sparas i sju år enligt lag'],
                ['Du godkänner cookies', 'Vilka sidor du läser, hur du hittade hit, typ av enhet, ungefärlig plats och ett slumpmässigt id', 'För att se vad som blir läst och göra sajten bättre', 'Samtycke', 'Högst 14 månader'],
                ['Du besöker sajten', 'IP-adress i serverloggar', 'För att sajten ska fungera och vara säker', 'Berättigat intresse av en säker sajt', 'Enligt GitHubs rutiner'],
              ],
            },
          },
          {
            html: '<p>Du måste inte lämna några uppgifter för att läsa sajten. För att boka ett samtal behöver jag namn och e-post. Jag säljer inte uppgifter och fattar inga automatiska beslut om dig.</p>',
          },
        ],
      },
      {
        heading: 'Cookies',
        blocks: [
          { html: '<p>Jag mäter besök med Google Analytics, och bara om du säger ja i cookierutan. Tackar du nej mäts inte ditt besök.</p>' },
          {
            table: {
              head: ['Namn', 'Syfte', 'Sparas'],
              rows: [
                ['<code>greow-consent</code> (lokal lagring)', 'Minns ditt val i cookierutan. Nödvändig', 'Jag frågar igen efter ett år'],
                ['<code>_ga</code> och <code>_ga_76YLFW3014</code>', 'Skiljer besökare åt i statistiken. Sätts bara om du säger ja', 'Upp till två år'],
              ],
            },
          },
          {
            html: '<p>Du kan ändra dig när du vill under <strong>Cookies</strong> längst ned på varje sida. Då tas statistikcookies bort. Det påverkar inte statistik som redan har samlats in.</p>',
          },
        ],
      },
      {
        heading: 'Tjänster som tar emot uppgifter',
        blocks: [
          {
            html: `<ul><li><strong>Google</strong> levererar statistiken. Google Analytics ${ext(urls.gaIp, 'sparar inte IP-adresser')} från besökare i EU.</li><li><strong>Cal.com</strong> visar kalendern och hanterar bokningar. Kalendern laddas automatiskt på de sidor där den finns, oavsett vad du väljer i cookierutan. Då får Cal.com din IP-adress och kan lagra tekniska uppgifter i din webbläsare.</li><li><strong>GitHub</strong> driver webbservern och ${ext(urls.pages, 'loggar besökares IP-adresser')} av säkerhetsskäl.</li><li><strong>Google Maps och YouTube:</strong> kartan i sidfoten laddas först när du klickar på den. På sidan med case hämtas förhandsbilder från YouTube, och då får Google din IP-adress.</li></ul><p>Jag lämnar i övrigt bara ut uppgifter om lagen kräver det.</p>`,
          },
        ],
      },
      {
        heading: 'Överföring till USA',
        blocks: [
          {
            html: `<p>Google, Cal.com och GitHub är amerikanska bolag, så uppgifter kan behandlas i USA. Överföringen stöds av ${ext(urls.dpf, 'EU-US Data Privacy Framework')} eller EU:s standardavtalsklausuler. Hör av dig om du vill veta mer om skyddet.</p>`,
          },
        ],
      },
      {
        heading: 'Dina rättigheter',
        blocks: [
          {
            html: `<p>Du har rätt att:</p><ul><li>få veta vilka uppgifter jag har om dig och få en kopia</li><li>få felaktiga uppgifter rättade</li><li>få uppgifter raderade eller behandlingen begränsad</li><li>invända mot behandling som bygger på berättigat intresse</li><li>få ut uppgifter du själv har lämnat i ett format som går att flytta</li><li>ta tillbaka ett samtycke när som helst</li></ul><p>Mejla ${mail}, så svarar jag inom en månad. Är du inte nöjd kan du klaga hos ${ext(urls.imy, 'Integritetsskyddsmyndigheten (IMY)')}.</p>`,
          },
        ],
      },
    ],
  },
  en: {
    meta: {
      title: 'Privacy policy: how I handle your data | Greow',
      description:
        'What personal data I collect on greow.digital, why I need it, how long I keep it and what you can ask me to do with it.',
    },
    kicker: 'Privacy',
    h1: 'Privacy policy',
    sub: 'I collect as little as I can about you when you visit this site. Here is what I collect, why I need it and what you can ask me to do with it.',
    updated: 'Last updated 24 December 2026',
    sections: [
      {
        heading: 'Who is responsible',
        blocks: [
          {
            html: `<p>${business.legalName}, run by Erik Oliva Werner, is the data controller.</p><p>${business.legalName}, Swedish reg. no. ${business.orgNumber}<br>${businessAddressLine}, Sweden<br>${mail}</p>`,
          },
        ],
      },
      {
        heading: 'What I collect',
        blocks: [
          {
            table: {
              head: ['When', 'Data', 'Why', 'Legal basis', 'How long'],
              rows: [
                ['You book a call', 'Name, email, chosen time and anything you write', 'To prepare for and hold the call', 'Legitimate interest in replying to you, or steps before a contract with you', '12 months after our last contact'],
                ['You email me', 'Name, email and what you write', 'To reply to you', 'Legitimate interest in replying to you, or steps before a contract with you', '12 months after our last contact'],
                ['You become a client', 'Contact and invoicing details', 'To do the work and keep the accounts', 'Contract, legitimate interest and legal obligation', 'For as long as we work together. Accounting records are kept for seven years, as the law requires'],
                ['You accept cookies', 'Which pages you read, how you found the site, type of device, approximate location and a random ID', 'To see what gets read and make the site better', 'Consent', '14 months at most'],
                ['You visit the site', 'IP address in server logs', 'To keep the site running and secure', 'Legitimate interest in a secure site', 'Set by GitHub'],
              ],
            },
          },
          {
            html: '<p>You don’t have to give me any details to read the site. To book a call I need your name and email. I don’t sell data, and I don’t make automated decisions about you.</p>',
          },
        ],
      },
      {
        heading: 'Cookies',
        blocks: [
          { html: '<p>I measure visits with Google Analytics, and only if you say yes in the cookie box. If you say no, your visit isn’t measured.</p>' },
          {
            table: {
              head: ['Name', 'Purpose', 'Kept for'],
              rows: [
                ['<code>greow-consent</code> (local storage)', 'Remembers your choice in the cookie box. Necessary', 'I ask again after a year'],
                ['<code>_ga</code> and <code>_ga_76YLFW3014</code>', 'Tells visitors apart in the statistics. Set only if you say yes', 'Up to two years'],
              ],
            },
          },
          {
            html: '<p>You can change your mind at any time under <strong>Cookies</strong> at the bottom of every page. That removes the statistics cookies. It doesn’t affect statistics already collected.</p>',
          },
        ],
      },
      {
        heading: 'Services that receive data',
        blocks: [
          {
            html: `<ul><li><strong>Google</strong> provides the statistics. Google Analytics ${ext(urls.gaIp, 'doesn’t store IP addresses')} from visitors in the EU.</li><li><strong>Cal.com</strong> shows the calendar and handles bookings. The calendar loads automatically on the pages that have it, whatever you choose in the cookie box. Cal.com then receives your IP address and may store technical data in your browser.</li><li><strong>GitHub</strong> runs the web server and ${ext(urls.pages, 'logs visitors’ IP addresses')} for security.</li><li><strong>Google Maps and YouTube:</strong> the map in the footer loads only when you click it. The page with my work loads preview images from YouTube, so Google receives your IP address there.</li></ul><p>Otherwise I only share data if the law requires it.</p>`,
          },
        ],
      },
      {
        heading: 'Transfers to the US',
        blocks: [
          {
            html: `<p>Google, Cal.com and GitHub are US companies, so data may be processed in the US. The transfer relies on the ${ext(urls.dpf, 'EU-US Data Privacy Framework')} or the EU’s standard contractual clauses. Get in touch if you want to know more about the safeguards.</p>`,
          },
        ],
      },
      {
        heading: 'Your rights',
        blocks: [
          {
            html: `<p>You have the right to:</p><ul><li>know what data I hold about you and get a copy</li><li>have incorrect data corrected</li><li>have data deleted, or its use restricted</li><li>object to processing based on legitimate interest</li><li>receive data you gave me in a portable format</li><li>withdraw consent at any time</li></ul><p>Email ${mail} and I’ll reply within a month. If you’re not happy with my answer, you can complain to the ${ext(urls.imy, 'Swedish Authority for Privacy Protection (IMY)')}.</p>`,
          },
        ],
      },
    ],
  },
}

export function privacyMetadata(lang: Lang) {
  const c = privacy[lang]
  const en = `${SITE_URL}${plannedPages.privacy.url.en}`
  const sv = `${SITE_URL}${plannedPages.privacy.url.sv}`
  const url = lang === 'en' ? en : sv
  return {
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: url, languages: { en, sv, 'x-default': en } },
    openGraph: {
      title: c.meta.title,
      description: c.meta.description,
      url,
      locale: lang === 'en' ? 'en_US' : 'sv_SE',
      images: [{ url: `${SITE_URL}/images/og-greow-${lang}.jpg`, width: 1200, height: 630, alt: c.h1 }],
    },
  }
}

export function privacyJsonLd(lang: Lang) {
  const home = lang === 'en' ? `${SITE_URL}/` : `${SITE_URL}/sv/`
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Greow', item: home },
      { '@type': 'ListItem', position: 2, name: privacy[lang].h1, item: `${SITE_URL}${plannedPages.privacy.url[lang]}` },
    ],
  }
}
