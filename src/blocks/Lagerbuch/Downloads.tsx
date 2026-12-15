import React from 'react'

import type { LbDownloadsBlock, Media } from '@/payload-types'
import { Marked } from '@/components/Lagerbuch/Marked'
import { Head, Section, type Tone } from '@/components/Lagerbuch/Section'
import { getMediaUrl } from '@/utilities/getMediaUrl'

const size = (bytes?: number | null) =>
  bytes ? (bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`) : ''

const typ = (m: Media) => (m.mimeType?.split('/')[1] || m.filename?.split('.').pop() || '').toUpperCase().replace('VND.OPENXMLFORMATS-OFFICEDOCUMENT.WORDPROCESSINGML.DOCUMENT', 'DOCX')

export const LbDownloads: React.FC<LbDownloadsBlock & Tone> = ({ alt, anker, handschrift, titel, text, dokumente }) => (
  <Section alt={alt} id={anker}>
    <div className="wrap">
      <Head eyebrow={handschrift} lead={text} title={titel} />
      <ul className="docs rv">
        {(dokumente || []).map((d, i) => {
          const file = d.datei && typeof d.datei === 'object' ? d.datei : null
          const inner = (
            <>
              <span className="doctxt">
                <b>{d.titel}</b>
                {d.text && (
                  <span>
                    <Marked text={d.text} />
                  </span>
                )}
                {file && <small>{[typ(file), size(file.filesize)].filter(Boolean).join(' · ')}</small>}
              </span>
              <span className="docgo">{file ? 'Herunterladen' : 'folgt in Kürze'}</span>
            </>
          )
          return (
            <li key={d.id || i}>
              {file?.url ? (
                <a className="doc" download href={getMediaUrl(file.url)} rel="noopener noreferrer" target="_blank">
                  {inner}
                </a>
              ) : (
                <div className="doc pending">{inner}</div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  </Section>
)
