(() => {
  'use strict';

  const MENU_TOGGLE_SELECTOR = '[data-site-menu-toggle]';
  const DESKTOP_MEDIA_QUERY = '(min-width: 841px)';
  const PRODUCTION_ORIGIN = 'https://taloswork.ai';
  const PAGE_ROUTES = new Set(['about', 'faq', 'downloads', 'terms', 'privacy', 'legal', 'changelog', 'scenarios', 'testimonials', 'contact']);

  const reportClientError = (scope, error) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[talos.site-shell] ${scope}: ${message}`);
  };

  const safely = (scope, operation) => (...argumentsList) => {
    try {
      operation(...argumentsList);
    } catch (error) {
      reportClientError(scope, error);
    }
  };

  const resolveLocalPreviewTarget = (href) => {
    if (window.location.protocol !== 'file:') return null;
    if (!href.startsWith('/') && !href.startsWith(`${PRODUCTION_ORIGIN}/`)) return null;

    let productionUrl;
    try {
      productionUrl = new URL(href, PRODUCTION_ORIGIN);
    } catch {
      return null;
    }
    if (productionUrl.origin !== PRODUCTION_ORIGIN) return null;

    const pathSegments = productionUrl.pathname.split('/').filter(Boolean);
    const isEnglishTarget = pathSegments[0] === 'en';
    const routeSegments = isEnglishTarget ? pathSegments.slice(1) : pathSegments;
    // 博客：/blog → blog/index.html，/blog/<slug> → blog/<slug>.html
    const isBlogTarget = routeSegments[0] === 'blog';
    if (routeSegments.length > (isBlogTarget ? 2 : 1)) return null;

    const route = routeSegments[0] || 'index';
    if (route !== 'index' && !isBlogTarget && !PAGE_ROUTES.has(route)) return null;

    // 页面所在目录深度不固定（博客页多一层）：本脚本固定在 <站点根>/assets/js/ 下，由此反推站点根
    const shellScript = document.querySelector('script[src*="assets/js/site-shell.js"]');
    if (!(shellScript instanceof HTMLScriptElement)) return null;
    const siteRoot = new URL('../../', shellScript.src);
    const pagePath = isBlogTarget ? `blog/${routeSegments[1] || 'index'}` : route;
    const relativeTarget = `${isEnglishTarget ? 'en/' : ''}${pagePath}.html`;
    const localUrl = new URL(relativeTarget, siteRoot);
    localUrl.search = productionUrl.search;
    localUrl.hash = productionUrl.hash;
    return localUrl.href;
  };

  const initializeLocalFilePreview = () => {
    if (window.location.protocol !== 'file:') return;
    document.querySelectorAll('a[href]').forEach((anchor) => {
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const href = anchor.getAttribute('href');
      if (!href) return;
      const localTarget = resolveLocalPreviewTarget(href);
      if (localTarget) anchor.setAttribute('href', localTarget);
    });
  };

  const initializeMobileMenu = (button) => {
    if (!(button instanceof HTMLButtonElement) || button.dataset.initialized === 'true') return;

    const navigationId = button.getAttribute('aria-controls');
    const navigation = navigationId ? document.getElementById(navigationId) : null;
    const openLabel = button.dataset.openLabel;
    const closeLabel = button.dataset.closeLabel;
    if (!(navigation instanceof HTMLElement) || !openLabel || !closeLabel) {
      throw new Error('Mobile menu contract is incomplete');
    }

    const setOpenState = (isOpen, { restoreFocus = false } = {}) => {
      button.setAttribute('aria-expanded', String(isOpen));
      button.setAttribute('aria-label', isOpen ? closeLabel : openLabel);
      if (isOpen) navigation.setAttribute('data-open', 'true');
      else navigation.removeAttribute('data-open');
      if (!isOpen && restoreFocus) button.focus({ preventScroll: true });
    };

    button.dataset.initialized = 'true';
    setOpenState(false);

    button.addEventListener(
      'click',
      safely('mobile-menu-toggle', () => {
        setOpenState(button.getAttribute('aria-expanded') !== 'true');
      }),
    );

    navigation.addEventListener(
      'click',
      safely('mobile-menu-link', (event) => {
        if (event.target instanceof HTMLAnchorElement) setOpenState(false);
      }),
    );

    document.addEventListener(
      'click',
      safely('mobile-menu-outside-click', (event) => {
        if (
          button.getAttribute('aria-expanded') === 'true'
          && event.target instanceof Node
          && !button.contains(event.target)
          && !navigation.contains(event.target)
        ) {
          setOpenState(false);
        }
      }),
    );

    document.addEventListener(
      'keydown',
      safely('mobile-menu-keyboard', (event) => {
        if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
          setOpenState(false, { restoreFocus: true });
        }
      }),
    );

    const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const synchronizeViewport = safely('mobile-menu-responsive-sync', (event) => {
      if (event.matches) setOpenState(false);
    });
    if (typeof desktopQuery.addEventListener === 'function') {
      desktopQuery.addEventListener('change', synchronizeViewport);
    } else {
      desktopQuery.addListener(synchronizeViewport);
    }
  };

  const detectInstallerPlatform = () => {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/i.test(ua)) return null;
    if (/Windows NT/i.test(ua)) return 'Windows';
    if (/Macintosh|Mac OS X/i.test(ua)) return 'macOS';
    return null;
  };

  /*
   * 页头下载按钮直接下载当前系统对应的安装包。
   * 版本号只从 site-facts.json 读取，发版时不需要改这里；拿不到数据就退回下载页。
   */
  const initializeDownloadCta = () => {
    const links = document.querySelectorAll('.nav-actions a.download');
    // 本地 file:// 预览读不了站点数据，保持指向下载页
    if (window.location.protocol === 'file:') return;
    const platform = detectInstallerPlatform();
    if (!links.length || !platform) return;

    fetch('/content/site-facts.json', { credentials: 'same-origin' })
      .then((response) => (response.ok ? response.json() : null))
      .then((facts) => {
        const installers = facts?.current_release?.installers || [];
        const target = installers.find((item) => item.platform === platform);
        if (!target?.download_url) return;
        links.forEach((link) => {
          link.setAttribute('href', target.download_url);
          link.setAttribute('download', '');
          link.setAttribute('data-download-platform', platform);
        });
      })
      .catch(() => {});
  };

  /*
   * 页头语言切换：记住用户的手动选择，之后 lang-redirect.js 以它为准，不再按浏览器语言跳转。
   */
  const initializeLanguageSwitch = () => {
    document.querySelectorAll('a.language-switch').forEach((link) => {
      link.addEventListener(
        'click',
        safely('language-switch', () => {
          const target = (link.getAttribute('hreflang') || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
          try {
            localStorage.setItem('talos_lang', target);
          } catch {
            /* 隐私模式下 localStorage 可能不可用，忽略即可 */
          }
        }),
      );
    });
  };

  safely('page-initialization', () => {
    initializeLocalFilePreview();
    document.querySelectorAll(MENU_TOGGLE_SELECTOR).forEach(initializeMobileMenu);
    initializeDownloadCta();
    initializeLanguageSwitch();
  })();
})();

/*
 * 推广首触归因（docs/admin-backend.md §3.4）。
 * 落地 URL 带 utm_source 时记到 localStorage，30 天内不被后来的来源覆盖
 * —— 用户从推广链接进首页、逛到下载页时 URL 上早没有 UTM 了，下载事件从这里读来源。
 */
(function () {
  try {
    var params = new URLSearchParams(location.search);
    var source = params.get('utm_source');
    if (!source) return;
    var KEY = 'talos_ft';
    var TTL = 30 * 864e5;
    var prev = null;
    try { prev = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { prev = null; }
    if (prev && prev.ts && Date.now() - prev.ts < TTL) return;
    localStorage.setItem(KEY, JSON.stringify({
      source: source.slice(0, 80),
      medium: (params.get('utm_medium') || '').slice(0, 80),
      campaign: (params.get('utm_campaign') || '').slice(0, 80),
      content: (params.get('utm_content') || '').slice(0, 80),
      ts: Date.now()
    }));
  } catch (e) { /* 隐私模式等 localStorage 不可用时静默 */ }
})();
