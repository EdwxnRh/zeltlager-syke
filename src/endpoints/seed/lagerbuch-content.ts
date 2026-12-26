/**
 * Startinhalte der Website, übernommen aus dem Entwurf „Im Grünen“ und von
 * zeltlager-syke.de. Werden beim Klick auf „Inhalte einspielen“ im Admin in
 * die Datenbank geschrieben und danach nur noch im Admin gepflegt.
 *
 * Eckdaten stehen als Platzhalter wie {zeitraum} in den Texten, siehe components/Lagerbuch/werte.ts.
 * Text zwischen ==zwei Gleichheitszeichen== wird gelb markiert (noch offen).
 */
import type { Footer, Header, Lager, Page } from '@/payload-types'

type Inline = string | { text: string; url: string } | { bold: string }

const textNode = (text: string, format = 0) => ({
  type: 'text',
  text,
  format,
  mode: 'normal',
  style: '',
  detail: 0,
  version: 1,
})

const inline = (part: Inline) => {
  if (typeof part === 'string') return textNode(part)
  if ('bold' in part) return textNode(part.bold, 1)
  return {
    type: 'link',
    fields: { linkType: 'custom', url: part.url, newTab: false },
    children: [textNode(part.text)],
    format: '',
    indent: 0,
    version: 3,
    direction: 'ltr',
  }
}

const block = (type: 'paragraph' | 'h2' | 'h3', parts: Inline[]) => ({
  ...(type === 'paragraph' ? { type: 'paragraph', textFormat: 0, textStyle: '' } : { type: 'heading', tag: type }),
  children: parts.map(inline),
  format: '',
  indent: 0,
  version: 1,
  direction: 'ltr',
})

/** Baut Rich-Text aus Absätzen. Ein Absatz ist ein String oder eine Liste aus Text und Links. */
export const richText = (...paragraphs: (string | Inline[] | { h2: string } | { h3: string })[]) => ({
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: 'ltr' as const,
    children: paragraphs.map((p) => {
      if (typeof p === 'string') return block('paragraph', [p])
      if (Array.isArray(p)) return block('paragraph', p)
      if ('h2' in p) return block('h2', [p.h2])
      return block('h3', [p.h3])
    }),
  },
})

const EMAIL = 'leitung@zeltlager-syke.de'

export const lagerData: Omit<Lager, 'id' | 'createdAt' | 'updatedAt'> = {
  jahr: 2027,
  beginn: '2027-08-06T10:00:00.000Z',
  ende: '2027-08-15T10:00:00.000Z',
  alter: '8 bis 14 Jahre',
  email: EMAIL,
  notfallnummer: '0176 55055907',
  leitung: [{ name: 'Alia Bormann' }, { name: 'Lena Demske' }, { name: 'Edwin Rheindt' }],
  team: 'Rund 14',
  finanzhilfe: 'Jutta Sievers',
  zeltplatzVorjahr: 'Langwege bei Dinklage',
  anmeldeschluss: '2027-07-06T10:00:00.000Z',
  absageTage: 14,
  beitragshinweis: '==Stand 2026, vorläufig==',
  lagershopPreis: '1 €',
  anmeldeLink: '',
  knopfVorher: 'Bescheid bekommen',
  knopfOffen: 'Kind anmelden',
  hinweisleiste: '',
  preise: { erstes: 130, zweites: 120, weitere: 105 },
  konto: { iban: 'DE82 2915 1700 1012 0438 71', verwendungszweck: 'Name Ihres Kindes' },
}

export const headerData: Omit<Header, 'id' | 'createdAt' | 'updatedAt'> = {
  navItems: [
    { label: 'Ein Tag', url: '/ein-tag' },
    { label: 'Betreuung', url: '/betreuung' },
    { label: 'Heimweh', url: '/erstes-mal' },
    { label: 'Packliste', url: '/packliste' },
    { label: 'Anmeldung', url: '/anmeldung' },
    { label: 'Fragen', url: '/fragen' },
  ],
  menue: [
    {
      titel: 'Kennenlernen',
      links: [
        { label: 'Ein Tag im Lager', url: '/ein-tag' },
        { label: 'Betreuung und Sicherheit', url: '/betreuung' },
        { label: 'Zum ersten Mal weg', url: '/erstes-mal' },
      ],
    },
    {
      titel: 'Vorbereiten',
      links: [
        { label: 'Anmeldung und Beitrag', url: '/anmeldung' },
        { label: 'Packliste', url: '/packliste' },
      ],
    },
    { titel: 'Im {monat}', links: [{ label: 'Während des Lagers', url: '/waehrend-des-lagers' }] },
    { titel: 'Alles andere', links: [{ label: 'Fragen und Kontakt', url: '/fragen' }] },
  ],
  leisteText: 'Fragen',
  leisteLink: '/fragen',
}

/** Bild-Schlüssel (Dateiname ohne Endung) → ID in den Medien. Fehlt ein Bild, bleibt sein Platz grün. */
export type Bilder = Record<string, number>
/** Seitenadresse → ID, für die Verweise unter „Weiterlesen“. */
export type SeitenIds = Record<string, number>

export const footerData = (b: Bilder): Omit<Footer, 'id' | 'createdAt' | 'updatedAt'> => ({
  titel: 'Bis zum Sommer!',
  beschreibung: '{leitung} leiten das Lager.',
  anschrift: 'Kath. Kirche Sankt Paulus\nAuf den Wührden 15\n28857 Syke',
  links: [
    ...(headerData.navItems || []),
    { label: 'Während des Lagers', url: '/waehrend-des-lagers' },
    { label: 'Impressum', url: '/impressum-datenschutz#impressum' },
    { label: 'Datenschutz', url: '/impressum-datenschutz#datenschutz' },
  ],
  bilder: ['g-banner', 'g-see', 'kiosk', 'g-wald', 'wiese', 'g-feuer'].map((k) => b[k]).filter(Boolean),
})

