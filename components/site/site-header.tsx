'use client'

import { usePathname } from 'next/navigation'
import { ActionIcon, Button, Group, Paper } from '@mantine/core'
import { useDisclosure, useHotkeys } from '@mantine/hooks'
import { Brand } from '@/components/site/brand'
import { ThemeCycle } from '@/components/site/theme-cycle'
import { AccentPicker } from '@/components/site/accent-picker'
import { SearchDialog } from '@/components/site/search-dialog'
import { ExpandingLink } from '@/components/ui/expanding-link'
import { Icon } from '@/components/ui/icon'
import { getSiteNavigation } from '@/config/site'
import type { SearchPost } from '@/lib/blog/post-format'

function currentSection(pathname: string, href: string) {
  const path = `${pathname.replace(/\/$/, '')}/`
  if (path === href) return 'page'
  if (href !== '/' && path.startsWith(href)) return 'location'
}

function HeaderSearch({ posts }: { posts: SearchPost[] }) {
  const [opened, { open, close }] = useDisclosure(false)
  useHotkeys([['mod+k', open]])

  return (
    <>
      <Button
        variant="default"
        className="control-button motion-tap search-trigger"
        aria-label="搜索文章"
        aria-keyshortcuts="Control+K Meta+K"
        aria-haspopup="dialog"
        leftSection={<Icon name="magnifying-glass" size={17} />}
        rightSection={<kbd aria-hidden="true">Ctrl K</kbd>}
        onClick={open}
      >
        搜索
      </Button>
      <ActionIcon
        variant="default"
        size={38}
        className="control-button motion-tap mobile-search"
        aria-label="搜索文章"
        aria-keyshortcuts="Control+K Meta+K"
        aria-haspopup="dialog"
        onClick={open}
      >
        <Icon name="magnifying-glass" size={19} />
      </ActionIcon>
      <SearchDialog posts={posts} opened={opened} onClose={close} />
    </>
  )
}

export function SiteHeader({ searchPosts }: { searchPosts: SearchPost[] }) {
  const pathname = usePathname() ?? '/'
  const posts = searchPosts.length > 0
  const navigation = getSiteNavigation({
    posts,
    tags: searchPosts.some(({ tags }) => tags.length > 0),
  })

  return (
    <header className="site-frame site-header">
      <Paper withBorder className="surface site-island header-inner enter">
        <Brand />
        <nav aria-label="主导航" className="island-nav">
          {navigation.map(({ href, label, icon }) => (
            <ExpandingLink
              key={href}
              href={href}
              icon={icon}
              label={label}
              className="nav-link"
              current={currentSection(pathname, href)}
            />
          ))}
        </nav>
        <Group className="header-actions" gap={6} wrap="nowrap">
          {posts && <HeaderSearch posts={searchPosts} />}
          <ThemeCycle />
          <AccentPicker />
        </Group>
      </Paper>
    </header>
  )
}
