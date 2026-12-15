import configPromise from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import type { LbNeuigkeitenBlock } from '@/payload-types'
import { NewsGrid } from '@/components/Lagerbuch/News'
import { Head, Section, type Tone } from '@/components/Lagerbuch/Section'

export const LbNeuigkeiten: React.FC<LbNeuigkeitenBlock & Tone> = async ({ alt, anker, handschrift, titel, anzahl }) => {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: anzahl || 3,
    overrideAccess: false,
    sort: '-publishedAt',
    select: { title: true, slug: true, meta: true, heroImage: true, publishedAt: true },
  })
  if (posts.docs.length === 0) return null

  return (
    <Section alt={alt} id={anker}>
      <div className="wrap">
        <Head eyebrow={handschrift} title={titel} />
        <NewsGrid posts={posts.docs} />
        {posts.totalDocs > posts.docs.length && (
          <div className="ctas">
            <Link className="more" href="/posts">
              Alle Neuigkeiten
            </Link>
          </div>
        )}
      </div>
    </Section>
  )
}
