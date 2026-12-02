'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import { ActionIcon, Modal, ScrollArea, Text, TextInput, UnstyledButton } from '@mantine/core'
import { Icon } from '@/components/ui/icon'
import { postHref, type SearchPost } from '@/lib/blog/post-format'

const normalize = (value: string) => value.normalize('NFKC').toLocaleLowerCase('zh-CN')

function SearchResults({ posts, onClose }: { posts: SearchPost[]; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean)
  const results = terms.length
    ? posts.filter((post) => {
        const text = normalize(
          `${post.title} ${post.summary} ${post.tags.map((tag) => tag.label).join(' ')}`,
        )
        return terms.every((term) => text.includes(term))
      })
    : posts.slice(0, 5)

  function onKeyDown(event: KeyboardEvent<HTMLInputElement | HTMLAnchorElement>) {
    if (event.nativeEvent.isComposing) return
    const links = Array.from(list.current?.querySelectorAll('a') ?? [])
    if (links.length === 0) return
    const index = links.findIndex((link) => link === event.target)
    if (event.key === 'Enter' && event.target === input.current && terms.length) {
      event.preventDefault()
      links[0].click()
    } else if (event.key === 'ArrowDown' && (event.target === input.current || index >= 0)) {
      event.preventDefault()
      links[Math.min(index + 1, links.length - 1)].focus()
    } else if (event.key === 'ArrowUp' && index >= 0) {
      event.preventDefault()
      const target = index === 0 ? input.current : links[index - 1]
      target?.focus()
    }
  }

  return (
    <div>
      <TextInput
        ref={input}
        data-autofocus
        aria-label="关键词"
        placeholder="搜索标题、摘要或标签…"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
        onKeyDown={onKeyDown}
        leftSection={<Icon name="magnifying-glass" size={19} />}
        className="search-field"
      />
      <Text component="p" className="search-caption" role="status">
        {terms.length ? `${results.length} 篇匹配文章` : '最近发布'}
      </Text>
      {results.length ? (
        <ScrollArea.Autosize mah="min(52dvh, 380px)" offsetScrollbars>
          <ul className="search-results" ref={list}>
            {results.map((post) => (
              <li key={post.slug}>
                <UnstyledButton
                  component={Link}
                  href={postHref(post.slug)}
                  className="search-result"
                  onClick={onClose}
                  onKeyDown={onKeyDown}
                >
                  <Icon name="notebook" size={19} />
                  <span>{post.title}</span>
                  <Icon name="arrow-up-right" size={17} />
                </UnstyledButton>
              </li>
            ))}
          </ul>
        </ScrollArea.Autosize>
      ) : (
        <Text component="p" className="search-empty">
          {terms.length ? '没有找到结果。试试更短的关键词。' : '目前还没有已发布的文章。'}
        </Text>
      )}
    </div>
  )
}

export function SearchDialog({
  posts,
  opened,
  onClose,
}: {
  posts: SearchPost[]
  opened: boolean
  onClose: () => void
}) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size="lg"
      withCloseButton={false}
      yOffset="min(12vh, 100px)"
      padding="lg"
      transitionProps={{ transition: 'pop', duration: 240, timingFunction: 'var(--ease-out)' }}
      classNames={{
        content: 'search-dialog',
        header: 'search-dialog-header',
        title: 'search-dialog-title',
      }}
      title="搜索文章"
    >
      <ActionIcon
        variant="default"
        size={34}
        className="control-button search-close"
        aria-label="关闭搜索"
        onClick={onClose}
      >
        <Icon name="x" size={18} />
      </ActionIcon>
      <SearchResults posts={posts} onClose={onClose} />
    </Modal>
  )
}
