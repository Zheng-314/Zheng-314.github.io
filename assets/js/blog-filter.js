/* Blog directory filtering and in-page article reader. */
(function () {
  var reader = document.querySelector('[data-blog-reader]');
  var buttons = document.querySelectorAll('.blog-filter');
  var entries = document.querySelectorAll('.blog-entry');
  if (!reader) return;

  var panel = reader.querySelector('[data-reader-panel]');
  var content = reader.querySelector('[data-reader-content]');
  var status = reader.querySelector('[data-reader-status]');
  var back = reader.querySelector('[data-reader-back]');
  var defaultUrl = reader.getAttribute('data-default-url');
  var indexUrl = window.location.pathname;
  var indexTitle = document.title;
  var canonical = document.querySelector('link[rel="canonical"]');
  var requestId = 0;
  var english = document.documentElement.lang === 'en';
  var errorText = english ? 'This article could not be loaded.' : '文章暂时无法加载，请打开独立文章页阅读。';
  var immersiveLabels = english
    ? { enter: 'Full screen', exit: 'Exit full screen' }
    : { enter: '全屏阅读', exit: '退出全屏' };
  var pageScroll = 0;

  function applyFilter(filter) {
    Array.prototype.forEach.call(entries, function (entry) {
      var match = filter === '全部' || filter === 'All' || entry.getAttribute('data-category') === filter;
      entry.classList.toggle('is-hidden', !match);
    });
    Array.prototype.forEach.call(buttons, function (button) {
      button.classList.toggle('is-active', button.getAttribute('data-filter') === filter);
    });
  }

  Array.prototype.forEach.call(buttons, function (button) {
    button.addEventListener('click', function () {
      applyFilter(button.getAttribute('data-filter'));
    });
  });

  function selectEntry(url) {
    Array.prototype.forEach.call(entries, function (entry) {
      var link = entry.querySelector('h3 a');
      entry.classList.toggle('is-active', !!link && link.getAttribute('href') === url);
    });
  }

  function setMobileMode(reading) {
    reader.classList.toggle('is-reading', reading);
    if (back) back.hidden = !reading;
  }

  function startReadingAtTop() {
    var narrow = window.matchMedia('(max-width: 720px)').matches;
    var stickyOffset = narrow ? 0 : 96;
    var top = panel.getBoundingClientRect().top + window.pageYOffset - stickyOffset;
    var root = document.documentElement;
    var previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, Math.max(0, top));
    root.style.scrollBehavior = previous;
  }

  function buildImmersiveControl() {
    var tools = document.createElement('div');
    tools.className = 'blog-reader-tools';
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'blog-reader-immersive';
    button.setAttribute('data-reader-immersive', '');
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', immersiveLabels.enter);
    button.setAttribute('title', immersiveLabels.enter);
    button.innerHTML = '<svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 2.5H2.5V6M10 2.5h3.5V6M6 13.5H2.5V10M10 13.5h3.5V10"/></svg><span data-immersive-label>' + immersiveLabels.enter + '</span>';
    tools.appendChild(button);
    return tools;
  }

  function setImmersive(on) {
    if (on === reader.classList.contains('is-immersive')) return;
    var button = reader.querySelector('[data-reader-immersive]');
    if (on) pageScroll = window.pageYOffset;
    reader.classList.toggle('is-immersive', on);
    document.documentElement.classList.toggle('blog-immersive', on);
    if (button) {
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
      button.setAttribute('aria-label', on ? immersiveLabels.exit : immersiveLabels.enter);
      button.setAttribute('title', on ? immersiveLabels.exit : immersiveLabels.enter);
      var label = button.querySelector('[data-immersive-label]');
      if (label) label.textContent = on ? immersiveLabels.exit : immersiveLabels.enter;
    }
    if (on) {
      reader.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      window.requestAnimationFrame(function () {
        window.scrollTo(0, pageScroll);
      });
    }
    if (button) button.focus({ preventScroll: true });
  }

  function loadArticle(url, updateHistory) {
    var currentRequest = ++requestId;
    panel.classList.add('is-loading');
    panel.setAttribute('aria-busy', 'true');
    setMobileMode(updateHistory);
    selectEntry(url);

    fetch(url, { credentials: 'same-origin' })
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.text();
      })
      .then(function (source) {
        if (currentRequest !== requestId) return;
        var sourceDocument = new DOMParser().parseFromString(source, 'text/html');
        var sourceHero = sourceDocument.querySelector('.blog-hero');
        var sourceContent = sourceDocument.querySelector('.blog-content');
        var sourceBody = sourceDocument.querySelector('.blog-body');
        if (!sourceHero || !sourceContent || !sourceBody) throw new Error('Article body missing');

        content.innerHTML = '';
        var headingNode = sourceHero.querySelector('h1');
        if (headingNode) content.appendChild(headingNode.cloneNode(true));
        var updatedNode = sourceHero.querySelector('.updated');
        if (updatedNode) {
          var meta = document.createElement('div');
          meta.className = 'blog-reader-meta';
          meta.appendChild(updatedNode.cloneNode(true));
          meta.appendChild(buildImmersiveControl());
          content.appendChild(meta);
        }
        var lead = sourceContent.querySelector('.blog-hero-lead');
        if (lead) content.appendChild(lead.cloneNode(true));
        var articleBody = sourceBody.cloneNode(true);
        articleBody.classList.add('blog-reader-article');
        content.appendChild(articleBody);
        status.textContent = '';
        panel.classList.remove('is-loading');
        panel.removeAttribute('aria-busy');
        document.title = sourceDocument.title || indexTitle;
        if (canonical) canonical.href = new URL(url, window.location.origin).href;
        if (updateHistory) {
          window.history.pushState({ blogReaderUrl: url }, '', url);
          startReadingAtTop();
        }
      })
      .catch(function () {
        if (currentRequest !== requestId) return;
        status.textContent = errorText;
        content.innerHTML = '';
        panel.classList.remove('is-loading');
        panel.removeAttribute('aria-busy');
        setMobileMode(false);
      });
  }

  Array.prototype.forEach.call(entries, function (entry) {
    var link = entry.querySelector('h3 a');
    if (!link) return;
    link.addEventListener('click', function (event) {
      event.preventDefault();
      loadArticle(link.getAttribute('href'), true);
    });
  });

  panel.addEventListener('click', function (event) {
    var trigger = event.target.closest ? event.target.closest('[data-reader-immersive]') : null;
    if (!trigger) return;
    setImmersive(!reader.classList.contains('is-immersive'));
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && reader.classList.contains('is-immersive')) setImmersive(false);
  });

  if (back) {
    back.addEventListener('click', function () {
      setMobileMode(false);
      reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }


  window.addEventListener('popstate', function (event) {
    if (event.state && event.state.blogReaderUrl) {
      loadArticle(event.state.blogReaderUrl, false);
    } else {
      setMobileMode(false);
      document.title = indexTitle;
      if (canonical) canonical.href = new URL(indexUrl, window.location.origin).href;
    }
  });

  loadArticle(defaultUrl, false);
})();
