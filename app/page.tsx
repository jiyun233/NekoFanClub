import { CommitWall } from '@/components/home/commit-wall'
import { ProfileIntro } from '@/components/home/profile-intro'
import { QuoteLine } from '@/components/home/quote-line'
import { ShanghaiClock } from '@/components/home/shanghai-clock'
import { TimeProgress } from '@/components/home/time-progress'
import { getCodingData } from '@/lib/coding/coding-data'

export default function Home() {
  const { activity } = getCodingData()

  return (
    <div className="home-flow stagger">
      <ProfileIntro />
      <div className="home-notes enter">
        <QuoteLine />
        <div className="home-time">
          <ShanghaiClock />
          <TimeProgress />
        </div>
      </div>
      <CommitWall activity={activity} />
    </div>
  )
}
