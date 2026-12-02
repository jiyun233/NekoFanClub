import Link from 'next/link'
import { Anchor, Badge, Group, Paper, Text, Title } from '@mantine/core'
import { Icon } from '@/components/ui/icon'
import { PostMeta } from '@/components/blog/post-meta'
import { TagChip } from '@/components/blog/tag-chip'
import { postHref, type PostSummary } from '@/lib/blog/post-format'

function PostCard({ post, headingLevel }: { post: PostSummary; headingLevel: 2 | 3 }) {
  return (
    <Paper component="article" withBorder className="surface motion-lift post-card">
      <Group justify="space-between" gap={10}>
        <PostMeta date={post.date} readingMinutes={post.readingMinutes} />
        {post.featured && (
          <Badge
            variant="light"
            className="featured-badge"
            leftSection={<Icon name="push-pin" size={13} />}
          >
            推荐
          </Badge>
        )}
      </Group>
      <Title order={headingLevel} className="post-title">
        <Anchor
          component={Link}
          href={postHref(post.slug)}
          underline="never"
          className="post-title-link"
        >
          <span>{post.title}</span>
          <span className="post-open">
            <Icon name="arrow-up-right" size={19} />
          </span>
        </Anchor>
      </Title>
      <Text component="p" className="post-summary">
        {post.summary}
      </Text>
      {post.tags.length > 0 && (
        <Group className="post-tags" gap={7}>
          {post.tags.map((tag) => (
            <TagChip key={tag.slug} tag={tag} />
          ))}
        </Group>
      )}
    </Paper>
  )
}

export function PostList({
  posts,
  headingLevel = 3,
}: {
  posts: PostSummary[]
  headingLevel?: 2 | 3
}) {
  if (!posts.length) {
    return (
      <Paper withBorder className="surface empty-state enter">
        <Icon name="notebook" size={25} />
        <Text component="p">还没有发布文章。</Text>
      </Paper>
    )
  }

  return (
    <ul className="post-list stagger">
      {posts.map((post) => (
        <li key={post.slug} className="enter">
          <PostCard post={post} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  )
}
