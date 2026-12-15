import type { Metadata } from 'next/types'

import Link from 'next/link'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import { Search } from '@/search/Component'
import PageClient from './page.client'

type Args = {
  searchParams: Promise<{
    q: string
  }>
}
export default async function Page({ searchParams: searchParamsPromise }: Args) {
  const { q: query } = await searchParamsPromise
  const payload = await getPayload({ config: configPromise })

  const posts = await payload.find({
    collection: 'search',
    depth: 1,
    limit: 12,
    select: {
      title: true,
      slug: true,
      categories: true,
      meta: true,
    },
    // pagination: false reduces overhead if you don't need totalDocs
    pagination: false,
    ...(query
      ? {
          where: {
            or: [
              {
                title: {
                  like: query,
                },
              },
              {
                'meta.description': {
                  like: query,
                },
              },
              {
                'meta.title': {
                  like: query,
                },
              },
              {
                slug: {
                  like: query,
                },
              },
            ],
          },
        }
      : {}),
  })

  return (
    <section className="band subhead">
      <PageClient />
      <div className="wrap postwrap">
        <h1 className="hd">Suche.</h1>
        <div className="searchbox">
          <Search initialValue={query || ''} />
        </div>
        {query && posts.docs.length === 0 && <p className="empty">Leider nichts gefunden zu „{query}“.</p>}
        {posts.docs.length > 0 && (
          <ul className="results">
            {posts.docs.map((d, i) => (
              <li key={i}>
                <Link href={`/posts/${d.slug}`}>
                  <b>{d.title}</b>
                  {d.meta?.description && <span>{d.meta.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Suche',
  }
}
