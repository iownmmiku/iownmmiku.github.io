// 首页项目卡片的清单。fork、镜像和占位仓库不放进来。
// blurb 是卡片上的一句话介绍，本地写（GitHub 上的描述普遍太长）。
// slug 对应 src/content/projects/ 下的文件名，有它才有单独的项目页。
import type { Mood } from '../site';

export type GroupId = 'shiori' | 'astrbot' | 'other';

export const GROUPS: { id: GroupId; title: string; note: string; shiori?: { line: string; mood: Mood } }[] = [
  {
    id: 'shiori',
    title: 'Shiori 和它的扩展',
    note: '本机运行的聊天机器人，看板娘佐藤栞就是从这里来的。',
    shiori: { line: '这里是我住的地方。走过路过，多看两眼也行。', mood: 'happy' },
  },
  {
    id: 'astrbot',
    title: 'AstrBot 插件',
    note: '给 AstrBot 写的插件，大多和"让角色像个活人"有关。',
    shiori: { line: '"像活人"的插件做了一堆……就这么想要人陪吗。', mood: 'annoyed' },
  },
  {
    id: 'other',
    title: '其他',
    note: '和机器人无关的小东西。',
    shiori: { line: '调酒手册，还有喝酒的游戏……我还未成年，跟我没关系。', mood: 'sleepy' },
  },
];

export interface Project {
  repo: string;
  title: string;
  blurb: string;
  group: GroupId;
  slug?: string;
  /** 卡片上额外的链接，比如下载页、配套的客户端仓库。 */
  links?: { label: string; href: string }[];
}

export const PROJECTS: Project[] = [
  {
    repo: 'Shiori',
    title: 'Shiori',
    blurb: '本机运行的 AI 聊天与 QQ 机器人：记忆、人格、群聊判断、表情包和管理员电脑任务。',
    group: 'shiori',
    slug: 'shiori',
    links: [{ label: '下载页', href: 'https://iownmmiku.github.io/Shiori/' }],
  },
  {
    repo: 'shiori-extension-imagegen',
    title: 'Shiori 生图扩展',
    blurb: '让角色在 QQ 里画画、拍照、自拍和改图，支持 OpenAI 兼容接口、Gemini、NovelAI、ComfyUI。',
    group: 'shiori',
    slug: 'imagegen',
  },
  {
    repo: 'astrbot_plugin_astrcraft',
    title: 'Astrcraft',
    blurb: '让 AstrBot 的机器人像真玩家一样在 Minecraft 里过日子：砍树挖矿、盖房种田、和你聊天。',
    group: 'astrbot',
    slug: 'astrcraft',
  },
  {
    repo: 'astrbot_plugin_closure_garrison',
    title: '可露希尔的卫戍终端',
    blurb: '扫码绑定森空岛，出图查看明日方舟卫戍协议战绩，还有群排行、对比、周报和干员图鉴。',
    group: 'astrbot',
    slug: 'closure-garrison',
  },
  {
    repo: 'astrbot_plugin_persona_schedule',
    title: '角色生活日程',
    blurb: '按人设和世界观生成日程，忙的时候慢回，忙完合并补回，附带生活手帐网页。',
    group: 'astrbot',
    slug: 'persona-schedule',
  },
  {
    repo: 'astrbot_plugin_persona_canvas',
    title: '随想画卷',
    blurb: '角色先决定愿不愿意拍照，再生图、换装、改图；记得自己穿着什么，还会主动发消息和早安。',
    group: 'astrbot',
    slug: 'persona-canvas',
  },
  {
    repo: 'astrbot_plugin_desktop_pet',
    title: 'Live2D 桌宠',
    blurb: 'AstrBot 插件加 Electron 客户端：透明置顶的 Live2D 桌宠，会聊天、能养成，多端同步。',
    group: 'astrbot',
    slug: 'desktop-pet',
    links: [{ label: '桌面客户端', href: 'https://github.com/iownmmiku/astrbot-desktop-pet' }],
  },
  {
    repo: 'mixology-notebook',
    title: '调酒手册',
    blurb: '离线优先的个人调酒手册：271 款配方、按酒柜算能调什么、调酒师推荐，支持 Android 和浏览器。',
    group: 'other',
    slug: 'mixology',
  },
  {
    repo: 'Hako',
    title: '次元匣',
    blurb: '在 Android 和 Windows 上看漫画、读小说、找番剧：内容源插件、Bangumi 追番，手机上磁力链接边下边播。',
    group: 'other',
    slug: 'hako',
  },
  {
    repo: 'PUKEY-Amiya-Mod',
    title: '阿米娅替换 Mod',
    blurb: '把《PUKEY GODDESS SHOT TRICK》里的女神换成明日方舟的阿米娅，动作视频、开场动画和 CG 逐张重画。',
    group: 'other',
    slug: 'amiya-mod',
    links: [{ label: 'Nexus Mods', href: 'https://www.nexusmods.com/drunkengoddessreflux/mods/65' }],
  },
];
