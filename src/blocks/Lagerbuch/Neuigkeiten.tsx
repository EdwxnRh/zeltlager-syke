import configPromise from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import type { LbNeuigkeitenBlock } from '@/payload-types'
import { NewsGrid } from '@/components/Lagerbuch/News'
import { Teil } from '@/components/Lagerbuch/Teile'

export const LbNeuigkeiten: React.FC<LbNeuigkeitenBlock> = async ({ anker, titel, anzahl }) => {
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
    <Teil id={anker}>
      <h2>{titel}</h2>
      <NewsGrid posts={posts.docs} />
      {posts.totalDocs > posts.docs.length && (
        <Link className="knopf rahmen" href="/posts">
          Alle Neuigkeiten
        </Link>
      )}
    </Teil>
  )
}
