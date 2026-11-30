/* 增长版官网动效：数字跳动、机会陆续送达、任务推进、场景切换、改写演示、定价周期。
   所有文字都已写在 HTML 里，脚本只切换显示状态；脚本不运行时页面仍完整可读。 */
(function () {
  'use strict';

  var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fmt = function (n) { return Math.floor(n).toLocaleString('en-US'); };
  var all = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // ── 每秒一拍：数字、机会、任务 ──
  var tickers = all('[data-tick]');
  var syncs = all('[data-sync="opp"]');
  var oppBox = document.querySelector('[data-opps]');
  var oppRows = oppBox ? all('.opp-row', oppBox) : [];
  var tasks = all('[data-task]');
  var taskNo = document.querySelector('[data-task-no]');
  var lastN = -1;

  function restart(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function beat(t) {
    tickers.forEach(function (el) {
      var start = parseFloat(el.getAttribute('data-tick')) || 0;
      var rate = parseFloat(el.getAttribute('data-rate')) || 1;
      var span = parseFloat(el.getAttribute('data-span')) || 0;
      var add = t * rate;
      if (span) add = add % span;
      el.textContent = fmt(start + add);
    });

    if (oppRows.length) {
      var n = Math.min(oppRows.length, 1 + Math.floor((t % 16) / 3));
      if (n !== lastN) {
        oppRows.forEach(function (row, i) {
          row.hidden = i >= n;
          row.classList.toggle('is-new', i === n - 1);
          if (i === n - 1) restart(row, 'arrive');
        });
        syncs.forEach(function (el) { el.textContent = String(7 + n); });
        lastN = n;
      }
    }

    if (tasks.length) {
      var k = Math.floor(t / 12) % tasks.length;
      var phase = t % 12;
      tasks.forEach(function (task, i) {
        task.hidden = i !== k;
        if (i !== k) return;
        all('.task-step', task).forEach(function (step, j) {
          var done = phase > j * 2 + 1;
          var doing = !done && phase >= j * 2;
          step.classList.toggle('is-done', done);
          step.classList.toggle('is-doing', doing);
        });
        var bar = task.querySelector('.task-bar');
        if (bar) bar.style.width = Math.min(100, Math.round(phase / 9 * 100)) + '%';
        var doneLine = task.querySelector('.task-done');
        if (doneLine) doneLine.hidden = phase < 9;
      });
      if (taskNo) taskNo.textContent = String(k + 1);
    }
  }

  if (!reduced && (tickers.length || oppRows.length || tasks.length)) {
    var t = 0;
    beat(t);
    setInterval(function () { t += 1; beat(t); }, 1000);
  }


  // ── 首屏工作台：发现机会 → 完成任务 → 发布 → 数据增长（18 秒一轮） ──
  var hero = document.querySelector('[data-hero-cycle]');
  if (hero && !reduced) {
    var hq = function (k) { return hero.querySelector('[data-hc="' + k + '"]'); };
    var panes = all('[data-hc-pane]', hero), navs = all('[data-hc-nav]', hero), hrows = all('[data-hc-row]', hero);
    var hsteps = all('.hc-step', hero);
    var full = isEn ? 'One tool does it: annotate and blur right on the screenshot, then ⌘C into your doc, no window switching. I’m the author of FlowMark, tell me what you think.' : '一个工具就够：截完图直接在原地标注、打码，⌘C 贴进文档，不用来回切换窗口。我是 FlowMark 的作者，有想法欢迎直接告诉我。';
    var series = [12, 15, 14, 19, 22, 21, 27, 31, 30, 37, 43, 50];
    var hView = '', hN = -1;
    var setText = function (k, v) { var el = hq(k); if (el) el.textContent = v; };
    var heroBeat = function (tt) {
      var c = tt % 18;
      var view = c < 4 ? 'today' : (c < 11 ? 'task' : 'effect');
      if (view !== hView) {
        panes.forEach(function (p) {
          p.hidden = p.getAttribute('data-hc-pane') !== view;
          if (!p.hidden) restart(p, 'hc-pane-swap');
        });
        navs.forEach(function (n) { n.classList.toggle('is-on', n.getAttribute('data-hc-nav') === view); });
        hView = view;
        hN = -1;
      }
      if (view === 'today') {
        var n = Math.min(hrows.length, 1 + Math.floor(c / 0.72));
        if (n !== hN) {
          hrows.forEach(function (r, i) { r.hidden = i >= n; r.classList.toggle('is-new', i === n - 1); if (i === n - 1) restart(r, 'arrive'); });
          setText('n', String(n)); hN = n;
        }
      }
      if (view === 'task') {
        var ph = Math.max(0, c - 4);
        hsteps.forEach(function (s, i) {
          var done = ph >= i * 1.35 + 1.2, doing = !done && ph >= i * 1.35;
          s.classList.toggle('is-done', done); s.classList.toggle('is-doing', doing);
          s.style.setProperty('--step-delay', (i * 70) + 'ms');
        });
        var bar = hq('bar'); if (bar) bar.style.width = Math.min(100, Math.round(ph / 6.1 * 100)) + '%';
        var typed = Math.min(full.length, Math.max(0, Math.round((ph - 2.2) * 15)));
        setText('draft', ph >= 5.6 ? full : full.slice(0, typed));
        var caret = hero.querySelector('.hc-caret'); if (caret) caret.style.display = ph >= 5.6 ? 'none' : '';
        var pubd = ph >= 6.15, pub = hq('pub'), stat = hq('stat');
        if (pub) { pub.textContent = isEn ? (pubd ? '✓ Published' : 'Publish') : (pubd ? '✓ 已发布' : '发布'); pub.classList.toggle('is-done', pubd); }
        if (stat) stat.classList.toggle('is-on', pubd);
        setText('ups', String(8 + Math.max(0, ph - 6.15) * 3)); setText('replies', String(1 + Math.floor(Math.max(0, ph - 6.15) / 0.7)));
      }
      if (view === 'effect') {
        var ep = Math.max(0, c - 11), g = Math.min(1, ep / 6.5);
        setText('users', fmt(1180 + Math.round(g * 262))); setText('usersUp', String(Math.round(g * 24)));
        setText('mention', (20 + Math.round(g * 20)) + '%'); setText('mentionUp', String(Math.round(g * 100)));
        setText('clicks', String(18 + Math.round(g * 41))); setText('clicksUp', String(Math.round(g * 228)));
        var cnt = Math.min(series.length, 2 + Math.floor(ep * 1.75)), W = 560, H = 220;
        var pts = series.slice(0, cnt).map(function (v, i) { return [Math.round(i / (series.length - 1) * (W - 6) + 3), Math.round(H - 14 - v / 54 * (H - 40))]; });
        var d = pts.map(function (q, i) { return (i ? 'L' : 'M') + q[0] + ' ' + q[1]; }).join(' ');
        var ln = hq('line'), ar = hq('area');
        if (ln) ln.setAttribute('d', d);
        if (ar) ar.setAttribute('d', d + ' L' + pts[pts.length - 1][0] + ' ' + H + ' L' + pts[0][0] + ' ' + H + ' Z');
      }
    };
    var ht = 0; heroBeat(0);
    setInterval(function () { ht = (ht + 0.25) % 18; heroBeat(ht); }, 250);
  }

  function exTimeline(tt, LOGO) {
    var en = isEn;
    var TASKS = [
      { logo: LOGO.reddit, title: '回复 r/macapps 的求推荐帖', opp: 'r/macapps 有人在求截图标注工具 · 23 条评论',
        steps: ['读取品牌档案', '分析楼主需求', '用你的语气写好回复', '你确认后发布'],
        text: en ? 'I’m the author of FlowMark, so let me be upfront. I run into this every day: annotate right on the screenshot, blur sensitive parts, then paste it into your doc with ⌘C.' : '我是 FlowMark 的作者，先说明一下立场。你说的场景我们自己也天天遇到：截完图直接在原地标箭头、打码，⌘C 就能贴进文档。',
        pub: en ? 'Publish' : '发布', pubDone: en ? 'Published' : '已发布', brief: '5 个注册' },
      { logo: LOGO.google, title: '优化 /features 的搜索标题', opp: '/features 展示 1,240 次，点击只有 18 次',
        steps: ['分析展示与点击', '对比竞品页面', '写好新的搜索标题', '你确认后提交'],
        text: en ? 'Old title  Features | FlowMark\nNew title  FlowMark: annotate right after capture, write docs faster' : '原标题　功能 | FlowMark\n新标题　FlowMark：截图后直接标注，写文档更快',
        pub: en ? 'Submit' : '提交', pubDone: en ? 'Submitted' : '已提交', brief: 'x' },
      { logo: LOGO.chatgpt, title: '纠正 ChatGPT 说错的价格', opp: 'ChatGPT 把你的价格说成 ¥108/年，实际是 ¥88/年',
        steps: ['找到错误的信息来源', '核对官方定价', '更新定价页与结构化数据', '你确认后提交'],
        text: en ? 'Pricing page  ¥108/year → ¥88/year\nStructured data  price: 88' : '定价页　¥108/年 → ¥88/年\n结构化数据　price: 88',
        pub: en ? 'Submit' : '提交', pubDone: en ? 'Submitted' : '已提交', brief: 'x' }
    ];
    var CYC = 39, STEP = 12;
    var c = tt % CYC, done = 0, cards = [];
    var ST_START = [1.8, 3.8, 5.8], ST_DUR = 1.8;
    TASKS.forEach(function (T, i) {
      var lt = c - i * STEP, st = lt < 0 ? 'pending' : (lt >= STEP ? 'done' : 'active');
      if (st === 'done') done++;
      var o = { logo: T.logo, title: T.title, opp: T.opp, state: st, brief: T.brief };
      var active = st === 'active';
      o.rootStyle = st === 'pending' ? 'display: none' :
        'display: flex; flex-direction: column; gap: 12px; padding: ' + (active ? '16px 18px' : '12px 16px') + '; border-radius: 14px; background: #FFFFFF; border: 1px solid ' + (active ? 'rgba(25,162,106,0.4)' : 'rgba(20,32,26,0.1)') + '; box-shadow: ' + (active ? '0 22px 44px -30px rgba(14,122,78,0.5)' : 'none');
      o.bodyStyle = active ? 'display: flex; flex-direction: column; gap: 12px' : 'display: none';
      o.briefStyle = st === 'done' ? 'display: inline-flex; align-items: center; gap: 6px; margin-left: auto; color: #0B6B45; font-size: 13px; font-weight: 600' : 'display: none';
      var chip = en ? (lt < 1.5 ? 'Opportunity' : (lt < 8 ? 'Task in progress' : (lt < 9.5 ? 'Waiting for you' : 'Done'))) : (lt < 1.5 ? '机会' : (lt < 8 ? '任务进行中' : (lt < 9.5 ? '待你确认' : '已完成')));
      o.chip = chip;
      o.chipStyle = (active ? 'display: inline-flex' : 'display: none') + '; flex: none; padding: 2px 9px; border-radius: 999px; font-size: 12px; font-weight: 600; ' + (lt >= 9.5 ? 'background: #19A26A; color: #FFFFFF' : (lt < 1.5 ? 'background: #F3F6F4; color: #55605A' : 'background: #E2F4EA; color: #0B6B45'));
      // 步骤
      for (var j = 0; j < 4; j++) {
        var sd, dn;
        if (j < 3) { var s0 = ST_START[j]; dn = lt >= s0 + ST_DUR; sd = !dn && lt >= s0; }
        else { dn = lt >= 9.5; sd = !dn && lt >= 8; }
        o['s' + j + 'l'] = T.steps[j];
        o['s' + j + 'm'] = dn ? '✓' : '';
        o['s' + j + 'r'] = 'margin: 0; display: ' + (lt >= 1.5 ? 'flex' : 'none') + '; align-items: center; gap: 10px; ' + (dn ? 'color: #14201A' : (sd ? 'color: #14201A; font-weight: 500' : 'color: #9AA39E'));
        o['s' + j + 'd'] = 'flex: none; width: 18px; height: 18px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: #FFFFFF; ' + (dn ? 'background: #19A26A' : (sd ? 'background: #FFFFFF; border: 2px solid #19A26A' : 'background: #FFFFFF; border: 1.5px solid rgba(20,32,26,0.16)'));
      }
      var tp = Math.min(1, Math.max(0, (lt - 5.8) / 2.7));
      o.detail = T.text.slice(0, Math.round(tp * T.text.length));
      o.detailStyle = 'margin: 0; padding: 12px 14px; border-radius: 10px; background: #F7FAF8; border: 1px solid rgba(20,32,26,0.06); white-space: pre-wrap; line-height: 1.75; font-size: 13.5px; color: #14201A; min-height: ' + (i === 0 ? 92 : 64) + 'px; ' + (lt >= 5.8 ? '' : 'visibility: hidden');
      var pressed = lt >= 9.5;
      o.pubText = pressed ? '✓ ' + T.pubDone : T.pub;
      o.actionStyle = 'display: ' + (lt >= 8 ? 'flex' : 'none') + '; justify-content: flex-end; align-items: center; gap: 10px';
      o.pubStyle = 'height: 32px; padding: 0 16px; display: inline-flex; align-items: center; border-radius: 8px; font-size: 13px; font-weight: 600; ' + (pressed ? 'background: #E2F4EA; color: #0B6B45' : 'background: linear-gradient(180deg, #14915B, #0E7A4E); color: #FFFFFF; box-shadow: 0 0 0 4px rgba(25,162,106,0.16)');
      var g = Math.min(1, Math.max(0, (lt - 10.2) / 1.5)), rt;
      if (i === 0) rt = en ? 'The poster replied · ' + Math.round(46 * g) + ' clicks, ' + Math.round(5 * g) + ' sign-ups' : '楼主回复了你 · ' + Math.round(46 * g) + ' 次点击、' + Math.round(5 * g) + ' 个注册';
      else if (i === 1) rt = (en ? 'CTR 1.4% → ' : '点击率 1.4% → ') + (1.4 + 2.5 * g).toFixed(1) + '%';
      else rt = en ? 'Price corrected; rechecked automatically next time' : '价格已修正，下次检查时自动复核';
      o.result = rt;
      o.resultStyle = 'display: ' + (lt >= 10.2 ? 'flex' : 'none') + '; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 10px; background: #E2F4EA; color: #0B6B45; font-weight: 600';
      cards.push(o);
    });
    return { cards: cards, done: done };
  }
  

  // ── 高价值机会，直接替你做完：三个任务依次演示（39 秒一轮） ──
  var exPanel = document.querySelector('[data-ex-panel]');
  if (exPanel && !reduced) {
    var exCards = all('[data-ex-card]', exPanel);
    var exDoneEl = exPanel.querySelector('[data-f="doneCount"]');
    var exStep = function (tt) {
      var st = exTimeline(tt, { reddit: '', google: '', chatgpt: '' });
      if (exDoneEl) exDoneEl.textContent = String(st.done);
      st.cards.forEach(function (o, i) {
        var root = exCards[i]; if (!root) return;
        root.style.cssText = o.rootStyle;
        all('[data-s]', root).forEach(function (el) { el.style.cssText = o[el.getAttribute('data-s')]; });
        all('[data-f]', root).forEach(function (el) { var k = el.getAttribute('data-f'); if (k === 'title' || k === 'opp' || k === 'brief' || /^s\dl$/.test(k)) return; var v = o[k]; if (v !== undefined && el.textContent !== v) el.textContent = v; });
      });
    };
    var exT = 0;
    exStep(0);
    setInterval(function () { exT += 0.25; exStep(exT); }, 250);
  }

  // ── 场景标签 ──
  var tabs = all('[data-tab]');
  // 选中块在标签之间滑动，而不是瞬间跳过去
  var pill = null;
  if (tabs.length) {
    var bar = tabs[0].parentNode;
    pill = document.createElement('span');
    pill.className = 'tab-pill';
    pill.setAttribute('aria-hidden', 'true');
    bar.classList.add('has-pill');
    bar.insertBefore(pill, bar.firstChild);
  }
  var movePill = function () {
    var on = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0];
    if (!pill || !on) return;
    pill.style.width = on.offsetWidth + 'px';
    pill.style.height = on.offsetHeight + 'px';
    pill.style.transform = 'translate(' + on.offsetLeft + 'px,' + on.offsetTop + 'px)';
  };
  movePill();
  window.addEventListener('resize', movePill);
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var id = tab.getAttribute('data-tab');
      tabs.forEach(function (other) { other.setAttribute('aria-selected', String(other === tab)); });
      movePill();
      all('[data-panel]').forEach(function (panel) {
        var on = panel.getAttribute('data-panel') === id;
        panel.hidden = !on;
        if (on) restart(panel, 'swap');
      });
    });
  });

  // ── 执行页演示：快捷改写、让 Talos 改改、发布 ──
  var busy = document.querySelector('[data-busy]');
  var drafts = all('[data-draft]');
  var chips = all('[data-chip]');
  var rewrite = document.querySelector('[data-rewrite]');
  var publish = document.querySelector('[data-publish]');
  var unpublish = document.querySelector('[data-unpublish]');
  var current = 0;
  var timer = null;

  function setPublished(on) {
    if (publish) publish.hidden = on;
    if (unpublish) unpublish.hidden = !on;
  }

  function run(next, ask, chip) {
    if (!busy || !drafts.length) return;
    clearTimeout(timer);
    chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
    var label = busy.querySelector('[data-busy-text]');
    if (label && ask) label.textContent = ask;
    drafts.forEach(function (d) { d.hidden = true; });
    busy.hidden = false;
    restart(busy, 'swap');
    var bar = busy.querySelector('.rw-bar');
    if (bar) restart(bar, 'rw-bar');
    setPublished(false);
    timer = setTimeout(function () {
      busy.hidden = true;
      current = next;
      drafts.forEach(function (d) {
        var on = d.getAttribute('data-draft') === String(next);
        d.hidden = !on;
        if (on) restart(d, 'reveal');
      });
    }, reduced ? 0 : 1500);
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      run(parseInt(chip.getAttribute('data-chip'), 10), chip.getAttribute('data-ask'), chip);
    });
  });
  if (rewrite) {
    rewrite.addEventListener('click', function () {
      var next = current === drafts.length - 2 ? drafts.length - 1 : drafts.length - 2;
      run(next, rewrite.getAttribute('data-ask'), null);
    });
  }
  if (publish) publish.addEventListener('click', function () { setPublished(true); });
  if (unpublish) unpublish.addEventListener('click', function () { setPublished(false); });

  // ── 定价：付费周期 ──
  var periods = all('[data-months]');
  var pricing = document.querySelector('[data-pricing]');
  if (periods.length && pricing) {
    var symbol = pricing.getAttribute('data-symbol') || '';
    var monthly = pricing.getAttribute('data-billed-monthly') || '';
    var multi = pricing.getAttribute('data-billed-multi') || '';
    periods.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var months = parseInt(btn.getAttribute('data-months'), 10);
        periods.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        all('[data-plan]').forEach(function (plan) {
          var price = parseInt(plan.getAttribute('data-price'), 10);
          var billed = plan.querySelector('[data-billed]');
          if (!billed) return;
          billed.textContent = months === 1
            ? monthly
            : multi.replace('{m}', String(months)).replace('{total}', symbol + fmt(price * months));
        });
      });
    });
  }
})();

