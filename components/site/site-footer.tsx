import Link from 'next/link'
import { Anchor, Group, Paper, Text } from '@mantine/core'
import { Icon } from '@/components/ui/icon'
import { assetPath, site } from '@/config/site'

export function SiteFooter({ showFeed }: { showFeed: boolean }) {
  return (
    <footer className="site-frame site-footer">
      <Paper withBorder className="surface site-island footer-inner enter">
        <Text component="p" className="footer-id">
          © {new Date().getFullYear()} {site.author}
        </Text>
        <Group gap={14} justify="center" wrap="wrap">
          <Anchor component={Link} href="/about/" underline="hover">
            关于本站
          </Anchor>
          <Anchor href={site.repository} underline="hover" target="_blank" rel="noreferrer">
            源码 <Icon name="arrow-up-right" />
          </Anchor>
          {showFeed && (
            <Anchor href={assetPath('/feed.xml')} underline="hover">
              <Icon name="rss" /> RSS
            </Anchor>
          )}
        </Group>
      </Paper>
    </footer>
  )
}
