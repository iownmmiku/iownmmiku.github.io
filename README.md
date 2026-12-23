# iownmmiku 的工作台

介绍自己 GitHub 项目的博客。Astro 静态站，部署到 GitHub Pages。

## 本地预览

```powershell
npm install
npm run dev
```

打开 http://localhost:4321 。

## 常改的地方

| 想改什么 | 改哪里 |
| --- | --- |
| 站名、自我介绍、栞在首页/文章列表/页脚的吐槽 | `src/site.ts` |
| 首页的项目卡片（加项目、分组、一句话介绍、分组旁栞的吐槽） | `src/data/projects.ts` |
| 项目介绍页（`aside` 是栞在页边说的话） | `src/content/projects/*.md`，文件名就是网址 |
| 文章（`shiori` 是栞在文末的读后感，可不写） | `src/content/posts/*.md`，`draft: true` 的不会上线 |
| 栞被戳、打瞌睡、醒来时说的话 | `src/site.ts` 里的 `POKES`、`DOZE`、`WAKE` |
| 配色和正文排版 | `src/styles/global.css` |
| 动效（入场、换页、按钮反馈） | `src/styles/motion.css`，开关在 `src/scripts/boot.js` |

### 加一个项目页

1. 截图放进 `src/assets/<项目>/`。
2. 新建 `src/content/projects/<slug>.md`，照着现有的写 frontmatter（图片都写相对路径）。
3. 在 `src/data/projects.ts` 对应项目上加 `slug: '<slug>'`，首页卡片就会链到这一页。

项目页 frontmatter 里几个可选项：

| 字段 | 作用 |
| --- | --- |
| `cover` | 顶部大图。没有截图可以不写 |
| `coverPosition` | 大图裁切时保留哪块，比如 `top`、`80% 25%` |
| `coverFit: contain` | 整张放进去不裁，适合透明底插画 |
| `icon` | 标题旁的方形小图标 |
| `thumb` | 首页卡片左上角的小图，168×168，放在 `src/assets/thumbs/`。不写就用 `icon` |
| `featured: true` | 放进首页"主力项目"（要有 `cover`） |
| `order` | 排序：主力项目和页底"上一个 / 下一个"都按它 |

分享到聊天软件时的预览图：有铺满的 `cover` 就用它，否则用 `public/og.jpg`。

### 写一篇文章

新建 `src/content/posts/<slug>.md`：

```md
---
title: 标题
date: 2026-12-01
summary: 一两句话摘要，会显示在列表里
project: shiori   # 可选，关联到某个项目页
---
```

正文里的图片后面紧跟一行 `*说明*`，会显示成图注。

## 动效

- 访客的系统开了"减少动态效果"，或者浏览器禁用了 JavaScript 时，内容直接显示，不播动画。
- 首页开场每次会话只播一次。想重看，在控制台运行 `sessionStorage.clear()` 再刷新。
- 给元素加 `data-enter="rise"`（或 `write`、`deal`、`note`），滚动到它时会入场。
- 换页变形和阅读进度条要浏览器支持才有，不支持时就是普通页面。
- 滚动驱动的动画（`animation-timeline`）不要和 `animation` 简写一起用，压缩后会失效。开发服务器里看不出来，改完要用 `npm run build` 再 `npm run preview` 检查。

## 星标和更新时间

构建时调用 GitHub API 拉取仓库的星标数、主要语言和最近推送时间。拉不到（没网、被限流）也能正常构建，卡片只是不显示这几项。GitHub Actions 里会带上 `GITHUB_TOKEN`，并且每天自动重建一次。

## 上线

1. 在 GitHub 新建公开仓库 `iownmmiku.github.io`，把这个目录推上去（默认分支 `main`）。
2. 仓库 Settings → Pages → Source 选 **GitHub Actions**。
3. 之后每次推送到 `main` 都会自动部署到 https://iownmmiku.github.io/ 。

现有的 Shiori 下载页（https://iownmmiku.github.io/Shiori/）是 Shiori 仓库自己的 Pages，不受影响。
