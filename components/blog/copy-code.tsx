'use client'

import { ActionIcon, CopyButton } from '@mantine/core'
import { Icon } from '@/components/ui/icon'

export function CopyCode({ code }: { code: string }) {
  return (
    <CopyButton value={code} timeout={1600}>
      {({ copied, copy }) => (
        <ActionIcon
          variant="default"
          size={34}
          className="control-button code-copy"
          aria-label={copied ? '已复制' : '复制代码'}
          onClick={copy}
        >
          <Icon name={copied ? 'check' : 'copy'} size={17} />
        </ActionIcon>
      )}
    </CopyButton>
  )
}