/** Bildbeschreibung und Fokuspunkt (Prozent von links und oben) der Startbilder. */
export const bilder: Record<string, { alt: string; fokus: [number, number] }> = {
  'g-zelte': { alt: 'Zeltkreis mit Lagerfeuer, Kindern und dem Lagerbanner', fokus: [62, 25] },
  'g-kueche': { alt: 'Kinder stehen an der Lagerküche an', fokus: [55, 50] },
  'g-wald': { alt: 'Kinder vor einem Waldlager', fokus: [62, 50] },
  'g-kiosk': { alt: 'Kinder vor dem Lagershop', fokus: [62, 50] },
  'g-see': { alt: 'Kinder baden im See', fokus: [72, 42] },
  'g-feuer': { alt: 'Kinder sitzen am Lagerfeuer', fokus: [55, 50] },
  'g-banner': { alt: 'Bannerdiebe schleichen sich nachts an die Fahne', fokus: [70, 50] },
  'g-wiese': { alt: 'Bühne, Zelte und Badesee', fokus: [50, 40] },
  'g-sani': { alt: 'Sanitätszelt und Team auf dem Zeltplatz', fokus: [57, 50] },
  'g-leitung': { alt: 'Das Team am Leitungszelt', fokus: [50, 45] },
  'g-pfarrheim': { alt: 'Kinder steigen am Pfarrheim in den Bus', fokus: [72, 50] },
  'g-plan': { alt: 'Lagerplan von oben', fokus: [50, 50] },
  zelte: { alt: 'Zelte im Kreis', fokus: [50, 39] },
  see: { alt: 'Kinder im See', fokus: [52, 25] },
  feuer: { alt: 'Kinder am Feuer', fokus: [52, 28] },
  kiosk: { alt: 'Lagershop', fokus: [50, 42] },
  kueche: { alt: 'Kinder sitzen an Tischen vor der Küche', fokus: [55, 55] },
  wald: { alt: 'Geländespiel im Wald', fokus: [50, 35] },
  wiese: { alt: 'Show auf der Lagerbühne', fokus: [50, 35] },
  banner: { alt: 'Bannerdiebe in der Nacht', fokus: [60, 40] },
  leitung: { alt: 'Leitungszelt', fokus: [50, 50] },
}

type Layout = Page['layout']
type Seite = {
  title: string
  slug: string
  _status: 'published'
  layout: Layout
  vorschau?: Page['vorschau']
  meta: { title: string; description: string }
}

const anmeldung = { art: 'anmeldung' as const }
const zu = (text: string, link: string) => ({ art: 'link' as const, text, link })
const weiter = (ids: SeitenIds, ...slugs: string[]): Layout[number] => ({
  blockType: 'lbWeiter',
  titel: 'Das könnte Sie auch interessieren',
  seiten: slugs.map((s) => ids[s]).filter(Boolean),
})

export const startseite = (b: Bilder): Seite => ({
  title: 'Startseite',
  slug: 'home',
  _status: 'published',
  layout: [
    {
      blockType: 'lbHero',
      titel: 'Zeltlager Syke',
      text: '{Tage} Tage draußen für Kinder von {alter}. Vom {zeitraum} {jahr}.',
      bild: b['g-zelte'],
      kranzRechts: '{Tage} Tage draußen ✦ Seit mehr als zwanzig Sommern ✦ Ab Syke',
      kranzLinks: 'Lagerfeuer und Murmelrunde ✦ Geländespiele und Wasserschlacht',
    },
    {
      blockType: 'lbEckdaten',
      eintraege: [
        { bezeichnung: 'Beitrag', wert: '{preis}', zusatz: '{beitragshinweis}' },
        { bezeichnung: 'Team', wert: '{team}', zusatz: 'Alle mit Juleica' },
        { bezeichnung: 'Abfahrt', wert: 'Pfarrheim Syke', zusatz: '{abfahrtszeit}' },
        { bezeichnung: 'Anmeldung', wert: '{anmeldestatus}', zusatz: 'Start: {anmeldestart}' },
      ],
    },
    {
      blockType: 'lbSchnellwahl',
      titel: 'Was möchten Sie wissen?',
      kacheln: [
        { symbol: 'uhr', text: 'Was machen die Kinder?', link: '/ein-tag' },
        { symbol: 'team', text: 'Wer passt auf?', link: '/betreuung' },
        { symbol: 'heimweh', text: 'Und bei Heimweh?', link: '/erstes-mal' },
        { symbol: 'muenzen', text: 'Was kostet es, und wann geht es los?', link: '/anmeldung' },
        { symbol: 'rucksack', text: 'Was muss mit?', link: '/packliste' },
        { symbol: 'frage', text: 'Ich habe eine andere Frage', link: '/fragen' },
      ],
    },
    {
      blockType: 'lbRundbilder',
      titel: 'Freunde finden, Neues wagen, draußen sein',
      text: 'Lagerfeuer, Geländespiele, Schwimmen und jedes Jahr etwas Neues. So sehen {tage} Tage im {monat} bei uns aus.',
      bilder: ['zelte', 'see', 'feuer', 'kiosk', 'kueche'].map((k) => b[k]).filter(Boolean),
      knopf: zu('Einen Tag miterleben', '/ein-tag'),
    },
    {
      blockType: 'lbProgramm',
      schild: 'Programm',
      titel: 'Langweilig wird es nicht',
      karten: [
        { bild: b.wald, titel: 'Geländespiele', text: 'Dazu Laufspiele am Vormittag.' },
        { bild: b.see, titel: 'Schwimmen', text: 'Und natürlich die Wasserschlacht.' },
        { bild: b.feuer, titel: 'Lagerfeuer', text: 'An manchen Abenden auch eine Nachtwanderung.' },
        { bild: b.wiese, titel: 'Shows und Workshops', text: 'Oder ein Ausflug in die Stadt.' },
        { bild: b.banner, titel: 'Bannerüberfall', text: 'Nachts wollen Diebe unsere Fahne klauen. Eltern dürfen mitklauen.' },
      ],
    },
    {
      blockType: 'lbVertrauen',
      titel: 'Ihr Kind ist gut aufgehoben',
      bild: b['g-sani'],
      schilder: [{ text: 'Juleica' }, { text: 'Sanitäter:innen' }, { text: 'Tag und Nacht da' }],
      punkte: [
        {
          titel: '{team} ausgebildete Teamer:innen',
          text: 'Einwöchiger Kurs und zwei Fortbildungen, alle zwei Jahre aufgefrischt.',
        },
        { titel: 'Hilfe, wenn Ihr Kind krank wird', text: 'Wir informieren Sie umgehend und finden zusammen eine Lösung.' },
        { titel: 'Notfallnummer während des Lagers', text: '{notfall_link}' },
      ],
      knopf: zu('Mehr zur Betreuung', '/betreuung'),
    },
    {
      blockType: 'lbZitat',
      schild: 'Heimweh',
      titel: 'Und wenn es zu Hause doch schöner ist?',
      bilder: ['feuer', 'zelte', 'see'].map((k) => b[k]).filter(Boolean),
      text: 'Heimweh ist ganz normal. Gerade in den ersten Tagen vermissen manche Kinder ihr Zuhause. Unsere Teamer:innen kennen das und sind dann besonders für Ihr Kind da.',
      zusatz: 'Wer zu Hause anrufen möchte, kann uns jederzeit ansprechen.',
      knopf: zu('Tipps und Postkarte', '/erstes-mal'),
    },
    {
      blockType: 'lbPlan',
      anker: 'plan',
      schild: 'Rundgang',
      titel: 'Unser Lagerplan',
      text: 'Tippen Sie auf eine Nadel. Der Plan zeigt ein Beispiel.',
      bild: b['g-plan'],
      orte: [
        { name: 'Zeltkreis', x: 59, y: 41, text: 'Hier schlafen die Kinder. Um 22 Uhr ist Murmelrunde.', bild: b['g-zelte'] },
        { name: 'Lagerküche', x: 27, y: 53, text: 'Frühstück, warmes Mittagessen und Abendessen.', bild: b['g-kueche'] },
        { name: 'Leitungszelt', x: 37, y: 69, text: 'Für alle Fragen, auch zu Medikamenten.', bild: b['g-leitung'] },
        { name: 'Lagershop', x: 52, y: 65, text: 'Süßigkeiten für {lagershop_preis}. Öffnet nach dem Mittagessen.', bild: b['g-kiosk'] },
        { name: 'Bühne', x: 77, y: 62, text: 'Für Spielshows am Abend.', bild: b['g-wiese'] },
        { name: 'Wasser', x: 84, y: 37, text: 'Schwimmen und Wasserschlacht.', bild: b['g-see'] },
        { name: 'Banner', x: 45, y: 35, text: 'Unsere Fahne. Nachts wollen Bannerdiebe sie klauen.', bild: b['g-banner'] },
      ],
    },
    {
      blockType: 'lbTermine',
      anker: 'termine',
      schild: 'Vormerken',
      titel: 'Diese Tage zählen',
      darstellung: 'uebersicht',
      termine: [
        { titel: 'Anmeldeschluss, voraussichtlich', ohneDatum: '{anmeldeschluss}', text: 'Start: {anmeldestart}' },
        { titel: 'Kostenfrei absagen', ohneDatum: 'bis {absagefrist}' },
        { titel: 'Abfahrt und Rückkehr', ohneDatum: '{beginn_und_ende}', text: 'Pfarrheim Syke' },
      ],
      anmeldeKnopf: true,
      knopf: zu('Alles zur Anmeldung', '/anmeldung'),
    },
    { blockType: 'lbNeuigkeiten', anker: 'neuigkeiten', titel: 'Neuigkeiten', anzahl: 3 },
    {
      blockType: 'lbEinladungen',
      karten: [
        {
          titel: 'Schon angemeldet?',
          bild: b['g-kueche'],
          text: 'Packen Sie zusammen und haken Sie ab.',
          knopf: zu('Zur Packliste', '/packliste'),
        },
        { titel: 'Neu bei uns?', bild: b['g-feuer'], text: 'Wir schreiben Ihnen, sobald die Anmeldung öffnet.', knopf: anmeldung },
      ],
    },
  ],
  meta: {
    title: 'Zeltlager Syke {jahr} · Sommerfreizeit für Kinder von {alter}',
    description:
      'Zeltlager Syke {jahr}: {tage} Tage Sommerfreizeit vom {zeitraum} für Kinder von {alter} Jahren. Natur, Abenteuer und Freundschaft mit erfahrenen Teamer:innen der St.-Paulus-Kirchengemeinde Syke.',
  },
})

