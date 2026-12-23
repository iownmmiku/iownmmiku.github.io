// 直接内联在 <head> 里（见 Base.astro），所以要短。
(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // motion：允许动效。隐藏"还没入场"的内容也只在有这个类时才生效，关掉动效或没有 JS 时页面照常完整显示。
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => root.classList.toggle('motion', !reduce.matches);
  reduce.addEventListener('change', sync);
  sync();

  // seen：这次访问已经看过首页开场，不再重播。
  let first = true;
  try {
    first = !sessionStorage.getItem('seen');
    sessionStorage.setItem('seen', '1');
  } catch {}
  root.classList.toggle('seen', !first);

  // go：第一帧画出来以后才开始播开场，不然首帧慢的时候动画会被吃掉。最多等 1.5 秒。
  const go = () => root.classList.add('go');
  try { new PerformanceObserver(go).observe({ type: 'paint', buffered: true }); } catch {}
  setTimeout(go, 1500);

  // 滚动入场：[data-enter] 进入画面时加 .in。打开页面时已经在上方的，直接显示、不播。
  addEventListener('DOMContentLoaded', () => {
    // 首页第一次打开时，首屏里的卡片等标题先出来。
    let wait = first && document.querySelector('.hero') ? '.9s' : '';
    const io = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        const above = !isIntersecting && boundingClientRect.bottom < 0;
        if (!isIntersecting && !above) continue;
        if (above) target.classList.add('still');
        target.classList.add('in');
        if (wait) target.style.setProperty('--wait', wait);
        io.unobserve(target);
      }
      wait = '';
    }, { rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-enter]').forEach((el) => io.observe(el));
  });

  // 换页：给点过的那张卡片临时起名，浏览器就会把它的图和标题变形成项目页的封面和标题；返回时反过来。
  let picked;
  addEventListener('click', (e) => {
    picked = e.target.closest?.('[data-card]') ?? picked;
  }, true);

  const inView = (el) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  };
  const link = (url, transition) => {
    if (!url || !transition) return false;
    const path = new URL(url).pathname;
    const card = [picked, ...document.querySelectorAll('[data-card]')]
      .find((el) => el?.dataset.card === path && inView(el));
    if (!card) return false;
    const parts = card.querySelectorAll('[data-vt]');
    parts.forEach((el) => { el.style.viewTransitionName = `project-${el.dataset.vt}`; });
    transition.finished.finally(() => parts.forEach((el) => { el.style.viewTransitionName = ''; }));
    return true;
  };
  addEventListener('pageswap', (e) => link(e.activation?.entry?.url, e.viewTransition));
  addEventListener('pagereveal', (e) => {
    const from = window.navigation?.activation;
    // 返回时画面里的卡片不再重播入场，免得和变形撞在一起。
    if (link(from?.from?.url, e.viewTransition) || from?.navigationType === 'traverse') {
      document.querySelectorAll('[data-enter]').forEach((el) => inView(el) && el.classList.add('in', 'still'));
    }
  });
})();
