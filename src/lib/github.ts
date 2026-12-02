import { SITE } from '../site';

export interface RepoInfo {
  stars: number;
  description: string | null;
  language: string | null;
  pushedAt: string | null;
}

// 构建时只请求一次 GitHub，所有页面共用结果。
// 请求失败（比如没网、被限流）不让构建失败，卡片只是少了星标和更新时间。
let pending: Promise<Map<string, RepoInfo>> | undefined;

export function getRepos() {
  pending ??= load();
  return pending;
}

async function load() {
  const repos = new Map<string, RepoInfo>();
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'blog-build',
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const res = await fetch(
      `https://api.github.com/users/${SITE.github}/repos?per_page=100&type=owner`,
      { headers, signal: AbortSignal.timeout(15_000) },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    for (const r of (await res.json()) as any[]) {
      repos.set(r.name, {
        stars: r.stargazers_count ?? 0,
        description: r.description || null,
        language: r.language || null,
        pushedAt: r.pushed_at || null,
      });
    }
  } catch (err) {
    console.warn(`[github] 拉不到仓库数据，卡片先不显示星标和更新时间：${err}`);
  }
  return repos;
}

export function formatDate(value: string | Date) {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(value));
}