/* 产品场景样板页：首屏可交互演示（纯前端示例数据）+ 按系统直接下载安装包 */
(function () {
  'use strict';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ua = (navigator.userAgent || '') + ' ' + (navigator.platform || '');
  var isWin = /Win/i.test(ua), isMac = /Mac/i.test(ua) && !/iPhone|iPad/i.test(ua);
  Array.prototype.forEach.call(document.querySelectorAll('[data-dl]'), function (a) {
    var url = isWin ? a.getAttribute('data-win') : (isMac ? a.getAttribute('data-mac') : '');
    if (url) { a.href = url; a.setAttribute('rel', 'noopener'); }
  });

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduced ? 0 : ms); }); };
  var type = function (el, text, speed) {
    return new Promise(function (resolve) {
      if (reduced) { el.textContent = text; resolve(); return; }
      var i = 0; el.classList.add('dm-caret');
      var t = setInterval(function () {
        i += 2; el.textContent = text.slice(0, i);
        if (i >= text.length) { clearInterval(t); el.classList.remove('dm-caret'); resolve(); }
      }, speed || 22);
    });
  };

  Array.prototype.forEach.call(document.querySelectorAll('[data-demo]'), function (box) {
    var cfg = JSON.parse(box.querySelector('[data-dm-config]').textContent);
    var kind = box.getAttribute('data-demo');
    var out = box.querySelector('[data-dm-out]');
    var cta = box.querySelector('[data-dm-cta]');
    var input = box.querySelector('[data-dm-input]');
    var run = box.querySelector('[data-dm-run]');
    var chips = Array.prototype.slice.call(box.querySelectorAll('[data-dm-preset]'));
    var preset = 0, busy = false, token = 0;

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        preset = +chip.getAttribute('data-dm-preset');
        chips.forEach(function (c) { c.classList.toggle('on', c === chip); });
        if (kind === 'social') input.value = cfg.presets[preset].label;
        go();
      });
    });
    run.addEventListener('click', function () { go(); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });

    function go() {
      if (busy) return;
      busy = true; run.disabled = true; cta.hidden = true;
      var my = ++token;
      var done = function () { if (my === token) { busy = false; run.disabled = false; cta.hidden = false; } };
      (kind === 'social' ? social : kind === 'seo' ? seo : geo)().then(done, done);
    }

    function social() {
      var typed = (input.value || '').trim();
      var idx = preset;
      cfg.presets.forEach(function (p, i) { if (typed && typed === p.label) idx = i; });
      var p = cfg.presets[idx];
      var name = p.product;
      out.innerHTML = '<div class="dm-scan"><span class="dm-spin"></span>' + esc(cfg.running) + p.subs.map(function (s, i) { return '<b style="animation-delay:' + (i * 0.25) + 's">' + esc(s) + '</b>'; }).join('') + '</div>';
      return wait(1500).then(function () {
        out.innerHTML = '<div class="dm-grid"><div><p class="dm-k">' + esc(cfg.found) + '</p><div class="dm-threads">' +
          p.threads.map(function (t, i) {
            return '<button type="button" class="dm-thread' + (i === 0 ? ' on' : '') + '" style="animation-delay:' + (i * 0.15) + 's" data-i="' + i + '"><span class="dm-thread-top"><b>' + esc(t[0]) + '</b>· ' + esc(t[1]) + '<em>' + t[3] + '%</em></span><p>' + esc(t[2]) + '</p><small>' + esc(t[4]) + '</small></button>';
          }).join('') + '</div></div><div><p class="dm-k">' + esc(cfg.draft) + '</p><div class="dm-draft"><p data-reply></p><small>' + esc(cfg.posted) + '</small></div></div></div>';
        var reply = out.querySelector('[data-reply]');
        Array.prototype.forEach.call(out.querySelectorAll('.dm-thread'), function (b) {
          b.addEventListener('click', function () {
            Array.prototype.forEach.call(out.querySelectorAll('.dm-thread'), function (x) { x.classList.toggle('on', x === b); });
            type(reply, p.reply.replace(p.product, name), 10);
          });
        });
        return wait(500).then(function () { return type(reply, p.reply.replace(p.product, name)); });
      });
    }

    function seo() {
      var domain = (input.value || '').trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '') || 'yourproduct.com';
      out.innerHTML = '<div class="dm-steps">' + cfg.steps.map(function (s) { return '<div><i></i>' + esc(s) + '</div>'; }).join('') + '</div>';
      var rows = out.querySelectorAll('.dm-steps div');
      var chain = Promise.resolve();
      Array.prototype.forEach.call(rows, function (r) { chain = chain.then(function () { return wait(380).then(function () { r.classList.add('on'); }); }); });
      return chain.then(function () { return wait(300); }).then(function () {
        var cls = function (lv) { return /高|High/.test(lv) ? '' : /中|Med/.test(lv) ? 'm' : 'l'; };
        out.innerHTML = '<div class="dm-grid"><div><div class="dm-score"><div class="dm-ring" style="--p:' + (cfg.score_n || 62) + '"><span>' + (cfg.score_n || 62) + '</span></div><div><b>' + esc(cfg.score) + ' · ' + esc(domain) + '</b><small>' + esc(cfg.found) + '</small></div></div><div class="dm-issues">' +
          cfg.issues.map(function (it, i) { return '<div class="dm-issue" style="animation-delay:' + (i * 0.15) + 's"><em class="' + cls(it[0]) + '">' + esc(it[0]) + '</em><span>' + esc(it[1]) + '</span><small>' + esc(it[2]) + '</small></div>'; }).join('') +
          '</div></div><div><p class="dm-k">' + esc(cfg.fix_t) + ' · ' + esc(cfg.fix_file) + '</p><pre class="dm-code">' + (cfg.code ? cfg.code.map(function (l) { return l[0] ? '<span class="' + l[0] + '">' + (l[0] === 'del' ? '- ' : l[0] === 'add' ? '+ ' : '') + l[1].replace(/\{d\}/g, esc(domain)) + '</span>' : ''; }).join('\n') : '<span class="del">- &lt;link rel="alternate" hreflang="en" href="https://' + esc(domain) + '/blog/…"&gt;</span>\n<span class="add">+ &lt;link rel="alternate" hreflang="en" href="https://' + esc(domain) + '/en/blog/…"&gt;</span>\n<span class="add">+ &lt;link rel="alternate" hreflang="x-default" href="https://' + esc(domain) + '/blog/…"&gt;</span>\n\n<span class="del">- &lt;link rel="canonical" href="https://' + esc(domain) + '/"&gt;</span>\n<span class="add">+ &lt;link rel="canonical" href="https://' + esc(domain) + '/pricing"&gt;</span>') + '</pre></div></div>';
        return wait(700);
      });
    }

    function geo() {
      var name = (input.value || '').trim() || 'FlowMark';
      var q = cfg.questions[preset];
      out.innerHTML = '<div class="dm-grid"><div><p class="dm-ask">' + esc(q) + '</p><div class="dm-ans"><img src="' + (document.querySelector('link[href*="growth.css"]').getAttribute('href').replace('css/growth.css', 'images/logos/' + (cfg.logo || 'chatgpt') + '.png')) + '" alt=""><div><span data-intro></span><ol data-list></ol></div></div><div data-flag></div></div><div data-side></div></div>';
      return type(out.querySelector('[data-intro]'), cfg.answer_intro, 18).then(function () {
        var list = out.querySelector('[data-list]');
        var chain = Promise.resolve();
        cfg.answer.forEach(function (a) { chain = chain.then(function () { return wait(320).then(function () { var li = document.createElement('li'); li.innerHTML = '<b>' + esc(a[0]) + '</b>：' + esc(a[1]); if (!/[一-鿿]/.test(cfg.answer_intro)) li.innerHTML = '<b>' + esc(a[0]) + '</b>: ' + esc(a[1]); li.style.animation = 'dmIn .4s ease'; list.appendChild(li); }); }); });
        return chain;
      }).then(function () { return wait(400); }).then(function () {
        out.querySelector('[data-flag]').innerHTML = '<span class="dm-flag">✕ ' + esc(cfg.missing.replace('{p}', name)) + '</span>';
        out.querySelector('[data-side]').innerHTML = '<p class="dm-k">' + esc(cfg.cited) + '</p><div class="dm-srcs">' + cfg.sources.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>' +
          '<p class="dm-k" style="margin-top:16px">' + esc(cfg.plan_t) + '</p><div class="dm-plan">' + cfg.plan.map(function (s, i) { return '<div style="animation-delay:' + (i * 0.2) + 's"><i>' + (i + 1) + '</i>' + esc(s.replace('{p}', name)) + '</div>'; }).join('') + '</div>' +
          '<div class="dm-after">' + esc(cfg.after) + '：<b>' + esc(cfg.after_v) + '</b></div>';
        return wait(600);
      });
    }

    // 进入视口后自动演示一次第一个示例，让访客一眼看懂
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { io.disconnect(); if (chips[0]) chips[0].click(); else go(); }
      }, { threshold: 0.35 });
      io.observe(box);
    }
  });
})();
