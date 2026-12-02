import type { CSSProperties } from 'react'

export type IconName =
  | 'arrow-left'
  | 'arrow-right'
  | 'arrow-up-right'
  | 'cat'
  | 'check'
  | 'clock'
  | 'code'
  | 'copy'
  | 'envelope-simple'
  | 'github-logo'
  | 'hash'
  | 'house'
  | 'link-simple'
  | 'list'
  | 'magnifying-glass'
  | 'monitor'
  | 'moon'
  | 'notebook'
  | 'push-pin'
  | 'rss'
  | 'sun'
  | 'tag'
  | 'telegram-logo'
  | 'television-simple'
  | 'user'
  | 'x'

export function Icon({
  name,
  size,
  className,
}: {
  name: IconName
  size?: number
  className?: string
}) {
  const style: CSSProperties | undefined = size === undefined ? undefined : { fontSize: size }
  return (
    <span
      aria-hidden="true"
      className={`ph ph-${name}${className ? ` ${className}` : ''}`}
      style={style}
    />
  )
}
