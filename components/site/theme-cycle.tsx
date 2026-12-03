'use client'

import { ActionIcon, useMantineColorScheme } from '@mantine/core'
import { useMounted } from '@mantine/hooks'
import { Icon } from '@/components/ui/icon'

const modes = {
  auto: { label: '跟随系统', icon: 'monitor', next: 'light' },
  light: { label: '亮色', icon: 'sun', next: 'dark' },
  dark: { label: '暗色', icon: 'moon', next: 'auto' },
} as const

export function ThemeCycle() {
  const { colorScheme, setColorScheme } = useMantineColorScheme({ keepTransitions: true })
  const active = useMounted() ? colorScheme : 'auto'
  const { label, icon, next } = modes[active]
  const description = `切换主题：${label} → ${modes[next].label}`

  return (
    <ActionIcon
      variant="default"
      size={38}
      className="control-button motion-tap theme-button"
      aria-label={description}
      title={description}
      onClick={() => setColorScheme(modes[colorScheme].next)}
    >
      <Icon key={icon} name={icon} size={19} />
    </ActionIcon>
  )
}
