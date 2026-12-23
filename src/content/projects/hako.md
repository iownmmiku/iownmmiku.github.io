---
title: 次元匣
repo: Hako
tagline: 用 Flutter 写的 Android 应用，把看漫画、读小说和找番剧放进同一个书架：内容源插件、Bangumi 追番，磁力链接可以边下边播。
cover: ../../assets/hako/cover.webp
coverAlt: 次元匣的书架、漫画详情和番剧「找播放源」三个页面（截图测试里的示例数据）
coverPosition: top
thumb: ../../assets/thumbs/hako.webp
order: 9
aside: 漫画、小说、番剧全塞进一个 App……这是打算以后都不出门了吗。
mood: sleepy
links:
  - label: 下载 APK
    href: https://github.com/iownmmiku/Hako/releases/latest
---

## 它是什么

一个 Android App，英文名 Hako。漫画、小说和番剧放在同一个书架上：在「发现」里分漫画、番剧、小说三栏找，收藏以后在书架上接着看，追番进度可以同步到 Bangumi。

交互和架构参考了 [Venera](https://github.com/venera-app/venera) 和 [Mihon](https://github.com/mihonapp/mihon) 这两个开源阅读器，代码从零写。它以前叫 MangaFlow，改名时应用 ID 也换了，旧版的数据要用备份 ZIP 迁移过来，步骤写在仓库的 README 里。

> 这一页的截图来自截图测试，所以书名都叫"示例漫画"，封面都是色块。

## 漫画：内容源插件

每个漫画站是一个内容源：一份 `manifest.json` 加一段脚本，在应用内置的 QuickJS 里执行。两份文件打成 ZIP 就能在「我的 → 内容源」里安装；一批源放到静态服务器上，就是一个源仓库。

内置了 MangaDex、动漫屋（dm5）、极速漫画（1kkk）、再漫画、漫蛙、咚漫、Flame Comics 和 WeebCentral，也能接自己搭的 Komga 和 LANraragi。第三方站点改版或者换域名，内置源就可能失效，失效的可以单独关掉。

阅读器有六种模式：从左到右、从右到左（日漫）、上下翻页、连续竖向（条漫），以及两个方向的连续横向。另外有预加载、裁白边、滤镜和进度记忆，章节可以下载下来离线看。

![阅读器设置和小说阅读器](../../assets/hako/readers.webp)
*左：漫画阅读器的设置。右：小说阅读器，底部调字号和背景色*

## 番剧：找一个能播的地方

番剧目录来自 [bangumi-data](https://github.com/bangumi-data/bangumi-data)，可以搜别名、按平台筛，点平台按钮就在应用里打开官方播放页。「每日放送」、评分和短评来自 Bangumi；绑定了 Bangumi 条目的番，标记看过的集数可以同步回去。

在番剧条目里点「找播放源」，会同时去这几类来源里找这一集：

- **网页源**：兼容 [Animeko](https://github.com/open-ani/animeko) 的数据源订阅格式，填订阅地址就能用。播放时打开剧集页，从网页请求里找出视频地址交给播放器。
- **RSS**：动漫花园、nyaa 这类订阅按集数筛选，找到的磁力链接可以在应用里边下边播（libtorrent），用移动数据时会先确认一次。
- **蜜柑计划、AnimeGarden**：按番名搜字幕组发布的资源，给出磁力链接，交给下载器或者复制。
- **Jellyfin / Emby**：自己的媒体库，从选中的一集连播到这一季的最后一集。

播放器用的是 Media3 ExoPlayer：HLS、DASH、选集连播、画中画、左右两侧滑动调亮度和音量、长按三倍速，字幕支持 SRT 和 VTT。

## 小说

「发现 → 小说」收了十几个网站的公开书目，像菠萝包、轻之文库、Kakuyomu、起点、晋江。其中菠萝包、轻之文库、Kakuyomu、17K、落秋中文、晋江和三掌门的公开章节可以用内置阅读器看，读完一章自动接上下一章；其他网站在应用里的网页中阅读。

也可以导入自己的 TXT 和 EPUB。TXT 认得 UTF-8、GBK 和 UTF-16，EPUB 只支持没有加密的文字版。导入后按章节读，能全文检索，翻页有滚动、左右和仿真三种。

## 数据

书架、进度、追番、设置和内容源可以导出成一个完整的 ZIP，恢复时直接选这个文件。另外每天自动留一份数据库快照，替换数据库以后也能回滚。完整备份里有账号数据，要自己收好。

## 现在的状态

0.1.1 是第一个公开版本。网页源播放、磁力边下边播和小说连续阅读目前只有自动化测试，还没在多种真机上完整验证过。

安装包按 CPU 分三个：大多数手机选 `arm64-v8a`，较老的 32 位手机选 `armeabi-v7a`，`x86_64` 给模拟器用。
