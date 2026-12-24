(function () {
  'use strict';

  const LECTURES = Array.isArray(window.LECTURES) ? window.LECTURES : [];
  const BANK = Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK : [];
  const L_MAP = Object.fromEntries(LECTURES.map(l => [l.code, l]));
  const Q_MAP = Object.fromEntries(BANK.map(q => [q.id, q]));
  const DECK = Object.fromEntries(LECTURES.map(l => [l.code, BANK.filter(q => q.lecture === l.code)]));
  const TOTAL = BANK.length;
  const STORAGE_KEY = 'ics-quiz-v1';

  const app = document.getElementById('app');
  const screenEl = document.getElementById('screen');
  const tabbarEl = document.getElementById('tabbar');
  const sheetRoot = document.getElementById('sheet-root');
  const toastEl = document.getElementById('toast');

  const ICONS = {
    home: '<path d="M3 10.8 12 3.6l9 7.2"/><path d="M5.5 9.4V20h13V9.4"/><path d="M9.8 20v-5.2h4.4V20"/>',
    wrong: '<rect x="5" y="4" width="14" height="17" rx="2.4"/><path d="M9 4V2.8h6V4"/><path d="m9.2 11.4 5.6 5.6M14.8 11.4l-5.6 5.6"/>',
    star: '<path d="m12 3.6 2.55 5.17 5.7.83-4.13 4.02.98 5.68L12 16.75 6.9 19.3l.98-5.68L3.75 9.6l5.7-.83L12 3.6Z"/>',
    chart: '<path d="M4 20V11M10 20V4M16 20v-6.5M2.5 20h19"/>',
    shuffle: '<path d="M3 7h3.4c4.3 0 6.3 10 10.8 10H21M3 17h3.4c1.7 0 3.1-1.3 4.3-3.1M21 7h-3.8c-1.4 0-2.6.8-3.7 2.1M18 4l3 3-3 3M18 14l3 3-3 3"/>',
    timer: '<circle cx="12" cy="13" r="7.4"/><path d="M12 9.2V13l2.6 1.7M9 2.8h6M12 2.8v2.8"/>',
    arrowLeft: '<path d="M15 5l-7 7 7 7"/>',
    arrowRight: '<path d="M9 5l7 7-7 7"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="m4.8 12.6 4.7 4.7L19.2 7.2"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    minus: '<path d="M6 12h12"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11l2 2h4.5A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-11Z"/><path d="M8 11h8M8 14.5h5"/>',
    grid: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    retry: '<path d="M4 4v6h6"/><path d="M5.4 15a8 8 0 1 0 1.5-8.5L4 10"/>',
    trash: '<path d="M4 7h16M9 7V4.6h6V7M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',
    flag: '<path d="M5 21V4M5 5h11l-2 3 2 3H5"/>',
    spark: '<path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18.1l-1.8-5.5L4.5 10.8 10.2 9 12 3.5ZM19 17.5v3M17.5 19h3"/>'
  };

  function icon(name, cls) {
    return `<svg class="${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }
  function hexToRgba(hex, alpha) {
    const h = String(hex || '#1F5C8B').replace('#', '');
    const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const n = parseInt(full, 16);
    if (Number.isNaN(n)) return `rgba(31,92,139,${alpha})`;
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }
  function letter(i) { return String.fromCharCode(65 + i); }
  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function lectureOf(q) {
    return L_MAP[q.lecture] || { code: q.lecture, nr: 99, short: q.lecture, title: q.lecture, color: '#1F5C8B' };
  }
  function lectureChip(q, extra) {
    const l = lectureOf(q);
    return `<span class="chip ${extra || ''}" style="color:${l.color};background:${hexToRgba(l.color, 0.11)}">${esc(l.code)} · ${esc(l.short)}</span>`;
  }
  function formatWhen(ts) {
    try {
      return new Intl.DateTimeFormat('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(ts));
    } catch (e) { return ''; }
  }

  // ---------- persistent state ----------
  function defaultState() {
    return { version: 1, records: {}, wrong: {}, favorites: [], mockHistory: [], daily: { date: todayKey(), count: 0 } };
  }
  function loadState() {
    const d = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return d;
      const s = JSON.parse(raw);
      return {
        version: 1,
        records: s && typeof s.records === 'object' && s.records ? s.records : {},
        wrong: s && typeof s.wrong === 'object' && s.wrong ? s.wrong : {},
        favorites: s && Array.isArray(s.favorites) ? s.favorites.filter(id => Q_MAP[id]) : [],
        mockHistory: s && Array.isArray(s.mockHistory) ? s.mockHistory : [],
        daily: s && s.daily && s.daily.date === todayKey() ? { date: s.daily.date, count: Number(s.daily.count) || 0 } : { date: todayKey(), count: 0 }
      };
    } catch (e) { return d; }
  }
  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function bumpDaily(n) {
    if (state.daily.date !== todayKey()) state.daily = { date: todayKey(), count: 0 };
    state.daily.count += (n == null ? 1 : n);
  }
  function getStats() {
    const recs = Object.values(state.records);
    const seen = recs.filter(r => r && r.seen > 0).length;
    const attempts = recs.reduce((s, r) => s + (r.correct || 0) + (r.wrong || 0), 0);
    const correct = recs.reduce((s, r) => s + (r.correct || 0), 0);
    const acc = attempts ? Math.round(correct / attempts * 100) : 0;
    const wrongCount = Object.keys(state.wrong).length;
    const favCount = state.favorites.length;
    const daily = state.daily.date === todayKey() ? state.daily.count : 0;
    return { seen, attempts, correct, acc, wrongCount, favCount, daily, total: TOTAL };
  }

  function applyAnswer(q, chosen) {
    const ok = chosen !== null && chosen !== undefined && chosen === q.answer;
    const rec = state.records[q.id] || { seen: 0, correct: 0, wrong: 0, lastChoice: null, lastCorrect: null };
    rec.seen += 1;
    if (ok) rec.correct += 1; else rec.wrong += 1;
    rec.lastChoice = (chosen === undefined ? null : chosen);
    rec.lastCorrect = ok;
    rec.updatedAt = Date.now();
    state.records[q.id] = rec;
    if (ok) {
      delete state.wrong[q.id];
    } else {
      const w = state.wrong[q.id] || { count: 0 };
      w.count += 1;
      w.lastChoice = (chosen === undefined ? null : chosen);
      w.updatedAt = Date.now();
      state.wrong[q.id] = w;
    }
    return ok;
  }
  function recordAnswer(q, chosen) {
    const ok = applyAnswer(q, chosen);
    bumpDaily(1);
    saveState();
    return ok;
  }
  function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    const added = idx < 0;
    if (added) state.favorites.push(id); else state.favorites.splice(idx, 1);
    saveState();
    return added;
  }

  // ---------- app state ----------
  let screen = 'home';
  let session = null;
  let lastResult = null;
  let reviewFilter = 'all';
  let timerHandle = null;
  let toastTimer = null;
  let lastPaintedScreen = null;
  let lastLesson = null;

  const TABS = [
    { tab: 'home', label: '首页', icon: 'home' },
    { tab: 'wrong', label: '错题本', icon: 'wrong' },
    { tab: 'fav', label: '收藏', icon: 'star' },
    { tab: 'stats', label: '统计', icon: 'chart' }
  ];
  function initTabbar() {
    tabbarEl.innerHTML = TABS.map(t => `<button type="button" class="tab-item" data-action="nav" data-tab="${t.tab}">${icon(t.icon)}<span>${t.label}</span>${t.tab === 'wrong' ? '<span class="tab-badge" id="nav-wrong-badge" hidden></span>' : ''}</button>`).join('');
  }
  function updateTabbar() {
    tabbarEl.querySelectorAll('.tab-item').forEach(el => el.classList.toggle('active', el.dataset.tab === screen));
    const badge = document.getElementById('nav-wrong-badge');
    if (badge) {
      const n = Object.keys(state.wrong).length;
      badge.hidden = n === 0;
      badge.textContent = n > 99 ? '99+' : String(n);
    }
  }
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2100);
  }

  function paint(opts) {
    opts = opts || {};
    const changed = screen !== lastPaintedScreen;
    stopTimer();
    app.classList.toggle('focus-mode', ['quiz', 'result', 'review'].indexOf(screen) >= 0);
    updateTabbar();
    if (screen === 'home') screenEl.innerHTML = renderHome();
    else if (screen === 'wrong') screenEl.innerHTML = renderWrongBook();
    else if (screen === 'fav') screenEl.innerHTML = renderFavorites();
    else if (screen === 'stats') screenEl.innerHTML = renderStats();
    else if (screen === 'quiz') screenEl.innerHTML = renderQuiz();
    else if (screen === 'result') screenEl.innerHTML = renderResult();
    else if (screen === 'review') screenEl.innerHTML = renderReview();
    if (screen === 'quiz') startTimer();
    const doTop = opts.top !== undefined ? opts.top : changed;
    if (doTop) window.scrollTo(0, 0);
    if (opts.animate !== false && changed) {
      screenEl.classList.remove('screen-anim');
      void screenEl.offsetWidth;
      screenEl.classList.add('screen-anim');
    }
    lastPaintedScreen = screen;
    if (typeof opts.after === 'function') requestAnimationFrame(opts.after);
  }
  function go(screenName, opts) {
    screen = screenName;
    paint(opts);
  }
  function goHome() {
    stopTimer();
    session = null;
    closeSheet();
    go('home');
  }

  // ---------- home ----------
  function renderHome() {
    const st = getStats();
    const pct = st.total ? Math.round(st.seen / st.total * 100) : 0;
    const modes = [
      { action: 'start-random', cls: 'primary', icon: 'shuffle', title: '随机练习', desc: '随机 10 题 · 即时解析', badge: '10 题' },
      { action: 'open-mock-sheet', cls: 'dark', icon: 'timer', title: '模拟测试', desc: '10/20/30 题 · 交卷解析', badge: '计时' },
      { action: 'start-wrong', cls: 'light', icon: 'wrong', title: '错题重练', desc: '答对即移出 · 逐个击破', badge: `错题 ${st.wrongCount}`, empty: st.wrongCount === 0 },
      { action: 'start-fav', cls: 'light', icon: 'star', title: '收藏练习', desc: '回顾你标记的重点题', badge: `收藏 ${st.favCount}`, empty: st.favCount === 0 }
    ];
    const modeHtml = modes.map(m => `
      <button type="button" class="mode-card ${m.cls} ${m.empty ? 'is-empty' : ''}" data-action="${m.action}">
        <div class="mode-top"><span class="mode-icon">${icon(m.icon)}</span><span class="mode-count">${esc(m.badge)}</span></div>
        <div><h3>${m.title}</h3><p>${m.desc}</p></div>
      </button>`).join('');
    const lectureHtml = LECTURES.map(l => {
      const qs = DECK[l.code] || [];
      const done = qs.filter(q => state.records[q.id] && state.records[q.id].seen > 0).length;
      const p = qs.length ? Math.round(done / qs.length * 100) : 0;
      const wide = l.code.length > 2 ? 'wide' : '';
      return `
        <button type="button" class="lecture-card ${l.code === '综合' ? 'general' : ''}" style="--c:${l.color}" data-action="start-lecture" data-lecture="${esc(l.code)}">
          <div class="lecture-top"><span class="lecture-code ${wide}">${esc(l.code)}</span><span class="lecture-name">${esc(l.short)}</span></div>
          <div class="lecture-desc">${esc(l.desc || '')}</div>
          <div class="lecture-bottom">
            <span class="mini-track"><i class="mini-fill" style="width:${p}%"></i></span>
            <span class="lecture-count">${done > 0 ? '已练 ' + done + '/' + qs.length : qs.length + ' 题'}</span>
          </div>
        </button>`;
    }).join('');
    return `
      <header class="hero">
        <div class="hero-glow"></div>
        <div class="hero-top">
          <span class="brand-pill">${icon('spark')} CS · QUIZ</span>
          <span class="hero-year">2026 · 11 LECTURES</span>
        </div>
        <h1>计科导论<span>选择题题库</span></h1>
        <p class="hero-sub">${TOTAL} 道精选选择题，覆盖 11 讲与跨讲综合。每题附解析和课件出处，适合开卷复习与考前自测。</p>
        <div class="hero-badges">
          <span class="hero-badge">即时解析</span>
          <span class="hero-badge">错题自动归集</span>
          <span class="hero-badge">离线可用</span>
        </div>
      </header>
      <div class="overview-wrap">
        <section class="overview-card" aria-label="学习进度">
          <div class="ring" style="--p:${pct};--ring-color:#2E7CAB">
            <div class="ring-inner"><b>${pct}%</b><span>已练覆盖</span></div>
          </div>
          <div class="overview-stats">
            <div class="ov-stat"><span>正确率</span><b>${st.attempts ? st.acc + '%' : '—'}</b></div>
            <div class="ov-stat"><span>已练</span><b>${st.seen}<em>/${st.total}</em></b></div>
            <div class="ov-stat"><span>错题</span><b>${st.wrongCount}<em> 题</em></b></div>
            <div class="ov-stat"><span>今日</span><b>${st.daily}<em> 题</em></b></div>
          </div>
        </section>
      </div>
      <section class="section">
        <div class="section-head"><h2 class="section-title">开始练习</h2><span class="section-note">选择模式</span></div>
        <div class="mode-grid">${modeHtml}</div>
      </section>
      <section class="section">
        <div class="section-head"><h2 class="section-title">按讲次练习</h2><span class="section-note">11 讲 + 综合</span></div>
        <div class="lecture-grid">${lectureHtml}</div>
      </section>
      <p class="home-foot">题库共 ${TOTAL} 题 · 进度仅保存在本机浏览器<br>支持添加到主屏幕并离线使用</p>
    `;
  }

  // ---------- session & quiz ----------
  function currentQ() { return session ? session.questions[session.index] : null; }

  function startSession(mode, title, questions) {
    if (!questions || !questions.length) { showToast('暂无可练习的题目'); return; }
    closeSheet();
    session = {
      mode: mode, title: title, questions: questions.slice(), index: 0,
      selected: Array(questions.length).fill(null),
      locked: Array(questions.length).fill(false),
      finalAnswers: Array(questions.length).fill(null),
      exam: mode === 'mock', startTime: Date.now(), elapsed: 0
    };
    lastResult = null;
    reviewFilter = 'all';
    screen = 'quiz';
    paint();
  }
  function startRandom() {
    startSession('random', '随机练习', shuffle(BANK).slice(0, Math.min(10, BANK.length)));
  }
  function startMock(count) {
    const n = Math.max(1, Math.min(Number(count) || 10, BANK.length));
    startSession('mock', '模拟测试', shuffle(BANK).slice(0, n));
  }
  function startLecture(code) {
    const l = L_MAP[code] || { short: code };
    const qs = DECK[code] || [];
    if (!qs.length) { showToast('这一讲暂时没有题目'); return; }
    lastLesson = code;
    startSession('lecture', l.short, qs);
  }
  function startWrong() {
    const qs = BANK.filter(q => state.wrong[q.id]);
    if (!qs.length) { showToast('错题本还是空的，先做几道题吧'); return; }
    startSession('wrong', '错题重练', qs);
  }
  function startFav() {
    const qs = BANK.filter(q => state.favorites.indexOf(q.id) >= 0);
    if (!qs.length) { showToast('还没有收藏题目，答题时点星标即可收藏'); return; }
    startSession('fav', '收藏练习', qs);
  }
  function startRetry() {
    if (!lastResult || !lastResult.wrongIds.length) { showToast('本次没有需要重练的题目'); return; }
    const ids = new Set(lastResult.wrongIds);
    const qs = lastResult.questions.filter(q => ids.has(q.id));
    if (!qs.length) { showToast('没有可重练的题目'); return; }
    startSession('retry', '重练错题', qs);
  }

  function stopTimer() {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
  }
  function updateTimerText() {
    if (!session || !session.exam) return;
    const sec = Math.floor((Date.now() - session.startTime) / 1000);
    session.elapsed = sec;
    const el = document.getElementById('quiz-timer');
    if (el) el.textContent = fmtTime(sec);
  }
  function startTimer() {
    stopTimer();
    if (!session || !session.exam || screen !== 'quiz') return;
    updateTimerText();
    timerHandle = setInterval(updateTimerText, 1000);
  }

  function renderQuiz() {
    if (!session) return '';
    const q = currentQ();
    if (!q) return '';
    const i = session.index, n = session.questions.length;
    const locked = !!session.locked[i];
    const chosen = session.selected[i];
    const l = lectureOf(q);
    const isFav = state.favorites.indexOf(q.id) >= 0;
    const isLast = i === n - 1;
    const answeredCount = session.selected.filter(x => x !== null && x !== undefined).length;
    const pct = Math.round((i + 1) / n * 100);

    const topRight = session.exam
      ? `<button type="button" class="text-btn" data-action="open-submit-confirm">交卷</button>`
      : `<button type="button" class="icon-btn ${isFav ? 'on-star' : ''}" data-action="toggle-fav" data-id="${esc(q.id)}" aria-label="${isFav ? '取消收藏' : '收藏本题'}">${icon('star')}</button>`;
    const metaRight = session.exam
      ? `<div class="quiz-meta-right">
           <button type="button" class="star-btn ${isFav ? 'on' : ''}" data-action="toggle-fav" data-id="${esc(q.id)}">${icon('star')}<span>${isFav ? '已收藏' : '收藏'}</span></button>
           <span class="timer">${icon('timer')}<span id="quiz-timer">${fmtTime(Math.floor((Date.now() - session.startTime) / 1000))}</span></span>
         </div>`
      : '';

    const optionsHtml = q.options.map((opt, idx) => {
      let cls = 'option';
      if (locked) {
        cls += ' locked';
        if (idx === q.answer) cls += ' correct';
        else if (idx === chosen) cls += ' wrong';
        else cls += ' dimmed';
      } else if (idx === chosen) {
        cls += ' selected';
      }
      let mark = '';
      if (locked && idx === q.answer) mark = icon('check');
      else if (locked && idx === chosen) mark = icon('x');
      return `<button type="button" class="${cls}" data-action="select-option" data-index="${idx}" ${locked ? 'disabled' : ''} role="radio" aria-checked="${chosen === idx}">
        <span class="opt-key">${letter(idx)}</span>
        <span class="opt-text">${esc(opt)}</span>
        <span class="opt-mark">${mark}</span>
      </button>`;
    }).join('');

    let feedbackHtml = '';
    if (locked) {
      const ok = chosen === q.answer;
      feedbackHtml = `<section class="feedback ${ok ? 'ok' : 'bad'}" id="feedback" aria-live="polite">
        <div class="feedback-head">${icon(ok ? 'check' : 'x')} ${ok ? '回答正确' : '回答错误'}${ok ? '' : ' · 正确答案 ' + letter(q.answer)}</div>
        <p>${esc(q.explanation)}</p>
        <div class="fb-foot">
          <span class="src-tag">出处 ${esc(q.source)}</span>
          <span class="note">${ok ? '已记录本次作答' : '已加入错题本，可稍后重练'}</span>
        </div>
      </section>`;
    }

    let footerHtml = '';
    if (!session.exam) {
      if (!locked) {
        footerHtml = `<button type="button" class="btn ghost" data-action="prev-question" ${i === 0 ? 'disabled' : ''}>${icon('arrowLeft')} 上一题</button>
          <button type="button" class="btn primary grow" data-action="submit-answer" ${chosen === null || chosen === undefined ? 'disabled' : ''}>提交答案</button>`;
      } else {
        footerHtml = `<button type="button" class="btn ghost" data-action="prev-question" ${i === 0 ? 'disabled' : ''}>${icon('arrowLeft')} 上一题</button>
          <button type="button" class="btn blue grow" data-action="next-question">${isLast ? '查看结果' : '下一题'} ${icon('arrowRight')}</button>`;
      }
    } else {
      footerHtml = `<button type="button" class="btn ghost compact" data-action="prev-question" aria-label="上一题" ${i === 0 ? 'disabled' : ''}>${icon('arrowLeft')}</button>
        <button type="button" class="btn soft grow" data-action="open-answer-sheet">答题卡 · ${answeredCount}/${n}</button>
        ${isLast
          ? `<button type="button" class="btn primary" data-action="open-submit-confirm">交卷</button>`
          : `<button type="button" class="btn primary" data-action="next-question">下一题 ${icon('arrowRight')}</button>`}`;
    }

    return `
      <div class="quiz-screen">
        <header class="quiz-top">
          <button type="button" class="icon-btn plain" data-action="exit-quiz" aria-label="退出本次练习">${icon('arrowLeft')}</button>
          <div class="quiz-top-title">
            <span>${esc(session.exam ? '模拟测试' : session.title)} · ${n} 题</span>
            <strong>第 ${i + 1} / ${n} 题</strong>
          </div>
          ${topRight}
        </header>
        <div class="quiz-progress" aria-hidden="true"><i style="width:${pct}%"></i></div>
        <div class="quiz-meta">
          ${lectureChip(q)}
          <span class="chip subtle">${esc(q.difficulty || '基础')}</span>
          ${metaRight}
        </div>
        <article class="question-card">
          <div class="q-kicker"><span class="q-number">QUESTION ${String(i + 1).padStart(2, '0')}</span><span class="q-topic">${esc(q.topic || '')}</span></div>
          <h1 class="question-text">${esc(q.question)}</h1>
          <div class="options" role="radiogroup" aria-label="选项">${optionsHtml}</div>
        </article>
        ${feedbackHtml}
        <footer class="quiz-footer">${footerHtml}</footer>
      </div>`;
  }

  function selectOption(idx) {
    if (!session || screen !== 'quiz') return;
    const i = session.index;
    if (session.locked[i]) return;
    const q = currentQ();
    if (!q || idx < 0 || idx >= q.options.length) return;
    session.selected[i] = idx;
    paint({ top: false, animate: false });
  }
  function submitPracticeAnswer() {
    if (!session || session.exam) return;
    const i = session.index, q = currentQ();
    const chosen = session.selected[i];
    if (chosen === null || chosen === undefined || session.locked[i]) return;
    session.locked[i] = true;
    session.finalAnswers[i] = chosen;
    recordAnswer(q, chosen);
    paint({
      top: false, animate: false,
      after: () => {
        const fb = document.getElementById('feedback');
        if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
  function nextQuestion() {
    if (!session || screen !== 'quiz') return;
    const i = session.index, n = session.questions.length;
    if (session.exam) {
      if (i < n - 1) { session.index++; paint({ top: true, animate: false }); }
      else { openSubmitConfirm(); }
      return;
    }
    if (!session.locked[i]) return;
    if (i < n - 1) { session.index++; paint({ top: true, animate: false }); }
    else finishPractice();
  }
  function prevQuestion() {
    if (!session || screen !== 'quiz') return;
    if (session.index > 0) { session.index--; paint({ top: true, animate: false }); }
  }

  function makeResult(sess, info) {
    const qs = sess.questions;
    const answers = info.answers.slice();
    const breakdownMap = new Map();
    qs.forEach((q, i) => {
      const l = lectureOf(q);
      if (!breakdownMap.has(l.code)) breakdownMap.set(l.code, { code: l.code, title: l.short, color: l.color, total: 0, correct: 0 });
      const b = breakdownMap.get(l.code);
      b.total += 1;
      if (answers[i] !== null && answers[i] !== undefined && answers[i] === q.answer) b.correct += 1;
    });
    const wrongIds = [];
    qs.forEach((q, i) => {
      if (answers[i] === null || answers[i] === undefined || answers[i] !== q.answer) wrongIds.push(q.id);
    });
    const total = qs.length;
    const correct = info.correct;
    const unanswered = info.unanswered || 0;
    return {
      mode: sess.mode, title: sess.title, exam: !!sess.exam, total: total,
      correct: correct, wrong: Math.max(0, total - correct - unanswered), unanswered: unanswered,
      pct: total ? Math.round(correct / total * 100) : 0,
      duration: info.duration || 0, answers: answers, questions: qs.slice(),
      breakdown: Array.from(breakdownMap.values()), wrongIds: wrongIds
    };
  }
  function finishPractice() {
    if (!session) return;
    const qs = session.questions;
    let correct = 0, unanswered = 0;
    qs.forEach((q, i) => {
      const a = session.finalAnswers[i];
      if (a === null || a === undefined) unanswered += 1;
      else if (a === q.answer) correct += 1;
    });
    const duration = Math.floor((Date.now() - session.startTime) / 1000);
    lastResult = makeResult(session, { correct: correct, unanswered: unanswered, duration: duration, answers: session.finalAnswers });
    session = null;
    closeSheet();
    screen = 'result';
    paint();
  }
  function submitMock() {
    if (!session || !session.exam) return;
    const qs = session.questions;
    let correct = 0, unanswered = 0;
    qs.forEach((q, i) => {
      const a = session.selected[i];
      const safe = (a === undefined ? null : a);
      const ok = applyAnswer(q, safe);
      if (safe === null) unanswered += 1;
      else if (ok) correct += 1;
    });
    bumpDaily(qs.length);
    saveState();
    const duration = Math.max(1, Math.floor((Date.now() - session.startTime) / 1000));
    const answers = session.selected.map(a => (a === undefined ? null : a));
    const result = makeResult(session, { correct: correct, unanswered: unanswered, duration: duration, answers: answers });
    result.exam = true;
    state.mockHistory.unshift({ date: Date.now(), correct: correct, total: qs.length, pct: result.pct, duration: duration });
    if (state.mockHistory.length > 8) state.mockHistory = state.mockHistory.slice(0, 8);
    saveState();
    lastResult = result;
    session = null;
    closeSheet();
    screen = 'result';
    paint();
  }

  function scoreMessage(pct) {
    if (pct >= 90) return '继续保持这个手感，顺手回顾错题解析会更稳';
    if (pct >= 75) return '不错，再消灭几个易错点就更稳了';
    if (pct >= 60) return '基础过关，错题值得逐题重练';
    return '别慌，先去错题本把失分点逐个击破';
  }
  function renderResult() {
    if (!lastResult) return '';
    const r = lastResult;
    const title = r.exam ? '模拟测试报告' : '练习报告';
    const breakdown = r.breakdown.length > 1
      ? `<section class="panel">
           <h3 class="panel-title">各讲表现 <small>正确 / 题数</small></h3>
           ${r.breakdown.map(b => `<div class="breakdown-row" style="--c:${b.color}">
             <span class="b-dot"></span><span class="b-name">${esc(b.title)}</span>
             <span class="b-track"><i class="b-fill" style="width:${b.total ? Math.round(b.correct / b.total * 100) : 0}%"></i></span>
             <span class="b-score">${b.correct}/${b.total}</span></div>`).join('')}
         </section>`
      : '';
    const hasWrong = r.wrongIds.length > 0;
    return `
      <div class="result-screen">
        <div class="topbar">
          <button type="button" class="icon-btn plain" data-action="go-home" aria-label="返回首页">${icon('arrowLeft')}</button>
          <div class="topbar-title">${title}</div>
          <span class="score-pill">${r.exam ? '模拟测试' : '练习'}</span>
        </div>
        <section class="result-hero">
          <div class="ring result-ring" style="--p:${r.pct}">
            <div class="ring-inner"><b>${r.pct}<small>%</small></b><span>${r.exam ? '本次得分' : '本次正确率'}</span></div>
          </div>
          <h2>${r.pct >= 90 ? '太稳了' : r.pct >= 75 ? '表现不错' : r.pct >= 60 ? '基础过关' : '继续加油'}</h2>
          <p>${scoreMessage(r.pct)}</p>
          <div class="result-stats">
            <div class="result-stat"><b>${r.correct}</b><span>正确</span></div>
            <div class="result-stat"><b>${r.wrong}</b><span>错误</span></div>
            <div class="result-stat"><b>${r.exam ? r.unanswered : r.total}</b><span>${r.exam ? '未答' : '总题数'}</span></div>
          </div>
        </section>
        <div class="result-actions">
          ${hasWrong
            ? `<button type="button" class="btn blue full" data-action="start-retry">${icon('retry')} 重练本次错题（${r.wrongIds.length} 题）</button>`
            : `<button type="button" class="btn blue full" data-action="start-random">${icon('shuffle')} 再随机练 10 题</button>`}
          <div class="action-row">
            <button type="button" class="btn ghost" data-action="view-review">${icon('book')} 查看全部解析</button>
            <button type="button" class="btn ghost" data-action="go-home">${icon('home')} 返回首页</button>
          </div>
        </div>
        <div class="panel" style="margin-top:11px;padding:10px 14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:11px;color:var(--muted);">
            <span>用时 ${fmtTime(r.duration)}</span>
            <span>${r.exam ? '成绩已计入模拟测试记录' : '作答已计入学习统计'}</span>
          </div>
        </div>
        ${breakdown}
      </div>`;
  }

  // ---------- review ----------
  function statusOf(q, ans) {
    if (ans === null || ans === undefined) return 'skip';
    return ans === q.answer ? 'ok' : 'bad';
  }
  function reviewItemHtml(q, userAns, open, actions) {
    const st = statusOf(q, userAns);
    const statusIcon = st === 'ok' ? 'check' : st === 'bad' ? 'x' : 'minus';
    const metaAns = st === 'skip' ? '未作答' : '你的答案 ' + letter(userAns);
    const opts = q.options.map((o, idx) => {
      let cls = 'rv-opt';
      if (idx === q.answer) cls += ' correct';
      else if (userAns !== null && userAns !== undefined && idx === userAns && st !== 'ok') cls += ' wrong';
      else cls += ' dim';
      return `<div class="${cls}"><span class="tag">${letter(idx)}</span><span>${esc(o)}</span></div>`;
    }).join('');
    return `<details class="review-item" ${open ? 'open' : ''}>
      <summary>
        <span class="rv-status ${st}">${icon(statusIcon)}</span>
        <span class="rv-summary">
          <span class="rv-q">${esc(q.question)}</span>
          <span class="rv-meta">${lectureChip(q, 'tiny')}<span>${metaAns} · 正确答案 ${letter(q.answer)}</span></span>
        </span>
        ${icon('chevronDown', 'rv-chevron')}
      </summary>
      <div class="rv-body">
        <div class="rv-options">${opts}</div>
        <p class="rv-exp">${esc(q.explanation)}</p>
        <div class="rv-foot">
          <span class="src-tag">出处 ${esc(q.source)}</span>
          ${actions ? `<span class="rv-actions">${actions}</span>` : ''}
        </div>
      </div>
    </details>`;
  }
  function renderReview() {
    if (!lastResult) return '';
    const r = lastResult;
    const filters = [{ key: 'all', label: `全部 ${r.total}` }, { key: 'wrong', label: `错题 ${r.wrongIds.length}` }];
    if (r.exam && r.unanswered > 0) filters.push({ key: 'skip', label: `未答 ${r.unanswered}` });
    if (reviewFilter === 'skip' && (!r.exam || !r.unanswered)) reviewFilter = 'all';
    const items = [];
    r.questions.forEach((q, idx) => {
      const ans = r.answers[idx];
      const st = statusOf(q, ans);
      if (reviewFilter === 'wrong' && st === 'ok') return;
      if (reviewFilter === 'skip' && st !== 'skip') return;
      items.push(reviewItemHtml(q, ans, st !== 'ok'));
    });
    const filterHtml = `<div class="filter-row">${filters.map(f => `<button type="button" class="filter-chip ${reviewFilter === f.key ? 'active' : ''}" data-action="set-review-filter" data-filter="${f.key}">${f.label}</button>`).join('')}</div>`;
    const empty = items.length
      ? ''
      : `<div class="empty"><div class="empty-art">${icon('check')}</div><h3>这一筛选下没有题目</h3><p>本次作答没有符合该条件的题目。</p><button type="button" class="btn primary" data-action="set-review-filter" data-filter="all">查看全部解析</button></div>`;
    return `
      <div class="review-screen">
        <div class="topbar">
          <button type="button" class="icon-btn plain" data-action="back-result" aria-label="返回成绩">${icon('arrowLeft')}</button>
          <div class="topbar-title">答案解析</div>
          <span class="score-pill">${r.pct}% · ${r.correct}/${r.total}</span>
        </div>
        ${filterHtml}
        ${items.length ? `<div class="review-list">${items.join('')}</div>` : empty}
      </div>`;
  }

  // ---------- wrong book & favorites ----------
  function emptyState(iconName, title, text, btnLabel, action) {
    return `<div class="empty">
      <div class="empty-art">${icon(iconName)}</div>
      <h3>${title}</h3><p>${text}</p>
      <button type="button" class="btn primary" data-action="${action}">${btnLabel}</button>
    </div>`;
  }
  function renderWrongBook() {
    const items = BANK.filter(q => state.wrong[q.id]).sort((a, b) => (state.wrong[b.id].updatedAt || 0) - (state.wrong[a.id].updatedAt || 0));
    const head = `<header class="list-head"><span class="eyebrow">WRONG BOOK</span><h1>错题本</h1><p>答对即自动移出 · 当前 ${items.length} 题 · 优先复习最近做错的题</p></header>`;
    if (!items.length) {
      return `<div class="wrong-screen">${head}${emptyState('check', '错题本还是空的', '做错的题会自动收进这里；之后在任意模式答对，它就会自动移出。', '去做几道题', 'go-home')}</div>`;
    }
    const cards = items.map(q => {
      const w = state.wrong[q.id];
      const userAns = w.lastChoice === undefined ? null : w.lastChoice;
      const fav = state.favorites.indexOf(q.id) >= 0;
      const actions = `<button type="button" class="mini-link ${fav ? 'star-on' : ''}" data-action="toggle-fav" data-id="${esc(q.id)}">${fav ? '已收藏' : '收藏'}</button><button type="button" class="mini-link danger" data-action="remove-wrong" data-id="${esc(q.id)}">移出错题本</button>`;
      return reviewItemHtml(q, userAns, false, actions);
    }).join('');
    return `<div class="wrong-screen">
      ${head}
      <div class="list-cta"><button type="button" class="btn blue full" data-action="start-wrong">${icon('retry')} 开始重练（${items.length} 题）</button></div>
      <div class="review-list">${cards}</div>
    </div>`;
  }
  function renderFavorites() {
    const items = BANK.filter(q => state.favorites.indexOf(q.id) >= 0);
    const head = `<header class="list-head"><span class="eyebrow">FAVORITES</span><h1>收藏夹</h1><p>答题时点亮星标，重点题会集中在这里 · 当前 ${items.length} 题</p></header>`;
    if (!items.length) {
      return `<div class="fav-screen">${head}${emptyState('star', '还没有收藏题目', '做题时点右上角或题头的星标，就能把易混、常考的知识点收藏到这里。', '去首页练习', 'go-home')}</div>`;
    }
    const cards = items.map(q => {
      const opts = q.options.map((o, idx) => `<div class="rv-opt ${idx === q.answer ? 'correct' : 'dim'}"><span class="tag">${letter(idx)}</span><span>${esc(o)}</span></div>`).join('');
      return `<details class="review-item">
        <summary>
          <span class="rv-status fav">${icon('star')}</span>
          <span class="rv-summary">
            <span class="rv-q">${esc(q.question)}</span>
            <span class="rv-meta">${lectureChip(q, 'tiny')}<span>${esc(q.topic || '')} · 答案 ${letter(q.answer)}</span></span>
          </span>
          ${icon('chevronDown', 'rv-chevron')}
        </summary>
        <div class="rv-body">
          <div class="rv-options">${opts}</div>
          <p class="rv-exp">${esc(q.explanation)}</p>
          <div class="rv-foot">
            <span class="src-tag">出处 ${esc(q.source)}</span>
            <span class="rv-actions"><button type="button" class="mini-link danger" data-action="toggle-fav" data-id="${esc(q.id)}">取消收藏</button></span>
          </div>
        </div>
      </details>`;
    }).join('');
    return `<div class="fav-screen">
      ${head}
      <div class="list-cta"><button type="button" class="btn blue full" data-action="start-fav">${icon('star')} 练习收藏（${items.length} 题）</button></div>
      <div class="review-list">${cards}</div>
    </div>`;
  }

  // ---------- stats ----------
  function renderStats() {
    const st = getStats();
    const classRows = LECTURES.map(l => {
      const qs = DECK[l.code] || [];
      let seen = 0, att = 0, cor = 0;
      qs.forEach(q => {
        const r = state.records[q.id];
        if (r && r.seen > 0) { seen += 1; att += (r.correct || 0) + (r.wrong || 0); cor += (r.correct || 0); }
      });
      const acc = att ? Math.round(cor / att * 100) : null;
      const p = qs.length ? Math.round(seen / qs.length * 100) : 0;
      return `<div class="lp-row" style="--c:${l.color}">
        <span class="lp-code ${l.code.length > 2 ? 'wide' : ''}">${esc(l.code)}</span>
        <div class="lp-main">
          <div class="lp-top"><span class="lp-name">${esc(l.short)}</span><span class="lp-num">${seen}/${qs.length}${att ? ' · 作答 ' + att : ''}</span></div>
          <div class="mini-track"><i class="mini-fill" style="width:${p}%"></i></div>
        </div>
        <span class="lp-acc ${acc === null ? 'muted' : ''}">${acc === null ? '—' : acc + '%'}</span>
      </div>`;
    }).join('');
    const history = state.mockHistory.length
      ? state.mockHistory.map(h => `<div class="mock-row">
          <div class="mock-left"><b>${esc(formatWhen(h.date))}</b><span>${h.total} 题 · 用时 ${fmtTime(h.duration)}</span></div>
          <div class="mock-right"><b>${h.pct}%</b><span>${h.correct}/${h.total} 正确</span></div>
        </div>`).join('')
      : `<div class="panel-empty">还没有模拟测试记录。完成一次模拟测试后，成绩会保存在这里。</div>`;
    return `
      <div class="stats-screen">
        <header class="list-head"><span class="eyebrow">OVERVIEW</span><h1>学习统计</h1><p>每次作答与模拟测试都会更新本机进度；换设备或清空浏览器数据后不会同步。</p></header>
        <section class="stats-grid">
          <div class="stat-tile"><span>累计作答</span><b>${st.attempts}<em> 次</em></b></div>
          <div class="stat-tile"><span>正确率</span><b>${st.attempts ? st.acc + '%' : '—'}</b></div>
          <div class="stat-tile"><span>已覆盖</span><b>${st.seen}<em>/${st.total}</em></b></div>
        </section>
        <section class="panel">
          <h3 class="panel-title">各讲掌握度 <small>已练 · 正确率</small></h3>
          <div class="lecture-progress">${classRows}</div>
        </section>
        <section class="panel">
          <h3 class="panel-title">模拟测试记录 <small>最近 ${state.mockHistory.length} 次</small></h3>
          <div>${history}</div>
        </section>
        <div class="stats-danger"><button type="button" class="btn danger full small" data-action="open-reset-sheet">${icon('trash')} 清空全部学习数据</button></div>
        <p class="stats-note">进度保存在当前浏览器的 localStorage 中，不会上传到任何服务器。</p>
      </div>`;
  }

  // ---------- sheets ----------
  function openSheet(html) {
    sheetRoot.innerHTML = `<div class="sheet-overlay"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`;
    document.body.classList.add('sheet-open');
  }
  function closeSheet() {
    sheetRoot.innerHTML = '';
    document.body.classList.remove('sheet-open');
  }
  function openMockSheet() {
    openSheet(`
      <div class="sheet-handle"></div>
      <h2>模拟测试</h2>
      <p class="sheet-sub">从全部 ${TOTAL} 题中随机抽题，答题过程中不显示答案；交卷后统一批改、查看解析，并计入模拟测试记录。</p>
      <button type="button" class="sheet-option" data-action="start-mock" data-count="10"><span class="so-num">10</span><span class="so-main"><strong>10 题小测</strong><span>约 5 分钟 · 快速检验</span></span>${icon('arrowRight', 'so-arrow')}</button>
      <button type="button" class="sheet-option" data-action="start-mock" data-count="20"><span class="so-num">20</span><span class="so-main"><strong>20 题模拟</strong><span>约 10 分钟 · 覆盖更全面</span></span>${icon('arrowRight', 'so-arrow')}</button>
      <button type="button" class="sheet-option" data-action="start-mock" data-count="30"><span class="so-num">30</span><span class="so-main"><strong>30 题冲刺</strong><span>约 15 分钟 · 考前完整演练</span></span>${icon('arrowRight', 'so-arrow')}</button>
      <div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">取消</button></div>`);
  }
  function openAnswerSheet() {
    if (!session) return;
    const n = session.questions.length;
    const ansCount = session.selected.filter(x => x !== null && x !== undefined).length;
    const grid = session.questions.map((q, i) => {
      const done = session.selected[i] !== null && session.selected[i] !== undefined;
      return `<button type="button" class="ans-cell ${done ? 'done' : ''} ${i === session.index ? 'current' : ''}" data-action="jump-question" data-index="${i}">${i + 1}</button>`;
    }).join('');
    openSheet(`
      <div class="sheet-handle"></div>
      <h2>答题卡</h2>
      <p class="sheet-sub">已答 ${ansCount} 题 · 未答 ${n - ansCount} 题 · 点击题号跳转</p>
      <div class="legend"><span><i class="done"></i>已答</span><span><i></i>未答</span><span><i class="current"></i>当前题</span></div>
      <div class="answer-grid">${grid}</div>
      <div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">继续答题</button><button type="button" class="btn primary" data-action="open-submit-confirm">交卷</button></div>`);
  }
  function openSubmitConfirm() {
    if (!session || !session.exam) return;
    const n = session.questions.length;
    const answered = session.selected.filter(x => x !== null && x !== undefined).length;
    const unans = n - answered;
    openSheet(`
      <div class="sheet-handle"></div>
      <h2>确认交卷？</h2>
      <p class="sheet-sub">${unans > 0 ? `还有 ${unans} 题未作答，未答题会按错误计入错题本。` : '所有题目都已作答，交卷后立即批改并计入模拟测试记录。'}</p>
      <div class="confirm-box"><div class="confirm-cell"><b>${answered}</b><span>已答</span></div><div class="confirm-cell"><b>${unans}</b><span>未答</span></div><div class="confirm-cell"><b>${n}</b><span>总题数</span></div></div>
      <div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">继续检查</button><button type="button" class="btn primary" data-action="confirm-submit">确认交卷</button></div>`);
  }
  function openExitSheet() {
    openSheet(`
      <div class="sheet-handle"></div>
      <h2>退出本次${session && session.exam ? '模拟测试' : '练习'}？</h2>
      <p class="sheet-sub">退出后本次未完成的题目不会保存；已经提交的单题作答仍保留在统计与错题本中。模拟测试中途退出不会计入成绩记录。</p>
      <div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">继续答题</button><button type="button" class="btn danger-solid" data-action="confirm-exit">退出</button></div>`);
  }
  function openResetSheet() {
    openSheet(`
      <div class="sheet-handle"></div>
      <h2>清空全部学习数据？</h2>
      <p class="sheet-sub">将删除所有作答记录、错题本、收藏和模拟测试历史，操作无法恢复。</p>
      <div class="sheet-actions"><button type="button" class="btn ghost" data-action="close-sheet">取消</button><button type="button" class="btn danger-solid" data-action="confirm-reset">确认清空</button></div>`);
  }
  function resetAllData() {
    state = defaultState();
    saveState();
    closeSheet();
    session = null;
    lastResult = null;
    showToast('学习数据已清空');
    go('home');
  }

  // ---------- event handling ----------
  function handleAction(actionEl) {
    const action = actionEl.dataset.action;
    switch (action) {
      case 'nav': {
        const tab = actionEl.dataset.tab;
        if (tab === 'home') goHome();
        else { closeSheet(); screen = tab; paint(); }
        break;
      }
      case 'start-random': startRandom(); break;
      case 'open-mock-sheet': openMockSheet(); break;
      case 'start-mock': startMock(actionEl.dataset.count); break;
      case 'start-lecture': startLecture(actionEl.dataset.lecture); break;
      case 'start-wrong': startWrong(); break;
      case 'start-fav': startFav(); break;
      case 'select-option': selectOption(Number(actionEl.dataset.index)); break;
      case 'submit-answer': submitPracticeAnswer(); break;
      case 'next-question': nextQuestion(); break;
      case 'prev-question': prevQuestion(); break;
      case 'exit-quiz': {
        if (!session) { goHome(); break; }
        const hasProgress = session.selected.some(x => x !== null && x !== undefined) || session.finalAnswers.some(x => x !== null && x !== undefined);
        if (!hasProgress) goHome(); else openExitSheet();
        break;
      }
      case 'open-answer-sheet': openAnswerSheet(); break;
      case 'jump-question': {
        const idx = Number(actionEl.dataset.index);
        if (session && idx >= 0 && idx < session.questions.length) {
          closeSheet();
          session.index = idx;
          paint({ top: true, animate: false });
        }
        break;
      }
      case 'open-submit-confirm': openSubmitConfirm(); break;
      case 'confirm-submit': submitMock(); break;
      case 'close-sheet': closeSheet(); break;
      case 'open-reset-sheet': openResetSheet(); break;
      case 'confirm-reset': resetAllData(); break;
      case 'confirm-exit': goHome(); break;
      case 'toggle-fav': {
        const id = actionEl.dataset.id;
        if (!Q_MAP[id]) break;
        const added = toggleFavorite(id);
        showToast(added ? '已加入收藏夹' : '已取消收藏');
        if (screen === 'quiz') paint({ top: false, animate: false });
        else if (screen === 'fav' || screen === 'wrong') paint({ top: false, animate: false });
        break;
      }
      case 'remove-wrong': {
        const id = actionEl.dataset.id;
        if (state.wrong[id]) {
          delete state.wrong[id];
          saveState();
          showToast('已移出错题本');
          paint({ top: false, animate: false });
        }
        break;
      }
      case 'set-review-filter':
        reviewFilter = actionEl.dataset.filter || 'all';
        paint({ top: true, animate: false });
        break;
      case 'start-retry': startRetry(); break;
      case 'view-review':
        reviewFilter = 'all';
        screen = 'review';
        paint();
        break;
      case 'back-result':
        screen = 'result';
        paint();
        break;
      case 'go-home': goHome(); break;
      default: break;
    }
  }

  document.addEventListener('click', function (e) {
    const target = e.target;
    if (target && target.classList && target.classList.contains('sheet-overlay')) {
      closeSheet();
      return;
    }
    const el = target && target.closest ? target.closest('[data-action]') : null;
    if (!el) return;
    handleAction(el);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (sheetRoot.firstChild) { closeSheet(); e.preventDefault(); }
      return;
    }
    if (screen !== 'quiz' || !session || sheetRoot.firstChild) return;
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName || '')) return;
    const k = e.key.toLowerCase();
    if (/^[1-4]$/.test(k) || /^[a-d]$/.test(k)) {
      const idx = /^[1-4]$/.test(k) ? Number(k) - 1 : k.charCodeAt(0) - 97;
      selectOption(idx);
      e.preventDefault();
    } else if (e.key === 'Enter') {
      if (!session.exam) {
        if (session.locked[session.index]) nextQuestion();
        else if (session.selected[session.index] !== null && session.selected[session.index] !== undefined) submitPracticeAnswer();
        e.preventDefault();
      } else if (session.index < session.questions.length - 1) {
        nextQuestion();
        e.preventDefault();
      }
    } else if (e.key === 'ArrowLeft') {
      prevQuestion();
      e.preventDefault();
    } else if (e.key === 'ArrowRight') {
      nextQuestion();
      e.preventDefault();
    }
  });

  // ---------- init ----------
  function init() {
    if (!TOTAL) {
      screenEl.innerHTML = '<div class="empty"><div class="empty-art">!</div><h3>题库加载失败</h3><p>请确认 questions.js 与本页面在同一目录，然后刷新重试。</p></div>';
      return;
    }
    initTabbar();
    updateTabbar();
    paint();
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      window.addEventListener('load', function () {
        let controlled = !!navigator.serviceWorker.controller;
        let reloading = false;
        navigator.serviceWorker.addEventListener('controllerchange', function () {
          if (!controlled) { controlled = true; return; }
          if (reloading) return;
          if (screen === 'quiz' && session) return;
          reloading = true;
          window.location.reload();
        });
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
          .then(function (reg) { return reg.update(); })
          .catch(function () {});
      });
    }
  }
  init();
})();
