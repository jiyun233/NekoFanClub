<div align="center">

<img src="public/images/avatar.webp" width="88" alt="MoeJiyun233 的头像" />

# NekoFanClub

**MoeJiyun233 的个人主页与静态博客**

Next.js · Mantine · TypeScript · MDX

</div>

## 主要功能

- **个人主页**：个人链接、一言、上海时钟和时间进度；界面支持亮色、暗色、跟随系统与减少动态效果。
- **提交墙**：按上海时间合并 `jiyun233` 最近 365 天的 GitHub 公开提交和 Codeforces 提交，以热力图显示。
- **项目页**：展示公开仓库和实际语言占比。图标可选，未配置就不显示。
- **博客**：支持 Markdown / MDX、文章目录、标签、站内搜索和 RSS。不附带示例文章，发布首篇后才显示归档、搜索和 RSS 入口。

## 本地开发

需要 **Node.js 22 或更新版本**。仓库固定使用 **Yarn 3.6.1**。

```sh
git clone https://github.com/jiyun233/NekoFanClub.git
cd NekoFanClub
yarn install --immutable
yarn dev
```

打开 [localhost:3000](http://localhost:3000)。如果未安装 Yarn，可用仓库自带版本，例如 `node .yarn/releases/yarn-3.6.1.cjs dev`，其他命令也可以这样执行。

| 命令                | 用途                                     |
| ------------------- | ---------------------------------------- |
| `yarn dev`          | 启动开发服务器                           |
| `yarn check`        | 运行 ESLint、TypeScript 和 Prettier 检查 |
| `yarn build`        | 获取活动数据并导出静态站点到 `out/`      |
| `yarn data:refresh` | 单独刷新本地活动和仓库语言数据           |

## 内容与配置

| 目录或文件                                   | 用途                                             |
| -------------------------------------------- | ------------------------------------------------ |
| [`app/`](app/)                               | 页面路由、RSS、robots.txt 与 sitemap.xml         |
| [`components/`](components/)                 | 按首页、文章、项目、站点框架和通用 UI 拆分的组件 |
| [`config/site.ts`](config/site.ts)           | 站名、作者、导航和社交链接                       |
| [`config/coding.mjs`](config/coding.mjs)     | GitHub / Codeforces 账号、时区和项目列表         |
| [`content/posts/`](content/posts/)           | Markdown / MDX 文章                              |
| [`lib/`](lib/)                               | 文章解析、活动数据、时间计算与站点元数据         |
| [`scripts/`](scripts/)                       | 数据同步和静态导出后处理                         |
| [`styles/`](styles/) 与 [`public/`](public/) | 主题、布局、动效、自托管字体和公开资源           |

### 发布文章

在 `content/posts/` 新建 `.md` 或 `.mdx`。文件名和子目录用于生成 URL，建议使用小写英文和连字符。

```md
---
title: '文章标题'
date: '2026-12-03T12:00:00+08:00'
summary: '文章摘要'
tags: ['随笔']
draft: true
---

## 正文
```

`title`、`date`、`summary` 必填。`draft: true` 不会被导出；写完后可删除该字段或设为 `false`。可选 `featured: true` 会在文章归档中显示推荐标记。MDX 会在构建时执行，只存放可信内容。

### 项目图标与活动数据

- 项目图片放入 `public/images/`，在 `config/coding.mjs` 中设置 `icon: '/images/project.webp'`。仅支持位图；未设置或文件不存在时不渲染图标。
- GitHub 统计搜索接口可见的公开提交，Codeforces 统计全部提交结果。语言色条使用 GitHub 返回的语言字节数计算。
- 数据只在构建时更新，浏览器不请求第三方 API。默认写入被 Git 忽略的 `data/coding.local.json`；接口不可用时使用已有快照。运行 `yarn data:refresh --snapshot` 才会更新仓库内的备用快照。
- 可在构建环境中设 `CODING_DATA_OFFLINE=1` 跳过数据请求，或提供可选的 `GITHUB_TOKEN` 提高请求额度。不要把 token 写入仓库或客户端配置；GitHub Actions 使用工作流自带的只读 token。

## 静态部署

运行 `yarn build` 后，将 `out/` 交给静态托管服务，无需部署 Node.js 服务。需要自定义地址时，可以从 [`.env.example`](.env.example) 复制一份 `.env.local`：`NEXT_PUBLIC_SITE_URL` 设置为包含子路径的完整地址；部署到子路径时，另设 `BASE_PATH`，例如 `/NekoFanClub`。

使用 GitHub Pages 时，在 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。之后推送到 `main`，或在 [Actions](https://github.com/jiyun233/NekoFanClub/actions) 手动运行 **GitHub Pages** 工作流。工作流自动读取 Pages 地址和子路径；未启用 Pages 时只检查和构建，不部署。

## 技术栈

| 技术                          | 用途                              |
| ----------------------------- | --------------------------------- |
| Next.js App Router / React    | 路由和静态导出                    |
| TypeScript                    | 组件与数据类型                    |
| Mantine                       | UI 组件与主题切换                 |
| MDX / Remark / Rehype         | 文章渲染、目录和 GFM              |
| CSS / Katagami / Phosphor Web | 样式、字体和图标，不使用 SVG 图标 |
| GitHub Actions                | 检查、构建和 Pages 部署           |

## 参与贡献

欢迎提交 [Issue](https://github.com/jiyun233/NekoFanClub/issues) 或 Pull Request。提交前请运行 `yarn check` 和 `yarn build`，不要提交本地快照、构建产物或 IDE 配置。

## 开源许可

项目采用 [MIT License](LICENSE)，保留 [Tailwind Nextjs Starter Blog](https://github.com/timlrx/tailwind-nextjs-starter-blog) 的原始版权声明。字体及图标分别遵循 [Katagami OFL](public/licenses/katagami-OFL.txt) 和 [Phosphor MIT](public/licenses/phosphor-MIT.txt)。

主页参考 [moeneko-profile](https://github.com/jiyun233/moeneko-profile)、[Astro Theme Pure](https://astro-pure.js.org/) 与 [Mic.Run](https://mic.run/) 的布局和界面设计。
