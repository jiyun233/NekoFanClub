import Link from 'next/link'
import { Paper, Text, Title } from '@mantine/core'
import { Icon } from '@/components/ui/icon'
import { PageIntro } from '@/components/ui/page-intro'
import { pageMetadata } from '@/lib/site/metadata'
import { tagHref } from '@/lib/blog/post-format'
import { getTagGroups } from '@/lib/blog/posts'

export const metadata = pageMetadata('标签', '按主题发现博客文章。', '/tags/')

export default function TagsPage() {
  const tags = getTagGroups()
  return (
    <div className="index-page">
      <PageIntro
        label="TOPICS"
        icon="hash"
        title="文章标签"
        description={`沿着一个主题，找到相关的文章。共 ${tags.length} 个标签。`}
      />
      {tags.length ? (
        <ul className="tag-index stagger">
          {tags.map(({ label, slug, posts }) => (
            <li key={slug} className="enter">
              <Paper
                component={Link}
                href={tagHref(slug)}
                withBorder
                className="surface motion-lift tag-tile"
              >
                <span className="tile-icon">
                  <Icon name="hash" size={23} />
                </span>
                <div className="tile-copy">
                  <Title className="tag-tile-title" order={2}>
                    {label}
                  </Title>
                  <Text component="p" className="tag-tile-count">
                    {posts.length} 篇文章
                  </Text>
                </div>
                <Icon name="arrow-up-right" size={18} className="tile-arrow" />
              </Paper>
            </li>
          ))}
        </ul>
      ) : (
        <Paper withBorder className="surface empty-state enter">
          还没有标签。
        </Paper>
      )}
    </div>
  )
}
