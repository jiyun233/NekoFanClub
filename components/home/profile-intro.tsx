import { Text, Title } from '@mantine/core'
import { HomeLinks } from '@/components/home/home-links'
import { ProfileAvatar } from '@/components/site/profile-avatar'
import { site } from '@/config/site'

export function ProfileIntro() {
  return (
    <header className="home-profile enter" aria-labelledby="profile-name">
      <ProfileAvatar size={96} />
      <Title order={1} id="profile-name" className="home-name">
        {site.author}
      </Title>
      <Text component="p" className="home-handle">
        {site.handle}
      </Text>
      <Text component="p" className="home-intro">
        {site.intro}
      </Text>
      <HomeLinks />
    </header>
  )
}
