'use client'

import type { CSSProperties } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ActionIcon, Button, Group, Menu, Paper } from '@mantine/core'
import { useDisclosure, useHotkeys } from '@mantine/hooks'
import { Brand } from '@/components/site/brand'
import { ThemeMenu } from '@/components/site/theme-menu'
import { SearchDialog } from '@/components/site/search-dialog'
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
  const activeIndex = navigation.findIndex(({ href }) => currentSection(pathname, href))

  return (
    <header className="site-frame site-header">
      <Paper withBorder className="surface site-island header-inner enter">
        <Brand />
        <nav
          aria-label="主导航"
          className="desktop-nav"
          data-active={activeIndex >= 0 ? '' : undefined}
          style={{ '--nav-index': Math.max(0, activeIndex) } as CSSProperties}
        >
          {navigation.map(({ href, label }) => (
            <Button
              component={Link}
              key={href}
              href={href}
              variant="subtle"
              className="nav-link motion-tap"
              aria-current={currentSection(pathname, href)}
            >
              {label}
            </Button>
          ))}
        </nav>
        <Group className="header-actions" gap={8} wrap="nowrap">
          {posts && <HeaderSearch posts={searchPosts} />}
          <ThemeMenu />
          <div className="mobile-nav">
            <Menu
              position="bottom-end"
              offset={8}
              width={158}
              transitionProps={{
                transition: 'pop-top-right',
                duration: 240,
                timingFunction: 'var(--ease-spring)',
              }}
            >
              <Menu.Target>
                <ActionIcon
                  variant="default"
                  size={38}
                  className="control-button motion-tap"
                  aria-label="打开导航"
                >
                  <Icon name="list" size={20} />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown className="site-menu">
                {navigation.map(({ href, label, icon }) => (
                  <Menu.Item
                    component={Link}
                    href={href}
                    key={href}
                    leftSection={<Icon name={icon} size={18} />}
                    aria-current={currentSection(pathname, href)}
                  >
                    {label}
                  </Menu.Item>
                ))}
              </Menu.Dropdown>
            </Menu>
          </div>
        </Group>
      </Paper>
    </header>
  )
}
