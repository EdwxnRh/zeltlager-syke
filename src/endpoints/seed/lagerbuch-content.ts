/**
 * Startinhalte der Website, übernommen aus dem Lagerbuch-Entwurf und von
 * zeltlager-syke.de. Werden beim Klick auf „Inhalte einspielen“ im Admin in
 * die Datenbank geschrieben und danach nur noch im Admin gepflegt.
 *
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
  anmeldeLink: '',
  hinweisleiste: 'Termin 2027 steht: 6. bis 15. August · ==Anmeldestart wird noch bekannt gegeben==',
  aufEinenBlick: [
    { icon: 'kid', bezeichnung: 'Alter', wert: '8 bis 14 Jahre' },
    { icon: 'cal', bezeichnung: 'Termin', wert: '06.–15.08.2027\n10 Tage' },
    { icon: 'tent', bezeichnung: 'Zeltplatz', wert: '==wird noch bekannt gegeben==' },
    { icon: 'euro', bezeichnung: 'Beitrag', wert: '130 € / 120 € / 105 €\n==Stand 2026==' },
    { icon: 'compass', bezeichnung: 'Anmeldung', wert: '==Start für 2027 offen==' },
  ],
  konto: {
    iban: 'DE82 2915 1700 1012 0438 71',
    verwendungszweck: 'Name des Kindes / der Kinder',
  },
}

export const headerData: Omit<Header, 'id' | 'createdAt' | 'updatedAt'> = {
  untertitel: 'seit über zwanzig Sommern',
  kopfLinks: [
    { label: 'Kontakt', url: '#kontakt' },
    { label: 'Fragen von Eltern', url: '#fragen' },
    { label: 'Packliste', url: '#packliste' },
    { label: EMAIL, url: `mailto:${EMAIL}` },
  ],
  navItems: [
    { label: 'Lager 2027', url: '#lager' },
    { label: 'Team', url: '#team' },
    { label: 'Tagesablauf', url: '#tag' },
    { label: 'Packliste', url: '#packliste' },
    { label: 'Fragen', url: '#fragen' },
  ],
  kontaktText: 'Kontakt',
  kontaktLink: '#kontakt',
  anmeldeText: 'Kind anmelden',
}

export const footerData: Omit<Footer, 'id' | 'createdAt' | 'updatedAt'> = {
  beschreibung:
    'Ein Zeltlager der St. Paulus Kirchengemeinde Syke, Teil der Pfarreiengemeinschaft Emmaus. Danke an unseren Sponsor, das Bonifatiuswerk.',
  spalten: [
    {
      titel: 'Zeltlager',
      links: [
        { label: 'Lager 2027', url: '#lager' },
        { label: 'Unser Team', url: '#team' },
        { label: 'Tagesablauf', url: '#tag' },
        { label: 'Packliste', url: '#packliste' },
      ],
    },
    {
      titel: 'Eltern',
      links: [
        { label: 'Fragen', url: '#fragen' },
        { label: 'Teilnehmerbeitrag', url: '#lager' },
        { label: 'Formulare', url: '#packliste' },
      ],
    },
    {
      titel: 'Kontakt',
      links: [
        { label: EMAIL, url: `mailto:${EMAIL}` },
        { label: 'Kontakt', url: '#kontakt' },
        { label: 'Impressum und Datenschutz', url: '/impressum-datenschutz' },
      ],
    },
  ],
  copyright: '© Zeltlager Syke',
  handschrift: 'Bis bald am Lagerfeuer!',
}

type Layout = Page['layout']

const homeLayout: Layout = [
  {
    blockType: 'lbHero',
    titel: 'Unser Zeltlager im Überblick',
    handschrift: 'zehn Tage Natur, Abenteuer und Freundschaft',
    buttonText: 'Termin 2027 ansehen',
    buttonLink: '#lager',
  },
  {
    blockType: 'lbIntro',
    anker: 'willkommen',
    handschrift: 'Dein Sommer beginnt im Zelt.',
    einleitung:
      'Jedes Jahr im Sommer brechen wir für zehn unvergessliche Tage auf, um gemeinsam die Natur zu erleben, Abenteuer zu bestehen und neue Freundschaften zu schließen.',
    text: 'Seit mehr als zwei Jahrzehnten ist das Zeltlager Syke ein fester Bestandteil in der Sommerplanung vieler Kinder und Jugendlicher. Es ist ein Zeltlager der St. Paulus Kirchengemeinde Syke, getragen von Ehrenamtlichen und offen für alle Kinder, egal welcher Konfession. Ob du ein neues Gesicht bist oder schon zum fünften Mal dabei: Wir können es kaum erwarten, dich zu begrüßen!',
    zahlen: [
      { zahl: '10', text: 'Tage Sommerfreizeit' },
      { zahl: '8–14', text: 'Jahre alt' },
      { zahl: '~14', text: 'erfahrene Teamer:innen' },
    ],
    buttonText: 'Fragen von Eltern lesen',
    buttonLink: '#fragen',
  },
  {
    blockType: 'lbInfo',
    anker: 'lager',
    titel: 'Das Zeltlager 2027',
    untertitel: 'Alles Wichtige für Eltern auf einen Blick. Wählen Sie ein Thema:',
    reiter: [
      {
        name: 'Termin und Ort',
        kurzinfo: '06.–15. August',
        icon: 'cal',
        sticker: 'Schon vormerken!',
        text: 'Unsere zehntägige Sommerfreizeit 2027 geht vom 6. bis zum 15. August. Wohin es geht, verraten wir rechtzeitig. Zuletzt waren wir 2026 in Langwege bei Dinklage.',
        punkte: [
          { text: 'Zehn Tage Zeltlager für Kinder von 8 bis 14 Jahren' },
          { text: 'Die Plätze sind begrenzt, also lieber früh anmelden' },
          { text: "Rückkehr zum Pfarrheim: dort gibt's auch die Fundsachen zurück" },
        ],
        button: 'anmeldung',
        buttonText: 'Kind anmelden',
      },
      {
        name: 'Teilnehmerbeitrag',
        kurzinfo: 'ab 105 € pro Kind',
        icon: 'euro',
        sticker: 'Inklusive Essen',
        text: 'Im Beitrag sind Verpflegung, Betreuung und Programm enthalten. Wir möchten, dass jedes Kind mitfahren kann. Wenn Sie finanzielle Unterstützung brauchen, wenden Sie sich gern vertraulich an Jutta Sievers.',
        punkte: [
          { text: 'Erstes Kind: 130 €' },
          { text: 'Zweites Kind: 120 €' },
          { text: 'Drittes und jedes weitere Kind: 105 €' },
        ],
        kontoAnzeigen: true,
        button: 'keiner',
      },
      {
        name: 'Anmeldung',
        kurzinfo: 'online in 5 Minuten',
        icon: 'tent',
        sticker: 'Schnell sein lohnt sich',
        text: 'Sie melden Ihr Kind online über unser Anmeldeformular an. Das Formular zeigt Ihnen direkt, ob die Anmeldung geklappt hat. Wenn es Probleme gibt, schreiben Sie uns einfach eine E-Mail.',
        punkte: [
          { text: 'Anmeldefrist endet in der Regel einen Monat vor Lagerbeginn' },
          { text: 'Kostenfrei stornieren bis zwei Wochen vor Beginn' },
          { text: 'Packliste und Gesundheitserklärung zum Herunterladen' },
        ],
        button: 'anmeldung',
        buttonText: 'Zum Anmeldeformular',
      },
    ],
    blickButtonText: 'Alle Fragen und Antworten',
    blickButtonLink: '#fragen',
  },
  {
    blockType: 'lbTeam',
    anker: 'team',
    titel: 'Unsere tollen Teamer:innen',
    handschrift: 'das Herzstück vom Lager',
    karten: [
      {
        icon: 'kid',
        titel: 'Rund 14 Teamer:innen',
        text: 'Alle haben die Juleica (Jugendleiter/in-Card): einen einwöchigen Gruppenleiter-Kurs plus zwei Fortbildungen, erneuert alle zwei Jahre. Einige sind zusätzlich Rettungsschwimmer:innen oder Sanitäter:innen.',
        handschrift: 'Sport, Basteln, Lagerfeuer: immer zur Stelle!',
      },
      {
        icon: 'bowl',
        titel: 'Das Küchenteam',
        text: 'Unsere unsichtbare Heldentruppe sorgt dafür, dass kein Magen knurrt: nahrhaftes Frühstück, warmes Mittagessen und ein leckeres Abendessen.',
        handschrift: 'Burger, Curry oder Chili con Carne?',
      },
      {
        icon: 'compass',
        titel: 'Die Leitung',
        text: 'Behält den Überblick und ist Ansprechpartnerin für Eltern, Teamer:innen und Kinder. Wir bilden uns regelmäßig fort, auch mit eigenen Fortbildungen.',
        handschrift: 'immer ein offenes Ohr',
      },
    ],
  },
  {
    blockType: 'lbTagesablauf',
    anker: 'tag',
    titel: 'Ein Tag im Lager',
    text: 'Fester Rhythmus, viel Abwechslung, und zwischendurch Zeit zum Durchatmen.',
    eintraege: [
      { zeit: '7:45', titel: 'Wecken', text: 'Erst mal in Ruhe wach werden und fertig machen.', icon: 'sun' },
      { zeit: '8:15', titel: 'Tageseinstieg und Frühstück', text: 'Ein kleiner Impuls zum Nachdenken, dann wird gefrühstückt.', icon: 'cup' },
      { zeit: 'Vormittag', titel: 'Laufspiele, Workshops oder Stadtausflug', text: 'Und jedes Jahr neue Herausforderungen wie Bouldern oder Kanufahren.', icon: 'saw' },
      { zeit: '12:30', titel: 'Warmes Mittagessen', text: 'Danach öffnet der Lagershop: Süßigkeiten für 1 €.', icon: 'bowl' },
      { zeit: 'Mittags', titel: 'Pause', text: 'Ausruhen, Zelt aufräumen, duschen. Und mit den Teamer:innen kümmern wir uns um Duschen und Toiletten.', icon: 'moon' },
      { zeit: '15:00', titel: 'Nachmittagsprogramm', text: 'Geländespiele, Schwimmen gehen oder eine Wasserschlacht.', icon: 'compass' },
      { zeit: '18:30', titel: 'Abendessen', text: 'Spätestens jetzt steht es auf dem Tisch.', icon: 'plate' },
      { zeit: 'Abends', titel: 'Spielshow oder Nachtwanderung', text: 'Die Teamer:innen bereiten Abendspiele und Spielshows vor.', icon: 'fire' },
      { zeit: '22:00', titel: 'Abschlussrunde', text: 'Zähne putzen, ab ins Zelt und noch eine Murmelrunde mit den Zeltteamer:innen.', icon: 'tent' },
    ],
    notizen: [
      {
        titel: 'Bannerüberfall!',
        stil: 'gruen',
        text: 'Nach der Murmelrunde im Zelt kann nur noch eins die Kinder wecken: ein Bannerüberfall. Liebe Eltern, Sie dürfen uns übrigens gern nachts als Bannerdieb besuchen.',
      },
      {
        titel: 'Kontakt nach Hause',
        stil: 'weiss',
        text: 'Bitte besuchen Sie Ihr Kind während des Lagers nicht. Ein Gruß per Post ist herzlich willkommen, und in den Workshop-Zeiten dürfen die Kinder zu Hause anrufen. Wenn Ihr Kind telefonieren möchte, kann es uns jederzeit ansprechen.',
      },
    ],
  },
  {
    blockType: 'lbPackliste',
    anker: 'packliste',
    handschrift: 'Für dich zum Abhaken',
    titel: 'Deine Packliste',
    text: 'Das Wichtigste zum Abhaken. Pack am besten zusammen mit deinen Eltern, dein Fortschritt bleibt in diesem Browser gespeichert.',
    tipp: 'Tipp: Gepäck mit Namen beschriften!',
    kategorien: [
      { name: 'Schlafen', gegenstaende: [{ name: 'Schlafsack' }, { name: 'Isomatte' }] },
      {
        name: 'Anziehen',
        gegenstaende: [
          { name: 'Wetterfeste Kleidung' },
          { name: 'Wechselkleidung' },
          { name: 'Badesachen' },
          { name: 'Festes Schuhwerk' },
          { name: 'Kopfbedeckung' },
        ],
      },
      { name: 'Schützen', gegenstaende: [{ name: 'Sonnencreme' }, { name: 'Insektenschutz' }] },
      {
        name: 'Unterwegs',
        gegenstaende: [{ name: 'Trinkflasche' }, { name: 'Rucksack' }, { name: 'Namen aufs Gepäck' }],
      },
    ],
    dokumente: [],
  },
  {
    blockType: 'lbFotos',
    anker: 'fotos',
    handschrift: 'so war es letzten Sommer',
    titel: 'Eindrücke aus dem Lager',
    fotos: [],
  },
  {
    blockType: 'lbFaq',
    anker: 'fragen',
    titel: 'Fragen, die Eltern oft stellen',
    handschrift: 'noch Fragen? Schreib uns!',
    fragen: [
      {
        frage: 'Wie melde ich mein Kind an?',
        antwort: richText(
          'Online über unser Anmeldeformular. Es zeigt Ihnen direkt, ob die Anmeldung erfolgreich war, eine extra Bestätigungs-E-Mail gibt es nicht. Falls das Formular Probleme macht, schreiben Sie uns einfach eine E-Mail.',
        ),
      },
      {
        frage: 'Wann endet die Anmeldefrist?',
        antwort: richText(
          'In der Regel einen Monat vor Beginn des Zeltlagers. Wir empfehlen aber, Ihr Kind so früh wie möglich anzumelden, da die Plätze begrenzt sind.',
        ),
      },
      {
        frage: 'Was kostet die Teilnahme?',
        antwort: richText(
          '130 € pro Kind, 120 € für das zweite und 105 € für das dritte und jedes weitere Kind. Darin enthalten sind Verpflegung, Betreuung und Programm. Brauchen Sie finanzielle Unterstützung, melden Sie sich gern bei uns.',
        ),
      },
      {
        frage: 'Was, wenn mein Kind doch nicht mitfahren kann?',
        antwort: richText(
          'Bis zwei Wochen vor Beginn können Sie kostenfrei stornieren. In Einzelfällen erstatten wir den Beitrag auch danach noch.',
        ),
      },
      {
        frage: 'Bekomme ich eine Zahlungsbestätigung?',
        antwort: richText('Nein. Wir melden uns aber mit allen Informationen zum Zeltlager bei Ihnen.'),
      },
      {
        frage: 'Kann ich mein Kind besuchen?',
        antwort: richText(
          'Wir bitten Sie, Ihr Kind während des Lagers nicht zu besuchen. Ein Gruß per Post ist herzlich willkommen, und in den Workshop-Zeiten dürfen die Kinder anrufen. Nachts als Bannerdieb sind Sie natürlich jederzeit eingeladen.',
        ),
      },
      {
        frage: 'Was passiert, wenn mein Kind krank wird?',
        antwort: richText(
          'Dann informieren wir Sie umgehend und finden gemeinsam eine Lösung. Einige unserer Teamer:innen sind Sanitäter:innen.',
        ),
      },
      {
        frage: 'Kann ich mein Kind telefonisch erreichen?',
        antwort: richText(
          'Bitte rufen Sie während des Lagers nur im Notfall an. Wenn Ihr Kind zu Hause anrufen möchte, kann es uns jederzeit ansprechen.',
        ),
      },
      {
        frage: 'Was muss mein Kind mitbringen?',
        antwort: richText([
          'Schlafsack, Isomatte, wetterfeste Kleidung, Wechselkleidung, Badesachen, festes Schuhwerk, Kopfbedeckung, Sonnencreme, Insektenschutz, Trinkflasche und Rucksack. Bitte beschriften Sie das Gepäck. Zum Abhaken gibt es unsere ',
          { text: 'Packliste', url: '#packliste' },
          '.',
        ]),
      },
      {
        frage: 'Was, wenn mein Kind etwas verliert?',
        antwort: richText(
          'Melden Sie sich gern, wir schauen nach. Fundsachen bewahren wir auf und verteilen sie bei der Ankunft am Pfarrheim, bevor Sie Ihr Kind abholen.',
        ),
      },
    ],
  },
  {
    blockType: 'lbKontakt',
    anker: 'kontakt',
    titel: 'Sprechen Sie uns an',
    text: 'Die Leitung hat stets ein offenes Ohr für Fragen, Anliegen und Wünsche. Am einfachsten erreichen Sie uns per E-Mail.',
    karten: [
      {
        rolle: 'Lagerleitung',
        name: 'Alia Bormann, Lena Demske und Edwin Rheindt',
        details: `${EMAIL}\nKath. Kirche Sankt Paulus\nAuf den Wührden 15, 28857 Syke`,
      },
      {
        rolle: 'Nur für Notfälle',
        name: 'Notfallnummer',
        details:
          '0176 55055907\nNur während des Zeltlagers erreichbar. Bitte rufen Sie sonst nicht an, die Kinder melden sich gern selbst.',
      },
    ],
    kalender: {
      anzeigen: true,
      titel: 'Abfahrt ins Lager',
      text: 'Finanzielle Hilfe nötig? Jutta Sievers hilft vertraulich weiter. Und im E-Mail-Verteiler erfahren Sie als Erste vom Anmeldestart.',
    },
  },
]

export const homePage = {
  title: 'Startseite',
  slug: 'home',
  _status: 'published' as const,
  layout: homeLayout,
  meta: {
    title: 'Zeltlager Syke – zehn Tage Natur, Abenteuer und Freundschaft',
    description:
      'Das Sommer-Zeltlager der St. Paulus Kirchengemeinde Syke für Kinder von 8 bis 14 Jahren: Termin, Beitrag, Anmeldung, Tagesablauf, Packliste und Antworten auf Elternfragen.',
  },
}

export const impressumPage = {
  title: 'Impressum und Datenschutz',
  slug: 'impressum-datenschutz',
  _status: 'published' as const,
  layout: [
    {
      blockType: 'lbText',
      anker: 'impressum',
      titel: 'Impressum',
      inhalt: richText(
        [{ bold: 'Zeltlager Syke' }],
        'Ein Zeltlager der St. Paulus Kirchengemeinde Syke',
        'Kath. Kirche Sankt Paulus, Auf den Wührden 15, 28857 Syke',
        'Vertreten durch die Lagerleitung: Alia Bormann, Lena Demske und Edwin Rheindt',
        ['E-Mail: ', { text: EMAIL, url: `mailto:${EMAIL}` }],
      ),
      hintergrund: 'weiss',
    },
    {
      blockType: 'lbText',
      anker: 'datenschutz',
      titel: 'Datenschutz',
      inhalt: richText([
        'Unsere Datenschutzerklärung wird für die neue Website gerade überarbeitet. Bei Fragen zum Datenschutz schreiben Sie uns bitte an ',
        { text: EMAIL, url: `mailto:${EMAIL}` },
        '.',
      ]),
      hintergrund: 'mist',
    },
  ] as Layout,
  meta: { title: 'Impressum und Datenschutz', description: 'Impressum und Datenschutzerklärung des Zeltlagers Syke.' },
}
