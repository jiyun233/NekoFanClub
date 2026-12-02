import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { Badge, Group, Image, Paper, Text, Title } from '@mantine/core'
import { assetPath, type Project } from '@/config/site'
import type { LanguageBytes } from '@/lib/coding/coding-data'
import { ProjectLanguages } from '@/components/projects/project-languages'

function iconSrc(icon?: string) {
  return icon &&
    /^\/images\/(?!.*(?:\.\.|[\\?#%]))[^/].*\.(?:avif|gif|ico|jpe?g|png|webp)$/i.test(icon) &&
    existsSync(join(process.cwd(), 'public', icon))
    ? assetPath(icon)
    : undefined
}

export function ProjectCard({
  project,
  bytes,
  id,
}: {
  project: Project
  bytes?: LanguageBytes
  id: string
}) {
  const { name, repository, description, stack, icon } = project
  const src = iconSrc(icon)

  return (
    <Paper
      component="a"
      href={`https://github.com/${repository}`}
      withBorder
      className="surface motion-lift motion-tap project-card"
      aria-labelledby={`${id} ${id}-source`}
      aria-describedby={`${id}-description`}
    >
      <Group gap={10} wrap="nowrap" className="project-heading">
        {src && (
          <Image src={src} alt="" w={30} h={30} fit="cover" radius="sm" className="project-icon" />
        )}
        <Title order={2} id={id}>
          {name}
        </Title>
      </Group>
      <Text component="p" id={`${id}-description`}>
        {description}
      </Text>
      <ProjectLanguages bytes={bytes} />
      <Group justify="space-between" gap={10} className="project-meta">
        <Group gap={6}>
          {stack.map((item) => (
            <Badge variant="light" key={item} className="stack-badge">
              {item}
            </Badge>
          ))}
        </Group>
        <span id={`${id}-source`} className="project-source">
          GitHub
        </span>
      </Group>
    </Paper>
  )
}
