import { Avatar } from '@mantine/core'
import { Icon } from '@/components/ui/icon'
import { assetPath, site } from '@/config/site'

export function ProfileAvatar({ size }: { size: number }) {
  return (
    <Avatar src={assetPath(site.avatar)} alt="" size={size} className="profile-avatar">
      <Icon name="user" size={28} />
    </Avatar>
  )
}
