import Link from 'next/link'
import { Anchor, Paper, Text } from '@mantine/core'
import { Icon } from '@/components/ui/icon'
import { postHref, type PostSummary } from '@/lib/blog/post-format'

export type ArticleHeading = { id: string; text: string; level: 2 | 3 }

export function ArticleToc({
  headings,
  inline = false,
}: {
  headings: ArticleHeading[]
  inline?: boolean
}) {
  const id = inline ? 'toc-inline-title' : 'toc-title'
  const toc = (
    <Paper
      component="nav"
      aria-labelledby={id}
      withBorder
      className={`surface article-toc${inline ? ' article-toc-inline' : ''}`}
    >
      <Text component="h2" id={id}>
        <Icon name="list" size={18} /> 本文目录
      </Text>
      <ol>
        {headings.map(({ id, text, level }) => (
          <li key={id} className={level === 3 ? 'toc-subheading' : undefined}>
            <Anchor href={`#${encodeURIComponent(id)}`} underline="never">
              {text}
            </Anchor>
          </li>
        ))}
      </ol>
    </Paper>
  )
  return inline ? toc : <aside className="article-aside">{toc}</aside>
}

export function ArticleNav({ newer, older }: { newer?: PostSummary; older?: PostSummary }) {
  if (!newer && !older) return null
  return (
    <nav className="article-nav" aria-label="相邻文章">
      {newer && (
        <Paper
          component={Link}
          href={postHref(newer.slug)}
          withBorder
          className="surface motion-lift neighbor-link neighbor-newer"
        >
          <span>
            <Icon name="arrow-left" /> 较新文章
          </span>
          <strong>{newer.title}</strong>
        </Paper>
      )}
      {older && (
        <Paper
          component={Link}
          href={postHref(older.slug)}
          withBorder
          className="surface motion-lift neighbor-link neighbor-older"
        >
          <span>
            较早文章 <Icon name="arrow-right" />
          </span>
          <strong>{older.title}</strong>
        </Paper>
      )}
    </nav>
  )
}
