import type { Metadata } from 'next'

import Link from 'next/link'
import { Media } from '@/components/Media'
import { NewsGrid, formatDatum } from '@/components/Lagerbuch/News'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import RichText from '@/components/RichText'

import type { Post } from '@/payload-types'

import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'posts',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = posts.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Post({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const url = '/posts/' + decodedSlug
  const post = await queryPostBySlug({ slug: decodedSlug })

  if (!post) return <PayloadRedirects url={url} />

  const hero = post.heroImage && typeof post.heroImage === 'object' ? post.heroImage : null
  const related = (post.relatedPosts || []).filter((p): p is Post => typeof p === 'object' && p !== null)

  return (
    <article className="band subhead">
      <PageClient />

      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <div className="wrap postwrap">
        <Link className="back" href="/posts">
          ← Alle Neuigkeiten
        </Link>
        {post.publishedAt && (
          <p className="postdate">
            <time dateTime={post.publishedAt}>{formatDatum(post.publishedAt)}</time>
          </p>
        )}
        <h1 className="hd">{post.title}</h1>
        {post.meta?.description && <p className="lead">{post.meta.description}</p>}
        {hero && (
          <figure className="postimg">
            <Media priority resource={hero} size="(max-width: 860px) 100vw, 820px" />
          </figure>
        )}
        <div className="textblock postbody">
          <RichText data={post.content} enableGutter={false} enableProse={false} />
        </div>
      </div>
      {related.length > 0 && (
        <div className="wrap" style={{ marginTop: 60 }}>
          <h2>Mehr aus dem Lager</h2>
          <NewsGrid posts={related} />
        </div>
      )}
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const post = await queryPostBySlug({ slug: decodedSlug })

  return generateMeta({ doc: post, path: `/posts/${decodedSlug}` })
}

const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
