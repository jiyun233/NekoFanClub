import Link from 'next/link'
import { Button, Paper, Text, Title } from '@mantine/core'
import { Icon } from '@/components/ui/icon'

export default function NotFound() {
  return (
    <Paper component="section" withBorder className="surface not-found enter">
      <span className="tile-icon">
        <Icon name="cat" size={28} />
      </span>
      <Text component="p" className="eyebrow">
        404 / NOT FOUND
      </Text>
      <Title order={1}>这里没有找到页面</Title>
      <Text component="p">链接可能有误，也可能是这篇文章已移走。</Text>
      <Button
        component={Link}
        href="/"
        className="page-button motion-tap"
        leftSection={<Icon name="arrow-left" size={17} />}
      >
        返回首页
      </Button>
    </Paper>
  )
}
