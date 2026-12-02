import Link from 'next/link'
import { Anchor, Box } from '@mantine/core'
import { Icon } from '@/components/ui/icon'
import { socialLinks } from '@/config/site'

export function HomeLinks() {
  return (
    <Box component="nav" className="home-links" aria-label="个人链接">
      {socialLinks.map(({ icon, label, href }) => {
        const external = !href.startsWith('mailto:')
        return (
          <Anchor
            key={label}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            underline="never"
            className="home-link motion-tap"
          >
            <Icon name={icon} size={17} />
            <span>{label}</span>
          </Anchor>
        )
      })}
      <Anchor
        component={Link}
        href="/about/"
        underline="never"
        className="home-link home-about motion-tap"
      >
        <span>了解更多</span>
        <Icon name="arrow-right" size={14} />
      </Anchor>
    </Box>
  )
}
