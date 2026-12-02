import { Anchor, Box, Text, Title } from '@mantine/core'
import { ProfileCard } from '@/components/site/profile-card'
import { Icon } from '@/components/ui/icon'
import { PageIntro } from '@/components/ui/page-intro'
import { site } from '@/config/site'
import { pageMetadata } from '@/lib/site/metadata'

export const metadata = pageMetadata('关于', `关于 ${site.author} 和 NekoFanClub。`, '/about/')

export default function AboutPage() {
  return (
    <div className="index-page">
      <PageIntro
        label="ABOUT"
        icon="user"
        title="关于猫窝"
        description="关于这里、写字的人，以及怎样找到我。"
      />
      <div className="about-grid">
        <Box component="section" className="about-copy enter">
          <Title order={2}>你好，我是 {site.author}。</Title>
          <Text component="p">这里是 NekoFanClub，我放个人链接和记录日常的地方。</Text>
          <Title order={2}>关于主页</Title>
          <Text component="p">
            首页的时钟和进度参考了{' '}
            <Anchor href={site.profile} underline="always">
              moeneko-profile
            </Anchor>
            ，配色参考了{' '}
            <Anchor href="https://mic.run/" underline="always">
              Mic.Run
            </Anchor>
            。时钟和进度都按上海时间计算，一言可以随手换一句。
          </Text>
          <Title order={2}>联系</Title>
          <Text component="p">可以从名片找到我的社交账号，也可以在 GitHub 上查看站点源码。</Text>
          <Anchor href={site.repository} underline="hover" className="section-link">
            查看站点源码 <Icon name="arrow-up-right" size={16} />
          </Anchor>
        </Box>
        <ProfileCard />
      </div>
    </div>
  )
}
