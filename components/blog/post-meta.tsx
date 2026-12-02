import { Group } from '@mantine/core'
import { Icon } from '@/components/ui/icon'
import { formatDate } from '@/lib/blog/post-format'

export function PostMeta({ date, readingMinutes }: { date: string; readingMinutes: number }) {
  return (
    <Group className="post-meta" gap={9}>
      <time dateTime={date}>{formatDate(date)}</time>
      <span className="meta-dot" aria-hidden="true" />
      <span className="reading-time">
        <Icon name="clock" size={14} /> {readingMinutes} 分钟阅读
      </span>
    </Group>
  )
}
