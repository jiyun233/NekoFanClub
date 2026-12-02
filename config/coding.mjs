export const codingAccounts = { github: 'jiyun233', codeforces: 'jiyun233' }
export const timeZone = 'Asia/Shanghai'

export const repositories = {
  site: `${codingAccounts.github}/NekoFanClub`,
  profile: `${codingAccounts.github}/moeneko-profile`,
}

export const projectEntries = [
  {
    name: 'NekoFanClub',
    repository: repositories.site,
    description: '你正在看的个人主页。基于 Next.js 和 Mantine，保留了 MDX 博客。',
    stack: ['Next.js', 'Mantine', 'MDX'],
  },
  {
    name: 'moeneko-profile',
    repository: repositories.profile,
    description: 'MoeJiyun233 的个人主页，通过卡片展示简介、时钟、时间进度和社交链接。',
    stack: ['Vue', 'Naive UI', 'Vite'],
  },
]
