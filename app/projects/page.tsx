import { ProjectCard } from '@/components/projects/project-card'
import { PageIntro } from '@/components/ui/page-intro'
import { projects } from '@/config/site'
import { getCodingData } from '@/lib/coding/coding-data'
import { pageMetadata } from '@/lib/site/metadata'

export const metadata = pageMetadata('项目', 'NekoFanClub 博客及个人主页的源码。', '/projects/')

export default function ProjectsPage() {
  const { languages } = getCodingData()

  return (
    <div className="index-page">
      <PageIntro
        label="PROJECTS"
        icon="code"
        title="我的项目"
        description="与这个站点有关的公开仓库。"
      />
      <ul className="project-list stagger" role="list">
        {projects.map((project, index) => (
          <li key={project.repository} className="enter">
            <ProjectCard
              project={project}
              bytes={languages[project.repository]}
              id={`project-${index}`}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
