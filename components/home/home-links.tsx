import Link from 'next/link'
import { Anchor, Box } from '@mantine/core'
import { ContactLinks } from '@/components/site/contact-links'
import { Icon } from '@/components/ui/icon'

export function HomeLinks() {
  return (
    <Box component="nav" className="home-links" aria-label="个人链接">
      <ContactLinks />
      <Anchor component={Link} href="/about/" underline="never" className="home-about motion-tap">
        <span>了解更多</span>
        <Icon name="arrow-right" size={14} />
      </Anchor>
    </Box>
  )
}
