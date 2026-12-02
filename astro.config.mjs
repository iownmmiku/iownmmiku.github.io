import { defineConfig } from 'astro/config';

// 用户站点仓库叫 iownmmiku.github.io，部署在域名根路径，所以不需要 base。
export default defineConfig({
  site: 'https://iownmmiku.github.io',
});
