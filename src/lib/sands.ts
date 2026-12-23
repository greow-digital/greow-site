// ── Sands Entreprenad: from 5 to 30 leads a month ────────────────────────────
// Same story format as the Mentimeter case (mentimeter.ts): a hero, numbered
// sections with an accented title, titled cards and/or a coded scene, then a
// CTA. The Swedish copy follows the case brief ("Underlag till casesidan").
// `*phrase*` in a title marks the italic accent. Scene labels live in
// SandsScenes.tsx. Every figure here has a source in that brief.

import type { Lang } from './work'
import type { MentimeterSection } from './mentimeter'

export type SandsScene = 'map' | 'flow' | 'price' | 'proof' | 'review' | 'results' | 'model' | 'roadmap'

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
    title: 'From 5 to *30 leads a month* for Sands Entreprenad.',
    intro: 'Sands lays roofs in Stockholm. I built their whole digital customer acquisition from the ground up with AI agents: the site, advertising, Google presence and lead flow. I only get paid when it turns into a deal.',
    meta: [
      { label: 'Role', value: 'Growth partner, responsible for all customer acquisition' },
      { label: 'Scope', value: 'Website, Google Ads, Google profile and lead flow' },
      { label: 'Stack', value: 'Next.js · Sanity · Cogny · AI agents' },
      { label: 'Model', value: 'Paid per deal' },
    ],
    sections: [
      {
        title: 'Why build everything from scratch?',
        body: [
          'Sands Entreprenad has laid more than 2,500 roofs since 2016 and is rated 4.8 out of 5 by its customers. The craftsmanship was never the problem. The problem was that almost nobody found them on their own.',
          'Sands had a website, but it was neglected and nobody worked on the digital side. Jobs came through quote sites, where you pay to take part in the bidding with no guarantees and the platform owns the customer relationship. Their own channels brought in very few leads. There was no budget to hire someone for it, and traditional agencies feel expensive for very little in return. For a smaller business, neither is an option.',
          'I proposed something else: I build a channel Sands owns outright, I run it, and I only get paid when it brings in deals. The numbers work because the work is agentic. AI agents build, test, advertise and measure, and I set the direction and approve.',
        ],
      },
      {
        title: 'Great craftsmanship. *Nobody running digital.*',
        body: ['Most trade businesses are where Sands was. These six things decided what I built.'],
        cards: [
          { title: 'The website stands still', body: 'There is a site, but nobody has touched it in a long time. No one has the time or the job of making it bring in customers.' },
          { title: 'Quote sites charge to compete', body: 'You pay to bid on jobs, up against everyone else, with no guarantee of winning anything.' },
          { title: 'Few customers find you on their own', body: 'Hardly any enquiries come in by themselves through the website or Google. Every new job has to be chased.' },
          { title: 'Nobody to hand it to', body: 'A marketer of your own does not fit the budget, and a traditional agency costs a lot and gives little back.' },
          { title: 'The proof was hidden', body: 'More than a hundred happy customers had left reviews, but on other sites where no buyer saw them together.' },
          { title: 'No measurement', body: 'Nobody knew which channel brought in a job, so nobody could spend the money in the right place.' },
        ],
      },
      {
        title: 'Built by *one* person. *Run from one place.*',
        body: [
          'What is unique here is not a single feature but how it is built. It is just me. I run the site, SEO, ads and lead flow from one place, and AI agents do the work.',
          'Everything connects in one system that Sands owns. Visitors come in through organic search, Google Ads, the Google Business Profile, AI answers in Google and ChatGPT. They land on the page that matches what they searched for: a service, a town, a price or a landing page for an ad.',
          'Every path ends in the same question flow and the same lead flow. The enquiry reaches Sands by email within seconds, is logged with channel, page and keyword, and the customer gets a confirmation. The measurement feeds back into the advertising and into the next rebuild of the site.',
          'That is why I can answer the question an agency rarely can: which search led to which job.',
        ],
        cards: [
          { title: 'An agentic website', body: 'The site is built with AI agents and they keep developing it. I set the direction and approve.' },
          { title: 'A new visual identity', body: 'Sands has a completely new look, with real project photos and drone shots, gathered in a design system.' },
          { title: 'SEO that shows up in Google and ChatGPT', body: 'More than 120 pages of service pages, subpages, blog posts and calculators make Sands visible in ChatGPT, which already brings in leads.' },
          { title: 'Ads run with AI', body: 'Google Ads is run via Cogny in fixed sessions. The AI proposes, and I approve every change.' },
          { title: 'An automated lead flow', body: 'Every enquiry reaches Sands within seconds, with channel, page and keyword.' },
        ],
        scene: {
          key: 'map',
          alt: 'System map in five steps: traffic sources (organic, Google Ads, the business profile, AI answers, ChatGPT), page types (service, town, price, landing page, project), the question flow, the lead flow (email to Sands, log, confirmation to the customer), and measurement feeding back into ads and the site.',
        },
      },
      {
        title: 'The question before *the form.*',
        body: [
          'The first question is asked right in the hero: “What do you need help with?”. The visitor answers with a tap, gets one question at a time and only leaves contact details in the last step.',
          'It is built on measurement, not taste. On the old price page, 156 mobile visitors reached the price, and 2 of them started filling in the form below it. Visitors tap buttons but rarely fill in fields.',
          'The same flow sits on the homepage, the service pages, the town pages and the landing pages, so every way in leads to the same simple first step.',
        ],
        scene: {
          key: 'flow',
          alt: 'The question flow on mobile in three screens: the first question in the hero, “What roof do you have today?” and the contact step.',
        },
      },
      {
        title: 'The price on screen. *Before anyone asks for details.*',
        body: [
          'Homeowners searching for a roof replacement first want to know roughly what it costs. The price guide lets them pick a material and roof area and shows a price range straight away, after the ROT tax deduction, without asking for a name or phone number.',
          'Only then comes the offer: a free roof inspection that gives a fixed price. The range is deliberately a range. It should give the visitor an answer, but never remove the reason to get in touch.',
          'The same calculator sits right under the hero on the roof replacement landing page, because a large share of ad searches are about price per square metre.',
        ],
        scene: {
          key: 'price',
          alt: 'The price guide with a chosen material, roof area and price range, followed by the button “Book a free roof inspection”.',
        },
      },
      {
        title: 'Ads run *in fixed sessions.*',
        body: [
          'Google Ads runs agentically via Cogny, which gives the agents read and write access to the ad account, GA4, Search Console and Tag Manager. The agent analyses, proposes and carries out. I approve every change in the account before it is made.',
          'Ad traffic lands on dedicated conversion pages with no menu and no links out: one for people searching for a roofer, where ratings, number of roofs and warranty come before the first question, and one for people searching for a roof replacement, with the price calculator at the top.',
          'The work runs in four recurring sessions instead of whenever someone has time. One kind of change is made at a time, so the next weekly report can say what it did.',
        ],
        cards: [
          { title: 'Weekly report', body: 'Every Monday: cost, clicks, leads per campaign and what has changed since last time.' },
          { title: 'Keyword round', body: 'Every other week: search terms are reviewed, negative keywords added and new suggestions drafted.' },
          { title: 'Monthly check', body: 'Once a month: budget, quality scores, ad copy and landing pages.' },
          { title: 'Troubleshooting', body: 'When something is off: the whole chain from ad to submitted enquiry is checked step by step.' },
        ],
      },
      {
        title: 'The proof *on the first screen.*',
        body: [
          'A new roof is a big purchase from a firm you have never heard of. That is why the proof sits where the visitor starts reading, not at the bottom of the page.',
          'I gathered the ratings from BraByggare, Offerta, Servicefinder and Google in one place, word for word and with the source. I optimised the Google Business Profile and asked customers to leave a review there. And I got Sands to start photographing their best roofs with a drone, so the site shows real jobs instead of stock photos.',
        ],
        cards: [
          { title: '109 reviews', body: '4.8 out of 5 on average from four platforms, visible in the hero on the homepage and the landing pages.' },
          { title: 'Google Business Profile', body: 'Optimised for local searches, with a 5.0 average on Google (December 2026).' },
          { title: 'One hub for every project', body: 'More than 50 finished roofs on a map, searchable by roof type, each with its own page and before and after photos.' },
          { title: 'Drone photos', body: 'Sands now photographs its roofs from the air. The images carry the hero, the projects and the ads.' },
        ],
        scene: {
          key: 'proof',
          alt: 'The homepage hero with the rating row and badges, next to the project map.',
        },
      },
      {
        title: 'The agents build. *I approve.*',
        body: [
          'The whole site is built by AI agents: design, code and copy across more than 120 pages. I set the direction, give feedback section by section and approve every change before it reaches production.',
          'It works because the guardrails are firm. The brand’s rules for copy, prices and button labels live in the code and are checked automatically. 42 flow tests run through every path to an enquiry on a mobile screen before each release. No change goes live if a check is red.',
          'Everything the agents learn is written down in the same codebase: decisions, the current state and a log entry per task. The next agent, whatever the model or tool, starts where the last one stopped. The knowledge lives in the system, not in a consultant’s head.',
        ],
        scene: {
          key: 'review',
          alt: 'Two paths to production. A change to the site passes automated checks, a preview and my approval. A change in the ad account passes a proposal with evidence, my approval and a line in the change log.',
        },
      },
      {
        title: 'The technology *under the hood.*',
        body: ['The platform is built on open, common parts that Sands owns. There is no lock-in to an agency tool, and everything lives in one codebase that any developer or agent can take over.'],
        cards: [
          { title: 'Next.js and React', body: 'The site is server-rendered and built for speed: 98 out of 100 in Lighthouse on mobile.' },
          { title: 'Sanity', body: 'The content system for the projects. Sands adds new roofs with photos themselves.' },
          { title: 'Vercel', body: 'Hosting and previews. Every change gets its own address to review before it is released.' },
          { title: 'Cogny', body: 'The connection that lets the agents read and change Google Ads, GA4, Search Console and Tag Manager.' },
          { title: 'AI agents', body: 'Claude builds, tests and analyses. The rules and the memory live in the codebase, so the tool can be swapped.' },
          { title: 'The lead flow', body: 'Custom code from form to email, log and confirmation. Every lead carries its channel, page and keyword.' },
        ],
      },
      {
        title: 'What changed *for Sands?*',
        body: [
          'Sands has gone from about 5 to 30 leads a month. Enquiries now come through a channel they own, and every lead can be traced back to the search behind it.',
          'Organic traffic has tripled. A growing share comes through AI: 29 percent of clicks from Google came through AI answers in the autumn of 2026, and ChatGPT has become a lead channel of its own with 3 enquiries from 26 visits.',
          'That last point is worth pausing on. Someone who asks ChatGPT for a roofer in their town gets a handful of names, not ten blue links. The pages per town and roof type, with prices, facts and real reviews, are built to be that answer.',
        ],
        scene: {
          key: 'results',
          alt: 'From 5 to 30 leads a month. Organic traffic 3x. 98 out of 100 in Lighthouse on mobile. 29% of clicks from Google come through AI answers. ChatGPT is a new lead channel with 3 enquiries from 26 visits. 4.8 out of 5 from 109 reviews, now visible on the first screen.',
        },
      },
      {
        title: 'Paid for deals. *Nothing else.*',
        body: [
          'I do not charge by the hour. I have no retainer. I do not even charge per lead. Greow gets paid when Sands makes a deal, and only then.',
          'That changes what gets built. An agency that sells hours profits when the work takes time. An agency that sells leads profits from many enquiries, whatever their quality. I only earn on what Sands earns on, so I build what leads to a roof being laid.',
          'The model works because the work is agentic. When agents do the building, the testing and the ongoing analysis, I can take a risk a traditional agency cannot afford.',
        ],
        scene: {
          key: 'model',
          alt: 'Hours, retainer and paid per lead are crossed out. Paid per deal is chosen.',
        },
      },
      {
        title: 'What is built. *What comes next.*',
        body: ['The platform is built in steps, and each step has to prove its value in deals before the next one starts.'],
        scene: {
          key: 'roadmap',
          alt: 'Eight steps. The new site with a design system is done. The question flow, price guide and lead flow, Google Ads via Cogny, and reviews, profile and project hub are in use. Deeper roof type and town pages are being built. Deals fed back to Google Ads, a lead back office and ads in ChatGPT are planned.',
        },
      },
    ],
    cta: {
      heading: 'Would you rather pay for deals than for hours?',
      button: 'Book a call',
      service: { label: 'Explore AI GTM systems', href: '/ai-gtm-systems/' },
    },
    seo: {
      title: 'From 5 to 30 Leads a Month | Sands Entreprenad | Greow',
      description: 'How Greow built an agentic lead platform for roofer Sands Entreprenad: a new site, Google Ads via Cogny and an automated lead flow. Paid per deal.',
    },
    heroImage: {
      src: '/images/sands/og-sands-en.jpg',
      alt: 'Greow and Sands Entreprenad: from 5 to 30 leads a month.',
    },
  },
  sv: {
    slug: 'sands-entreprenad',
    client: 'Sands Entreprenad',
    title: 'Från 5 till *30 leads i månaden* för Sands Entreprenad.',
    intro: 'Sands lägger tak i Stockholm. Jag byggde hela deras digitala kundanskaffning från grunden med AI-agenter: sajt, annonsering, Google-närvaro och leadflöde. Jag får bara betalt när det blir affär.',
    meta: [
      { label: 'Roll', value: 'Growth-partner med ansvar för hela kundanskaffningen' },
      { label: 'Omfattning', value: 'Sajt, Google Ads, Google-profil och leadflöde' },
      { label: 'Teknik', value: 'Next.js · Sanity · Cogny · AI-agenter' },
      { label: 'Modell', value: 'Betalt per affär' },
    ],
    sections: [
      {
        title: 'Varför bygga allt från grunden?',
        body: [
          'Sands Entreprenad har lagt över 2 500 tak sedan 2016 och har 4,8 av 5 i betyg från sina kunder. Hantverket var aldrig problemet. Problemet var att nästan ingen hittade dem på egen hand.',
          'Sands hade en webb, men den var eftersatt och ingen jobbade med det digitala. Jobben kom via offertsajter, där man betalar för att få vara med i budgivningen utan garantier och plattformen äger kundrelationen. De egna kanalerna gav väldigt få leads. Det fanns ingen budget för att anställa någon för det, och traditionella byråer upplevs som väldigt dyra och ger lite för pengarna. För en mindre aktör är inget av det ett alternativ.',
          'Jag föreslog något annat: jag bygger en egen kanal som Sands äger fullt ut, jag driver den, och jag får bara betalt när den ger affärer. Det gick att räkna hem eftersom arbetet görs agentiskt. AI-agenter bygger, testar, annonserar och mäter, och jag bestämmer riktningen och godkänner.',
        ],
      },
      {
        title: 'Bra hantverk. *Ingen som sköter det digitala.*',
        body: ['De flesta hantverksföretag sitter i samma läge som Sands gjorde. De här sex sakerna avgjorde vad jag byggde.'],
        cards: [
          { title: 'Webben står still', body: 'Sajten finns, men ingen har rört den på länge. Ingen har tid eller ansvar för att den ska ge kunder.' },
          { title: 'Offertsajterna tar betalt', body: 'Man betalar för att få lägga bud på jobb, i konkurrens med alla andra och utan garanti för att vinna något.' },
          { title: 'Få kunder hittar själva', body: 'Nästan inga förfrågningar kommer in av sig själva via webben eller Google. Varje nytt jobb måste jagas.' },
          { title: 'Ingen att lägga det på', body: 'En egen marknadsförare ryms inte i budgeten, och en traditionell byrå kostar mycket och ger lite tillbaka.' },
          { title: 'Bevisen syns inte', body: 'Över hundra nöjda kunder hade lämnat omdömen, men på andras sajter där ingen köpare såg dem samlade.' },
          { title: 'Ingen mätning', body: 'Ingen visste vilken kanal som gav ett jobb, så ingen kunde lägga pengarna rätt.' },
        ],
      },
      {
        title: 'Byggt av *en* person. *Styrt från ett ställe.*',
        body: [
          'Det unika här är inte en enskild funktion utan hur det är byggt. Det är bara jag. Sajt, SEO, annonser och leadflöde styr jag från ett och samma ställe, och AI-agenter gör jobbet.',
          'Allt hänger ihop i ett system som Sands äger. Besökare kommer in via organisk sökning, Google Ads, Googles företagsprofil, AI-svar i Google och ChatGPT. De landar på den sida som matchar det de sökte: en tjänst, en ort, ett pris eller en landningssida för en annons.',
          'Varje väg slutar i samma frågeflöde och samma leadflöde. Förfrågan går till Sands som mejl inom sekunder, loggas med kanal, sida och sökord, och kunden får en bekräftelse. Mätningen förs tillbaka till annonseringen och till nästa ombyggnad av sajten.',
          'Därför kan jag svara på frågan som en byrå sällan kan svara på: vilken sökning gav vilket jobb.',
        ],
        cards: [
          { title: 'En agentisk webb', body: 'Sajten är byggd med AI-agenter och utvecklas löpande av dem. Jag sätter riktningen och godkänner.' },
          { title: 'En ny visuell identitet', body: 'Sands har fått ett helt nytt uttryck, med riktiga projektbilder och drönarfoton, samlat i ett designsystem.' },
          { title: 'SEO som syns i både Google och ChatGPT', body: 'Över 120 sidor med tjänstesidor, undersidor, blogginlägg och kalkylatorer gör att Sands syns i ChatGPT, och där kommer det redan in leads.' },
          { title: 'Annonser som styrs med AI', body: 'Google Ads sköts via Cogny på fasta pass. AI:n föreslår, och jag godkänner varje ändring.' },
          { title: 'Automatiserat leadflöde', body: 'Varje förfrågan når Sands inom sekunder, med kanal, sida och sökord.' },
        ],
        scene: {
          key: 'map',
          alt: 'Systemkarta i fem steg: trafikkällor (organiskt, Google Ads, företagsprofilen, AI-svar, ChatGPT), sidtyper (tjänst, ort, pris, landningssida, projekt), frågeflödet, leadflödet (mejl till Sands, logg, bekräftelse till kunden) och mätningen som går tillbaka till annonser och sajt.',
        },
      },
      {
        title: 'Frågan före *formuläret.*',
        body: [
          'Första frågan ställs direkt i heron: “Vad behöver du hjälp med?”. Besökaren svarar med ett tryck, får en fråga i taget och lämnar kontaktuppgifter först i sista steget.',
          'Det är byggt på mätning, inte på tycke. På den tidigare prissidan nådde 156 mobilbesökare fram till priset, och 2 av dem började fylla i formuläret under det. Besökare trycker på knappar men fyller sällan i fält.',
          'Samma flöde finns på startsidan, tjänstesidorna, ortssidorna och landningssidorna, så att varje väg in leder till samma enkla första steg.',
        ],
        scene: {
          key: 'flow',
          alt: 'Frågeflödet på mobil i tre skärmar: första frågan i heron, “Vilket tak har du idag?” och kontaktsteget.',
        },
      },
      {
        title: 'Priset på skärmen. *Innan någon ber om uppgifter.*',
        body: [
          'Villaägare som söker på takbyte vill först veta ungefär vad det kostar. Prisguiden låter dem välja material och takyta och visar ett prisspann direkt, efter ROT-avdrag, utan att fråga efter namn eller telefon.',
          'Först därefter kommer erbjudandet: en kostnadsfri takkontroll som ger ett fast pris. Spannet är medvetet ett spann. Det ska ge besökaren ett svar, men aldrig ta bort skälet att höra av sig.',
          'Samma kalkyl ligger direkt under heron på landningssidan för takbyte, eftersom en stor del av annonssökningarna handlar om pris per kvadratmeter.',
        ],
        scene: {
          key: 'price',
          alt: 'Prisguiden med valt material, takyta och prisspann, följt av knappen “Boka kostnadsfri takkontroll”.',
        },
      },
      {
        title: 'Annonser som sköts *på fasta pass.*',
        body: [
          'Google Ads körs agentiskt via Cogny, som ger agenterna läs- och skrivåtkomst till annonskontot, GA4, Search Console och Tag Manager. Agenten analyserar, föreslår och genomför. Jag godkänner varje ändring i kontot innan den görs.',
          'Annonstrafiken landar på egna konverteringssidor utan meny och utan länkar ut: en för den som söker en takläggare, där betyg, antal tak och garanti står före första frågan, och en för den som söker takbyte, med priskalkylen överst.',
          'Arbetet går på fyra återkommande pass i stället för när någon har tid. En sorts ändring görs i taget, så att nästa veckorapport kan säga vad den gav.',
        ],
        cards: [
          { title: 'Veckorapport', body: 'Varje måndag: kostnad, klick, leads per kampanj och vad som ändrats sedan sist.' },
          { title: 'Sökordsvarv', body: 'Varannan vecka: söktermer gås igenom, negativa sökord läggs till och nya förslag tas fram.' },
          { title: 'Månadskoll', body: 'En gång i månaden: budget, kvalitetsresultat, annonstexter och landningssidor.' },
          { title: 'Felsökning', body: 'När något avviker: hela kedjan från annons till inskickad förfrågan kontrolleras steg för steg.' },
        ],
      },
      {
        title: 'Bevisen *i första skärmen.*',
        body: [
          'Ett takbyte är ett stort köp från en firma man aldrig hört talas om. Därför ligger bevisen där besökaren börjar läsa, inte längst ner på sidan.',
          'Jag samlade betygen från BraByggare, Offerta, Servicefinder och Google på ett ställe, ordagrant och med källa. Jag optimerade Googles företagsprofil och bad kunderna lämna omdöme där. Och jag fick Sands att börja fota sina finaste tak med drönare, så att sajten visar riktiga jobb i stället för bildbanksbilder.',
        ],
        cards: [
          { title: '109 omdömen', body: '4,8 av 5 i snitt från fyra plattformar, synliga i heron på startsidan och landningssidorna.' },
          { title: 'Googles företagsprofil', body: 'Optimerad för lokala sökningar, med 5,0 i snitt på Google (december 2026).' },
          { title: 'En hubb för alla projekt', body: 'Över 50 utförda tak på karta, sökbara per taktyp, med egen sida och bilder före och efter.' },
          { title: 'Drönarfoton', body: 'Sands fotar nu sina tak från luften. Bilderna bär heron, projekten och annonserna.' },
        ],
        scene: {
          key: 'proof',
          alt: 'Heron på startsidan med betygsraden och märkena, bredvid projektkartan.',
        },
      },
      {
        title: 'Agenterna bygger. *Jag godkänner.*',
        body: [
          'Hela sajten är byggd av AI-agenter: design, kod och text på över 120 sidor. Jag sätter riktningen, ger återkoppling sektion för sektion och godkänner varje ändring innan den når produktion.',
          'Det fungerar eftersom ramarna är hårda. Varumärkets regler för copy, priser och knapptexter ligger i koden och kontrolleras automatiskt. 42 flödestester går igenom varje väg till en förfrågan på en mobilskärm före varje släpp. Ingen ändring går live om en kontroll är röd.',
          'Allt som agenterna lär sig skrivs ner i samma kodbas: beslut, läget just nu och en loggpost per uppdrag. Nästa agent, oavsett modell eller verktyg, börjar där den förra slutade. Kunskapen sitter i systemet och inte i en konsults huvud.',
        ],
        scene: {
          key: 'review',
          alt: 'Två spår till produktion. En ändring på sajten går genom automatiska kontroller, förhandsvisning och mitt godkännande. En ändring i annonskontot går genom ett förslag med underlag, mitt godkännande och en rad i ändringsloggen.',
        },
      },
      {
        title: 'Tekniken *under huven.*',
        body: ['Plattformen är byggd på öppna, vanliga delar som Sands äger. Det finns ingen inlåsning i ett byråverktyg, och allt ligger i en kodbas som vilken utvecklare eller agent som helst kan ta över.'],
        cards: [
          { title: 'Next.js och React', body: 'Sajten är serverrenderad och byggd för fart: 98 av 100 i Lighthouse på mobil.' },
          { title: 'Sanity', body: 'Innehållssystemet där projekten ligger. Sands lägger själva upp nya tak med bilder.' },
          { title: 'Vercel', body: 'Drift och förhandsvisning. Varje ändring får en egen adress att granska innan den släpps.' },
          { title: 'Cogny', body: 'Kopplingen som låter agenterna läsa och ändra i Google Ads, GA4, Search Console och Tag Manager.' },
          { title: 'AI-agenter', body: 'Claude bygger, testar och analyserar. Reglerna och minnet ligger i kodbasen, så att verktyget går att byta.' },
          { title: 'Leadflödet', body: 'Egen kod från formulär till mejl, logg och bekräftelse. Varje lead bär med sig kanal, sida och sökord.' },
        ],
      },
      {
        title: 'Vad förändrades *för Sands?*',
        body: [
          'Sands har gått från ungefär 5 till 30 leads i månaden. Förfrågningarna kommer nu genom en kanal de äger själva, och varje lead går att följa tillbaka till sökningen bakom den.',
          'Den organiska trafiken har tredubblats. En växande del kommer genom AI: 29 procent av klicken från Google kom via AI-svar under hösten 2026, och ChatGPT har blivit en egen leadkanal med 3 förfrågningar på 26 besök.',
          'Det sista är värt att stanna vid. Den som frågar ChatGPT om en takläggare i sin kommun får ett fåtal namn, inte tio blå länkar. Sidorna per ort och taktyp, med pris, fakta och riktiga omdömen, är byggda för att bli det svaret.',
        ],
        scene: {
          key: 'results',
          alt: 'Från 5 till 30 leads i månaden. Organisk trafik 3x. 98 av 100 i Lighthouse på mobil. 29 % av klicken från Google kommer via AI-svar. ChatGPT är en ny leadkanal med 3 förfrågningar på 26 besök. 4,8 av 5 från 109 omdömen, nu synliga i första skärmen.',
        },
      },
      {
        title: 'Betalt för affärer. *Inget annat.*',
        body: [
          'Jag tar inte betalt per timme. Jag har ingen retainer. Jag tar inte ens betalt per lead. Greow får betalt när Sands gör affär, och bara då.',
          'Det ändrar vad som blir byggt. En byrå som säljer timmar tjänar på att arbetet tar tid. En byrå som säljer leads tjänar på många förfrågningar, oavsett kvalitet. Jag tjänar bara på det som Sands tjänar på, så jag bygger det som leder till ett lagt tak.',
          'Modellen går ihop eftersom arbetet är agentiskt. När agenter gör bygget, testerna och den löpande analysen kan jag ta risken som en traditionell byrå inte har råd med.',
        ],
        scene: {
          key: 'model',
          alt: 'Timmar, retainer och betalt per lead är överstrukna. Betalt per affär är valt.',
        },
      },
      {
        title: 'Vad som är byggt. *Vad som kommer sedan.*',
        body: ['Plattformen byggs i steg, och varje steg ska visa sitt värde i affärer innan nästa börjar.'],
        scene: {
          key: 'roadmap',
          alt: 'Åtta steg. Ny sajt med designsystem är klar. Frågeflöde, prisguide och leadflöde, Google Ads via Cogny samt omdömen, företagsprofil och projekthubb är i bruk. Fördjupade taktyps- och ortssidor byggs nu. Affärer tillbaka till Google Ads, backoffice för leads och annonser i ChatGPT är planerade.',
        },
      },
    ],
    cta: {
      heading: 'Vill du betala för affärer i stället för timmar?',
      button: 'Boka ett samtal',
      service: { label: 'Läs om AI GTM-system', href: '/sv/ai-gtm-system/' },
    },
    seo: {
      title: 'Från 5 till 30 leads i månaden | Sands Entreprenad | Greow',
      description: 'Så byggde Greow en agentisk leadplattform åt takläggaren Sands Entreprenad: ny sajt, Google Ads via Cogny och automatiserat leadflöde. Betalt per affär.',
    },
    heroImage: {
      src: '/images/sands/og-sands-sv.jpg',
      alt: 'Greow och Sands Entreprenad: från 5 till 30 leads i månaden.',
    },
  },
}
