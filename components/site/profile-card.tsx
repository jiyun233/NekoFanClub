import { ActionIcon, Group, Paper, Text, Title, Tooltip } from '@mantine/core'
import { ProfileAvatar } from '@/components/site/profile-avatar'
import { Icon } from '@/components/ui/icon'
import { site, socialLinks } from '@/config/site'

export function ProfileCard() {
  return (
    <Paper
      component="section"
      withBorder
      className="surface motion-lift profile-compact profile-card enter"
      aria-labelledby="profile-name"
    >
      <Group className="profile-identity" align="center" gap={14} wrap="nowrap">
        <ProfileAvatar size={58} />
        <div>
          <Title order={2} id="profile-name" className="profile-name">
            {site.author}
          </Title>
          <Text component="p" className="profile-handle">
            {site.handle}
          </Text>
        </div>
      </Group>
      <Text component="p" className="profile-blurb">
        {site.motto}
      </Text>
      <Group gap={8} wrap="wrap">
        {socialLinks.map(({ icon, label, href }) => {
          const external = !href.startsWith('mailto:')
          return (
            <Tooltip
              key={label}
              label={label}
              openDelay={240}
              events={{ hover: true, focus: true, touch: false }}
              transitionProps={{ duration: 160, timingFunction: 'var(--ease-out)' }}
            >
              <ActionIcon
                component="a"
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                variant="default"
                size={38}
                className="control-button motion-tap"
                aria-label={label}
              >
                <Icon name={icon} size={19} />
              </ActionIcon>
            </Tooltip>
          )
        })}
      </Group>
    </Paper>
  )
}
