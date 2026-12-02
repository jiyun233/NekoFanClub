'use client'

import { ActionIcon, Menu, useMantineColorScheme } from '@mantine/core'
import { Icon } from '@/components/ui/icon'

const modes = [
  { value: 'auto', label: '跟随系统', icon: 'monitor' },
  { value: 'light', label: '亮色', icon: 'sun' },
  { value: 'dark', label: '暗色', icon: 'moon' },
] as const

export function ThemeMenu() {
  const { colorScheme, setColorScheme } = useMantineColorScheme({ keepTransitions: true })

  return (
    <Menu
      position="bottom-end"
      offset={8}
      width={156}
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
          className="control-button motion-tap theme-button"
          aria-label="切换主题"
        >
          <Icon name="sun" size={19} className="theme-light-icon" />
          <Icon name="moon" size={19} className="theme-dark-icon" />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown className="site-menu">
        <Menu.Label>外观</Menu.Label>
        {modes.map(({ value, label, icon }) => (
          <Menu.Item
            key={value}
            leftSection={<Icon name={icon} size={17} />}
            rightSection={colorScheme === value ? <Icon name="check" size={16} /> : null}
            aria-current={colorScheme === value ? true : undefined}
            onClick={() => setColorScheme(value)}
          >
            {label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  )
}
