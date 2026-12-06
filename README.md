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

- `src/content/posts/YYYY/MM/DD/<slug>.md` — 文章。文件名路径即最终 URL：`/YYYY/MM/DD/<slug>/`（大小写、中文、标点均保留）
- `src/content/posts/YYYY/MM/DD/images/` — 该日期文章的配图，正文里用相对路径 `./images/xxx.jpg` 引用（构建时自动压缩、加 hash）
- `src/content/spec/about.md` — 关于页
- `src/config.ts` — 站点标题、导航、侧栏资料、主题色
- `src/assets/images` — 页面模板用到的图片（banner、头像），构建时走 Astro 图片优化
- `design/` — 备用设计素材，不参与构建，也不会出现在线上站点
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

或使用 `pnpm new-post <slug>` 生成草稿模板（放在 `src/content/posts/` 根目录，需自行移入日期目录以获得正确 URL）。

## 评论

[giscus](https://giscus.app)（GitHub Discussions），配置见 `src/components/Comment.astro`。

## 部署

GitHub Actions（`.github/workflows/deploy.yml`）：push 到 `master` 自动构建并部署到 GitHub Pages（首次部署或迁移仓库时，需在仓库 Settings → Pages → Source 中选择 **GitHub Actions**）。

## 兼容性说明

本站曾从 Jekyll（Hux Blog）迁移至 Astro，因此沿用了原有的文章路径（`/YYYY/MM/DD/<slug>/`）与分页结构（`/page/N/`），并保留了以下面向外部链接与老访客的兼容入口：

- `public/about.html`、`public/tags.html` — 旧页面地址重定向至 `/about/` 与 `/posts/`（支持将 `#tag` 锚点转发为 `?tag=`）
- `src/pages/feed.xml.ts` — `/feed.xml` 别名，复用 `/rss.xml` 供老 RSS 订阅器继续拉取
- `src/sw.ts`（构建产物 `/sw.js`）— 新版 Workbox Service Worker，会在 `activate` 阶段清理旧 Jekyll 时代遗留的缓存（`precache-v1`、`runtime`）