const offen = (t: string) => `==${t}==`

const fragen: Extract<Layout[number], { blockType: 'lbFaq' }>['fragen'] = [
  {
    frage: 'Was passiert, wenn mein Kind Heimweh hat?',
    thema: 'Betreuung und Gesundheit',
    antwort: richText('Heimweh ist ganz normal, gerade in den ersten Tagen. Unsere Teamer:innen kennen das und sind dann besonders für Ihr Kind da. Jeden Abend gibt es im Zelt eine Murmelrunde.'),
    suchworte: 'traurig weinen vermissen angst allein nacht',
  },
  {
    frage: 'Wer betreut die Kinder?',
    thema: 'Betreuung und Gesundheit',
    antwort: richText('{team} ehrenamtliche Teamer:innen, rund um die Uhr. Alle haben die Juleica, die Jugendleiter-Card: ein einwöchiger Kurs und zwei Fortbildungen, aufgefrischt alle zwei Jahre.'),
    suchworte: 'aufsicht betreuer ausbildung schlüssel leitung juleica',
  },
  {
    frage: 'Was ist, wenn mein Kind krank wird?',
    thema: 'Betreuung und Gesundheit',
    antwort: richText('Einige Teamer:innen sind Sanitäter:innen. Wird Ihr Kind krank, informieren wir Sie umgehend und finden gemeinsam eine Lösung.'),
    suchworte: 'arzt fieber verletzt unfall erste hilfe',
  },
  {
    frage: 'Wie geben wir Medikamente und Allergien an?',
    thema: 'Betreuung und Gesundheit',
    antwort: richText('Tragen Sie beides in die Gesundheitserklärung ein. ==Medikamente geben Sie beschriftet bei der Leitung ab.=='),
    suchworte: 'allergie asthma tabletten unverträglichkeit gesundheit',
  },
  {
    frage: 'Wie sicher ist das Schwimmen?',
    thema: 'Betreuung und Gesundheit',
    antwort: richText('Einige Teamer:innen sind ausgebildete Rettungsschwimmer:innen.'),
    suchworte: 'wasser see schwimmbad kanu rettung',
  },
  {
    frage: 'Kann mein Kind zu Hause anrufen?',
    thema: 'Kontakt nach Hause',
    antwort: richText('Ja, in den Workshop-Zeiten. Und wer zwischendurch anrufen möchte, kann uns jederzeit ansprechen. Bitte rufen Sie selbst nur im Notfall an.'),
    suchworte: 'telefon telefonieren handy smartphone erreichen',
  },
  {
    frage: 'Darf ein eigenes Handy mit?',
    thema: 'Kontakt nach Hause',
    antwort: richText('==Die Handyregel für {jahr} ergänzen wir noch.=='),
    suchworte: 'smartphone telefon regel',
  },
  {
    frage: 'Dürfen wir zu Besuch kommen?',
    thema: 'Kontakt nach Hause',
    antwort: richText('Tagsüber bitte lieber nicht. Nachts schon eher: Beim Bannerüberfall sind Eltern als Bannerdiebe herzlich eingeladen.'),
    suchworte: 'besuchen eltern banner',
  },
  {
    frage: 'Wann und wie melden wir unser Kind an?',
    thema: 'Geld und Anmeldung',
    antwort: richText('Online über unser Formular. Start für {jahr}: {anmeldestart}. Wenn Sie uns kurz schreiben, geben wir Ihnen Bescheid. Die Plätze sind begrenzt.'),
    suchworte: 'anmeldung formular buchen platz frist registrieren start',
  },
  {
    frage: 'Was ist im Beitrag enthalten?',
    thema: 'Geld und Anmeldung',
    antwort: richText('Verpflegung, Betreuung rund um die Uhr, Programm und Ausflüge. Dazu kommt nur ein kleines Taschengeld für den Lagershop. Süßigkeiten kosten dort {lagershop_preis}.'),
    suchworte: 'kosten preis taschengeld geld beitrag',
  },
  {
    frage: 'Und wenn der Beitrag für uns zu hoch ist?',
    thema: 'Geld und Anmeldung',
    antwort: richText('Geld soll kein Grund sein, zu Hause zu bleiben. {finanzhilfe} hilft vertraulich weiter. Schreiben Sie uns einfach.'),
    suchworte: 'zuschuss unterstützung ermäßigung finanziell teuer',
  },
  {
    frage: 'Können wir wieder absagen?',
    thema: 'Geld und Anmeldung',
    antwort: richText('Bis zum {absagefrist} {jahr} kostenfrei. In Einzelfällen erstatten wir den Beitrag auch danach noch.'),
    suchworte: 'stornieren rücktritt abmelden',
  },
  {
    frage: 'Was gibt es zu essen?',
    thema: 'Alltag im Lager',
    antwort: richText('Frühstück, warmes Mittagessen und Abendessen aus der eigenen Lagerküche, zum Beispiel Chili con Carne, Burger oder Curry. ==Angaben zu vegetarischem Essen ergänzen wir noch.=='),
    suchworte: 'vegetarisch vegan küche verpflegung allergie',
  },
  {
    frage: 'Mein Kind war noch nie so lange weg. Geht das?',
    thema: 'Alltag im Lager',
    antwort: richText('So klappt der Start: Packen Sie gemeinsam, reden Sie vorher über Heimweh und schreiben Sie eine Postkarte. Post wird im Lager mit großer Freude geöffnet.'),
    suchworte: 'erstes mal neu vorbereitung brief post alter',
  },
  {
    frage: 'Wo ist das Lager und wie kommen die Kinder hin?',
    thema: 'Alltag im Lager',
    antwort: richText('Abfahrt und Rückkehr sind am Pfarrheim der St.-Paulus-Gemeinde in Syke. Abfahrt am {beginn}: {abfahrtszeit}. Rückkehr am {ende}: {rueckkehrzeit}. Zeltplatz {jahr}: {zeltplatz}. {vorjahr} waren wir in {zeltplatz_vorjahr}.'),
    suchworte: 'ort anreise abfahrt bus treffpunkt zeltplatz uhrzeit adresse wo',
  },
  {
    frage: 'Muss mein Kind katholisch sein?',
    thema: 'Alltag im Lager',
    antwort: richText('Nein. Veranstalter ist die katholische St.-Paulus-Kirchengemeinde Syke, aber das Lager ist offen für alle Kinder, egal welcher Konfession.'),
    suchworte: 'kirche religion konfession evangelisch glaube träger veranstalter',
  },
  {
    frage: 'Was passiert mit Fundsachen?',
    thema: 'Alltag im Lager',
    antwort: richText('Die verteilen wir direkt bei der Ankunft, bevor Sie Ihr Kind abholen.'),
    suchworte: 'verloren vergessen rückkehr',
  },
]

