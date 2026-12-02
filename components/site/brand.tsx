import Link from 'next/link'
import { Anchor } from '@mantine/core'
import { site } from '@/config/site'

export function Brand() {
  return (
    <Anchor
      component={Link}
      href="/"
      underline="never"
      className="brand-link motion-tap"
      aria-label={`${site.name} 首页`}
    >
      {site.name}
    </Anchor>
  )
}
