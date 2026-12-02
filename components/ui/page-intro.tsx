import { Text, Title } from '@mantine/core'
import { Icon, type IconName } from '@/components/ui/icon'

export function PageIntro({
  label,
  icon,
  title,
  description,
}: {
  label: string
  icon: IconName
  title: string
  description: string
}) {
  return (
    <header className="page-intro enter">
      <Text component="p" className="eyebrow">
        <Icon name={icon} /> {label}
      </Text>
      <Title order={1}>{title}</Title>
      <Text component="p" className="page-intro-description">
        {description}
      </Text>
    </header>
  )
}
