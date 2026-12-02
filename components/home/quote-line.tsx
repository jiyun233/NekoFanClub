'use client'

import { useState } from 'react'
import { Button, Text } from '@mantine/core'
import { Icon } from '@/components/ui/icon'
import { site } from '@/config/site'

const lines = [
  { text: '声に出すのは簡単で でも伝えるのは難しくて。', lang: 'ja' },
  { text: site.motto },
]

export function QuoteLine() {
  const [selected, setSelected] = useState(0)
  const line = lines[selected]

  return (
    <section id="one-line" aria-label="一言" className="home-quote">
      <div id="home-quote" className="quote-content" aria-live="polite" aria-atomic="true">
        <Text key={selected} component="blockquote" lang={line.lang} className="quote-line">
          {line.text}
        </Text>
      </div>
      <Button
        variant="subtle"
        size="compact-sm"
        className="quote-next motion-tap"
        aria-controls="home-quote"
        onClick={() => setSelected((current) => (current + 1) % lines.length)}
        rightSection={<Icon name="arrow-right" size={15} />}
      >
        换一句
      </Button>
    </section>
  )
}
