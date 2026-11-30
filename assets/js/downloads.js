/*
 * 下载页脚本（渐进增强）。
 *
 * 1) 平台识别：页面上只有一个下载按钮，按 UA 换成当前机器的包与文案。
 *    识别失败（Linux / 爬虫 / 无 JS）不做任何改动，按钮保持 HTML 里的 Windows 版，
 *    下面「不是这台机器？」的两个链接始终可见，任何系统都能自己选。
 * 2) COS 可达性探测：主按钮 HEAD 一次安装包，失败就切到 GitHub 备用链接，用户无感知。
 * 3) 下载埋点：Umami 事件 download，属性 platform / channel / version / source / entry。
 * 4) 诊断回显：把首页输入框提交的域名带过来，说明它会走同一条流程。
 *
 * 文案全部来自页面 data-* 属性，本脚本不含语言相关内容。
 */
(function () {
  'use strict';

  var cta = document.querySelector('[data-dl-main]');
  var current = 'win'; // 无 JS / 识别失败时与 HTML 里写死的 Windows 一致

  function detectOs() {
    var ua = (
      (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      navigator.userAgent ||
      ''
    ).toLowerCase();
    if (ua.indexOf('mac') !== -1) return 'mac';
    if (ua.indexOf('win') !== -1) return 'win';
    return null;
  }

  var os = detectOs();
  if (cta && os) {
    var href = cta.getAttribute('data-' + os + '-href');
    var fallback = cta.getAttribute('data-' + os + '-fallback-href');
    var label = cta.getAttribute('data-label-' + os);
    var sub = cta.getAttribute('data-sub-' + os);
    var aria = cta.getAttribute('data-aria-' + os);
    var labelEl = cta.querySelector('[data-dl-label]');
    var subEl = document.querySelector('[data-dl-sub]');
    if (href) cta.setAttribute('href', href);
    if (fallback) cta.setAttribute('data-fallback-href', fallback);
    if (label && labelEl) labelEl.textContent = label;
    if (sub && subEl) subEl.textContent = sub;
    if (aria) cta.setAttribute('aria-label', aria);
    current = os;
  }
  if (cta) cta.setAttribute('data-platform', current);

  // COS 可达性探测：部分网络环境（代理/防火墙）会掐断 myqcloud.com
  var links = document.querySelectorAll('[data-fallback-href]');
  if (links.length && typeof fetch === 'function' && location.protocol !== 'file:') {
    var probe = null;
    try {
      probe = new URL(links[0].getAttribute('href'));
    } catch (e) {
      probe = null;
    }
    if (probe && probe.hostname.indexOf('myqcloud.com') !== -1) {
      var opts = { method: 'HEAD', mode: 'cors' };
      if (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) opts.signal = AbortSignal.timeout(5000);
      fetch(probe.href, opts).catch(function () {
        for (var i = 0; i < links.length; i++) {
          links[i].setAttribute('href', links[i].getAttribute('data-fallback-href'));
        }
      });
    }
  }

  // 埋点
  function firstTouch() {
    try {
      var v = JSON.parse(localStorage.getItem('talos_ft') || 'null');
      if (v && v.ts && v.source && Date.now() - v.ts < 30 * 864e5) return v.source;
    } catch (e) { /* ignore */ }
    return 'direct';
  }

  function track(link, platform) {
    if (!window.umami || typeof window.umami.track !== 'function') return;
    var href = link.getAttribute('href') || '';
    window.umami.track('download', {
      platform: platform || 'unknown',
      channel: href.indexOf('myqcloud.com') !== -1 ? 'cos' : 'github',
      version: '0.91.0',
      source: firstTouch(),
      entry: 'downloads'
    });
  }

  if (cta) {
    cta.addEventListener('click', function () {
      track(cta, cta.getAttribute('data-platform') || current);
    });
  }

  var others = document.querySelectorAll('.dl-other a[data-platform]');
  for (var j = 0; j < others.length; j++) {
    (function (link) {
      link.addEventListener('click', function () {
        track(link, link.getAttribute('data-platform'));
      });
    })(others[j]);
  }
})();

/*
 * 诊断回显：用户从首页诊断输入框跳来（sessionStorage 的 talos.diag.site），
 * 把刚提交的站点接一句，说明它会走同一条流程。没有该值 / 值不像域名 / storage 被禁用时整段不显示。
 */
(function () {
  'use strict';
  var el = document.querySelector('[data-diag-echo]');
  if (!el) return;
  var raw = null;
  try { raw = sessionStorage.getItem('talos.diag.site'); } catch (e) { return; }
  if (!raw) return;
  var site = String(raw).trim().replace(/^https?:\/\//i, '').replace(/\/.*$/, '');
  if (!/^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$/i.test(site)) return;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  el.textContent = '';
  var b = document.createElement('b');
  b.textContent = site;
  if (en) {
    el.append(b, ' will go through the same pass: read the pages, then compare with search and communities.');
  } else {
    el.append(b, ' 会走同一条流程：先读站内页面，再对照搜索结果与社区讨论。');
  }
  el.hidden = false;
})();
