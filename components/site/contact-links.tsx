import { Group } from '@mantine/core'
import { ExpandingLink } from '@/components/ui/expanding-link'
import { homeSocialLinks } from '@/config/site'

export function ContactLinks() {
  return (
    <Group className="contact-links" gap={3} wrap="nowrap">
      {homeSocialLinks.map(({ icon, label, href }) => (
        <ExpandingLink
          key={href}
          href={href}
          icon={icon}
          label={label}
          className="contact-link"
          newTab={!href.startsWith('mailto:')}
        />
      ))}
    </Group>
  )
}
