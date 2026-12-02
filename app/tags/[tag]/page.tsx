import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Anchor } from '@mantine/core'
import { PostList } from '@/components/blog/post-list'
import { Icon } from '@/components/ui/icon'
import { PageIntro } from '@/components/ui/page-intro'
import { pageMetadata } from '@/lib/site/metadata'
import { tagHref } from '@/lib/blog/post-format'
import { getTagGroups } from '@/lib/blog/posts'
import { emptyRouteSegment } from '@/lib/blog/static-routes.mjs'

type Props = { params: Promise<{ tag: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  const params = getTagGroups().map(({ slug }) => ({ tag: slug }))
  return params.length ? params : [{ tag: emptyRouteSegment }]
}

async function requireTag(params: Props['params']) {
  const { tag } = await params
  const group = getTagGroups().find(({ slug }) => slug === tag)
  if (!group) notFound()
  return group
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { label, slug } = await requireTag(params)
  return pageMetadata(label, `带有「${label}」标签的博客文章。`, tagHref(slug))
}

export default async function TaggedPosts({ params }: Props) {
  const { label, posts } = await requireTag(params)
  return (
    <div className="index-page narrow-index">
      <nav aria-label="返回标签" className="back-row enter">
        <Anchor component={Link} href="/tags/" underline="never" className="back-link">
          <Icon name="arrow-left" size={17} /> 全部标签
        </Anchor>
      </nav>
      <PageIntro
        label="TOPIC"
        icon="hash"
        title={label}
        description={`${posts.length} 篇文章使用了这个标签。`}
      />
      <PostList posts={posts} headingLevel={2} />
    </div>
  )
}
