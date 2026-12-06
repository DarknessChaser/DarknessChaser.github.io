# DarknessChaser.github.io

[漆黑菌的博客](https://darknesschaser.github.io) — 基于 [Astro](https://astro.build) + [Fuwari](https://github.com/saicaca/fuwari) 模板构建。

## 本地开发

```sh
pnpm install
pnpm dev        # 开发服务器
pnpm build      # 构建到 dist/（含 pagefind 搜索索引）
pnpm preview    # 预览构建产物
```

Node 版本由 Volta 固定在 22（见 package.json 的 `volta` 字段）。

## 目录结构

- `src/content/posts/YYYY/MM/DD/<slug>.md` — 文章。文件名路径即最终 URL：`/YYYY/MM/DD/<slug>/`（大小写、中文、标点均保留）。已发布文章请勿随意改名，必须改时在 `src/utils/legacy-redirects.ts` 登记旧地址
- `src/content/posts/YYYY/MM/DD/images/` — 该日期文章的配图，正文里用相对路径 `./images/xxx.jpg` 引用（构建时自动压缩、加 hash）
- `src/content/spec/about.md` — 关于页
- `src/config.ts` — 站点标题、导航、侧栏资料、主题色
- `src/assets/images` — 页面模板用到的图片（banner、头像），构建时走 Astro 图片优化
- `design/` — 我自己之前准备的设计素材（背景图、头像原图），留作备用；不参与构建，也不会出现在线上站点
- `public/favicon` — 明/暗两套「黑」字 favicon
- `public/pwa` — PWA 标准及自适应（maskable）图标
- `src/sw.ts` — Workbox Service Worker 源码（构建时编译为 `/sw.js`）

## 写新文章

在 `src/content/posts/YYYY/MM/DD/` 下新建 Markdown，front-matter：

```yaml
---
title: 文章标题
published: 2026-01-01
description: 摘要（可选）
tags: [标签1, 标签2]
category: 技术文档
---
```

配图放在同目录的 `images/` 下，正文用相对路径引用：

```md
![截图](./images/screenshot.png)
```

同一天的文章共用一个 `images/` 目录，所以同一天写多篇带图文章时，图片名请带上文章前缀（如 `caddy-1.png`），避免互相覆盖。

或使用 `pnpm new-post <slug>` 直接在 `src/content/posts/YYYY/MM/DD/` 下生成模板（默认今天，可用 `--date YYYY-MM-DD` 指定日期）。

## 评论

[giscus](https://giscus.app)（GitHub Discussions），配置见 `src/components/Comment.astro`。

## 部署

GitHub Actions（`.github/workflows/deploy.yml`）：每个 PR 都会跑 `pnpm check`、Biome 和构建；push 到 `master` 时额外部署到 GitHub Pages（首次部署或迁移仓库时，需在仓库 Settings → Pages → Source 中选择 **GitHub Actions**）。

## 兼容性说明

本站曾从 Jekyll（Hux Blog）迁移至 Astro，沿用了原有的文章路径结构（`/YYYY/MM/DD/<slug>/`）与分页结构（`/page/N/`），并保留了以下面向外部链接与老访客的兼容入口：

- `src/utils/legacy-redirects.ts` — 旧文章地址跳转。Jekyll 会把文件名里的空格和全角标点（`！`、`（）`、`“”` 等）替换成 `-`，所以这类文章在旧站的地址与现在不同（例如 `linux学习之路-一` 对应现在的 `linux学习之路（一）`）。构建时按 Jekyll 的规则从文件名推算出旧地址，并通过 Astro `redirects` 生成跳转页；文章改名时，也在这里登记改名前的地址
- `public/about.html`、`public/tags.html` — 旧页面地址重定向至 `/about/` 与 `/posts/`（支持将 `#tag` 锚点转发为 `?tag=`）
- `src/pages/feed.xml.ts` — `/feed.xml` 别名，复用 `/rss.xml` 供老 RSS 订阅器继续拉取
- `src/sw.ts`（构建产物 `/sw.js`）— 新版 Workbox Service Worker，会在 `activate` 阶段清理旧 Jekyll 时代遗留的缓存（`precache-v1`、`runtime`）
