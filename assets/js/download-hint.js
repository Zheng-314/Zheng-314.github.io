/* 识别访客系统，把对应卡片移到最前并标记为推荐。 */
(function () {
  var ua = navigator.userAgent || '';
  var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
  var os = '';

  if (/Mac|iPhone|iPad|iPod/i.test(platform) || /Mac OS X|iPhone|iPad/i.test(ua)) {
    os = 'mac';
  } else if (/Win/i.test(platform) || /Windows/i.test(ua)) {
    os = 'win';
  }

  if (!os) return;

  var cards = document.querySelectorAll('.closing-card[data-platform]');
  Array.prototype.forEach.call(cards, function (card) {
    if (card.getAttribute('data-platform') !== os) return;
    card.classList.add('is-recommended');
    var note = card.querySelector('.closing-card-note');
    if (note) note.textContent = card.getAttribute('data-note') || '';
    // 把当前系统的卡片移到最前，视觉顺序与读屏顺序保持一致。
    var container = card.parentNode;
    if (container && container.firstElementChild !== card) {
      container.insertBefore(card, container.firstElementChild);
    }
  });
})();

/*
 * 下载卡片埋点：与 downloads.js 同一个 Umami 事件 `download`，属性一致，
 * 另带 entry 标记入口页（home / scenarios / testimonials / blog …）。
 * 首页、场景、评价、博客底部的卡片都是直链安装包，不经过 /downloads，漏埋会让下载与注册对不上。
 */
(function () {
  var cards = document.querySelectorAll('.closing-card[data-platform]');
  if (!cards.length) return;

  function firstTouch() {
    try {
      var v = JSON.parse(localStorage.getItem('talos_ft') || 'null');
      if (v && v.ts && v.source && Date.now() - v.ts < 30 * 864e5) return v.source;
    } catch (e) { /* ignore */ }
    return 'direct';
  }

  // /、/en/ → home；/blog/xxx → blog；/scenarios(.html) → scenarios
  function entry() {
    var seg = location.pathname.replace(/^\/en(\/|$)/, '/').split('/')[1] || '';
    seg = seg.replace(/\.html$/, '');
    return !seg || seg === 'index' ? 'home' : seg;
  }

  Array.prototype.forEach.call(cards, function (card) {
    card.addEventListener('click', function () {
      if (!window.umami || typeof window.umami.track !== 'function') return;
      var href = card.getAttribute('href') || '';
      var ver = href.match(/\/v(\d+(?:\.\d+)+)\//);
      window.umami.track('download', {
        platform: card.getAttribute('data-platform'),
        channel: href.indexOf('myqcloud.com') !== -1 ? 'cos' : 'github',
        version: ver ? ver[1] : '',
        source: firstTouch(),
        entry: entry()
      });
    });
  });
})();
