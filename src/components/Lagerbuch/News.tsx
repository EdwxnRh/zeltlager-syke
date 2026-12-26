import Link from 'next/link'
import React from 'react'

import type { Post } from '@/payload-types'
import { Media } from '@/components/Media'

export type NewsItem = Pick<Post, 'slug' | 'title' | 'meta' | 'heroImage' | 'publishedAt'>

const fmt = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' })
export const formatDatum = (d?: string | null) => (d ? fmt.format(new Date(d)) : '')

/** Karte für einen Beitrag (Neuigkeiten / Lagerbericht). */
export const NewsCard: React.FC<{ post: NewsItem; index?: number }> = ({ post }) => {
  const img =
    (post.heroImage && typeof post.heroImage === 'object' && post.heroImage) ||
    (post.meta?.image && typeof post.meta.image === 'object' && post.meta.image) ||
    null
  return (
    <article className="news">
      {img && (
        <div className="newsimg">
          <Media imgClassName="newsimg-i" resource={img} size="(max-width: 720px) 100vw, 380px" />
        </div>
      )}
      <div className="newsbody">
        {post.publishedAt && <time dateTime={post.publishedAt}>{formatDatum(post.publishedAt)}</time>}
        <h3>
          <Link className="stretched" href={`/posts/${post.slug}`}>
            {post.title}
          </Link>
        </h3>
        {post.meta?.description && <p>{post.meta.description}</p>}
        <span aria-hidden="true" className="more">
          Weiterlesen
        </span>
      </div>
    </article>
  )
}

export const NewsGrid: React.FC<{ posts: NewsItem[] }> = ({ posts }) => (
  <div className="newsgrid">
    {posts.map((p, i) => (
      <NewsCard index={i} key={p.slug || i} post={p} />
    ))}
  </div>
)

export const NewsPagination: React.FC<{ page: number; totalPages: number }> = ({ page, totalPages }) => {
  if (totalPages <= 1) return null
  const href = (n: number) => (n === 1 ? '/posts' : `/posts/page/${n}`)
  return (
    <nav aria-label="Seiten" className="pager">
      {page > 1 && (
        <Link className="knopf rahmen" href={href(page - 1)}>
          ← Neuere
        </Link>
      )}
      <span>
        Seite {page} von {totalPages}
      </span>
      {page < totalPages && (
        <Link className="knopf rahmen" href={href(page + 1)}>
          Ältere →
        </Link>
      )}
    </nav>
  )
}
