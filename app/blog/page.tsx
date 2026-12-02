import { Title } from '@mantine/core'
import { PageIntro } from '@/components/ui/page-intro'
import { PostList } from '@/components/blog/post-list'
import { pageMetadata } from '@/lib/site/metadata'
import { formatDate, type PostSummary } from '@/lib/blog/post-format'
import { getPosts } from '@/lib/blog/posts'

export const metadata = pageMetadata('文章', '按时间浏览 NekoFanClub 的文章。', '/blog/')

export default function Blog() {
  const posts = getPosts()
  const years = new Map<string, PostSummary[]>()
  for (const post of posts) {
    const year = formatDate(post.date).slice(0, 4)
    const group = years.get(year)
    if (group) group.push(post)
    else years.set(year, [post])
  }

  return (
    <div className="index-page narrow-index">
      <PageIntro label="JOURNAL" icon="notebook" title="文章归档" description="按发布时间排列。" />
      {posts.length === 0 && <PostList posts={posts} />}
      {[...years].map(([year, entries]) => (
        <section className="archive-group" key={year} aria-labelledby={`year-${year}`}>
          <div className="archive-year">
            <Title order={2} id={`year-${year}`}>
              {year}
            </Title>
            <span>{entries.length} 篇</span>
          </div>
          <PostList posts={entries} />
        </section>
      ))}
    </div>
  )
}
