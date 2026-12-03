import Link from 'next/link'
import { UnstyledButton } from '@mantine/core'
import { Icon, type IconName } from '@/components/ui/icon'

type ExpandingLinkProps = {
  href: string
  icon: IconName
  label: string
  className: string
  current?: 'page' | 'location'
  newTab?: boolean
}

export function ExpandingLink({
  href,
  icon,
  label,
  className,
  current,
  newTab,
}: ExpandingLinkProps) {
  const props = {
    href,
    className: `expanding-link motion-tap ${className}`,
    target: newTab ? '_blank' : undefined,
    rel: newTab ? 'noreferrer' : undefined,
    'aria-current': current,
    'aria-label': label,
    children: (
      <>
        <Icon name={icon} size={18} />
        <span className="expanding-link-label" aria-hidden="true">
          <span>{label}</span>
        </span>
      </>
    ),
  }

  return href.startsWith('/') && !href.startsWith('//') ? (
    <UnstyledButton component={Link} {...props} />
  ) : (
    <UnstyledButton component="a" {...props} />
  )
}
