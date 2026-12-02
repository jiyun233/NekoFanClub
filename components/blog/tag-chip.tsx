import Link from 'next/link'
import { Badge } from '@mantine/core'
import { Icon } from '@/components/ui/icon'
import { tagHref, type PostTag } from '@/lib/blog/post-format'

export function TagChip({ tag, count }: { tag: PostTag; count?: number }) {
  return (
    <Badge
      component={Link}
      href={tagHref(tag.slug)}
      variant="light"
      className="tag-chip"
      leftSection={<Icon name="hash" size={12} />}
    >
      {tag.label}
      {count !== undefined && <span className="tag-count">{count}</span>}
    </Badge>
  )
}
