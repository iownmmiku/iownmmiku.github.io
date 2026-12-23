// 站点名、自我介绍这类全站文字都在这里改。
export const SITE = {
  title: 'iownmmiku 的工作台',
  description: '写 QQ 机器人、AstrBot 插件，偶尔做点别的。这里放 GitHub 上看不到的部分：它们跑起来的样子、为什么这么做、踩过的坑。',
  github: 'iownmmiku',
  mascotLine: '别误会，我只是被拜托来带路的。',
};

// 栞在各处的吐槽。mood：happy 开心、sleepy 犯困、annoyed 嫌弃。
// 分组旁边的吐槽在 src/data/projects.ts，文章末尾的写在文章 frontmatter 的 shiori 字段。
export type Mood = 'happy' | 'sleepy' | 'annoyed';

export const SHIORI: Record<string, { line: string; mood: Mood }> = {
  featured: { line: '这三个是做得最用心的。……我是听说的，不是我觉得。', mood: 'happy' },
  posts: { line: '写的都是踩坑记录。有一篇是关于我的，不许笑。', mood: 'annoyed' },
  postsPage: { line: '文章不多，慢慢更。……催也没用。', mood: 'sleepy' },
  footer: { line: '翻到最底下了？……还挺有耐心的嘛。', mood: 'sleepy' },
};

// 戳栞的时候她说的话，按顺序轮着来，说完一圈回到原来那句。一句最好不超过 28 个字（气泡两行）。
export const POKES: { line: string; mood: Mood }[] = [
  { line: '……戳我干什么。', mood: 'annoyed' },
  { line: '哼，还算有眼光。……我说的是这些项目。', mood: 'happy' },
  { line: '昨晚练贝斯练太晚了，让我眯一会儿。', mood: 'sleepy' },
  { line: '再戳就不带路了。', mood: 'annoyed' },
];
// 首页放着 45 秒不动她会睡着；一动鼠标就醒。
export const DOZE: { line: string; mood: Mood } = { line: '呼……', mood: 'sleepy' };
export const WAKE: { line: string; mood: Mood } = { line: '我没睡着，只是闭了会儿眼睛。', mood: 'annoyed' };

export const githubUrl = (repo?: string) =>
  `https://github.com/${SITE.github}${repo ? `/${repo}` : ''}`;