export const unterseiten = (b: Bilder, ids: SeitenIds): Seite[] => [
  {
    title: 'Ein Tag im Lager',
    slug: 'ein-tag',
    _status: 'published',
    vorschau: {
      text: 'Vom Wecken bis zur Murmelrunde',
      bild: b['g-see'],
      suchworte: 'Tagesablauf Programm Aktivitäten Uhrzeit Wecken Schlafen Spiele Workshop Ausflug Nachtwanderung',
    },
    layout: [
      {
        blockType: 'lbSeitenkopf',
        schild: 'Programm',
        titel: 'Ein Tag im Lager',
        text: 'Scrollen Sie einmal vom Wecken bis zur Nachtruhe. So sieht ein üblicher Tag aus.',
        bild: b['g-wiese'],
      },
      {
        blockType: 'lbTagesablauf',
        eintraege: [
          { zeit: '7:45', kurz: 'Wecken', titel: 'Guten Morgen!', text: 'Der Tag beginnt um Viertel vor acht im Zeltkreis.', bild: b['g-zelte'] },
          {
            zeit: '8:15',
            kurz: 'Frühstück',
            titel: 'Erst mal stärken',
            text: 'Nach dem gemeinsamen Tageseinstieg gibt es Frühstück aus der Lagerküche.',
            merkTitel: 'Essen und Allergien',
            merkText: `Tragen Sie Allergien und Unverträglichkeiten in die Gesundheitserklärung ein. ${offen('Angaben zu vegetarischem Essen folgen.')}`,
            bild: b['g-kueche'],
          },
          {
            zeit: 'Vormittag',
            kurz: 'Programm',
            titel: 'Raus ins Abenteuer',
            text: 'Laufspiele, Workshops oder ein Stadtausflug. Jedes Jahr kommt etwas Neues dazu, zum Beispiel Bouldern oder Kanufahren.',
            merkTitel: 'Kurz zu Hause anrufen?',
            merkText: 'Das geht in den Workshop-Zeiten.',
            bild: b['g-wald'],
          },
          {
            zeit: '12:30',
            kurz: 'Mittagessen',
            titel: 'Mittag und Lagershop',
            text: 'Mittags wird warm gegessen, zum Beispiel Chili con Carne, Burger oder Curry. Danach öffnet der Lagershop, und es ist Zeit für Pause, Aufräumen und Dusche.',
            merkTitel: 'Taschengeld',
            merkText: 'Süßigkeiten kosten {lagershop_preis}. Ein kleiner Betrag in Münzen reicht.',
            bild: b['g-kiosk'],
          },
          {
            zeit: '15:00',
            kurz: 'Nachmittag',
            titel: 'Wald oder Wasser',
            text: 'Am Nachmittag geht es ins Geländespiel, zum Schwimmen oder in die Wasserschlacht.',
            merkTitel: 'Rund ums Baden',
            merkText: 'Einige Teamer:innen sind ausgebildete Rettungsschwimmer:innen.',
            bild: b['g-see'],
          },
          { zeit: '18:30', kurz: 'Abendessen', titel: 'Alle an einen Tisch', text: 'Abendessen, erzählen, durchatmen.', bild: b.kueche },
          {
            zeit: 'Abends',
            kurz: 'Abendprogramm',
            titel: 'Bühne frei',
            text: 'Spielshow, Lagerfeuer oder Nachtwanderung. Jeder Abend ist anders.',
            bild: b['g-feuer'],
          },
          {
            zeit: '22:00',
            kurz: 'Murmelrunde',
            titel: 'Wie war dein Tag?',
            text: 'Zähne putzen, ab in den Schlafsack, und dann reden alle im Zelt noch einmal mit ihren Teamer:innen. Danach darf nur noch eins die Kinder wecken: der Bannerüberfall.',
            merkTitel: 'Eltern als Bannerdiebe',
            merkText: 'Nachts versuchen Diebe, unsere Fahne zu klauen. Sie sind herzlich eingeladen mitzumachen.',
            bild: b['g-banner'],
          },
        ],
      },
      weiter(ids, 'erstes-mal', 'packliste'),
    ],
    meta: {
      title: 'Ein Tag im Lager',
      description: 'So sieht ein Tag im Zeltlager Syke aus: Geländespiele, Workshops, Schwimmen, Lagerfeuer und die Murmelrunde um 22 Uhr.',
    },
  },
  {
    title: 'Betreuung und Sicherheit',
    slug: 'betreuung',
    _status: 'published',
    vorschau: {
      text: 'Wer für Ihr Kind da ist',
      bild: b['g-sani'],
      suchworte: 'Team Betreuer Juleica Leitung Sanitäter krank Medikamente Allergie Schwimmen Aufsicht Führungszeugnis Notfall',
    },
    layout: [
      {
        blockType: 'lbSeitenkopf',
        schild: 'Betreuung',
        titel: 'Wer für Ihr Kind da ist',
        text: '{team} Teamer:innen, Tag und Nacht. Alle ausgebildet, alle ehrenamtlich dabei.',
        bild: b['g-leitung'],
      },
      {
        blockType: 'lbLeute',
        schild: 'Lagerleitung',
        titel: 'Ihre Ansprechpartner',
        text: 'Schreiben Sie uns, bevor aus einer Frage eine Sorge wird.',
      },
      {
        blockType: 'lbKarten',
        titel: 'Was unser Team mitbringt',
        farbe: 'blatt',
        spalten: 'drei',
        karten: [
          {
            symbol: 'team',
            titel: 'Juleica für alle',
            text: 'Die Jugendleiter-Card setzt einen einwöchigen Kurs und zwei Fortbildungen voraus. Alle zwei Jahre wird sie aufgefrischt.',
          },
          { symbol: 'erstehilfe', titel: 'Sanitäter:innen', text: 'Einige aus dem Team sind für den Ernstfall ausgebildet.' },
          {
            symbol: 'rettungsring',
            titel: 'Rettungsschwimmer:innen',
            text: 'Einige aus dem Team haben die Ausbildung, denn Baden gehört zum Programm.',
          },
        ],
      },
      {
        blockType: 'lbKarten',
        titel: 'Wenn etwas ist',
        farbe: 'dunkel',
        spalten: 'zwei',
        karten: [
          {
            symbol: 'medizin',
            titel: 'Medikamente und Allergien',
            text: `Alles Wichtige steht in der Gesundheitserklärung, die Sie vor der Abfahrt ausfüllen. ${offen('Medikamente geben Sie beschriftet bei der Leitung ab.')}`,
          },
          { symbol: 'telefon', titel: 'Ihr Kind wird krank', text: 'Wir informieren Sie umgehend und finden gemeinsam eine Lösung.' },
          {
            symbol: 'heimweh',
            titel: 'Ihr Kind hat Heimweh',
            text: 'Das Team kennt das und nimmt sich Zeit. [Mehr zum ersten Mal weg](/erstes-mal)',
          },
          {
            symbol: 'gespraech',
            titel: 'Sie haben ein ungutes Gefühl',
            text: 'Schreiben Sie der Lagerleitung. Während des Lagers gibt es für Notfälle eine [eigene Nummer](/waehrend-des-lagers).',
          },
        ],
      },
      {
        blockType: 'lbZweispaltig',
        schild: 'Kinderschutz',
        titel: 'Das dürfen Sie uns fragen',
        text: 'Gute Lager beantworten diese Fragen offen. Unsere Antworten ergänzen wir hier.',
        farbe: 'hell',
        fragen: [
          { text: `Wie viele Kinder betreut eine Person? ${offen('folgt')}` },
          { text: `Liegt ein erweitertes Führungszeugnis vor? ${offen('folgt')}` },
          { text: `Wer ist Ansprechperson für Kinderschutz? ${offen('folgt')}` },
          { text: `Wie werden die Zelte eingeteilt? ${offen('folgt')}` },
        ],
      },
      {
        blockType: 'lbZweispaltig',
        schild: 'Über uns',
        titel: 'Seit mehr als zwanzig Sommern',
        farbe: 'gruen',
        textRechts:
          'Das Zeltlager gehört zur katholischen St.-Paulus-Kirchengemeinde Syke in der Pfarreiengemeinschaft Emmaus. Mitfahren können alle Kinder, egal welcher Konfession. Wir danken dem Bonifatiuswerk für die Unterstützung.',
      },
      weiter(ids, 'erstes-mal', 'waehrend-des-lagers'),
    ],
    meta: {
      title: 'Betreuung und Sicherheit',
      description: '{team} ehrenamtliche Teamer:innen mit Juleica betreuen die Kinder im Zeltlager Syke rund um die Uhr. So sorgen wir für Sicherheit.',
    },
  },
  {
    title: 'Zum ersten Mal weg',
    slug: 'erstes-mal',
    _status: 'published',
    vorschau: {
      text: 'Heimweh, Abschied und Post',
      bild: b['g-feuer'],
      suchworte: 'Heimweh traurig Angst Postkarte Brief Abschied vorbereiten',
    },
    layout: [
      {
        blockType: 'lbSeitenkopf',
        schild: 'Heimweh',
        titel: 'Zum ersten Mal so lange weg',
        text: 'Aufregend für Ihr Kind, und für Sie auch. Mit ein wenig Vorbereitung klappt der Start leichter.',
        bild: b['g-feuer'],
      },
      {
        blockType: 'lbZitat',
        text: 'Heimweh ist ganz normal. Gerade in den ersten Tagen vermissen manche Kinder ihr Zuhause. Unsere Teamer:innen kennen das und sind dann besonders für Ihr Kind da.',
      },
      {
        blockType: 'lbAufklappen',
        schild: 'Zusammen lesen',
        titel: 'Was Kinder wissen wollen',
        text: 'Lesen Sie die Fragen mit Ihrem Kind. Die Antworten sind für Ihr Kind geschrieben.',
        fragen: [
          {
            frage: 'Und wenn ich dich vermisse?',
            antwort: 'Das geht vielen so, gerade am Anfang. Sag deinen Teamer:innen Bescheid. Die kennen das und sind dann besonders für dich da.',
          },
          { frage: 'Kann ich zu Hause anrufen?', antwort: 'Ja, in den Workshop-Zeiten. Und wenn es dazwischen drückt, frag einfach.' },
          { frage: 'Was, wenn ich krank werde?', antwort: 'Im Team sind Sanitäter:innen. Und wir sagen deinen Eltern Bescheid.' },
          { frage: 'Was, wenn ich etwas verliere?', antwort: 'Fundsachen heben wir auf. Am Pfarrheim bekommst du sie wieder.' },
          {
            frage: 'Und wenn nachts etwas passiert?',
            antwort: 'Vielleicht ist es der Bannerüberfall! Dann klaut jemand unsere Fahne, und ihr rettet sie.',
          },
        ],
      },
      {
        blockType: 'lbKarten',
        titel: 'So helfen Sie',
        farbe: 'blatt',
        spalten: 'drei',
        karten: [
          {
            symbol: 'rucksack',
            ton: 'gelb',
            titel: 'Vor der Abfahrt',
            text: 'Packen Sie gemeinsam. Zeigen Sie auf dem Kalender, wie lange {tage} Tage sind. Ein Kuscheltier oder Foto hilft vielen Kindern am Abend.',
          },
          {
            symbol: 'bus',
            titel: 'Beim Abschied',
            text: 'Sprechen Sie über das, worauf sich Ihr Kind freut. Ein kurzer, fröhlicher Abschied macht es leichter.',
          },
          {
            symbol: 'gespraech',
            ton: 'gruen',
            titel: 'Am Telefon',
            text: 'Fragen Sie nach schönen Erlebnissen. Geschichten von zu Hause machen die Sehnsucht oft größer.',
          },
        ],
        fussnote: `Zum Teil nach [Tipps der AOK gegen Heimweh](https://www.aok.de/pk/magazin/familie/eltern/das-hilft-kindern-bei-heimweh/?reg=nw). ${offen('Wie wir ein vorzeitiges Abholen regeln, ergänzen wir noch.')}`,
      },
      {
        blockType: 'lbPostkarte',
        anker: 'postkarte',
        schild: 'Post',
        titel: 'Schreiben Sie eine Postkarte',
        text: 'Post wird im Lager mit großer Freude geöffnet. Tippen Sie auf einen Satz oder schreiben Sie selbst, dann übertragen Sie den Text auf eine echte Karte.',
        saetze: [
          { text: 'Ich bin gespannt, was du alles erzählst!' },
          { text: 'Was war heute das Beste am Tag?' },
          { text: 'Habt ihr das Banner verteidigt?' },
          { text: 'Genieß das Lagerfeuer für mich mit.' },
          { text: 'Mit wem hast du heute gelacht?' },
          { text: 'Du machst das super.' },
        ],
        hinweis: 'Postadresse des Lagers: {postadresse}',
      },
      weiter(ids, 'ein-tag', 'packliste'),
    ],
    meta: {
      title: 'Zum ersten Mal weg: Heimweh und Vorbereitung',
      description: 'Heimweh im Zeltlager ist normal. Tipps für Eltern vor der Abfahrt, beim Abschied und am Telefon, dazu Ideen für eine Postkarte.',
    },
  },
  {
    title: 'Packliste',
    slug: 'packliste',
    _status: 'published',
    vorschau: {
      text: 'Zum Abhaken, am besten zusammen',
      bild: b['g-kiosk'],
      suchworte: 'Packliste Koffer Schlafsack Isomatte Kleidung Rucksack mitnehmen Handtuch Formulare',
    },
    layout: [
      {
        blockType: 'lbSeitenkopf',
        schild: 'Packliste',
        titel: 'Was in den Rucksack kommt',
        text: 'Haken Sie zusammen mit Ihrem Kind ab. Dann weiß es im Lager, wo alles steckt.',
        bild: b['g-kiosk'],
      },
      {
        blockType: 'lbPackliste',
        kategorien: [
          {
            name: 'Schlafen',
            gegenstaende: [{ name: 'Schlafsack' }, { name: 'Isomatte' }, { name: 'Kuscheltier oder Foto', hinweis: offen('Vorschlag') }],
          },
          {
            name: 'Anziehen',
            gegenstaende: [
              { name: 'Wetterfeste Kleidung' },
              { name: 'Wechselkleidung' },
              { name: 'Festes Schuhwerk' },
              { name: 'Unterwäsche und Socken', hinweis: offen('Vorschlag') },
            ],
          },
          {
            name: 'Wasser und Sonne',
            gegenstaende: [
              { name: 'Badesachen' },
              { name: 'Kopfbedeckung' },
              { name: 'Sonnencreme' },
              { name: 'Insektenschutz' },
              { name: 'Handtuch', hinweis: offen('Vorschlag') },
              { name: 'Zahnbürste und Waschzeug', hinweis: offen('Vorschlag') },
            ],
          },
          {
            name: 'Für unterwegs',
            gegenstaende: [
              { name: 'Rucksack' },
              { name: 'Trinkflasche' },
              { name: 'Kleines Taschengeld', hinweis: 'Am liebsten in Münzen' },
              { name: 'Taschenlampe', hinweis: offen('Vorschlag') },
            ],
          },
          {
            name: 'Papiere für die Abfahrt',
            gegenstaende: [
              { name: 'Einverständniserklärung' },
              { name: 'Gesundheitserklärung', hinweis: 'Mit Allergien und Medikamenten' },
              { name: 'Datenschutzerklärung' },
              { name: 'Krankenkassenkarte', hinweis: offen('Vorschlag') },
            ],
          },
        ],
      },
      {
        blockType: 'lbKarten',
        farbe: 'hell',
        spalten: 'drei',
        karten: [
          {
            symbol: 'anhaenger',
            ton: 'gelb',
            titel: 'Namen aufs Gepäck',
            text: 'Schreiben Sie den Namen groß auf Gepäck, Schlafsack und Trinkflasche. Dann findet alles wieder nach Hause.',
          },
          {
            symbol: 'gespraech',
            titel: 'Handy',
            text: `Zu Hause anrufen geht auch ohne eigenes Gerät. ${offen('Die Handyregel für {jahr} folgt.')}`,
          },
          {
            symbol: 'formular',
            ton: 'gruen',
            titel: 'Formulare',
            text: `Die drei Erklärungen bringen Sie ausgefüllt und unterschrieben zur Abfahrt mit. ${offen('Der Download folgt zum Anmeldestart.')}`,
          },
        ],
      },
      weiter(ids, 'anmeldung', 'erstes-mal'),
    ],
    meta: {
      title: 'Packliste',
      description: 'Packliste fürs Zeltlager Syke zum Abhaken: Schlafsack, Isomatte, Kleidung, Badesachen und die Papiere für die Abfahrt.',
    },
  },
  {
    title: 'Anmeldung und Beitrag',
    slug: 'anmeldung',
    _status: 'published',
    vorschau: {
      text: 'Termine, Kosten und Absagen',
      bild: b['g-pfarrheim'],
      suchworte: 'Anmeldung Kosten Preis Beitrag Geschwister IBAN Überweisung Storno absagen Termine Frist Zuschuss',
    },
    layout: [
      {
        blockType: 'lbSeitenkopf',
        schild: 'Anmeldung',
        titel: 'Dabei sein im {monat}',
        text: 'Hier stehen alle Termine, der Beitrag und was gilt, wenn doch etwas dazwischenkommt.',
        bild: b['g-pfarrheim'],
      },
      {
        blockType: 'lbTermine',
        schild: 'Termine',
        titel: 'Von heute bis zur Rückkehr',
        text: 'Die Anmeldung läuft online. Das Formular zeigt Ihnen direkt, ob alles geklappt hat, eine extra E-Mail gibt es nicht.',
        darstellung: 'liste',
        anmeldeKnopf: true,
        termine: [
          { ohneDatum: 'Jetzt', titel: 'Auf die Liste setzen lassen', text: 'Eine kurze E-Mail an uns reicht', hervorheben: true },
          { ohneDatum: '{anmeldestart}', titel: 'Anmeldung öffnet', text: 'Die Plätze sind begrenzt' },
          { ohneDatum: '{anmeldeschluss}', titel: 'Anmeldeschluss', text: 'Voraussichtlich' },
          { ohneDatum: '{absagefrist}', titel: 'Bis hier kostenfrei absagen' },
          { ohneDatum: '{beginn}', titel: 'Abfahrt, {beginn_wochentag}', text: 'Pfarrheim Syke, {abfahrtszeit}' },
          { ohneDatum: '{ende}', titel: 'Rückkehr, {ende_wochentag}', text: 'Pfarrheim Syke, {rueckkehrzeit}' },
        ],
      },
      {
        blockType: 'lbBeitrag',
        anker: 'beitrag',
        schild: 'Beitrag',
        titel: 'Alles drin',
        text: 'Essen, Betreuung rund um die Uhr, Programm und Ausflüge sind enthalten. Dazu kommt nur etwas Taschengeld für den Lagershop.\n\n{beitragshinweis}',
      },
      {
        blockType: 'lbKarten',
        farbe: 'hell',
        spalten: 'drei',
        karten: [
          {
            symbol: 'hilfe',
            ton: 'gelb',
            titel: 'Zu viel für Ihre Familie?',
            text: 'Geld soll kein Grund sein, zu Hause zu bleiben. {finanzhilfe} hilft vertraulich weiter. Schreiben Sie an [{email}](mailto:{email}).',
          },
          {
            symbol: 'absage',
            titel: 'Doch absagen?',
            text: 'Bis zum {absagefrist} ist das kostenfrei. In Einzelfällen erstatten wir den Beitrag auch danach noch.',
          },
          {
            symbol: 'pfarrheim',
            ton: 'gruen',
            titel: 'Wo ist das Lager?',
            text: 'Zeltplatz {jahr}: {zeltplatz}. {vorjahr} waren wir in {zeltplatz_vorjahr}.',
          },
        ],
      },
      { blockType: 'lbKonto', titel: 'Beitrag überweisen' },
      weiter(ids, 'packliste', 'fragen'),
    ],
    meta: {
      title: 'Anmeldung und Beitrag {jahr}',
      description: 'Zeltlager Syke {jahr}: Termine, Teilnehmerbeitrag für ein oder mehrere Kinder, finanzielle Hilfe, Absagen und Kontoverbindung.',
    },
  },
  {
    title: 'Während des Lagers',
    slug: 'waehrend-des-lagers',
    _status: 'published',
    vorschau: {
      text: 'Notfallnummer, Anrufe und Post',
      bild: b['g-leitung'],
      suchworte: 'Notfall Nummer anrufen Post Besuch abholen Rückkehr Fundsachen',
    },
    layout: [
      {
        blockType: 'lbSeitenkopf',
        schild: '{zeitraum}',
        titel: 'Notfall? Rufen Sie an.',
        text: 'Nur für Notfälle und nur während des Lagers erreichbar.',
        notruf: true,
      },
      {
        blockType: 'lbLive',
        hinweis: 'Das ist der übliche Ablauf. Einzelne Tage können anders laufen.',
        eintraege: [
          { ab: '07:45', zeit: '7:45', text: 'Wecken' },
          { ab: '08:15', zeit: '8:15', text: 'Tageseinstieg und Frühstück' },
          { ab: '09:30', zeit: 'Vormittag', text: 'Laufspiele, Workshops oder ein Stadtausflug' },
          { ab: '12:30', zeit: '12:30', text: 'Warmes Mittagessen, danach öffnet der Lagershop' },
          { ab: '13:30', zeit: 'Mittags', text: 'Pause, Zelt aufräumen, duschen' },
          { ab: '15:00', zeit: '15:00', text: 'Geländespiele, Schwimmen oder Wasserschlacht' },
          { ab: '18:30', zeit: '18:30', text: 'Abendessen' },
          { ab: '20:00', zeit: 'Abends', text: 'Spielshow, Lagerfeuer oder Nachtwanderung' },
          { ab: '22:00', zeit: '22:00', text: 'Murmelrunde im Zelt, dann schlafen' },
        ],
      },
      {
        blockType: 'lbKarten',
        titel: 'In Kontakt bleiben',
        farbe: 'blatt',
        spalten: 'zwei',
        karten: [
          {
            symbol: 'gespraech',
            titel: 'Ihr Kind ruft an',
            text: 'In den Workshop-Zeiten kann es sich bei Ihnen melden. Bitte rufen Sie selbst nur im Notfall an.',
          },
          {
            symbol: 'brief',
            ton: 'gelb',
            titel: 'Sie schreiben',
            text: 'Post kommt gut an. [Hier finden Sie Ideen für eine Karte.](/erstes-mal#postkarte)',
          },
          {
            symbol: 'uhr',
            titel: 'Keine Nachricht?',
            text: 'Das ist meist ein gutes Zeichen. Wird Ihr Kind krank, melden wir uns umgehend.',
          },
          {
            symbol: 'besuch',
            ton: 'gruen',
            titel: 'Besuch',
            text: 'Tagsüber bitte lieber nicht. Nachts als Bannerdieb sind Sie herzlich willkommen.',
          },
        ],
      },
      {
        blockType: 'lbZweispaltig',
        titel: 'Wieder zu Hause',
        text: 'Am {ende_wochentag}, {ende}, kommen wir am Pfarrheim in Syke an ({rueckkehrzeit}). Fundsachen verteilen wir direkt dort, bevor Sie Ihr Kind abholen.',
        farbe: 'dunkel',
        bild: b['g-pfarrheim'],
      },
      weiter(ids, 'erstes-mal', 'fragen'),
    ],
    meta: {
      title: 'Während des Lagers',
      description: 'Notfallnummer, Tagesablauf, Anrufe, Post und Rückkehr: alles, was Eltern während des Zeltlagers Syke brauchen.',
    },
  },
  {
    title: 'Fragen und Kontakt',
    slug: 'fragen',
    _status: 'published',
    vorschau: { text: 'Alle Antworten, mit Suche', bild: b['g-kueche'] },
    layout: [
      {
        blockType: 'lbSeitenkopf',
        schild: 'Gut zu wissen',
        titel: 'Fragen von Eltern',
        text: 'Suchen Sie nach einem Wort oder stöbern Sie durch die Themen.',
        bild: b['g-kueche'],
      },
      { blockType: 'lbFaq', fragen },
      {
        blockType: 'lbZweispaltig',
        anker: 'kontakt',
        titel: 'Ihre Frage fehlt?',
        text: 'Schreiben Sie uns. Die Lagerleitung antwortet Ihnen gern.',
        farbe: 'gruen',
        kontakt: true,
      },
    ],
    meta: {
      title: 'Fragen von Eltern und Kontakt',
      description: 'Antworten auf die häufigsten Fragen zum Zeltlager Syke: Heimweh, Betreuung, Handy, Kosten, Anmeldung, Essen und mehr.',
    },
  },
]

