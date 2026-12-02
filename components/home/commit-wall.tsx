import { Paper, Text } from '@mantine/core'
import { ActivityCalendar } from '@/components/home/activity-calendar'
import { codingAccounts } from '@/config/coding.mjs'
import { buildActivityCalendar } from '@/lib/coding/activity-calendar'
import type { ActivityData } from '@/lib/coding/coding-data'

const profiles = {
  github: `https://github.com/${codingAccounts.github}`,
  codeforces: `https://codeforces.com/profile/${codingAccounts.codeforces}`,
}

export function CommitWall({ activity }: { activity: ActivityData }) {
  const calendar = buildActivityCalendar(activity)

  return (
    <Paper
      component="section"
      withBorder
      id="commit-wall"
      aria-label="提交墙"
      className="surface activity-card enter"
    >
      {calendar ? (
        <ActivityCalendar calendar={calendar} profiles={profiles} />
      ) : (
        <Text className="activity-empty">提交数据暂不可用。</Text>
      )}
    </Paper>
  )
}
