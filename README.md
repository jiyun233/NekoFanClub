<div align="center">

<img src="public/images/avatar.webp" width="88" height="88" alt="MoeJiyun233 的头像" />

# NekoFanClub

**MoeJiyun233 的个人主页与静态博客**

Next.js · Mantine · TypeScript · MDX

</div>

## <img src="docs/icons/terminal.png" width="24" height="24" alt="" /> 快速开始

Node.js 22+ · Yarn 3.6.1

```sh
yarn install --immutable
yarn dev
```

打开 [localhost:3000](http://localhost:3000)。未安装 Yarn 时，可用 `node .yarn/releases/yarn-3.6.1.cjs` 替代 `yarn`。

`yarn check` 检查代码；`yarn data:refresh` 更新本地活动快照。

| 配置 | 入口                                                                                 |
| ---- | ------------------------------------------------------------------------------------ |
| 站点 | [`config/site.ts`](config/site.ts)                                                   |
| 项目 | [`config/coding.mjs`](config/coding.mjs)；可选 `icon` 指向 `public/images/` 中的位图 |
| 发文 | [`content/posts/`](content/posts/)；`.md` 或 `.mdx`，必填 `title`、`date`、`summary` |

## <img src="docs/icons/deploy.png" width="24" height="24" alt="" /> 部署

- `yarn build` 生成 `out/`；设 `CODING_DATA_OFFLINE=1` 可跳过数据请求。
- GitHub Pages 选择 **GitHub Actions** 作为部署来源。需要自定义地址或子路径时，将 [`.env.example`](.env.example) 复制为 `.env.local` 后修改。

## <img src="docs/icons/license.png" width="24" height="24" alt="" /> 许可

项目自有代码使用 [Apache-2.0](LICENSE)。第三方代码、字体与图标的许可见 [NOTICE](NOTICE)。
