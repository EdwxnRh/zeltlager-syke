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
    { icon: 'cal', bezeichnung: 'Termin', wert: '6.–15. August\nSommer 2027. Abfahrt und Rückkehr am Pfarrheim.' },
    { icon: 'tent', bezeichnung: 'Zeltplatz', wert: '==Wird noch verraten.==\n2026 waren wir in Langwege bei Dinklage.' },
    { icon: 'euro', bezeichnung: 'Teilnehmerbeitrag', wert: '105 €\nab dem dritten Kind. Essen, Betreuung und Programm inklusive.' },
    { icon: 'compass', bezeichnung: 'Anmeldung', wert: 'Online. In fünf Minuten.\nStart für 2027 ==noch offen==. Frist meist einen Monat vor Beginn.' },
    { icon: 'mail', bezeichnung: 'Kontakt nach Hause', wert: 'Post ja. Besuch lieber nicht.\nIn den Workshop-Zeiten dürfen die Kinder zu Hause anrufen.' },
    { icon: 'fire', bezeichnung: 'Tradition', wert: 'Bannerüberfall.\nNach der Murmelrunde kann nur noch eins die Kinder wecken. Eltern dürfen übrigens gern nachts als Bannerdiebe vorbeikommen.' },
    { icon: 'star', bezeichnung: 'Lagershop', wert: '1 €\nNach dem Mittagessen gibt es Süßigkeiten. Taschengeld also gern in Münzen.' },
  ],
  konto: {
    iban: 'DE82 2915 1700 1012 0438 71',
    verwendungszweck: 'Name des Kindes. Eine Zahlungsbestätigung verschicken wir nicht, wir melden uns mit allen Infos zum Lager.',
  },
}

export const headerData: Omit<Header, 'id' | 'createdAt' | 'updatedAt'> = {
  navItems: [
    { label: 'Lager 2027', url: '#ueberblick' },
    { label: 'Ein Tag', url: '#tag' },
    { label: 'Eindrücke', url: '#eindruecke' },
    { label: 'Team', url: '#team' },
    { label: 'Beitrag', url: '#beitrag' },
    { label: 'Packliste', url: '#packliste' },
    { label: 'Fragen', url: '#fragen' },
    { label: 'Kontakt', url: '#kontakt' },
  ],
  untertitel: 'Zeltlager 2027',
  kopfLinks: [
    { label: 'Überblick', url: '#ueberblick' },
    { label: 'Tagesablauf', url: '#tag' },
    { label: 'Beitrag', url: '#beitrag' },
    { label: 'Steckbrief', url: '#steckbrief' },
    { label: 'Fragen', url: '#fragen' },
  ],
  kontaktText: 'Neuigkeiten',
  kontaktLink: '/posts',
  anmeldeText: 'Anmelden',
}

export const footerData: Omit<Footer, 'id' | 'createdAt' | 'updatedAt'> = {
  beschreibung:
    'Zeltlager Syke: Kinderzeltlager und Ferienfreizeit der St.-Paulus-Kirchengemeinde Syke (Landkreis Diepholz), Teil der Pfarreiengemeinschaft Emmaus. Danke an unseren Sponsor, das Bonifatiuswerk.\nBeiträge und Abläufe nach Stand 2026. Ort und Anmeldestart für 2027 werden rechtzeitig bekannt gegeben.',
  spalten: [
    {
      titel: 'Zeltlager',
      links: [
        { label: 'Lager 2027', url: '#ueberblick' },
        { label: 'Tagesablauf', url: '#tag' },
        { label: 'Eindrücke', url: '#eindruecke' },
        { label: 'Team', url: '#team' },
        { label: 'Neuigkeiten', url: '/posts' },
      ],
    },
    {
      titel: 'Für Eltern',
      links: [
        { label: 'Steckbrief', url: '#steckbrief' },
        { label: 'Fragen', url: '#fragen' },
        { label: 'Teilnehmerbeitrag', url: '#beitrag' },
        { label: 'Termine', url: '#termine' },
        { label: 'Formulare', url: '#dokumente' },
      ],
    },
    {
      titel: 'Für Kinder',
      links: [
        { label: 'Packliste', url: '#packliste' },
        { label: 'Programm', url: '#programm' },
        { label: 'Anmeldung', url: '#anmelden' },
      ],
    },
    {
      titel: 'Kontakt',
      links: [
        { label: 'E-Mail an die Leitung', url: `mailto:${EMAIL}` },
        { label: 'Impressum', url: '/impressum-datenschutz#impressum' },
        { label: 'Datenschutz', url: '/impressum-datenschutz#datenschutz' },
      ],
    },
  ],
  copyright: '© Zeltlager Syke',
  handschrift: '',
}

