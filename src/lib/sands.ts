// ── Sands Entreprenad: from 5 to 30 leads a month ────────────────────────────
// Same story format as the Mentimeter case (mentimeter.ts): a hero, numbered
// sections with an accented title, titled cards or a coded scene, then a CTA.
// The figures are the ones in Sands' shared LinkedIn case. `*phrase*` in a
// title marks the italic accent. Scene labels live in SandsScenes.tsx.

import type { Lang } from './work'
import type { MentimeterSection } from './mentimeter'

export type SandsScene = 'results' | 'model'

export interface SandsSection extends Omit<MentimeterSection, 'scene'> {
  scene?: { key: SandsScene; alt: string }
}

export interface SandsCase {
  slug: 'sands-entreprenad'
  client: string
  title: string
  intro: string
  meta: { label: string; value: string }[]
  sections: SandsSection[]
  cta: { heading: string; button: string; service: { label: string; href: string } }
  seo: { title: string; description: string }
  // Share image (1200 × 630), also the Article image in the structured data.
  heroImage: { src: string; alt: string }
}

export const sandsCase: Record<Lang, SandsCase> = {
  en: {
    slug: 'sands-entreprenad',
    client: 'Sands Entreprenad',
    title: 'From 5 to *30 leads* a month.',
    intro: 'Sands has laid more than 2,500 roofs since 2016. We built their digital business from the ground up, with AI agents instead of agency hours.',
    meta: [
      { label: 'Client', value: 'Roofer in Stockholm' },
      { label: 'Scope', value: 'Website, ads and lead flow' },
      { label: 'Built by', value: 'AI agents' },
      { label: 'Model', value: 'Paid per deal' },
    ],
    sections: [
      {
        title: 'Busy on the roofs. *Invisible online.*',
        body: [
          'Sands had plenty of work on the roofs. Online, they barely existed.',
          'New jobs came through other companies’ platforms, on their terms, and the company’s own channel brought in practically nothing.',
        ],
        cards: [
          { title: 'No real website', body: 'There was no site that showed the craftsmanship or brought in work.' },
          { title: 'Dependent on quote sites', body: 'Enquiries came through other platforms, on their terms.' },
          { title: 'No leads from the web', body: 'Their own channel brought in practically nothing.' },
          { title: 'No appetite for an expensive agency', body: 'Hours and retainers with no guaranteed result were not an option.' },
        ],
      },
      {
        title: 'A whole digital business, *built agentically.*',
        body: [
          'We built the whole digital business from the ground up. AI agents do the work instead of agency hours, and every part leads to the same thing: an enquiry that goes straight to Sands.',
        ],
        cards: [
          { title: 'A new site from scratch', body: 'Built by AI agents. More than 120 pages in one design system.' },
          { title: 'Google Ads via Cogny', body: 'The agents run the account in fixed sessions, every week.' },
          { title: 'Conversion pages', body: 'Dedicated landing pages for the ads, with a question flow in the hero.' },
          { title: 'Google Business Profile', body: 'An optimised profile that shows up in local searches.' },
          { title: 'Reviews collected', body: 'Customer ratings gathered and lifted to the first screen.' },
          { title: 'One hub for every project', body: 'More than 50 finished roofs, searchable by map and roof type.' },
          { title: 'Drone photos', body: 'Sands now photographs its best roofs from the air.' },
          { title: 'Automated lead flow', body: 'Every enquiry goes straight to Sands, with no manual handling.' },
        ],
      },
      {
        title: 'Six times more *enquiries.*',
        body: [
          'Sands went from 5 to 30 leads a month. Organic traffic has tripled, and the site scores 98 out of 100 in Lighthouse on mobile.',
          'AI search has become a channel of its own. ChatGPT brought 3 enquiries from 26 visits this autumn, and 29% of the clicks from Google now come through AI answers.',
        ],
        scene: {
          key: 'results',
          alt: 'Leads per month went from 5 before to 30 now. Organic traffic 3x. Lighthouse 98 out of 100 on mobile. ChatGPT gave 3 enquiries from 26 visits this autumn. 29% of clicks from Google come through AI answers.',
        },
      },
      {
        title: 'We charge for one thing: *deals.*',
        body: [
          'Not hours, not a retainer, not a price per lead. We are paid per deal. If Sands makes no deal, we get nothing.',
          'That is why we build what leads to a deal, not what can be invoiced.',
        ],
        scene: {
          key: 'model',
          alt: 'Hours, retainer and paid per lead are crossed out. Paid per deal is chosen: fully outcome-based.',
        },
      },
    ],
    cta: {
      heading: 'Want to work the same way?',
      button: 'Book a call',
      service: { label: 'Explore AI GTM systems', href: '/ai-gtm-systems/' },
    },
    seo: {
      title: 'Sands Entreprenad: From 5 to 30 Leads a Month | Greow',
      description: 'How Greow built a Stockholm roofer’s digital business with AI agents: a new site, Google Ads and automated lead flow. Six times more enquiries, paid per deal.',
    },
    heroImage: {
      src: '/images/sands/og-sands-en.jpg',
      alt: 'Greow and Sands Entreprenad: from 5 to 30 leads a month.',
    },
  },
  sv: {
    slug: 'sands-entreprenad',
    client: 'Sands Entreprenad',
    title: 'Från 5 till *30 leads* i månaden.',
    intro: 'Sands har lagt över 2 500 tak sedan 2016. Vi byggde deras digitala affär från grunden, med AI-agenter i stället för byråtimmar.',
    meta: [
      { label: 'Kund', value: 'Takläggare i Stockholm' },
      { label: 'Uppdrag', value: 'Webb, annonser och leadflöde' },
      { label: 'Byggt av', value: 'AI-agenter' },
      { label: 'Modell', value: 'Betalt per affär' },
    ],
    sections: [
      {
        title: 'Fullt upp på taken. *Osynliga på nätet.*',
        body: [
          'Sands hade fullt upp på taken. På nätet fanns de knappt.',
          'Nya jobb kom via andras plattformar, på deras villkor, och den egna kanalen gav i praktiken ingenting.',
        ],
        cards: [
          { title: 'Ingen riktig webb', body: 'Det fanns ingen sajt som visade hantverket eller drog in jobb.' },
          { title: 'Beroende av offertsajter', body: 'Förfrågningarna kom via andras plattformar, på deras villkor.' },
          { title: 'Inga leads från webben', body: 'Den egna kanalen gav i praktiken ingenting.' },
          { title: 'Ingen lust att betala en dyr byrå', body: 'Timmar och retainer utan garanti för resultat var inte aktuellt.' },
        ],
      },
      {
        title: 'En hel digital affär, *byggd agentiskt.*',
        body: [
          'Vi byggde hela den digitala affären från grunden. AI-agenter gör jobbet i stället för byråtimmar, och varje del leder till samma sak: en förfrågan som går direkt till Sands.',
        ],
        cards: [
          { title: 'Ny sajt från grunden', body: 'Byggd av AI-agenter. Över 120 sidor i ett designsystem.' },
          { title: 'Google Ads via Cogny', body: 'Agenterna sköter kontot på fasta pass, varje vecka.' },
          { title: 'Konverteringssidor', body: 'Egna landningssidor för annonserna, med frågeflöde i heron.' },
          { title: 'Google Business Profile', body: 'Optimerad profil som syns i lokala sökningar.' },
          { title: 'Omdömen insamlade', body: 'Kundernas betyg samlade och lyfta till första skärmen.' },
          { title: 'En hubb för alla projekt', body: 'Över 50 utförda tak, sökbara på karta och taktyp.' },
          { title: 'Drönarfoton', body: 'Sands fotar nu sina finaste tak från luften.' },
          { title: 'Automatiserat leadflöde', body: 'Varje förfrågan går direkt till Sands, utan handpåläggning.' },
        ],
      },
      {
        title: 'Sex gånger fler *förfrågningar.*',
        body: [
          'Sands gick från 5 till 30 leads i månaden. Den organiska trafiken har tredubblats, och sajten får 98 av 100 i Lighthouse på mobil.',
          'AI-sök har blivit en egen kanal. ChatGPT gav 3 förfrågningar på 26 besök i höst, och 29 % av klicken från Google kommer nu via AI-svar.',
        ],
        scene: {
          key: 'results',
          alt: 'Leads per månad gick från 5 före till 30 nu. Organisk trafik 3x. Lighthouse 98 av 100 på mobil. ChatGPT gav 3 förfrågningar på 26 besök i höst. 29 % av klicken från Google kommer via AI-svar.',
        },
      },
      {
        title: 'Vi tar betalt för en enda sak: *affärer.*',
        body: [
          'Inte timmar, inte retainer, inte betalt per lead. Vi får betalt per affär. Gör Sands ingen affär får vi inget.',
          'Därför bygger vi det som leder till affär, inte det som går att fakturera.',
        ],
        scene: {
          key: 'model',
          alt: 'Timmar, retainer och betalt per lead är överstrukna. Betalt per affär är valt: helt utfallsbaserat.',
        },
      },
    ],
    cta: {
      heading: 'Vill du jobba på samma sätt?',
      button: 'Boka ett samtal',
      service: { label: 'Läs om AI GTM-system', href: '/sv/ai-gtm-system/' },
    },
    seo: {
      title: 'Sands Entreprenad: från 5 till 30 leads i månaden | Greow',
      description: 'Så byggde Greow en takläggares digitala affär med AI-agenter: ny sajt, Google Ads och automatiserat leadflöde. Sex gånger fler förfrågningar, betalt per affär.',
    },
    heroImage: {
      src: '/images/sands/og-sands-sv.jpg',
      alt: 'Greow och Sands Entreprenad: från 5 till 30 leads i månaden.',
    },
  },
}
