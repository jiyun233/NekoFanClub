import type { Metadata } from 'next'
import { absoluteUrl, site } from '@/config/site'
import { getPosts } from '@/lib/blog/posts'

export function canonicalAlternates(path: string): Metadata['alternates'] {
  return {
    canonical: absoluteUrl(path),
    types: getPosts().length ? { 'application/rss+xml': absoluteUrl('/feed.xml') } : undefined,
  }
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: canonicalAlternates(path),
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      locale: 'zh_CN',
      siteName: site.name,
      type: 'website',
    },
  }
}
