import { MigrateUpArgs } from '@payloadcms/db-vercel-postgres'
import type { RequiredDataFromCollectionSlug } from 'payload'

// Einmalig: Die Startseite wurde am 27.12.2026 im Admin gelöscht. Letzter gespeicherter Stand von 19:18 Uhr.
const startseite = {
  title: 'Startseite',
  layout: [
    {
      id: '6b3041f8df9c940007916da1',
      titel: 'Zeltlager Syke',
      text: '{Tage} Tage draußen für Kinder von {alter}. Vom {zeitraum} {jahr}.',
      bild: 25,
      kranzRechts: '{Tage} Tage draußen ✦ Seit mehr als zwanzig Sommern ✦ Ab Syke',
      kranzLinks: 'Lagerfeuer und Murmelrunde ✦ Geländespiele und Wasserschlacht',
      blockName: 'Zeltlager Syke',
      blockType: 'lbHero',
    },
    {
      id: '6b3041f8df9c940007916da6',
      eintraege: [
        {
          id: '6b3041f8df9c940007916da2',
          bezeichnung: 'Beitrag',
          wert: '{preis}',
          zusatz: '{beitragshinweis}',
        },
        {
          id: '6b3041f8df9c940007916da3',
          bezeichnung: 'Team',
          wert: '{team}',
          zusatz: 'Alle mit Juleica',
        },
        {
          id: '6b3041f8df9c940007916da4',
          bezeichnung: 'Abfahrt',
          wert: 'Pfarrheim Syke',
          zusatz: '{abfahrtszeit}',
        },
        {
          id: '6b3041f8df9c940007916da5',
          bezeichnung: 'Anmeldung',
          wert: '{anmeldestatus}',
          zusatz: 'Start: {anmeldestart}',
        },
      ],
      blockType: 'lbEckdaten',
    },
    {
      id: '6b3041f8df9c940007916dad',
      titel: 'Was möchten Sie wissen?',
      blockName: 'Was möchten Sie wissen?',
      kacheln: [
        {
          id: '6b3041f8df9c940007916da7',
          symbol: 'uhr',
          text: 'Was machen die Kinder?',
          link: '/ein-tag',
        },
        {
          id: '6b3041f8df9c940007916da8',
          symbol: 'team',
          text: 'Wer passt auf?',
          link: '/betreuung',
        },
        {
          id: '6b3041f8df9c940007916da9',
          symbol: 'heimweh',
          text: 'Und bei Heimweh?',
          link: '/erstes-mal',
        },
        {
          id: '6b3041f8df9c940007916daa',
          symbol: 'muenzen',
          text: 'Was kostet es, und wann geht es los?',
          link: '/anmeldung',
        },
        {
          id: '6b3041f8df9c940007916dab',
          symbol: 'rucksack',
          text: 'Was muss mit?',
          link: '/packliste',
        },
        {
          id: '6b3041f8df9c940007916dac',
          symbol: 'frage',
          text: 'Ich habe eine andere Frage',
          link: '/fragen',
        },
      ],
      blockType: 'lbSchnellwahl',
    },
    {
      id: '6b3041f8df9c940007916dae',
      titel: 'Freunde finden, Neues wagen, draußen sein',
      text: 'Lagerfeuer, Geländespiele, Schwimmen und jedes Jahr etwas Neues. So sehen {tage} Tage im {monat} bei uns aus.',
      blockName: 'Freunde finden, Neues wagen, draußen sein',
      blockType: 'lbRundbilder',
      bilder: [16, 17, 20, 30],
      knopf: {
        art: 'link',
        text: 'Einen Tag miterleben',
        link: '/ein-tag',
      },
    },
    {
      id: '6b3041f8df9c940007916db4',
      schild: 'Programm',
      titel: 'Langweilig wird es nicht',
      blockName: 'Langweilig wird es nicht',
      karten: [
        {
          id: '6b3041f8df9c940007916daf',
          titel: 'Geländespiele',
          bild: 21,
          text: 'Dazu Laufspiele am Vormittag.',
        },
        {
          id: '6b3041f8df9c940007916db0',
          titel: 'Schwimmen',
          bild: 26,
          text: 'Und natürlich die Wasserschlacht.',
        },
        {
          id: '6b3041f8df9c940007916db1',
          titel: 'Lagerfeuer',
          bild: 27,
          text: 'An manchen Abenden auch eine Nachtwanderung.',
        },
        {
          id: '6b3041f8df9c940007916db2',
          titel: 'Shows und Workshops',
          bild: 28,
          text: 'Oder ein Ausflug in die Stadt.',
        },
        {
          id: '6b3041f8df9c940007916db3',
          titel: 'Bannerüberfall',
          bild: 23,
          text: 'Nachts wollen Diebe unsere Fahne klauen. Eltern dürfen mitklauen.',
        },
      ],
      blockType: 'lbProgramm',
    },
    {
      id: '6b3041f8df9c940007916dbb',
      titel: 'Ihr Kind ist gut aufgehoben',
      bild: 12,
      blockName: 'Ihr Kind ist gut aufgehoben',
      schilder: [
        {
          id: '6b3041f8df9c940007916db5',
          text: 'Juleica',
        },
        {
          id: '6b3041f8df9c940007916db6',
          text: 'Sanitäter:innen',
        },
        {
          id: '6b3041f8df9c940007916db7',
          text: 'Tag und Nacht da',
        },
      ],
      punkte: [
        {
          id: '6b3041f8df9c940007916db8',
          titel: '{team} ausgebildete Teamer:innen',
          text: 'Einwöchiger Kurs und zwei Fortbildungen, alle zwei Jahre aufgefrischt.',
        },
        {
          id: '6b3041f8df9c940007916db9',
          titel: 'Hilfe, wenn Ihr Kind krank wird',
          text: 'Wir informieren Sie umgehend und finden zusammen eine Lösung.',
        },
        {
          id: '6b3041f8df9c940007916dba',
          titel: 'Notfallnummer während des Lagers',
          text: '{notfall_link}',
        },
      ],
      blockType: 'lbVertrauen',
      knopf: {
        art: 'link',
        text: 'Mehr zur Betreuung',
        link: '/betreuung',
      },
    },
    {
      id: '6b3041f8df9c940007916dbc',
      schild: 'Heimweh',
      titel: 'Und wenn es zu Hause doch schöner ist?',
      text: 'Heimweh ist ganz normal. Gerade in den ersten Tagen vermissen manche Kinder ihr Zuhause. Unsere Teamer:innen kennen das und sind dann besonders für Ihr Kind da.',
      zusatz: 'Wer zu Hause anrufen möchte, kann uns jederzeit ansprechen.',
      blockName: 'Und wenn es zu Hause doch schöner ist?',
      blockType: 'lbZitat',
      bilder: [16, 17],
      knopf: {
        art: 'link',
        text: 'Tipps und Postkarte',
        link: '/erstes-mal',
      },
    },
    {
      id: '6b3041f8df9c940007916dc8',
      anker: 'termine',
      schild: 'Vormerken',
      titel: 'Diese Tage zählen',
      darstellung: 'uebersicht',
      anmeldeKnopf: true,
      blockName: 'Diese Tage zählen',
      termine: [
        {
          id: '6b3041f8df9c940007916dc5',
          ohneDatum: '{anmeldeschluss}',
          titel: 'Anmeldeschluss, voraussichtlich',
          text: 'Start: {anmeldestart}',
        },
        {
          id: '6b3041f8df9c940007916dc6',
          ohneDatum: 'bis {absagefrist}',
          titel: 'Kostenfrei absagen',
        },
        {
          id: '6b3041f8df9c940007916dc7',
          ohneDatum: '{beginn_und_ende}',
          titel: 'Abfahrt und Rückkehr',
          text: 'Pfarrheim Syke',
        },
      ],
      blockType: 'lbTermine',
      knopf: {
        art: 'link',
        text: 'Alles zur Anmeldung',
        link: '/anmeldung',
      },
    },
    {
      id: '6b3041f8df9c940007916dc9',
      anker: 'neuigkeiten',
      titel: 'Neuigkeiten',
      anzahl: 3,
      blockName: 'Neuigkeiten',
      blockType: 'lbNeuigkeiten',
    },
    {
      id: '6b3041f8df9c940007916dcc',
      karten: [
        {
          id: '6b3041f8df9c940007916dca',
          titel: 'Schon angemeldet?',
          bild: 29,
          text: 'Packen Sie zusammen und haken Sie ab.',
          knopf: {
            art: 'link',
            text: 'Zur Packliste',
            link: '/packliste',
          },
        },
        {
          id: '6b3041f8df9c940007916dcb',
          titel: 'Neu bei uns?',
          bild: 9,
          text: 'Wir schreiben Ihnen, sobald die Anmeldung öffnet.',
          knopf: {
            art: 'anmeldung',
          },
        },
      ],
      blockType: 'lbEinladungen',
    },
  ],
  vorschau: {},
  meta: {
    title: 'Zeltlager Syke {jahr} · Sommerfreizeit für Kinder von {alter}',
    description:
      'Zeltlager Syke {jahr}: {tage} Tage Sommerfreizeit vom {zeitraum} für Kinder von {alter} Jahren. Natur, Abenteuer und Freundschaft mit erfahrenen Teamer:innen der St.-Paulus-Kirchengemeinde Syke.',
  },
  publishedAt: '2026-12-26T22:07:41.546Z',
  generateSlug: false,
  slug: 'home',
  _status: 'published',
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  // Nur auf der Live-Datenbank fehlt „home“ bei sonst vorhandenen Seiten; leere und intakte bleiben unberührt.
  const { docs } = await payload.find({ collection: 'pages', depth: 0, pagination: false, req })
  if (!docs.length || docs.some(({ slug }) => slug === 'home')) return
  await payload.create({
    collection: 'pages',
    data: startseite as RequiredDataFromCollectionSlug<'pages'>,
    req,
    context: { disableRevalidate: true },
  })
  payload.logger.info('Startseite wiederhergestellt')
}

// Inhalte bleiben beim Zurückrollen erhalten.
export async function down(): Promise<void> {}
