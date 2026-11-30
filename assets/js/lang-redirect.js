/*
 * 按浏览器语言跳到对应语言版本；用户在页头手动切换过语言后，以手动选择为准（talos_lang）。
 *
 * 放在 <head> 里同步执行，尽量在首屏渲染前跳走。爬虫、自动化浏览器、本地 file:// 预览一律不跳，
 * 搜索引擎按 URL 收到的始终是该页原本的语言，hreflang 照常生效。
 * 目标页取自本页的 <link rel="alternate" hreflang>，没有对应语言版本的页面（单语博客）不跳。
 * URL 带 ?nolang 时不跳，便于分享或排查某个语言版本。
 */
(function () {
  try {
    if (location.protocol !== 'http:' && location.protocol !== 'https:') return;
    if (navigator.webdriver) return;
    if (/bot|crawl|spider|slurp|bingpreview|mediapartners|facebookexternalhit|embedly|whatsapp|telegram|discord|slack|headless|lighthouse/i.test(navigator.userAgent || '')) return;
    if (/[?&]nolang\b/.test(location.search)) return;

    var saved = null;
    try { saved = localStorage.getItem('talos_lang'); } catch (e) { saved = null; }
    var wanted = saved === 'zh' || saved === 'en' ? saved : null;
    if (!wanted) {
      var primary = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
      if (!primary) return;
      wanted = primary.indexOf('zh') === 0 ? 'zh' : 'en';
    }

    var current = (document.documentElement.getAttribute('lang') || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
    if (wanted === current) return;

    var alternate = document.querySelector('link[rel="alternate"][hreflang="' + (wanted === 'zh' ? 'zh-CN' : 'en') + '"]');
    if (!alternate) return;
    // hreflang 写的是正式域名的绝对地址，只取路径，预览环境 / 测试域名下也跳到本域
    var target = new URL(alternate.getAttribute('href'), location.href);
    if (target.pathname === location.pathname) return;
    location.replace(target.pathname + location.search + location.hash);
  } catch (e) { /* 任何异常都不影响正常浏览 */ }
})();
