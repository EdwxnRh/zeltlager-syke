import type { Metadata } from 'next/types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import PageClient from './page.client'
import { NewsGrid, NewsPagination } from '@/components/Lagerbuch/News'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function Page() {
  const payload = await getPayload({ config: configPromise })

  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 12,
    overrideAccess: false,
    sort: '-publishedAt',
    select: { title: true, slug: true, meta: true, heroImage: true, publishedAt: true },
  })

  return (
    <section className="band subhead">
      <PageClient />
      <div className="wrap">
        <h1 className="hd">
          Neuigkeiten. <span>Aus dem Lager.</span>
        </h1>
        <p className="lead">
          Lagerberichte, Infos für Eltern und alles, was rund ums Zeltlager passiert.
        </p>
        {posts.docs.length > 0 ? (
          <>
            <NewsGrid posts={posts.docs} />
            <NewsPagination page={posts.page || 1} totalPages={posts.totalPages} />
          </>
        ) : (
          <div className="empty">
            <p>Hier gibt es bald Neuigkeiten. Schauen Sie nach dem Sommer wieder vorbei!</p>
          </div>
        )}
      </div>
    </section>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Neuigkeiten',
    description: 'Lagerberichte und Neuigkeiten vom Zeltlager Syke.',
  }
}