type Layout = Page['layout']

const homeLayout: Layout = [
  {
    blockType: 'lbHero',
    titel: 'Zeltlager Syke 2027: da wo man Abenteuer erlebt',
    handschrift: 'Zehn Tage Natur, Abenteuer und Freundschaft.',
    infozeile: 'Für Kinder von 8 bis 14 Jahren · 6. bis 15. August 2027',
    buttonText: 'Kind anmelden',
    buttonLink: '#anmelden',
    mehrText: 'Mehr erfahren',
    mehrLink: '#ueberblick',
  },
  {
    blockType: 'lbCountdown',
    vorher: 'Noch',
    nachher: 'bis zur Abfahrt.',
    waehrend: 'Das Zeltlager läuft gerade. Viele Grüße vom Zeltplatz!',
    danach: 'Das war ein toller Sommer. Der Termin fürs nächste Jahr folgt bald.',
  },
  {
    blockType: 'lbIntro',
    anker: 'ueberblick',
    einleitung: 'Jedes Jahr im Sommer brechen wir für zehn Tage auf.',
    text: 'Um gemeinsam die Natur zu erleben, Abenteuer zu bestehen und neue Freundschaften zu schließen. **Seit mehr als zwei Jahrzehnten.** Getragen von Ehrenamtlichen der St.-Paulus-Kirchengemeinde Syke und offen für alle Kinder, egal welcher Konfession.',
    zahlen: [
      { zahl: '10', text: 'Tage Sommerfreizeit' },
      { zahl: '8–14', text: 'Jahre alt' },
      { zahl: '~14', text: 'Teamer:innen mit Juleica' },
      { zahl: '20+', text: 'Sommer Erfahrung' },
    ],
  },
  {
    blockType: 'lbInfo',
    anker: 'lager',
    titel: 'Das Wichtigste.',
    untertitel: 'Auf einen Blick.',
    reiter: [
      {
        name: 'Teilnehmerbeitrag.',
        kurzinfo: 'Damit jedes Kind mitfahren kann.',
        text: '**Inklusive** Verpflegung, Betreuung und Programm. Kostenfrei stornieren bis zwei Wochen vor Beginn. ==Stand 2026==',
        punkte: [
          { text: 'erstes Kind: 130 €' },
          { text: 'zweites Kind: 120 €' },
          { text: 'ab dem dritten Kind: 105 €' },
        ],
        kontoAnzeigen: true,
        zusatz: {
          label: 'Finanzielle Hilfe',
          titel: 'Geld soll kein Grund sein.',
          text: 'Wenn Sie Unterstützung brauchen, hilft Jutta Sievers vertraulich weiter.',
        },
        button: 'keiner',
      },
    ],
    blickButtonText: '',
  },
  {
    blockType: 'lbTagesablauf',
    anker: 'tag',
    titel: 'Ein Tag im Lager.',
    text: 'Vom Wecken bis zur Murmelrunde.',
    eintraege: [
      { zeit: '7:45', titel: 'Wecken', text: 'Erst mal in Ruhe wach werden und fertig machen.', icon: 'sun' },
      { zeit: '8:15', titel: 'Tageseinstieg und Frühstück', text: 'Ein kleiner Impuls zum Nachdenken, dann wird gefrühstückt.', icon: 'cup' },
      { zeit: 'Vormittag', titel: 'Laufspiele, Workshops oder Stadtausflug', text: 'Und jedes Jahr neue Herausforderungen wie Bouldern oder Kanufahren.', icon: 'saw' },
      { zeit: '12:30', titel: 'Warmes Mittagessen', text: 'Danach öffnet der Lagershop: Süßigkeiten für 1 €.', icon: 'bowl' },
      { zeit: 'Mittags', titel: 'Pause', text: 'Ausruhen, Zelt aufräumen, duschen. Gemeinsam mit den Teamer:innen kümmern wir uns um Duschen und Toiletten.', icon: 'moon' },
      { zeit: '15:00', titel: 'Nachmittagsprogramm', text: 'Geländespiele, Schwimmen gehen oder eine Wasserschlacht.', icon: 'compass' },
      { zeit: '18:30', titel: 'Abendessen', text: 'Spätestens jetzt steht es auf dem Tisch.', icon: 'plate' },
      { zeit: 'Abends', titel: 'Spielshow oder Nachtwanderung', text: 'Die Teamer:innen bereiten Abendspiele und Spielshows vor.', icon: 'fire' },
      { zeit: '22:00', titel: 'Abschlussrunde', text: 'Zähne putzen, ab ins Zelt und noch eine Murmelrunde mit den Zeltteamer:innen.', icon: 'tent' },
    ],
    notizen: [],
  },
  {
    blockType: 'lbFotos',
    anker: 'eindruecke',
    titel: 'Eindrücke.',
    text: 'So fühlt sich ein Sommer bei uns an.',
    fotos: [],
  },
  {
    blockType: 'lbTeam',
    anker: 'team',
    titel: 'Das Team.',
    text: 'Ehrenamtlich, gut ausgebildet und mit Herz dabei.',
    karten: [
      {
        icon: 'kid',
        titel: 'Rund 14 Teamer:innen',
        text: 'Einwöchiger Gruppenleiter-Kurs plus zwei Fortbildungen, erneuert alle zwei Jahre. Einige sind zusätzlich Rettungsschwimmer:innen oder Sanitäter:innen.',
        handschrift: 'Alle mit Juleica.',
      },
      {
        icon: 'bowl',
        titel: 'Das Küchenteam',
        text: 'Nahrhaftes Frühstück, warmes Mittagessen und ein leckeres Abendessen. Burger, Curry oder Chili con Carne?',
        handschrift: 'Kein Magen knurrt.',
      },
      {
        icon: 'compass',
        titel: 'Die Leitung',
        text: 'Behält den Überblick und ist Ansprechpartnerin für Eltern, Teamer:innen und Kinder. Wir bilden uns regelmäßig fort.',
        handschrift: 'Immer ein offenes Ohr.',
      },
    ],
  },
  {
    blockType: 'lbFotoband',
    anker: 'seit-zwanzig-sommern',
    titel: 'Seit über zwanzig Sommern.',
    text: 'Manche kommen später als Teamer:innen zurück.',
    platzhalter: 'Vollbild, z. B. Lagerfeuer bei Nacht',
  },
  {
    blockType: 'lbTermine',
    anker: 'termine',
    titel: 'Termine.',
    text: 'Zum Eintragen in den Familienkalender.',
    termine: [
      {
        ohneDatum: 'folgt',
        titel: 'Anmeldestart',
        text: 'Sobald das Anmeldeformular online ist, steht es hier. ==Im E-Mail-Verteiler erfahren Sie es als Erste.==',
      },
      {
        datum: '2027-07-06T10:00:00.000Z',
        uhrzeit: '==voraussichtlich==',
        titel: 'Anmeldeschluss',
        text: 'In der Regel einen Monat vor Lagerbeginn. Die Plätze sind begrenzt, also lieber früh anmelden.',
      },
      {
        datum: '2027-07-23T10:00:00.000Z',
        titel: 'Kostenfrei stornieren bis',
        text: 'Bis zwei Wochen vor Beginn ist eine Abmeldung kostenfrei. In Einzelfällen erstatten wir auch danach.',
      },
      {
        datum: '2027-08-06T10:00:00.000Z',
        uhrzeit: '==Uhrzeit und Treffpunkt folgen==',
        titel: 'Abfahrt ins Lager',
        text: 'Bitte die ausgefüllte Gesundheitserklärung nicht vergessen.',
      },
      {
        datum: '2027-08-15T10:00:00.000Z',
        uhrzeit: 'am Pfarrheim, ==Uhrzeit folgt==',
        titel: 'Rückkehr',
        text: 'Fundsachen geben wir direkt bei der Ankunft zurück.',
      },
    ],
  },
  {
    blockType: 'lbKarten',
    anker: 'programm',
    titel: 'Programm.',
    text: 'Klassiker, die jedes Jahr dazugehören. Und immer wieder Neues.',
    darstellung: 'aufkleber',
    hintergrund: 'weiss',
    karten: [
      { icon: 'compass', titel: 'Geländespiele' },
      { icon: 'fire', titel: 'Lagerfeuer' },
      { icon: 'wave', titel: 'Schwimmen gehen' },
      { icon: 'saw', titel: 'Workshops' },
      { icon: 'moon', titel: 'Nachtwanderung' },
      { icon: 'star', titel: 'Spielshows' },
      { icon: 'drop', titel: 'Wasserschlacht' },
      { icon: 'boot', titel: 'Kanufahren' },
      { icon: 'acorn', titel: 'Bouldern' },
      { icon: 'bag', titel: 'Stadtausflug' },
      { icon: 'euro', titel: 'Lagershop' },
      { icon: 'tent', titel: 'Bannerüberfall' },
    ],
  },
  {
    blockType: 'lbKarten',
    anker: 'erstes-mal',
    titel: 'Zum ersten Mal dabei?',
    text: 'Ein paar Tipps, damit der Start leicht fällt.',
    darstellung: 'tipps',
    hintergrund: 'mist',
    karten: [
      {
        icon: 'heart',
        titel: 'Heimweh ist ganz normal',
        text: 'Gerade in den ersten Tagen vermissen manche Kinder ihr Zuhause. ==Unsere Teamer:innen kennen das und sind dann besonders für Ihr Kind da.==',
      },
      {
        icon: 'mail',
        titel: 'Post von zu Hause',
        text: 'Ein Brief oder eine Karte ist herzlich willkommen und wird mit großer Freude geöffnet. ==Die Adresse bekommen Sie vor dem Lager.==',
      },
      {
        icon: 'tel',
        titel: 'Telefonieren',
        text: 'In den Workshop-Zeiten dürfen die Kinder zu Hause anrufen. Möchte Ihr Kind telefonieren, kann es uns jederzeit ansprechen.',
      },
      {
        icon: 'pill',
        titel: 'Medikamente und Allergien',
        text: 'Bitte tragen Sie alles Wichtige in die Gesundheitserklärung ein. ==Medikamente geben Sie bei der Abfahrt beschriftet bei der Leitung ab.==',
      },
      {
        icon: 'bag',
        titel: 'Alles beschriften',
        text: 'Schreiben Sie den Namen auf Gepäck, Schlafsack und Trinkflasche. Fundsachen gibt es bei der Rückkehr am Pfarrheim.',
      },
      {
        icon: 'euro',
        titel: 'Taschengeld',
        text: '==Ein kleines Taschengeld reicht völlig.== Im Lagershop gibt es Süßigkeiten für 1 €.',
      },
    ],
  },
  {
    blockType: 'lbKarten',
    anker: 'sicherheit',
    titel: 'Sicherheit.',
    text: 'Damit Sie ruhig schlafen können.',
    darstellung: 'karten',
    hintergrund: 'weiss',
    karten: [
      {
        icon: 'shield',
        titel: 'Ausgebildetes Team',
        text: 'Alle Teamer:innen haben die Juleica und frischen sie alle zwei Jahre mit Fortbildungen auf.',
      },
      {
        icon: 'heart',
        titel: 'Erste Hilfe vor Ort',
        text: 'Einige Teamer:innen sind Sanitäter:innen. Wird Ihr Kind krank, informieren wir Sie umgehend.',
      },
      {
        icon: 'wave',
        titel: 'Baden mit Aufsicht',
        text: 'Einige Teamer:innen sind Rettungsschwimmer:innen. ==Geschwommen wird nur, wenn sie dabei sind.==',
      },
      {
        icon: 'tel',
        titel: 'Im Notfall erreichbar',
        text: 'Während des Lagers erreichen Sie die Leitung unter 0176 55055907.',
      },
    ],
  },
  {
    blockType: 'lbPackliste',
    anker: 'packliste',
    titel: 'Packliste.',
    text: 'Zum Abhaken, am besten zusammen mit deinen Eltern.',
    tipp: 'Dein Fortschritt bleibt in diesem Browser gespeichert. Tipp: Gepäck mit Namen beschriften!',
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
    blockType: 'lbDownloads',
    anker: 'dokumente',
    titel: 'Formulare.',
    text: 'Einmal ausdrucken, bitte.',
    dokumente: [
      { titel: 'Packliste', text: 'Alles, was in den Rucksack gehört.' },
      {
        titel: 'Einverständnis-, Gesundheits- und Datenschutzerklärung',
        text: 'Bitte ausfüllen, unterschreiben und ==bei der Abfahrt mitbringen==.',
      },
    ],
  },
  {
    blockType: 'lbSteckbrief',
    anker: 'steckbrief',
    titel: 'Steckbrief.',
    text: 'Das Zeltlager Syke in zehn Zeilen.',
    zeilen: [
      { frage: 'Was', antwort: 'Zehntägige Sommerfreizeit mit Übernachtung im Zelt: Geländespiele, Workshops, Ausflüge, Lagerfeuer.' },
      { frage: 'Für wen', antwort: 'Kinder und Jugendliche von 8 bis 14 Jahren, unabhängig von der Konfession.' },
      { frage: 'Wann', antwort: '6. bis 15. August 2027, zehn Tage.' },
      {
        frage: 'Wo',
        antwort: 'Abfahrt und Rückkehr am Pfarrheim der St.-Paulus-Gemeinde in Syke. Zeltplatz 2027: ==wird noch bekannt gegeben==.',
      },
      { frage: 'Kosten', antwort: '130 € für das erste, 120 € für das zweite, 105 € ab dem dritten Kind. ==Stand 2026==' },
      { frage: 'Inklusive', antwort: 'Verpflegung, Betreuung rund um die Uhr, Programm und Ausflüge.' },
      {
        frage: 'Betreuung',
        antwort: 'Rund 14 ehrenamtliche Teamer:innen mit Juleica, einige mit Rettungsschwimmer- oder Sanitätsausbildung.',
      },
      { frage: 'Anmeldung', antwort: 'Online über das Anmeldeformular, Frist meist einen Monat vor Beginn. Start 2027: ==noch offen==.' },
      {
        frage: 'Veranstalter',
        antwort: 'Katholische St.-Paulus-Kirchengemeinde Syke, Pfarreiengemeinschaft Emmaus, Landkreis Diepholz.',
      },
      { frage: 'Kontakt', antwort: `${EMAIL}, Notfallnummer während des Lagers 0176 55055907.` },
    ],
  },
  {
    blockType: 'lbNeuigkeiten',
    anker: 'neuigkeiten',
    titel: 'Neuigkeiten.',
    anzahl: 3,
  },
  {
    blockType: 'lbFaq',
    anker: 'fragen',
    titel: 'Fragen und Antworten.',
    fragen: [
      {
        frage: 'Wie melde ich mein Kind an?',
        thema: 'Anmeldung & Kosten',
        antwort: richText(
          'Online über unser Anmeldeformular. Es zeigt Ihnen direkt, ob die Anmeldung erfolgreich war, eine extra Bestätigungs-E-Mail gibt es nicht. Falls das Formular Probleme macht, schreiben Sie uns einfach eine E-Mail.',
        ),
      },
      {
        frage: 'Wann endet die Anmeldefrist?',
        thema: 'Anmeldung & Kosten',
        antwort: richText(
          'In der Regel einen Monat vor Beginn des Zeltlagers. Wir empfehlen aber, Ihr Kind so früh wie möglich anzumelden, da die Plätze begrenzt sind.',
        ),
      },
      {
        frage: 'Was kostet die Teilnahme?',
        thema: 'Anmeldung & Kosten',
        antwort: richText(
          '130 € pro Kind, 120 € für das zweite und 105 € für das dritte und jedes weitere Kind. Darin enthalten sind Verpflegung, Betreuung und Programm. Brauchen Sie finanzielle Unterstützung, melden Sie sich gern bei uns.',
        ),
      },
      {
        frage: 'Was, wenn mein Kind doch nicht mitfahren kann?',
        thema: 'Anmeldung & Kosten',
        antwort: richText(
          'Bis zwei Wochen vor Beginn können Sie kostenfrei stornieren. In Einzelfällen erstatten wir den Beitrag auch danach noch.',
        ),
      },
      {
        frage: 'Bekomme ich eine Zahlungsbestätigung?',
        thema: 'Anmeldung & Kosten',
        antwort: richText('Nein. Wir melden uns aber mit allen Informationen zum Zeltlager bei Ihnen.'),
      },
      {
        frage: 'Wie lautet die Kontoverbindung?',
        thema: 'Anmeldung & Kosten',
        antwort: richText(
          'IBAN DE82 2915 1700 1012 0438 71. Als Verwendungszweck bitte den Namen Ihres Kindes oder Ihrer Kinder angeben.',
        ),
      },
      {
        frage: 'Gibt es schon einen Termin fürs nächste Zeltlager?',
        thema: 'Anmeldung & Kosten',
        antwort: richText([
          'Ja: Das Zeltlager 2027 findet vom 6. bis 15. August statt. Alle wichtigen Daten finden Sie unter ',
          { text: 'Wichtige Termine', url: '#termine' },
          '.',
        ]),
      },
      {
        frage: 'Kann ich mein Kind besuchen?',
        thema: 'Im Lager',
        antwort: richText(
          'Wir bitten Sie, Ihr Kind während des Lagers nicht zu besuchen. Ein Gruß per Post ist herzlich willkommen, und in den Workshop-Zeiten dürfen die Kinder anrufen. Nachts als Bannerdieb sind Sie natürlich jederzeit eingeladen.',
        ),
      },
      {
        frage: 'Was passiert, wenn mein Kind krank wird?',
        thema: 'Im Lager',
        antwort: richText(
          'Dann informieren wir Sie umgehend und finden gemeinsam eine Lösung. Einige unserer Teamer:innen sind Sanitäter:innen.',
        ),
      },
      {
        frage: 'Kann ich mein Kind telefonisch erreichen?',
        thema: 'Im Lager',
        antwort: richText(
          'Bitte rufen Sie während des Lagers nur im Notfall an. Wenn Ihr Kind zu Hause anrufen möchte, kann es uns jederzeit ansprechen.',
        ),
      },
      {
        frage: 'Was muss mein Kind mitbringen?',
        thema: 'Im Lager',
        antwort: richText([
          'Schlafsack, Isomatte, wetterfeste Kleidung, Wechselkleidung, Badesachen, festes Schuhwerk, Kopfbedeckung, Sonnencreme, Insektenschutz, Trinkflasche und Rucksack. Bitte beschriften Sie das Gepäck. Zum Abhaken gibt es unsere ',
          { text: 'Packliste', url: '#packliste' },
          '.',
        ]),
      },
      {
        frage: 'Was, wenn mein Kind etwas verliert?',
        thema: 'Im Lager',
        antwort: richText(
          'Melden Sie sich gern, wir schauen nach. Fundsachen bewahren wir auf und verteilen sie bei der Ankunft am Pfarrheim, bevor Sie Ihr Kind abholen.',
        ),
      },
    ],
  },
  {
    blockType: 'lbKontakt',
    anker: 'kontakt',
    titel: 'Kontakt.',
    text: 'Die Leitung hat immer ein offenes Ohr.',
    karten: [
      {
        rolle: 'Lagerleitung',
        name: 'Alia Bormann, Lena Demske und Edwin Rheindt',
        details: `${EMAIL}\nKath. Kirche Sankt Paulus\nAuf den Wührden 15, 28857 Syke`,
      },
      {
        rolle: 'Nur für Notfälle',
        details:
          '0176 55055907\nNur während des Zeltlagers erreichbar. Bitte rufen Sie sonst nicht an, die Kinder melden sich gern selbst.',
      },
    ],
    kalender: { anzeigen: false },
  },
  {
    blockType: 'lbAufruf',
    titel: 'Bis bald am Lagerfeuer.',
    text: 'Die Plätze sind begrenzt. Im E-Mail-Verteiler erfahren Sie als Erste vom Anmeldestart.',
    buttonText: 'Zum Anmeldeformular',
    zweiterText: 'In den Verteiler',
    zweiterLink: `mailto:${EMAIL}?subject=E-Mail-Verteiler%20Zeltlager`,
    hinweisOhneLink: 'Anmeldung öffnet bald',
  },
]


