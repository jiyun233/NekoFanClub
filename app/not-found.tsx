import Link from 'next/link'
import { Button, Paper, Text, Title } from '@mantine/core'
import { Icon } from '@/components/ui/icon'

export default function NotFound() {
  return (
    <Paper component="section" withBorder className="surface not-found enter">
      <Text component="p" className="eyebrow">
        404 / NOT FOUND
      </Text>
      <Title order={1}>Nothing</Title>
      <Button
        component={Link}
        href="/"
        className="page-button motion-tap"
        leftSection={<Icon name="arrow-left" size={17} />}
      >
        Back
      </Button>
    </Paper>
  )
}