export const impressumPage = {
  title: 'Impressum und Datenschutz',
  slug: 'impressum-datenschutz',
  _status: 'published' as const,
  layout: [
    { blockType: 'lbSeitenkopf', schild: 'Rechtliches', titel: 'Impressum und Datenschutz' },
    {
      blockType: 'lbText',
      anker: 'impressum',
      titel: 'Impressum',
      inhalt: richText(
        { h3: 'Angaben gemäß § 5 DDG' },
        [{ bold: 'Katholische Kirchengemeinde St. Paulus Syke' }],
        'Körperschaft des öffentlichen Rechts',
        'Auf den Wührden 15, 28857 Syke',
        'Vertreten durch den Kirchenvorstand, dieser vertreten durch ==den Pfarrer (Name bitte ergänzen)==',
        { h3: 'Kontakt zum Zeltlager' },
        'Lagerleitung: {leitung}',
        ['E-Mail: ', { text: '{email}', url: 'mailto:{email}' }],
        { h3: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV' },
        '==Name der verantwortlichen Person, Auf den Wührden 15, 28857 Syke==',
        { h3: 'Haftung für Inhalte und Links' },
        'Wir pflegen diese Seite ehrenamtlich und mit Sorgfalt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir trotzdem keine Gewähr übernehmen. Für Inhalte externer Websites, auf die wir verlinken, sind ausschließlich deren Betreiber verantwortlich. Sollten Sie auf eine Rechtsverletzung stoßen, geben Sie uns bitte Bescheid, dann entfernen wir den Inhalt umgehend.',
        { h3: 'Fotos' },
        'Fotos aus dem Lager veröffentlichen wir nur mit Einverständnis der Sorgeberechtigten. Wenn Sie möchten, dass ein Foto entfernt wird, genügt eine kurze E-Mail.',
      ),
    },
    {
      blockType: 'lbText',
      anker: 'datenschutz',
      titel: 'Datenschutz',
      inhalt: richText(
        'Wir sammeln auf dieser Website so wenig Daten wie möglich: kein Tracking, keine Werbung, keine Analyse-Tools und keine Cookies für Besucherinnen und Besucher. Als Einrichtung der katholischen Kirche gilt für uns das Gesetz über den Kirchlichen Datenschutz (KDG) statt der DSGVO. Es schützt Ihre Daten auf vergleichbarem Niveau.',
        { h3: '1. Verantwortlich' },
        'Katholische Kirchengemeinde St. Paulus Syke, Auf den Wührden 15, 28857 Syke, vertreten durch den Kirchenvorstand.',
        ['Für Fragen zum Zeltlager und zu Ihren Daten: ', { text: '{email}', url: 'mailto:{email}' }],
        { h3: '2. Betrieblicher Datenschutzbeauftragter' },
        '==Kontakt des Datenschutzbeauftragten der Kirchengemeinde bzw. des Bistums Osnabrück bitte ergänzen==',
        { h3: '3. Hosting' },
        'Die Website läuft bei Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA). Beim Aufruf einer Seite verarbeitet Vercel technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit, aufgerufene Seite und Browsertyp, um die Seite auszuliefern und vor Angriffen zu schützen. Diese Server-Logs werden nach kurzer Zeit gelöscht. Vercel ist unter dem EU-US Data Privacy Framework zertifiziert; zusätzlich gelten die Standardvertragsklauseln der EU-Kommission.',
        'Texte und Termine liegen in einer Datenbank bei Neon Inc., Bilder und Dokumente im Speicherdienst Vercel Blob. ==Serverstandort (EU oder USA) bitte im Vercel-Projekt prüfen.== Dort werden keine Daten von Besucherinnen und Besuchern gespeichert, sondern nur die Inhalte, die das Team einstellt.',
        { h3: '4. Schriften und externe Inhalte' },
        'Die Schriftarten liegen auf unserem eigenen Server. Beim Besuch der Seite werden keine Daten an Google Fonts oder andere Drittanbieter übertragen.',
        { h3: '5. Speicher im Browser' },
        'Die Packliste merkt sich Ihre Haken und eigenen Einträge, die Postkarte Ihren Text. Beides liegt nur im lokalen Speicher Ihres Browsers (localStorage). Diese Daten verlassen Ihr Gerät nicht und lassen sich jederzeit über die Browsereinstellungen löschen. Nur das Lager-Team erhält beim Einloggen in den Verwaltungsbereich ein technisch notwendiges Anmelde-Cookie.',
        { h3: '6. Anmeldung zum Zeltlager' },
        'Die Anmeldung läuft über ein Formular von Google Forms (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Wenn Sie den Anmelde-Link öffnen, gelten zusätzlich die Datenschutzbestimmungen von Google. Wir nutzen die Angaben ausschließlich, um das Zeltlager zu organisieren und Ihr Kind sicher zu betreuen. Gesundheitsangaben aus dem Gesundheitsbogen behandeln wir vertraulich und geben sie nur an die Betreuerinnen und Betreuer weiter, die sie im Lager brauchen. Nach dem Lager löschen wir die Anmeldedaten ==spätestens nach … Monaten==, soweit keine gesetzliche Aufbewahrungspflicht besteht.',
        { h3: '7. Kontakt per E-Mail' },
        'Wenn Sie uns schreiben, nutzen wir Ihre Angaben nur, um Ihre Anfrage zu beantworten. Die E-Mails löschen wir, sobald sie erledigt sind und keine Aufbewahrungspflicht besteht.',
        { h3: '8. Ihre Rechte' },
        'Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten, auf Datenübertragbarkeit sowie das Recht, einer Verarbeitung zu widersprechen oder eine Einwilligung zu widerrufen. Eine kurze E-Mail an uns genügt.',
        'Außerdem können Sie sich bei der zuständigen kirchlichen Datenschutzaufsicht beschweren: Katholische Datenschutzaufsicht Nord, ==Unser Lieben Frauen Kirchhof 20, 28195 Bremen==, kdsa-nord.de.',
        'Stand: ==Dezember 2026==',
      ),
    },
  ] as Layout,
  meta: {
    title: 'Impressum und Datenschutz',
    description: 'Impressum und Datenschutzerklärung des Zeltlagers Syke der St. Paulus Kirchengemeinde.',
  },
}
