(() => {
  'use strict';

  const CARD_SELECTOR = '.screenshot-card';
  const FRONT_CLASS = 'screenshot-card--front';
  const BACK_CLASS = 'screenshot-card--back';
  const isEnglish = document.documentElement.lang.toLowerCase().startsWith('en');
  const positionLabels = isEnglish
    ? {
        front: (title) => `Switch screenshot; currently selected: ${title}`,
        back: (title) => `Switch screenshot; currently behind: ${title}`,
      }
    : {
        front: (title) => `切换截图；当前置顶：${title}`,
        back: (title) => `切换截图；当前在后：${title}`,
      };

  const reportClientError = (scope, error) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[talos.homepage] ${scope}: ${message}`);
  };

  const safely = (scope, operation) => (...argumentsList) => {
    try {
      operation(...argumentsList);
    } catch (error) {
      reportClientError(scope, error);
    }
  };

  const getScreenshotCards = (switcher) =>
    [...switcher.querySelectorAll(CARD_SELECTOR)].filter(
      (card) => card instanceof HTMLButtonElement,
    );

  const setScreenshotPosition = (card, isFront) => {
    const title = card.dataset.screenshotTitle || (isEnglish ? 'Product screenshot' : '产品截图');
    card.classList.toggle(FRONT_CLASS, isFront);
    card.classList.toggle(BACK_CLASS, !isFront);
    card.setAttribute('aria-pressed', String(isFront));
    card.setAttribute('aria-label', isFront ? positionLabels.front(title) : positionLabels.back(title));
  };

  const swapScreenshotPositions = (switcher) => {
    const cards = getScreenshotCards(switcher);
    if (cards.length !== 2) {
      throw new Error(`Expected exactly two screenshot cards, received ${cards.length}`);
    }

    const frontCard = cards.find((card) => card.classList.contains(FRONT_CLASS));
    const backCard = cards.find((card) => card.classList.contains(BACK_CLASS));
    if (!frontCard || !backCard) {
      throw new Error('Screenshot positions are not initialized');
    }

    setScreenshotPosition(frontCard, false);
    setScreenshotPosition(backCard, true);
  };

  const initializeScreenshotSwitcher = (switcher) => {
    if (!(switcher instanceof HTMLElement)) return;

    const cards = getScreenshotCards(switcher);
    if (cards.length !== 2) {
      throw new Error(`Expected exactly two screenshot cards, received ${cards.length}`);
    }

    const frontCards = cards.filter((card) => card.classList.contains(FRONT_CLASS));
    const initialFrontCard = frontCards.length === 1 ? frontCards[0] : cards[1];
    cards.forEach((card) => setScreenshotPosition(card, card === initialFrontCard));

    switcher.addEventListener(
      'click',
      safely('screenshot-switch', (event) => {
        if (!(event.target instanceof Element)) return;
        const selectedCard = event.target.closest(CARD_SELECTOR);
        if (!(selectedCard instanceof HTMLButtonElement) || !switcher.contains(selectedCard)) return;
        swapScreenshotPositions(switcher);
      }),
    );
  };

  // 宣传片：桌面端在区块可见时静音循环；窄屏、省流量或「减少动态效果」时
  // 只显示封面和播放键，不自动下载 4 MB 视频。
  const initializeFilm = () => {
    const loop = document.querySelector('[data-film-loop]');
    if (!(loop instanceof HTMLVideoElement)) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const narrow = window.matchMedia('(max-width: 760px)').matches;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    const autoplay = !reduceMotion && !narrow && !saveData;
    let visible = false;

    const sync = () => {
      if (autoplay && visible) {
        loop.play().catch(() => {});
      } else {
        loop.pause();
      }
    };

    if (autoplay && 'IntersectionObserver' in window) {
      new IntersectionObserver(
        safely('film-visibility', ([entry]) => {
          visible = entry.isIntersecting;
          sync();
        }),
        { threshold: 0.35 },
      ).observe(loop);
    } else {
      // 不自动播放时只放一个居中的播放键，点了才出现原生控件，
      // 避免封面上一直压着浏览器自带的进度条。
      const frame = loop.parentElement;
      if (!(frame instanceof HTMLElement)) {
        loop.controls = true;
        return;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'film-play';
      button.setAttribute('aria-label', isEnglish ? 'Play the Talos film' : '播放 Talos 宣传片');
      button.addEventListener(
        'click',
        safely('film-play', () => {
          button.remove();
          loop.controls = true;
          loop.muted = false;
          loop.play().catch(() => {});
        }),
      );
      frame.append(button);
    }
  };

  safely('page-initialization', () => {
    document.querySelectorAll('[data-switcher]').forEach(initializeScreenshotSwitcher);
    initializeFilm();
  })();
})();
