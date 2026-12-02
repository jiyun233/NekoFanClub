import { absoluteUrl, site } from '@/config/site'
import { postHref } from '@/lib/blog/post-format'
import { getPosts } from '@/lib/blog/posts'

export const dynamic = 'force-static'

const entities: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
}
const xml = (value: string) => value.replace(/[&<>"']/g, (char) => entities[char])

export function GET() {
  const posts = getPosts()
  const items = posts.map((post) => {
    const url = xml(absoluteUrl(postHref(post.slug)))
    return `    <item>
      <title>${xml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${xml(post.summary)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
${post.tags.map(({ label }) => `      <category>${xml(label)}</category>`).join('\n')}
    </item>`
  })

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(site.name)}</title>
    <link>${xml(absoluteUrl('/'))}</link>
    <description>${xml(site.description)}</description>
    <language>${site.language}</language>
    <atom:link href="${xml(absoluteUrl('/feed.xml'))}" rel="self" type="application/rss+xml" />
${items.join('\n')}
  </channel>
</rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  )
}