export const homePage = {
  title: 'Startseite',
  slug: 'home',
  _status: 'published' as const,
  layout: homeLayout,
  meta: {
    title: 'Zeltlager Syke 2027 · Sommerfreizeit für Kinder von 8 bis 14',
    description:
      'Zeltlager Syke 2027: zehn Tage Sommerfreizeit vom 6. bis 15. August für Kinder von 8 bis 14 Jahren. Natur, Abenteuer und Freundschaft mit erfahrenen Teamer:innen der St.-Paulus-Kirchengemeinde Syke. Ab 105 €.',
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
      handschrift: 'Rechtliches',
      titel: 'Impressum',
      inhalt: richText(
        { h3: 'Angaben gemäß § 5 DDG' },
        [{ bold: 'Katholische Kirchengemeinde St. Paulus Syke' }],
        'Körperschaft des öffentlichen Rechts',
        'Auf den Wührden 15, 28857 Syke',
        'Vertreten durch den Kirchenvorstand, dieser vertreten durch ==den Pfarrer (Name bitte ergänzen)==',
        { h3: 'Kontakt zum Zeltlager' },
        'Lagerleitung: Alia Bormann, Lena Demske und Edwin Rheindt',
        ['E-Mail: ', { text: EMAIL, url: `mailto:${EMAIL}` }],
        { h3: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV' },
        '==Name der verantwortlichen Person, Auf den Wührden 15, 28857 Syke==',
        { h3: 'Haftung für Inhalte und Links' },
        'Wir pflegen diese Seite ehrenamtlich und mit Sorgfalt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir trotzdem keine Gewähr übernehmen. Für Inhalte externer Websites, auf die wir verlinken, sind ausschließlich deren Betreiber verantwortlich. Sollten Sie auf eine Rechtsverletzung stoßen, geben Sie uns bitte Bescheid, dann entfernen wir den Inhalt umgehend.',
        { h3: 'Fotos' },
        'Fotos aus dem Lager veröffentlichen wir nur mit Einverständnis der Sorgeberechtigten. Wenn Sie möchten, dass ein Foto entfernt wird, genügt eine kurze E-Mail.',
      ),
      hintergrund: 'weiss',
    },
    {
      blockType: 'lbText',
      anker: 'datenschutz',
      handschrift: 'Kurz und ehrlich',
      titel: 'Datenschutz',
      inhalt: richText(
        'Wir sammeln auf dieser Website so wenig Daten wie möglich: kein Tracking, keine Werbung, keine Analyse-Tools und keine Cookies für Besucherinnen und Besucher. Als Einrichtung der katholischen Kirche gilt für uns das Gesetz über den Kirchlichen Datenschutz (KDG) statt der DSGVO. Es schützt Ihre Daten auf vergleichbarem Niveau.',
        { h3: '1. Verantwortlich' },
        'Katholische Kirchengemeinde St. Paulus Syke, Auf den Wührden 15, 28857 Syke, vertreten durch den Kirchenvorstand.',
        ['Für Fragen zum Zeltlager und zu Ihren Daten: ', { text: EMAIL, url: `mailto:${EMAIL}` }],
        { h3: '2. Betrieblicher Datenschutzbeauftragter' },
        '==Kontakt des Datenschutzbeauftragten der Kirchengemeinde bzw. des Bistums Osnabrück bitte ergänzen==',
        { h3: '3. Hosting' },
        'Die Website läuft bei Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA). Beim Aufruf einer Seite verarbeitet Vercel technisch notwendige Daten wie IP-Adresse, Datum und Uhrzeit, aufgerufene Seite und Browsertyp, um die Seite auszuliefern und vor Angriffen zu schützen. Diese Server-Logs werden nach kurzer Zeit gelöscht. Vercel ist unter dem EU-US Data Privacy Framework zertifiziert; zusätzlich gelten die Standardvertragsklauseln der EU-Kommission.',
        'Texte und Termine liegen in einer Datenbank bei Neon Inc., Bilder und Dokumente im Speicherdienst Vercel Blob. ==Serverstandort (EU oder USA) bitte im Vercel-Projekt prüfen.== Dort werden keine Daten von Besucherinnen und Besuchern gespeichert, sondern nur die Inhalte, die das Team einstellt.',
        { h3: '4. Schriften und externe Inhalte' },
        'Die Schriftarten liegen auf unserem eigenen Server. Beim Besuch der Seite werden keine Daten an Google Fonts oder andere Drittanbieter übertragen.',
        { h3: '5. Speicher im Browser' },
        'Die Packliste merkt sich abgehakte Einträge im lokalen Speicher Ihres Browsers (localStorage). Diese Daten verlassen Ihr Gerät nicht und lassen sich jederzeit über die Browsereinstellungen löschen. Nur das Lager-Team erhält beim Einloggen in den Verwaltungsbereich ein technisch notwendiges Anmelde-Cookie.',
        { h3: '6. Anmeldung zum Zeltlager' },
        'Die Anmeldung läuft über ein Formular von Google Forms (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Wenn Sie den Anmelde-Link öffnen, gelten zusätzlich die Datenschutzbestimmungen von Google. Wir nutzen die Angaben ausschließlich, um das Zeltlager zu organisieren und Ihr Kind sicher zu betreuen. Gesundheitsangaben aus dem Gesundheitsbogen behandeln wir vertraulich und geben sie nur an die Betreuerinnen und Betreuer weiter, die sie im Lager brauchen. Nach dem Lager löschen wir die Anmeldedaten ==spätestens nach … Monaten==, soweit keine gesetzliche Aufbewahrungspflicht besteht.',
        { h3: '7. Kontakt per E-Mail' },
        'Wenn Sie uns schreiben, nutzen wir Ihre Angaben nur, um Ihre Anfrage zu beantworten. Die E-Mails löschen wir, sobald sie erledigt sind und keine Aufbewahrungspflicht besteht.',
        { h3: '8. Ihre Rechte' },
        'Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer Daten, auf Datenübertragbarkeit sowie das Recht, einer Verarbeitung zu widersprechen oder eine Einwilligung zu widerrufen. Eine kurze E-Mail an uns genügt.',
        'Außerdem können Sie sich bei der zuständigen kirchlichen Datenschutzaufsicht beschweren: Katholische Datenschutzaufsicht Nord, ==Unser Lieben Frauen Kirchhof 20, 28195 Bremen==, kdsa-nord.de.',
        'Stand: ==Dezember 2026==',
      ),
      hintergrund: 'mist',
    },
  ] as Layout,
  meta: {
    title: 'Impressum und Datenschutz',
    description: 'Impressum und Datenschutzerklärung des Zeltlagers Syke der St. Paulus Kirchengemeinde.',
  },
}
