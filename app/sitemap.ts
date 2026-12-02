import type { MetadataRoute } from 'next'
import { absoluteUrl, getSiteNavigation } from '@/config/site'
import { postHref, tagHref } from '@/lib/blog/post-format'
import { getPosts, getTagGroups } from '@/lib/blog/posts'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts()
  const tags = getTagGroups()
  const navigation = getSiteNavigation({ posts: posts.length > 0, tags: tags.length > 0 })

  return [
    ...navigation.map(({ href }) => ({ url: absoluteUrl(href) })),
    ...posts.map((post) => ({
      url: absoluteUrl(postHref(post.slug)),
      lastModified: post.date,
    })),
    ...tags.map((tag) => ({
      url: absoluteUrl(tagHref(tag.slug)),
      lastModified: tag.posts[0].date,
    })),
  ]
}
