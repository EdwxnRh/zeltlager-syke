import type { Field, TextField, TextareaField } from 'payload'

import { iconNames } from '@/components/Lagerbuch/iconNames'

const iconLabels: Record<string, string> = {
  sun: 'Sonne (Wecken)',
  cup: 'Tasse (Frühstück)',
  saw: 'Säge (Werkeln)',
  bowl: 'Schüssel (Essen)',
  compass: 'Kompass',
  plate: 'Teller',
  fire: 'Lagerfeuer',
  moon: 'Mond (Pause/Nacht)',
  acorn: 'Eichel',
  tent: 'Zelt',
  cal: 'Kalender',
  euro: 'Euro',
  kid: 'Kind',
  cam: 'Kamera',
  doc: 'Dokument',
  heart: 'Herz',
  shield: 'Schild (Sicherheit)',
  star: 'Stern',
  wave: 'Wasser / Schwimmen',
  boot: 'Boot / Kanu',
  mail: 'Brief',
  pill: 'Medikament',
  music: 'Musik',
  bag: 'Tasche / Gepäck',
  drop: 'Tropfen (Wasserschlacht)',
  tel: 'Handy / Telefon',
}

/** Auswahlfeld für die gezeichneten Icons aus dem Lagerbuch-Design. */
export const iconField = (overrides: { name?: string; label?: string; defaultValue?: string } = {}): Field => ({
  name: overrides.name ?? 'icon',
  type: 'select',
  label: overrides.label ?? 'Symbol',
  defaultValue: overrides.defaultValue ?? 'tent',
  options: iconNames
    .filter((n) => n in iconLabels)
    .map((value) => ({ label: iconLabels[value]!, value })),
})

export const markHint =
  'Tipp: Text zwischen ==zwei Gleichheitszeichen== wird gelb markiert (z. B. für noch offene Angaben), Text zwischen **zwei Sternchen** wird hervorgehoben.'

export const text = (name: string, label: string, extra: Partial<TextField> = {}): TextField =>
  ({ name, label, type: 'text', ...extra }) as TextField

export const textarea = (name: string, label: string, extra: Partial<TextareaField> = {}): TextareaField =>
  ({ name, label, type: 'textarea', ...extra }) as TextareaField

/** Einfaches Link-Feld: Seitenanker wie "#packliste", eine Unterseite wie "/impressum" oder eine volle Adresse. */
export const urlField = (name: string, label: string, extra: Partial<TextField> = {}): TextField =>
  text(name, label, {
    admin: {
      description:
        'Abschnitt der Startseite (z. B. #packliste), Unterseite (z. B. /impressum-datenschutz), E-Mail (mailto:…) oder volle Adresse (https://…).',
      ...(extra.admin || {}),
    },
    ...extra,
  })
