import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Anchor, Group, Paper, Text, Title } from '@mantine/core'
import { ArticleNav, ArticleToc } from '@/components/blog/article-nav'
import { PostMeta } from '@/components/blog/post-meta'
import { TagChip } from '@/components/blog/tag-chip'
import { Icon } from '@/components/ui/icon'
import { absoluteUrl, site } from '@/config/site'
import { renderPost } from '@/lib/blog/mdx'
import { canonicalAlternates } from '@/lib/site/metadata'
import { postHref } from '@/lib/blog/post-format'
import { getPostContext, getPosts } from '@/lib/blog/posts'
import { emptyRouteSegment } from '@/lib/blog/static-routes.mjs'

type Props = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export function generateStaticParams() {
  const params = getPosts().map(({ slug }) => ({ slug: slug.split('/') }))
  return params.length ? params : [{ slug: [emptyRouteSegment] }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const context = getPostContext((await params).slug.join('/'))
  if (!context) notFound()
  const { post } = context
  const url = absoluteUrl(postHref(post.slug))
  return {
    title: post.title,
    description: post.summary,
    alternates: canonicalAlternates(postHref(post.slug)),
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      authors: [site.author],
      tags: post.tags.map((tag) => tag.label),
      siteName: site.name,
      locale: 'zh_CN',
      url,
    },
  }
}

export default async function PostPage({ params }: Props) {
  const context = getPostContext((await params).slug.join('/'))
  if (!context) notFound()
  const { post, older, newer } = context
  const { content, headings } = await renderPost(post.body)

  return (
    <div className="article-page">
      <nav aria-label="返回归档" className="back-row enter">
        <Anchor component={Link} href="/blog/" underline="never" className="back-link">
          <Icon name="arrow-left" size={17} /> 文章归档
        </Anchor>
      </nav>
      <div className={`article-grid${headings.length ? ' with-toc' : ''}`}>
        <div className="article-column">
          <Paper component="article" withBorder className="surface article-paper enter">
            <header className="article-header">
              <PostMeta date={post.date} readingMinutes={post.readingMinutes} />
              <Title order={1}>{post.title}</Title>
              <Text component="p" className="article-summary">
                {post.summary}
              </Text>
              <Group gap={8}>
                {post.tags.map((tag) => (
                  <TagChip key={tag.slug} tag={tag} />
                ))}
              </Group>
            </header>
            {headings.length > 0 && <ArticleToc headings={headings} inline />}
            <div className="article-body">{content}</div>
          </Paper>
          <ArticleNav older={older} newer={newer} />
        </div>
        {headings.length > 0 && <ArticleToc headings={headings} />}
      </div>
    </div>
  )
}
