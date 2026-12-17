(() => {
  'use strict';

  const DATA = window.QUADTRACK_DATA;
  const STORAGE_KEY = 'quadtrack_state_v2_dec20';

  // --- Utilities ---
  function getTodayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseISO(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function daysBetween(fromISO, toISO) {
    const a = parseISO(fromISO);
    const b = parseISO(toISO);
    return Math.round((b - a) / (1000 * 60 * 60 * 24));
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Build unified timeline: 56 GATE days (20 Dec 2026 - 13 Feb 2027) + 15 Post-GATE SV/UVM days (14 Feb - 28 Feb 2027)
  const ALL_DAYS = [
    ...DATA.gateDays.map((d) => ({ ...d, kind: 'gate' })),
    ...DATA.postGateDays.map((d, idx) => ({
      dayNum: 57 + idx,
      label: d.label,
      date: d.date,
      displayDate: d.displayDate,
      dayType: 'Post-GATE Sprint',
      phase: 'Post-GATE SVUVM',
      subject: d.subject,
      targetHours: 4,
      morning: d.tasks.slice(0, 1),
      evening: d.tasks.slice(1),
      night: [],
      kind: 'svuvm'
    }))
  ];

  const DAY_BY_DATE = Object.fromEntries(ALL_DAYS.map((d) => [d.date, d]));

  function clampToTimeline(iso) {
    if (DAY_BY_DATE[iso]) return iso;
    if (iso < ALL_DAYS[0].date) return ALL_DAYS[0].date;
    return ALL_DAYS[ALL_DAYS.length - 1].date;
  }

  // --- Default State ---
  function createDefaultState() {
    const gateSyllabusState = {};
    DATA.gateSyllabus.forEach((sec) => {
      gateSyllabusState[sec.id] = {
        pyqs: 0,
        passes: [false, false, false],
        topics: {}
      };
    });

    const iitmdsState = {};
    DATA.iitmdsSubjects.forEach((sub) => {
      iitmdsState[sub.id] = { units: {}, pyqs: 0 };
    });

    return {
      theme: 'dark',
      wideMode: false,
      activeTab: 'today',
      selectedDate: clampToTimeline(getTodayISO()),
      todayFilter: 'all',
      planPhaseFilter: 'all',
      planSearch: '',
      activeGoalSubtab: 'gate',
      activeMocksSubtab: 'mocks',
      mistakeFilter: 'all',
      mvdMode: false,
      completedTasks: {},
      skippedTasks: {},
      customTasks: {},
      gateSyllabusState,
      oppeChecked: {},
      iitmdsState,
      svuvmCourses: JSON.parse(JSON.stringify(DATA.defaultSvuvmCourses)),
      mockScores: {},
      mistakes: [],
      focusSessions: [],
      streakDates: [getTodayISO()]
    };
  }

  function loadState() {
    const def = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      const hasOldPlaceholder =
        Array.isArray(parsed.svuvmCourses) &&
        parsed.svuvmCourses.some((c) => typeof c.title === 'string' && c.title.includes('(Tap to Rename)'));

      return {
        ...def,
        ...parsed,
        gateSyllabusState: { ...def.gateSyllabusState, ...(parsed.gateSyllabusState || {}) },
        iitmdsState: { ...def.iitmdsState, ...(parsed.iitmdsState || {}) },
        svuvmCourses:
          !hasOldPlaceholder && Array.isArray(parsed.svuvmCourses) && parsed.svuvmCourses.length
            ? parsed.svuvmCourses
            : def.svuvmCourses
      };
    } catch {
      return def;
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Storage full — export backup in Focus tab');
    }
  }

  function recordActivityToday() {
    const today = getTodayISO();
    if (!state.streakDates.includes(today)) {
      state.streakDates.push(today);
      state.streakDates.sort();
    }
  }

  function computeStreak() {
    if (!state.streakDates.length) return 0;
    const set = new Set(state.streakDates);
    let cursor = getTodayISO();
    let count = 0;
    while (set.has(cursor)) {
      count++;
      const d = parseISO(cursor);
      d.setDate(d.getDate() - 1);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      cursor = `${y}-${m}-${day}`;
    }
    return Math.max(count, 1);
  }

  // --- Task Generation for Any Date ---
  function getTasksForDate(iso) {
    const dayObj = DAY_BY_DATE[iso];
    const tasks = [];
    if (dayObj) {
      const mainGoal = dayObj.kind === 'svuvm' ? 'svuvm' : 'gate';
      dayObj.morning.forEach((text, i) => {
        const id = `${iso}:morning:${i}`;
        tasks.push({ id, goal: mainGoal, slot: 'morning', text, done: !!state.completedTasks[id], custom: false });
      });
      dayObj.evening.forEach((text, i) => {
        const id = `${iso}:evening:${i}`;
        tasks.push({ id, goal: mainGoal, slot: 'evening', text, done: !!state.completedTasks[id], custom: false });
      });
      dayObj.night.forEach((text, i) => {
        const id = `${iso}:night:${i}`;
        tasks.push({ id, goal: mainGoal, slot: 'night', text, done: !!state.completedTasks[id], custom: false });
      });
    }

    const parallel = DATA.dailyParallelTasks[iso] || [];
    parallel.forEach((item, i) => {
      const id = `${iso}:parallel:${i}`;
      tasks.push({
        id,
        goal: item.goal,
        slot: 'parallel',
        text: item.text,
        done: !!state.completedTasks[id],
        custom: false
      });
    });

    const customs = state.customTasks[iso] || [];
    customs.forEach((c) => {
      tasks.push({
        id: c.id,
        goal: c.goal,
        slot: c.slot || 'parallel',
        text: c.text,
        done: !!c.done,
        custom: true
      });
    });

    const skipped = state.skippedTasks || {};
    return tasks.filter((t) => !skipped[t.id]);
  }

  function skipTask(iso, taskId, isCustom) {
    if (isCustom) {
      if (state.customTasks[iso]) {
        state.customTasks[iso] = state.customTasks[iso].filter((t) => t.id !== taskId);
      }
    } else {
      if (!state.skippedTasks) state.skippedTasks = {};
      state.skippedTasks[taskId] = true;
    }
  }

  function isEssentialForMVD(task, iso) {
    // Non-negotiables by urgency window:
    // Before 04 Jan: JAVA OPPE + GATE PYQ/Evening (or Mock)
    // 04 Jan - 10 Jan: IITM DS Finals + GATE PYQ/Evening
    // 11 Jan - 13 Feb: GATE PYQ/Evening + Math/GA (Night)
    // 14 Feb+: SV/UVM primary block
    if (iso <= '2027-01-03') {
      return task.goal === 'oppe' || (task.goal === 'gate' && (task.slot === 'evening' || /MOCK/i.test(task.text)));
    }
    if (iso <= '2027-01-10') {
      return task.goal === 'iitmds' || (task.goal === 'gate' && (task.slot === 'evening' || /MOCK/i.test(task.text)));
    }
    if (iso <= '2027-02-13') {
      return task.goal === 'gate' && (task.slot === 'evening' || task.slot === 'night' || /MOCK|OFFICIAL/i.test(task.text));
    }
    return task.slot === 'morning';
  }

  function pushUnfinishedTasks(fromISO, toISO) {
    const pending = getTasksForDate(fromISO).filter((t) => !t.done);
    if (!pending.length) {
      showToast('No unfinished tasks to move!');
      return 0;
    }
    if (!state.customTasks[toISO]) state.customTasks[toISO] = [];
    pending.forEach((t) => {
      const cleanText = t.text.replace(/^\[Moved\]\s*/i, '');
      state.customTasks[toISO].push({
        id: `moved-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        goal: t.goal,
        slot: t.slot,
        text: `[Moved] ${cleanText}`,
        done: false
      });
      skipTask(fromISO, t.id, t.custom);
    });
    saveState();
    return pending.length;
  }

  function findNextCatchupDate(fromISO) {
    const idx = ALL_DAYS.findIndex((d) => d.date === fromISO);
    for (let i = idx + 1; i < ALL_DAYS.length; i++) {
      const d = ALL_DAYS[i];
      if (d.dayType.includes('Weekend') || /Weak Area Patching/i.test(d.subject)) {
        return d.date;
      }
    }
    return idx >= 0 && idx + 1 < ALL_DAYS.length ? ALL_DAYS[idx + 1].date : fromISO;
  }

  function toggleTask(iso, taskId, isCustom) {
    if (isCustom) {
      const list = state.customTasks[iso] || [];
      const item = list.find((t) => t.id === taskId);
      if (item) {
        item.done = !item.done;
        if (item.done) recordActivityToday();
      }
    } else {
      state.completedTasks[taskId] = !state.completedTasks[taskId];
      if (state.completedTasks[taskId]) recordActivityToday();
    }
    saveState();
    renderAll();
  }

  function deleteCustomTask(iso, taskId) {
    if (!state.customTasks[iso]) return;
    state.customTasks[iso] = state.customTasks[iso].filter((t) => t.id !== taskId);
    saveState();
    showToast('Task removed');
    renderAll();
  }

  function addCustomTask(iso, goal, slot, text) {
    if (!text.trim()) return;
    if (!state.customTasks[iso]) state.customTasks[iso] = [];
    state.customTasks[iso].push({
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      goal,
      slot,
      text: text.trim(),
      done: false
    });
    saveState();
    showToast('Micro-task added');
    renderAll();
  }

  // --- Overall Goal Progress Metrics ---
  function getGoalProgress(goalId) {
    if (goalId === 'gate') {
      let total = 0;
      let done = 0;
      DATA.gateSyllabus.forEach((sec) => {
        const st = state.gateSyllabusState[sec.id] || { topics: {}, passes: [false, false, false] };
        total += sec.topics.length + 3;
        sec.topics.forEach((_, idx) => { if (st.topics && st.topics[idx]) done++; });
        (st.passes || []).forEach((p) => { if (p) done++; });
      });
      // Also factor in GATE daily plan tasks
      let dayTotal = 0;
      let dayDone = 0;
      DATA.gateDays.forEach((d) => {
        ['morning', 'evening', 'night'].forEach((slot) => {
          d[slot].forEach((_, i) => {
            dayTotal++;
            if (state.completedTasks[`${d.date}:${slot}:${i}`]) dayDone++;
          });
        });
      });
      const pct = Math.round(((done / Math.max(total, 1)) * 0.5 + (dayDone / Math.max(dayTotal, 1)) * 0.5) * 100);
      return { pct, detail: `${dayDone}/${dayTotal} plan tasks` };
    }

    if (goalId === 'oppe') {
      let total = 0;
      let done = 0;
      DATA.javaOppeChecklist.forEach((grp) => {
        grp.items.forEach((_, i) => {
          total++;
          if (state.oppeChecked[`${grp.id}:${i}`]) done++;
        });
      });
      return { pct: Math.round((done / Math.max(total, 1)) * 100), detail: `${done}/${total} drills` };
    }

    if (goalId === 'iitmds') {
      let total = 0;
      let done = 0;
      DATA.iitmdsSubjects.forEach((sub) => {
        const st = state.iitmdsState[sub.id] || { units: {} };
        sub.units.forEach((_, i) => {
          total++;
          if (st.units && st.units[i]) done++;
        });
      });
      return { pct: Math.round((done / Math.max(total, 1)) * 100), detail: `${done}/${total} units` };
    }

    if (goalId === 'svuvm') {
      let total = 0;
      let done = 0;
      state.svuvmCourses.forEach((c) => {
        c.modules.forEach((m) => {
          total++;
          if (m.done) done++;
        });
      });
      return { pct: Math.round((done / Math.max(total, 1)) * 100), detail: `${done}/${total} modules` };
    }

    return { pct: 0, detail: '' };
  }

  // --- Backlog Detection (Unfinished items before Today) ---
  function getBacklogTasks() {
    const today = getTodayISO();
    const pending = [];
    ALL_DAYS.forEach((d) => {
      if (d.date < today) {
        const list = getTasksForDate(d.date).filter((t) => !t.done);
        list.forEach((t) => pending.push({ ...t, sourceDate: d.date, sourceLabel: d.label }));
      }
    });
    return pending;
  }

  // --- Focus Timer Engine ---
  const timer = {
    totalSeconds: 45 * 60,
    remainingSeconds: 45 * 60,
    running: false,
    intervalId: null,
    modeLabel: 'GATE PYQ Sprint (45m)',
    activeTaskText: '',
    activeGoal: 'gate'
  };

  function formatTimer(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.42);
      });
    } catch {
      // AudioContext optional
    }
  }

  function startTimer() {
    if (timer.running) return;
    if (timer.remainingSeconds <= 0) timer.remainingSeconds = timer.totalSeconds;
    timer.running = true;
    timer.intervalId = setInterval(() => {
      timer.remainingSeconds--;
      updateTimerDOM();
      if (timer.remainingSeconds <= 0) {
        pauseTimer();
        playChime();
        const mins = Math.round(timer.totalSeconds / 60);
        logFocusSession(mins, timer.activeTaskText || timer.modeLabel, timer.activeGoal);
        showToast(`Focus complete! +${mins} mins logged`);
      }
    }, 1000);
    renderFocusTab();
  }

  function pauseTimer() {
    timer.running = false;
    if (timer.intervalId) {
      clearInterval(timer.intervalId);
      timer.intervalId = null;
    }
    renderFocusTab();
  }

  function resetTimer() {
    pauseTimer();
    timer.remainingSeconds = timer.totalSeconds;
    renderFocusTab();
  }

  function setTimerPreset(minutes, label, goal = 'gate') {
    pauseTimer();
    timer.totalSeconds = minutes * 60;
    timer.remainingSeconds = minutes * 60;
    timer.modeLabel = label;
    timer.activeGoal = goal;
    renderFocusTab();
  }

  function launchTaskInFocus(text, goal) {
    pauseTimer();
    timer.activeTaskText = text;
    timer.activeGoal = goal;
    const mins = goal === 'oppe' ? 45 : goal === 'gate' ? 45 : 30;
    timer.totalSeconds = mins * 60;
    timer.remainingSeconds = mins * 60;
    timer.modeLabel = `${goalLabel(goal)} Focus (${mins}m)`;
    switchTab('focus');
    showToast('Task loaded in Focus Timer');
  }

  function logFocusSession(minutes, label, goal) {
    if (minutes <= 0) return;
    state.focusSessions.unshift({
      id: Date.now(),
      date: getTodayISO(),
      minutes,
      label,
      goal
    });
    if (state.focusSessions.length > 60) state.focusSessions.length = 60;
    recordActivityToday();
    saveState();
    renderFocusTab();
    updateHeader();
  }

  function updateTimerDOM() {
    const timeEl = document.getElementById('liveTimerDisplay');
    const ringEl = document.getElementById('liveTimerRing');
    if (timeEl) timeEl.textContent = formatTimer(timer.remainingSeconds);
    if (ringEl) {
      const r = 92;
      const circ = 2 * Math.PI * r;
      const frac = timer.totalSeconds > 0 ? timer.remainingSeconds / timer.totalSeconds : 0;
      ringEl.style.strokeDashoffset = String(circ * (1 - frac));
    }
  }

  function goalLabel(id) {
    const map = { gate: 'GATE EC', oppe: 'JAVA OPPE', iitmds: 'IITM DS', svuvm: 'SV / UVM' };
    return map[id] || id;
  }

  // --- Toast & Sheet Helpers ---
  let toastTimeout = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function openSheet(title, html) {
    document.getElementById('sheetTitle').textContent = title;
    document.getElementById('sheetBody').innerHTML = html;
    document.getElementById('sheetBackdrop').classList.remove('hidden');
  }

  function closeSheet() {
    document.getElementById('sheetBackdrop').classList.add('hidden');
  }

  // --- Header & Theme ---
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#0b1020' : '#ffffff');
    const shell = document.getElementById('appShell');
    if (shell) shell.classList.toggle('wide-mode', !!state.wideMode);
  }

  function updateHeader() {
    const today = getTodayISO();
    const todayObj = DAY_BY_DATE[today];
    const sub = document.getElementById('headerDateSub');
    if (sub) {
      sub.textContent = todayObj ? `${todayObj.label} • ${todayObj.displayDate}` : today;
    }
    const sc = document.getElementById('streakCount');
    if (sc) sc.textContent = String(computeStreak());
  }

  // --- TAB 1: TODAY RENDER ---
  function renderTodayTab() {
    const root = document.getElementById('view-today');
    const todayISO = getTodayISO();
    const selISO = state.selectedDate;
    const dayObj = DAY_BY_DATE[selISO] || ALL_DAYS[0];
    const dayIdx = ALL_DAYS.findIndex((d) => d.date === selISO);

    // 1. 4-Goal Countdown Strip
    const countdownHtml = DATA.goals.map((g) => {
      const rem = daysBetween(todayISO, g.deadline);
      const prog = getGoalProgress(g.id);
      const remText = rem > 0 ? `${rem}d left` : rem === 0 ? 'TODAY!' : 'Done';
      return `
        <div class="goal-pill-card" data-jump-goal="${g.id}" style="--accent:${g.color};--accent-soft:${g.colorSoft}">
          <div class="goal-pill-top">
            <span class="goal-pill-name">${escapeHtml(g.shortName)}</span>
            <span class="goal-days-badge">${remText}</span>
          </div>
          <div class="goal-pill-meta">
            <span>${escapeHtml(g.displayDate)}</span>
            <strong>${prog.pct}%</strong>
          </div>
          <div class="mini-progress"><span style="width:${prog.pct}%"></span></div>
        </div>
      `;
    }).join('');

    // 2. Alerts (Pre-Kickoff Banner, Exam Milestone Day, or Backlog alert)
    let alertsHtml = '';
    const dateConflict = DATA.conflicts.find((c) => c.date === selISO);
    if (todayISO < ALL_DAYS[0].date && selISO === ALL_DAYS[0].date) {
      const daysUntilStart = daysBetween(todayISO, ALL_DAYS[0].date);
      alertsHtml += `
        <div class="alert-card">
          <div class="alert-icon">🚀</div>
          <div>
            <div class="alert-title">Fresh Kickoff: Starts Sunday 20-Dec-2026 (in ${daysUntilStart}d)</div>
            <div class="alert-text">Zero backlog! Preview Day 1 below, set up your notes/formula sheets, and hit the ground running Sunday morning.</div>
          </div>
        </div>
      `;
    } else if (dateConflict) {
      alertsHtml += `
        <div class="alert-card">
          <div class="alert-icon">🎯</div>
          <div>
            <div class="alert-title">${escapeHtml(dateConflict.title)}</div>
            <div class="alert-text">${escapeHtml(dateConflict.suggestion)}</div>
          </div>
        </div>
      `;
    } else if (selISO === todayISO) {
      const backlog = getBacklogTasks();
      if (backlog.length > 0) {
        alertsHtml += `
          <div class="alert-card">
            <div class="alert-icon">📌</div>
            <div style="flex:1">
              <div class="alert-title">${backlog.length} Pending Catch-Up Item${backlog.length > 1 ? 's' : ''} from Earlier Days</div>
              <div class="alert-text">Review missed items or roll key tasks into today so nothing slips.</div>
              <div style="margin-top:7px;display:flex;gap:6px">
                <button class="btn sm" id="btnViewBacklog">Review Backlog</button>
                <button class="btn sm" id="btnViewConflicts">Exam Overlaps (2)</button>
              </div>
            </div>
          </div>
        `;
      }
    }

    // 3. Date Navigator
    const isToday = selISO === todayISO;
    const prevDisabled = dayIdx <= 0 ? 'disabled style="opacity:0.35;pointer-events:none"' : '';
    const nextDisabled = dayIdx >= ALL_DAYS.length - 1 ? 'disabled style="opacity:0.35;pointer-events:none"' : '';

    // 4. Tasks & Completion Ring
    const allTasks = getTasksForDate(selISO);
    const doneCount = allTasks.filter((t) => t.done).length;
    const totalCount = allTasks.length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
    const r = 30;
    const circ = 2 * Math.PI * r;
    const dashOffset = circ * (1 - pct / 100);

    let filteredTasks = state.todayFilter === 'all'
      ? allTasks
      : allTasks.filter((t) => t.goal === state.todayFilter);

    if (state.mvdMode) {
      filteredTasks = filteredTasks.filter((t) => isEssentialForMVD(t, selISO));
    }

    const isWeekend = dayObj.dayType.includes('Weekend');
    const slotConfigs = dayObj.kind === 'svuvm'
      ? [
          { key: 'morning', title: '🎯 Primary SVUVM Block', time: 'Morning / Core' },
          { key: 'evening', title: '📝 Assignments & Verification', time: 'Afternoon / Evening' },
          { key: 'parallel', title: '⚡ Custom / Extra Micro-Tasks', time: 'Anytime' }
        ]
      : [
          { key: 'morning', title: '🌅 Morning Slot', time: isWeekend ? '9:00 AM – 12:30 PM' : '6:00 AM – 8:00 AM (2h)' },
          { key: 'parallel', title: '⚡ OPPE • IITM DS • SVUVM Micro-Slots', time: isWeekend ? 'Flexible / Breaks' : 'College Breaks / Commute' },
          { key: 'evening', title: '🌇 Evening Slot (PYQs / Mock Analysis)', time: isWeekend ? '2:00 PM – 5:30 PM' : '6:30 PM – 9:30 PM (3h)' },
          { key: 'night', title: '🌙 Night Slot (Math / GA / Tests)', time: isWeekend ? '7:00 PM – 9:30 PM' : '10:00 PM – 11:15 PM (1.25h)' }
        ];

    const slotsHtml = slotConfigs.map((sc) => {
      const list = filteredTasks.filter((t) => t.slot === sc.key);
      if (!list.length) return '';
      return `
        <div class="slot-group">
          <div class="slot-header">
            <span class="slot-title">${sc.title}</span>
            <span class="slot-time">${sc.time}</span>
          </div>
          <div class="task-list">
            ${list.map((t) => `
              <div class="task-item ${t.done ? 'done' : ''}">
                <button class="check-btn" data-toggle-task="${escapeHtml(t.id)}" data-custom="${t.custom ? '1' : '0'}" aria-label="Toggle task">
                  ${t.done ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
                </button>
                <div class="task-body">
                  <div class="task-text">${escapeHtml(t.text)}</div>
                  <div class="task-tags">
                    <span class="badge ${t.goal}">${goalLabel(t.goal)}</span>
                    ${t.custom ? '<span class="badge">Custom</span>' : ''}
                  </div>
                </div>
                <div class="task-actions">
                  <button class="mini-action-btn" data-focus-task="${escapeHtml(t.text)}" data-focus-goal="${t.goal}" title="Start Focus Timer">▶</button>
                  ${t.custom ? `<button class="mini-action-btn danger" data-del-task="${escapeHtml(t.id)}" title="Delete">✕</button>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    root.innerHTML = `
      <div class="countdown-grid">${countdownHtml}</div>
      ${alertsHtml}
      <div class="date-switcher">
        <button class="icon-btn" id="btnPrevDay" ${prevDisabled} aria-label="Previous day">‹</button>
        <div class="date-center">
          <div class="date-label-main">
            <span>${escapeHtml(dayObj.label)}</span>
            ${isToday ? '<span class="today-pill">Today</span>' : `<button class="btn sm" id="btnJumpToday" style="padding:2px 7px;font-size:10px">Go Today</button>`}
          </div>
          <div class="date-label-sub">${escapeHtml(dayObj.displayDate)} • ${escapeHtml(dayObj.phase)}</div>
        </div>
        <button class="icon-btn" id="btnNextDay" ${nextDisabled} aria-label="Next day">›</button>
      </div>

      <div class="card">
        <div class="hero-stats">
          <div class="ring-wrap">
            <svg viewBox="0 0 74 74">
              <circle class="ring-bg" cx="37" cy="37" r="${r}" />
              <circle class="ring-fg" cx="37" cy="37" r="${r}" stroke-dasharray="${circ}" stroke-dashoffset="${dashOffset}" />
            </svg>
            <div class="ring-text">${pct}%<small>${doneCount}/${totalCount}</small></div>
          </div>
          <div class="hero-info">
            <div class="hero-subject">${escapeHtml(dayObj.subject)}</div>
            <div class="card-sub">${escapeHtml(dayObj.dayType)} • Target: ${dayObj.targetHours} hrs</div>
            <div class="hero-meta-row">
              <span class="badge gate">${escapeHtml(dayObj.phase)}</span>
              <button class="btn sm" id="btnAddTodayTask">+ Add Task</button>
              <button class="btn sm ${state.mvdMode ? 'primary' : ''}" id="btnRescueDay">🛟 ${state.mvdMode ? 'MVD ON' : 'Behind?'}</button>
            </div>
          </div>
        </div>
      </div>

      <div class="chip-row" id="todayFilterRow">
        ${[
          ['all', `All (${allTasks.length})`],
          ['gate', 'GATE EC'],
          ['oppe', 'JAVA OPPE'],
          ['iitmds', 'IITM DS'],
          ['svuvm', 'SVUVM']
        ].map(([k, lbl]) => `<button class="chip ${state.todayFilter === k ? 'active' : ''}" data-today-filter="${k}">${lbl}</button>`).join('')}
      </div>

      ${state.mvdMode ? `
        <div class="alert-card" style="margin-bottom:10px">
          <div class="alert-icon">⚡</div>
          <div style="flex:1">
            <div class="alert-title">Minimum Viable Day (MVD) Active</div>
            <div class="alert-text">Showing only today's top non-negotiable tasks (~2–2.5 hrs) so you protect momentum without burnout.</div>
          </div>
          <button class="btn sm" id="btnExitMvd">Show All</button>
        </div>
      ` : ''}

      ${slotsHtml || '<div class="empty-state">No tasks matching this filter on this day.<br/><br/><button class="btn sm primary" id="btnAddEmptyTask">+ Add a task for this day</button></div>'}
    `;

    // Event bindings for Today tab
    root.querySelectorAll('[data-jump-goal]').forEach((el) => {
      el.addEventListener('click', () => {
        state.activeGoalSubtab = el.getAttribute('data-jump-goal');
        switchTab('goals');
      });
    });

    const prevBtn = document.getElementById('btnPrevDay');
    if (prevBtn) prevBtn.addEventListener('click', () => {
      if (dayIdx > 0) {
        state.selectedDate = ALL_DAYS[dayIdx - 1].date;
        saveState();
        renderTodayTab();
      }
    });

    const nextBtn = document.getElementById('btnNextDay');
    if (nextBtn) nextBtn.addEventListener('click', () => {
      if (dayIdx < ALL_DAYS.length - 1) {
        state.selectedDate = ALL_DAYS[dayIdx + 1].date;
        saveState();
        renderTodayTab();
      }
    });

    const jumpToday = document.getElementById('btnJumpToday');
    if (jumpToday) jumpToday.addEventListener('click', () => {
      state.selectedDate = clampToTimeline(getTodayISO());
      saveState();
      renderTodayTab();
    });

    const addToday = document.getElementById('btnAddTodayTask');
    if (addToday) addToday.addEventListener('click', () => openAddTaskSheet(selISO));

    const rescueBtn = document.getElementById('btnRescueDay');
    if (rescueBtn) rescueBtn.addEventListener('click', () => openRescueSheet(selISO));

    const exitMvd = document.getElementById('btnExitMvd');
    if (exitMvd) exitMvd.addEventListener('click', () => {
      state.mvdMode = false;
      saveState();
      renderTodayTab();
    });

    const addEmpty = document.getElementById('btnAddEmptyTask');
    if (addEmpty) addEmpty.addEventListener('click', () => openAddTaskSheet(selISO));

    const backlogBtn = document.getElementById('btnViewBacklog');
    if (backlogBtn) backlogBtn.addEventListener('click', openBacklogSheet);

    const conflictsBtn = document.getElementById('btnViewConflicts');
    if (conflictsBtn) conflictsBtn.addEventListener('click', openConflictsSheet);

    root.querySelectorAll('[data-today-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.todayFilter = btn.getAttribute('data-today-filter');
        saveState();
        renderTodayTab();
      });
    });

    root.querySelectorAll('[data-toggle-task]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleTask(selISO, btn.getAttribute('data-toggle-task'), btn.getAttribute('data-custom') === '1');
      });
    });

    root.querySelectorAll('[data-del-task]').forEach((btn) => {
      btn.addEventListener('click', () => {
        deleteCustomTask(selISO, btn.getAttribute('data-del-task'));
      });
    });

    root.querySelectorAll('[data-focus-task]').forEach((btn) => {
      btn.addEventListener('click', () => {
        launchTaskInFocus(btn.getAttribute('data-focus-task'), btn.getAttribute('data-focus-goal'));
      });
    });
  }

  // --- TAB 2: 60-DAY PLAN + POST-GATE TIMELINE ---
  function renderPlanTab() {
    const root = document.getElementById('view-plan');
    const todayISO = getTodayISO();
    const q = state.planSearch.trim().toLowerCase();

    const filtered = ALL_DAYS.filter((d) => {
      if (state.planPhaseFilter !== 'all' && d.phase !== state.planPhaseFilter) return false;
      if (!q) return true;
      const blob = [d.label, d.displayDate, d.subject, ...d.morning, ...d.evening, ...d.night].join(' ').toLowerCase();
      return blob.includes(q);
    });

    const listHtml = filtered.map((d) => {
      const tasks = getTasksForDate(d.date);
      const done = tasks.filter((t) => t.done).length;
      const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
      const isToday = d.date === todayISO;
      const conflict = DATA.conflicts.find((c) => c.date === d.date);
      const preview = d.morning[0] || d.evening[0] || '';
      return `
        <div class="plan-day-card ${isToday ? 'is-today' : ''} ${conflict ? 'has-conflict' : ''}" data-open-day="${d.date}">
          <div class="plan-day-top">
            <div class="plan-day-title">
              ${escapeHtml(d.label)} — ${escapeHtml(d.subject)}
            </div>
            <span class="badge ${pct === 100 && tasks.length ? 'done' : d.kind === 'svuvm' ? 'svuvm' : 'gate'}">${done}/${tasks.length}</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:6px">
            <span class="badge">${escapeHtml(d.displayDate)}</span>
            <span class="badge">${d.targetHours}h</span>
            ${isToday ? '<span class="today-pill">TODAY</span>' : ''}
            ${conflict ? '<span class="badge oppe">🎯 Exam Day</span>' : ''}
          </div>
          <div class="plan-day-preview">${escapeHtml(preview)}</div>
          <div class="mini-progress" style="margin-top:8px"><span style="width:${pct}%;background:${d.kind === 'svuvm' ? 'var(--svuvm)' : 'var(--gate)'}"></span></div>
        </div>
      `;
    }).join('');

    root.innerHTML = `
      <div class="card" style="padding:12px 14px">
        <div class="card-header" style="margin-bottom:8px">
          <div>
            <div class="card-title">Master Roadmap (Dec 20 – Feb 28)</div>
            <div class="card-sub">55-Day GATE EC + Exam Day + 15-Day SV/UVM Sprint</div>
          </div>
          <button class="btn sm" id="btnPlanBlueprint">Blueprint</button>
        </div>
        <div class="search-wrap" style="margin-bottom:8px">
          <input class="input" id="planSearchInput" type="search" placeholder="Search topic, subject, mock, day..." value="${escapeHtml(state.planSearch)}" />
        </div>
        <div class="chip-row" style="margin-bottom:0">
          ${[
            ['all', `All (${ALL_DAYS.length}d)`],
            ['Phase 1', 'Phase 1'],
            ['Phase 2', 'Phase 2'],
            ['Phase 3', 'Phase 3'],
            ['Post-GATE SVUVM', 'SV/UVM Sprint']
          ].map(([k, lbl]) => `<button class="chip ${state.planPhaseFilter === k ? 'active' : ''}" data-plan-phase="${k}">${lbl}</button>`).join('')}
        </div>
      </div>

      ${listHtml || '<div class="empty-state">No days match your search.</div>'}
    `;

    const bpBtn = document.getElementById('btnPlanBlueprint');
    if (bpBtn) bpBtn.addEventListener('click', openBlueprintSheet);

    const searchInput = document.getElementById('planSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.planSearch = e.target.value;
        renderPlanTab();
        const ref = document.getElementById('planSearchInput');
        if (ref) {
          ref.focus();
          ref.setSelectionRange(ref.value.length, ref.value.length);
        }
      });
    }

    root.querySelectorAll('[data-plan-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.planPhaseFilter = btn.getAttribute('data-plan-phase');
        saveState();
        renderPlanTab();
      });
    });

    root.querySelectorAll('[data-open-day]').forEach((card) => {
      card.addEventListener('click', () => {
        state.selectedDate = card.getAttribute('data-open-day');
        saveState();
        switchTab('today');
      });
    });
  }

  // --- TAB 3: 4 GOALS DEEP-DIVE ---
  function renderGoalsTab() {
    const root = document.getElementById('view-goals');
    const sub = state.activeGoalSubtab;

    const segHtml = `
      <div class="seg-tabs">
        <button class="seg-btn ${sub === 'gate' ? 'active' : ''}" data-gsub="gate">GATE EC</button>
        <button class="seg-btn ${sub === 'oppe' ? 'active' : ''}" data-gsub="oppe">OPPE</button>
        <button class="seg-btn ${sub === 'iitmds' ? 'active' : ''}" data-gsub="iitmds">IITM DS</button>
        <button class="seg-btn ${sub === 'svuvm' ? 'active' : ''}" data-gsub="svuvm">SVUVM</button>
      </div>
    `;

    let bodyHtml = '';
    if (sub === 'gate') bodyHtml = buildGateGoalsHtml();
    else if (sub === 'oppe') bodyHtml = buildOppeGoalsHtml();
    else if (sub === 'iitmds') bodyHtml = buildIitmdsGoalsHtml();
    else bodyHtml = buildSvuvmGoalsHtml();

    root.innerHTML = segHtml + bodyHtml;

    root.querySelectorAll('[data-gsub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeGoalSubtab = btn.getAttribute('data-gsub');
        saveState();
        renderGoalsTab();
      });
    });

    // Bind interactive controls inside Goals tab
    root.querySelectorAll('.acc-head').forEach((head) => {
      head.addEventListener('click', () => {
        head.parentElement.classList.toggle('open');
      });
    });

    // GATE syllabus topic toggle, PYQ stepper, Revision pass toggle
    root.querySelectorAll('[data-gate-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [secId, idx] = btn.getAttribute('data-gate-topic').split(':');
        const st = state.gateSyllabusState[secId];
        if (!st.topics) st.topics = {};
        st.topics[idx] = !st.topics[idx];
        recordActivityToday();
        saveState();
        renderGoalsTab();
      });
    });

    root.querySelectorAll('[data-pyq-delta]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [secId, delta] = btn.getAttribute('data-pyq-delta').split(':');
        const st = state.gateSyllabusState[secId];
        st.pyqs = Math.max(0, (st.pyqs || 0) + Number(delta));
        recordActivityToday();
        saveState();
        renderGoalsTab();
      });
    });

    root.querySelectorAll('[data-pass-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [secId, pIdx] = btn.getAttribute('data-pass-toggle').split(':');
        const st = state.gateSyllabusState[secId];
        if (!st.passes) st.passes = [false, false, false];
        st.passes[Number(pIdx)] = !st.passes[Number(pIdx)];
        recordActivityToday();
        saveState();
        renderGoalsTab();
      });
    });

    // JAVA OPPE checklist
    root.querySelectorAll('[data-oppe-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-oppe-item');
        state.oppeChecked[key] = !state.oppeChecked[key];
        recordActivityToday();
        saveState();
        renderGoalsTab();
      });
    });

    const oppeTimerBtn = document.getElementById('btnStartOppeDrill');
    if (oppeTimerBtn) {
      oppeTimerBtn.addEventListener('click', () => {
        setTimerPreset(90, 'JAVA OPPE Live Coding (90m)', 'oppe');
        timer.activeTaskText = 'JAVA OPPE Timed Coding Simulation';
        switchTab('focus');
      });
    }

    // IITM DS unit toggles & PYQ counter
    root.querySelectorAll('[data-iitmds-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [subId, idx] = btn.getAttribute('data-iitmds-unit').split(':');
        const st = state.iitmdsState[subId];
        if (!st.units) st.units = {};
        st.units[idx] = !st.units[idx];
        recordActivityToday();
        saveState();
        renderGoalsTab();
      });
    });

    // SVUVM module toggles, add, delete, edit course
    root.querySelectorAll('[data-svuvm-mod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cid, mid] = btn.getAttribute('data-svuvm-mod').split('::');
        const course = state.svuvmCourses.find((c) => c.id === cid);
        const mod = course && course.modules.find((m) => m.id === mid);
        if (mod) {
          mod.done = !mod.done;
          recordActivityToday();
          saveState();
          renderGoalsTab();
        }
      });
    });

    root.querySelectorAll('[data-svuvm-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cid, mid] = btn.getAttribute('data-svuvm-del').split('::');
        const course = state.svuvmCourses.find((c) => c.id === cid);
        if (course) {
          course.modules = course.modules.filter((m) => m.id !== mid);
          saveState();
          renderGoalsTab();
        }
      });
    });

    root.querySelectorAll('[data-svuvm-add]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const cid = form.getAttribute('data-svuvm-add');
        const input = form.querySelector('input');
        const text = input.value.trim();
        if (!text) return;
        const course = state.svuvmCourses.find((c) => c.id === cid);
        if (course) {
          course.modules.push({ id: `m-${Date.now()}`, text, done: false });
          saveState();
          showToast('Module added');
          renderGoalsTab();
        }
      });
    });

    root.querySelectorAll('[data-svuvm-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openEditSvuvmSheet(btn.getAttribute('data-svuvm-edit'));
      });
    });
  }

  function buildGateGoalsHtml() {
    const totalPyqsDone = Object.values(state.gateSyllabusState).reduce((acc, s) => acc + (s.pyqs || 0), 0);
    const totalPyqsTarget = DATA.gateSyllabus.reduce((acc, s) => acc + s.pyqTarget, 0);
    const rem = daysBetween(getTodayISO(), '2027-02-13');

    const sectionsHtml = DATA.gateSyllabus.map((sec, sIdx) => {
      const st = state.gateSyllabusState[sec.id] || { pyqs: 0, passes: [false, false, false], topics: {} };
      const tDone = sec.topics.filter((_, i) => st.topics && st.topics[i]).length;
      const pct = Math.round((tDone / sec.topics.length) * 100);
      return `
        <div class="acc-card ${sIdx === 0 || sIdx === 2 ? 'open' : ''}">
          <div class="acc-head">
            <div style="min-width:0;flex:1">
              <div style="font-weight:800;font-size:13.5px">${escapeHtml(sec.name)}</div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:4px">
                <span class="badge gate">${escapeHtml(sec.marks)}</span>
                <span class="badge">${tDone}/${sec.topics.length} topics</span>
                <span class="badge ${st.pyqs >= sec.pyqTarget ? 'done' : ''}">${st.pyqs}/${sec.pyqTarget} PYQs</span>
              </div>
              <div class="mini-progress" style="margin-top:7px"><span style="width:${pct}%"></span></div>
            </div>
            <span class="acc-chevron">▾</span>
          </div>
          <div class="acc-body">
            <div class="card-sub" style="margin-bottom:8px">📅 ${escapeHtml(sec.scheduledDays)}</div>
            <div class="pyq-bar">
              <span style="font-size:12px;font-weight:700">PYQs Solved: <strong>${st.pyqs}</strong> / ${sec.pyqTarget}+</span>
              <div class="stepper">
                <button data-pyq-delta="${sec.id}:-5">-5</button>
                <button data-pyq-delta="${sec.id}:+5">+5</button>
                <button data-pyq-delta="${sec.id}:+15">+15</button>
              </div>
            </div>
            <div class="pass-row">
              ${['Pass 1 (Core)', 'Pass 2 (Rapid)', 'Pass 3 (Final)'].map((lbl, pIdx) => `
                <button class="pass-btn ${st.passes && st.passes[pIdx] ? 'active' : ''}" data-pass-toggle="${sec.id}:${pIdx}">
                  ${st.passes && st.passes[pIdx] ? '✓ ' : ''}${lbl}
                </button>
              `).join('')}
            </div>
            <div class="task-list">
              ${sec.topics.map((topic, i) => {
                const isDone = !!(st.topics && st.topics[i]);
                return `
                  <div class="task-item ${isDone ? 'done' : ''}" style="padding:9px 10px">
                    <button class="check-btn" data-gate-topic="${sec.id}:${i}">
                      ${isDone ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
                    </button>
                    <div class="task-body"><div class="task-text" style="font-size:12.5px">${escapeHtml(topic)}</div></div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">GATE 2027 (EC) Syllabus</div>
            <div class="card-sub">Exam: 13 Feb 2027 (${rem} days left)</div>
          </div>
          <span class="badge gate">${totalPyqsDone} / ${totalPyqsTarget} PYQs</span>
        </div>
        <div class="mini-progress"><span style="width:${Math.min(100, Math.round((totalPyqsDone / totalPyqsTarget) * 100))}%"></span></div>
      </div>
      ${sectionsHtml}
    `;
  }

  function buildOppeGoalsHtml() {
    const rem = daysBetween(getTodayISO(), '2027-01-03');
    const prog = getGoalProgress('oppe');
    const groupsHtml = DATA.javaOppeChecklist.map((grp) => `
      <div class="acc-card open">
        <div class="acc-head">
          <div style="font-weight:800;font-size:13.5px">${escapeHtml(grp.title)}</div>
          <span class="acc-chevron">▾</span>
        </div>
        <div class="acc-body">
          <div class="task-list">
            ${grp.items.map((item, i) => {
              const key = `${grp.id}:${i}`;
              const done = !!state.oppeChecked[key];
              return `
                <div class="task-item ${done ? 'done' : ''}" style="padding:9px 10px">
                  <button class="check-btn" data-oppe-item="${key}">
                    ${done ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
                  </button>
                  <div class="task-body"><div class="task-text" style="font-size:13px">${escapeHtml(item)}</div></div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `).join('');

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">JAVA OPPE — IITM DS</div>
            <div class="card-sub">Exam: 03 Jan 2027 (${rem} days left) • ${prog.detail}</div>
          </div>
          <span class="badge oppe">${prog.pct}%</span>
        </div>
        <div class="mini-progress" style="margin-bottom:10px"><span style="width:${prog.pct}%;background:var(--oppe)"></span></div>
        <div class="alert-card" style="margin-bottom:10px">
          <div class="alert-icon">✅</div>
          <div>
            <div class="alert-title">Clash-Free Exam Sunday (03 Jan)</div>
            <div class="alert-text">GATE Mock 2 is placed on Saturday 02 Jan so Sunday 03 Jan is completely free for your JAVA OPPE!</div>
          </div>
        </div>
        <button class="btn primary full" id="btnStartOppeDrill">▶ Launch 90-Min OPPE Coding Timer</button>
      </div>
      ${groupsHtml}
    `;
  }

  function buildIitmdsGoalsHtml() {
    const rem = daysBetween(getTodayISO(), '2027-01-10');
    const prog = getGoalProgress('iitmds');

    const subjectsHtml = DATA.iitmdsSubjects.map((sub, sIdx) => {
      const st = state.iitmdsState[sub.id] || { units: {} };
      const done = sub.units.filter((_, i) => st.units && st.units[i]).length;
      const pct = Math.round((done / sub.units.length) * 100);
      return `
        <div class="acc-card ${sIdx === 0 ? 'open' : ''}">
          <div class="acc-head">
            <div style="flex:1;min-width:0">
              <div style="display:flex;align-items:center;gap:6px">
                <span style="width:10px;height:10px;border-radius:50%;background:${sub.color};display:inline-block"></span>
                <strong style="font-size:14px">${escapeHtml(sub.name)}</strong>
                <span class="badge iitmds">${done}/${sub.units.length}</span>
              </div>
              <div class="card-sub" style="margin-top:2px">${escapeHtml(sub.fullName)}</div>
              <div class="mini-progress" style="margin-top:7px"><span style="width:${pct}%;background:${sub.color}"></span></div>
            </div>
            <span class="acc-chevron">▾</span>
          </div>
          <div class="acc-body">
            <div class="task-list">
              ${sub.units.map((u, i) => {
                const isDone = !!(st.units && st.units[i]);
                return `
                  <div class="task-item ${isDone ? 'done' : ''}" style="padding:9px 10px">
                    <button class="check-btn" data-iitmds-unit="${sub.id}:${i}">
                      ${isDone ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
                    </button>
                    <div class="task-body"><div class="task-text" style="font-size:12.5px">${escapeHtml(u)}</div></div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">IITM DS Final Sem Exam</div>
            <div class="card-sub">Exam: 10 Jan 2027 (${rem} days left) • PDSA, JAVA, MAD-2</div>
          </div>
          <span class="badge iitmds">${prog.pct}%</span>
        </div>
        <div class="mini-progress" style="margin-bottom:10px"><span style="width:${prog.pct}%;background:var(--iitmds)"></span></div>
        <div class="alert-card" style="margin-bottom:0">
          <div class="alert-icon">✅</div>
          <div>
            <div class="alert-title">Clash-Free Sprint (Jan 4 → Jan 10)</div>
            <div class="alert-text">JAVA OPPE covers ~60% of JAVA End-Term, and GATE Mock 3 is pre-shifted to Sat 09 Jan—leaving Sunday 10 Jan 100% open for PDSA, JAVA & MAD-2!</div>
          </div>
        </div>
      </div>
      ${subjectsHtml}
    `;
  }

  function buildSvuvmGoalsHtml() {
    const rem = daysBetween(getTodayISO(), '2027-02-28');
    const prog = getGoalProgress('svuvm');

    const coursesHtml = state.svuvmCourses.map((c) => {
      const done = c.modules.filter((m) => m.done).length;
      const pct = c.modules.length ? Math.round((done / c.modules.length) * 100) : 0;
      return `
        <div class="card">
          <div class="card-header">
            <div style="min-width:0;flex:1">
              <div class="card-title">${escapeHtml(c.title)}</div>
              <div class="card-sub">${escapeHtml(c.code)} • Due: ${escapeHtml(c.dueDate)} • ${done}/${c.modules.length} done</div>
            </div>
            <button class="btn sm" data-svuvm-edit="${escapeHtml(c.id)}">Rename</button>
          </div>
          <div class="mini-progress" style="margin-bottom:12px"><span style="width:${pct}%;background:var(--svuvm)"></span></div>
          <div class="task-list" style="margin-bottom:10px">
            ${c.modules.map((m) => `
              <div class="task-item ${m.done ? 'done' : ''}" style="padding:9px 10px">
                <button class="check-btn" data-svuvm-mod="${escapeHtml(c.id)}::${escapeHtml(m.id)}">
                  ${m.done ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
                </button>
                <div class="task-body"><div class="task-text" style="font-size:13px">${escapeHtml(m.text)}</div></div>
                <button class="mini-action-btn danger" data-svuvm-del="${escapeHtml(c.id)}::${escapeHtml(m.id)}" title="Remove">✕</button>
              </div>
            `).join('')}
          </div>
          <form data-svuvm-add="${escapeHtml(c.id)}" style="display:flex;gap:6px">
            <input class="input" type="text" placeholder="Add lecture, quiz, or assignment..." style="padding:8px 10px;font-size:13px" />
            <button class="btn sm primary" type="submit">Add</button>
          </form>
        </div>
      `;
    }).join('');

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">SystemVerilog & OVM/UVM (×2)</div>
            <div class="card-sub">By Ramdas Mozhikunnath M • Due: Feb Final Week (~${rem}d left)</div>
          </div>
          <span class="badge svuvm">${prog.pct}%</span>
        </div>
        <div class="alert-card" style="margin-bottom:0">
          <div class="alert-icon">🚀</div>
          <div>
            <div class="alert-title">Recommended Order: SystemVerilog First → OVM/UVM Second</div>
            <div class="alert-text">Both courses are self-paced! Watch light theory videos before 13 Feb (your JAVA OOP prep even makes SV OOP faster). Then crush <strong>SOC Verification using SystemVerilog (14–20 Feb)</strong> followed by <strong>OVM & UVM Testbenches + APB Project (21–28 Feb)</strong>!</div>
          </div>
        </div>
      </div>
      ${coursesHtml}
    `;
  }

  // --- TAB 4: MOCKS & MISTAKE NOTEBOOK ---
  function renderMocksTab() {
    const root = document.getElementById('view-mocks');
    const sub = state.activeMocksSubtab;

    const segHtml = `
      <div class="seg-tabs cols-2">
        <button class="seg-btn ${sub === 'mocks' ? 'active' : ''}" data-msub="mocks">GATE Mocks (${DATA.gateMocks.length})</button>
        <button class="seg-btn ${sub === 'mistakes' ? 'active' : ''}" data-msub="mistakes">Mistake Notebook (${state.mistakes.length})</button>
      </div>
    `;

    let bodyHtml = '';
    if (sub === 'mocks') {
      const scored = DATA.gateMocks
        .map((m) => ({ ...m, data: state.mockScores[m.id] }))
        .filter((m) => m.data && m.data.score !== '' && m.data.score !== undefined && !isNaN(Number(m.data.score)));

      const avgScore = scored.length ? (scored.reduce((a, b) => a + Number(b.data.score), 0) / scored.length).toFixed(1) : '—';
      const bestScore = scored.length ? Math.max(...scored.map((m) => Number(m.data.score))).toFixed(1) : '—';
      const accList = scored.filter((m) => m.data.accuracy !== '' && !isNaN(Number(m.data.accuracy)));
      const avgAcc = accList.length ? Math.round(accList.reduce((a, b) => a + Number(b.data.accuracy), 0) / accList.length) + '%' : '—';

      const chartHtml = buildMockTrendSVG(scored);

      const rowsHtml = DATA.gateMocks.map((m) => {
        const sc = state.mockScores[m.id] || {};
        const hasScore = sc.score !== undefined && sc.score !== '';
        return `
          <div class="mock-row">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
              <div>
                <div style="font-weight:800;font-size:14px">${escapeHtml(m.name)}</div>
                <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:4px">
                  <span class="badge">${escapeHtml(sc.rescheduledDate ? `Moved: ${sc.rescheduledDate}` : m.displayDate)}</span>
                  ${m.official ? '<span class="badge gate">Official Paper</span>' : ''}
                  ${m.conflict ? `<span class="badge oppe">⚠️ ${escapeHtml(m.conflict)}</span>` : ''}
                </div>
              </div>
              <button class="btn sm ${hasScore ? '' : 'primary'}" data-edit-mock="${m.id}">${hasScore ? 'Edit' : 'Log Score'}</button>
            </div>
            ${hasScore ? `
              <div class="mock-metrics">
                <div class="metric-box"><div class="metric-val" style="color:var(--gate)">${escapeHtml(sc.score)}</div><div class="metric-lbl">Score /100</div></div>
                <div class="metric-box"><div class="metric-val" style="color:var(--iitmds)">${escapeHtml(sc.accuracy || '—')}%</div><div class="metric-lbl">Accuracy</div></div>
                <div class="metric-box"><div class="metric-val" style="color:var(--danger)">${escapeHtml(sc.negative || '0')}</div><div class="metric-lbl">Neg Marks</div></div>
                <div class="metric-box"><div class="metric-val" style="color:var(--warn)">${escapeHtml(sc.silly || '0')}</div><div class="metric-lbl">Silly Errs</div></div>
              </div>
              ${sc.takeaway ? `<div class="card-sub" style="margin-top:8px">📝 ${escapeHtml(sc.takeaway)}</div>` : ''}
            ` : ''}
          </div>
        `;
      }).join('');

      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Full-Length Mock & Past Paper Tracker</div>
              <div class="card-sub">${scored.length}/${DATA.gateMocks.length} Completed • Target 70+ Marks</div>
            </div>
          </div>
          <div class="mock-metrics" style="grid-template-columns:repeat(3,1fr);margin-bottom:10px">
            <div class="metric-box"><div class="metric-val">${avgScore}</div><div class="metric-lbl">Avg Score</div></div>
            <div class="metric-box"><div class="metric-val" style="color:var(--success)">${bestScore}</div><div class="metric-lbl">Best Score</div></div>
            <div class="metric-box"><div class="metric-val" style="color:var(--gate)">${avgAcc}</div><div class="metric-lbl">Avg Accuracy</div></div>
          </div>
          ${chartHtml}
        </div>
        ${rowsHtml}
      `;
    } else {
      const f = state.mistakeFilter;
      const list = state.mistakes.filter((m) => {
        if (f === 'all') return true;
        if (f === 'open') return !m.fixed;
        if (f === 'fixed') return m.fixed;
        return m.type === f;
      });

      const listHtml = list.map((m) => `
        <div class="task-item ${m.fixed ? 'done' : ''}">
          <button class="check-btn" data-toggle-mistake="${m.id}">
            ${m.fixed ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
          </button>
          <div class="task-body">
            <div class="task-text">${escapeHtml(m.note)}</div>
            <div class="task-tags">
              <span class="badge">${escapeHtml(m.subject)}</span>
              <span class="err-tag ${m.type}">${m.type === 'concept' ? 'Concept Gap' : m.type === 'calc' ? 'Calculation Error' : 'Misread Q'}</span>
              <span class="badge">${escapeHtml(m.date)}</span>
            </div>
          </div>
          <button class="mini-action-btn danger" data-del-mistake="${m.id}" title="Delete">✕</button>
        </div>
      `).join('');

      bodyHtml = `
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">GATE & Exam Mistake Notebook</div>
              <div class="card-sub">Log every wrong Q from Mocks 1–9 & PYQs, then re-solve until fixed.</div>
            </div>
            <button class="btn sm primary" id="btnAddMistake">+ Log Error</button>
          </div>
          <div class="chip-row" style="margin-bottom:0">
            ${[
              ['all', 'All'],
              ['open', 'Open'],
              ['concept', 'Concept Gap'],
              ['calc', 'Calc Error'],
              ['misread', 'Misread'],
              ['fixed', 'Fixed']
            ].map(([k, lbl]) => `<button class="chip ${f === k ? 'active' : ''}" data-mfilter="${k}">${lbl}</button>`).join('')}
          </div>
        </div>
        <div class="task-list">
          ${listHtml || '<div class="empty-state">No mistakes logged yet.<br/>After every mock or PYQ set, log tricky errors here so you never repeat them on exam day!</div>'}
        </div>
      `;
    }

    root.innerHTML = segHtml + bodyHtml;

    root.querySelectorAll('[data-msub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeMocksSubtab = btn.getAttribute('data-msub');
        saveState();
        renderMocksTab();
      });
    });

    root.querySelectorAll('[data-edit-mock]').forEach((btn) => {
      btn.addEventListener('click', () => openEditMockSheet(btn.getAttribute('data-edit-mock')));
    });

    const addMistakeBtn = document.getElementById('btnAddMistake');
    if (addMistakeBtn) addMistakeBtn.addEventListener('click', openAddMistakeSheet);

    root.querySelectorAll('[data-mfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mistakeFilter = btn.getAttribute('data-mfilter');
        saveState();
        renderMocksTab();
      });
    });

    root.querySelectorAll('[data-toggle-mistake]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-toggle-mistake'));
        const item = state.mistakes.find((m) => m.id === id);
        if (item) {
          item.fixed = !item.fixed;
          saveState();
          renderMocksTab();
        }
      });
    });

    root.querySelectorAll('[data-del-mistake]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-del-mistake'));
        state.mistakes = state.mistakes.filter((m) => m.id !== id);
        saveState();
        renderMocksTab();
      });
    });
  }

  function buildMockTrendSVG(scored) {
    if (scored.length < 2) {
      return '<div class="card-sub" style="text-align:center;padding:10px 0">Log at least 2 mock scores to see your score progression curve.</div>';
    }
    const w = 360;
    const h = 110;
    const padX = 22;
    const padY = 14;
    const points = scored.map((m, i) => {
      const x = padX + (i / (scored.length - 1)) * (w - padX * 2);
      const val = Math.max(0, Math.min(100, Number(m.data.score)));
      const y = h - padY - (val / 100) * (h - padY * 2);
      return { x, y, val, label: m.name.replace(' (Sunday)', '').replace(' (Saturday)', '').replace(' EC Paper', '') };
    });
    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    return `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:110px;display:block;margin-top:4px">
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(148,163,184,0.25)" stroke-width="1"/>
        <line x1="${padX}" y1="${padY + (h - padY * 2) * 0.3}" x2="${w - padX}" y2="${padY + (h - padY * 2) * 0.3}" stroke="rgba(99,102,241,0.3)" stroke-dasharray="4 4" stroke-width="1"/>
        <path d="${pathD}" fill="none" stroke="#6366f1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        ${points.map((p) => `
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#6366f1" stroke="#fff" stroke-width="1.5"/>
          <text x="${p.x.toFixed(1)}" y="${(p.y - 7).toFixed(1)}" text-anchor="middle" fill="currentColor" font-size="9" font-weight="700">${p.val}</text>
        `).join('')}
      </svg>
    `;
  }

  // --- TAB 5: FOCUS TIMER & SETTINGS ---
  function renderFocusTab() {
    const root = document.getElementById('view-focus');
    const r = 92;
    const circ = 2 * Math.PI * r;
    const frac = timer.totalSeconds > 0 ? timer.remainingSeconds / timer.totalSeconds : 0;
    const offset = circ * (1 - frac);

    const today = getTodayISO();
    const todayMins = state.focusSessions
      .filter((s) => s.date === today)
      .reduce((acc, s) => acc + s.minutes, 0);

    const recentLogs = state.focusSessions.slice(0, 6).map((s) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid var(--border);font-size:12.5px">
        <div style="min-width:0;flex:1;padding-right:8px">
          <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(s.label)}</div>
          <div style="font-size:11px;color:var(--text-muted)">${escapeHtml(s.date)}</div>
        </div>
        <span class="badge ${s.goal}">${s.minutes}m</span>
      </div>
    `).join('');

    root.innerHTML = `
      <div class="card timer-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
          <span class="badge ${timer.activeGoal}">${goalLabel(timer.activeGoal)}</span>
          <span class="badge done">Today: ${todayMins} mins</span>
        </div>
        ${timer.activeTaskText ? `<div class="card-sub" style="margin-top:6px;font-weight:600;color:var(--text)">🎯 ${escapeHtml(timer.activeTaskText)}</div>` : ''}
        <div class="timer-ring-wrap">
          <svg viewBox="0 0 210 210">
            <circle class="ring-bg" cx="105" cy="105" r="${r}" style="stroke-width:9"/>
            <circle class="ring-fg" id="liveTimerRing" cx="105" cy="105" r="${r}" style="stroke-width:9" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"/>
          </svg>
          <div class="timer-display">
            <div class="timer-time" id="liveTimerDisplay">${formatTimer(timer.remainingSeconds)}</div>
            <div class="timer-mode-lbl">${escapeHtml(timer.modeLabel)}</div>
          </div>
        </div>

        <div class="timer-controls">
          ${timer.running
            ? '<button class="btn danger" id="btnTimerPause" style="min-width:120px">⏸ Pause</button>'
            : '<button class="btn primary" id="btnTimerStart" style="min-width:120px">▶ Start</button>'}
          <button class="btn" id="btnTimerReset">↺ Reset</button>
          <button class="btn sm" id="btnTimerLogNow" title="Log elapsed minutes now">✓ Log</button>
        </div>

        <div class="divider"></div>
        <div class="preset-grid">
          <button class="btn sm" data-preset="25|Pomodoro Sprint (25m)|gate">🍅 25m Pomodoro</button>
          <button class="btn sm" data-preset="45|GATE PYQ Block (45m)|gate">⚡ 45m GATE PYQ</button>
          <button class="btn sm" data-preset="90|JAVA OPPE / Subject Test (90m)|oppe">💻 90m OPPE / Test</button>
          <button class="btn sm" data-preset="180|Full GATE CBT Mock (3 Hrs)|gate">🏆 3h GATE Mock</button>
        </div>
      </div>

      <div class="card">
        <div class="card-title" style="margin-bottom:6px">Recent Focus Sessions</div>
        ${recentLogs || '<div class="card-sub">Complete a timer block to build your daily focus log.</div>'}
      </div>

      <div class="card">
        <div class="card-title" style="margin-bottom:8px">App Settings & Data Backup</div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <button class="btn full" id="btnToggleWide">${state.wideMode ? '📱 Switch to Phone Frame (Desktop)' : '🖥️ Switch to Wide View (Desktop)'}</button>
          <div class="form-row-2">
            <button class="btn" id="btnExportJson">⬇ Export JSON</button>
            <button class="btn" id="btnImportJson">⬆ Import JSON</button>
          </div>
          <button class="btn full" id="btnInstallHelp">📲 How to Install on Your Phone</button>
          <button class="btn danger full" id="btnResetAll">Reset All Progress</button>
        </div>
      </div>
    `;

    const startBtn = document.getElementById('btnTimerStart');
    if (startBtn) startBtn.addEventListener('click', startTimer);
    const pauseBtn = document.getElementById('btnTimerPause');
    if (pauseBtn) pauseBtn.addEventListener('click', pauseTimer);
    const resetBtn = document.getElementById('btnTimerReset');
    if (resetBtn) resetBtn.addEventListener('click', resetTimer);

    const logNow = document.getElementById('btnTimerLogNow');
    if (logNow) logNow.addEventListener('click', () => {
      const elapsed = Math.max(1, Math.round((timer.totalSeconds - timer.remainingSeconds) / 60));
      pauseTimer();
      logFocusSession(elapsed, timer.activeTaskText || timer.modeLabel, timer.activeGoal);
      timer.remainingSeconds = timer.totalSeconds;
      showToast(`Logged ${elapsed} mins!`);
    });

    root.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [mins, label, goal] = btn.getAttribute('data-preset').split('|');
        timer.activeTaskText = '';
        setTimerPreset(Number(mins), label, goal);
      });
    });

    document.getElementById('btnToggleWide').addEventListener('click', () => {
      state.wideMode = !state.wideMode;
      saveState();
      applyTheme();
      renderFocusTab();
    });

    document.getElementById('btnExportJson').addEventListener('click', exportBackup);
    document.getElementById('btnImportJson').addEventListener('click', () => {
      document.getElementById('importFileInput').click();
    });
    document.getElementById('btnInstallHelp').addEventListener('click', openInstallGuideSheet);
    document.getElementById('btnResetAll').addEventListener('click', () => {
      if (confirm('Reset all checkboxes, mock scores, and custom tasks? Export a backup first if needed.')) {
        localStorage.removeItem(STORAGE_KEY);
        state = createDefaultState();
        saveState();
        applyTheme();
        renderAll();
        showToast('App reset to defaults');
      }
    });
  }

  // --- Bottom Sheets (Modals) ---
  function openAddTaskSheet(targetISO) {
    const iso = targetISO || state.selectedDate;
    openSheet('Add Micro-Task', `
      <form id="addTaskForm">
        <div class="form-group">
          <label class="form-label">Task Description</label>
          <input class="input" id="newTaskText" type="text" placeholder="e.g., Solve 10 PDSA Graph PYQs" required />
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Goal</label>
            <select class="select" id="newTaskGoal">
              <option value="gate">GATE 2027 (EC)</option>
              <option value="oppe">JAVA OPPE</option>
              <option value="iitmds">IITM DS Finals</option>
              <option value="svuvm">SVUVM Courses</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Time Slot</label>
            <select class="select" id="newTaskSlot">
              <option value="parallel">Parallel / College Break</option>
              <option value="morning">Morning Slot</option>
              <option value="evening">Evening Slot</option>
              <option value="night">Night Slot</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Date</label>
          <input class="input" id="newTaskDate" type="date" min="2026-12-20" max="2027-02-28" value="${iso}" />
        </div>
        <button class="btn primary full" type="submit">Add to Schedule</button>
      </form>
    `);

    document.getElementById('addTaskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('newTaskText').value;
      const goal = document.getElementById('newTaskGoal').value;
      const slot = document.getElementById('newTaskSlot').value;
      const d = clampToTimeline(document.getElementById('newTaskDate').value || iso);
      addCustomTask(d, goal, slot, text);
      closeSheet();
    });
  }

  function openBlueprintSheet() {
    const rows = DATA.blueprint.map((b) => `
      <div class="bp-card">
        <div class="bp-time">⏰ ${escapeHtml(b.window)}</div>
        <div class="bp-grid">
          <div><strong>Mon–Fri (9–5 College):</strong> ${escapeHtml(b.weekday)}</div>
          <div><strong>Sat–Sun (Full Study):</strong> ${escapeHtml(b.weekend)}</div>
          <div><strong>Objective:</strong> ${escapeHtml(b.objective)}</div>
        </div>
        <div class="bp-tip">💡 ${escapeHtml(b.tip)}</div>
      </div>
    `).join('');
    openSheet('Daily Time-Blocking Blueprint', rows);
  }

  function openConflictsSheet() {
    const html = DATA.conflicts.map((c) => `
      <div class="alert-card danger" style="margin-bottom:10px">
        <div class="alert-icon">⚠️</div>
        <div>
          <div class="alert-title">${escapeHtml(c.title)}</div>
          <div class="alert-text" style="margin-bottom:5px">${escapeHtml(c.detail)}</div>
          <div class="alert-text"><strong>Plan:</strong> ${escapeHtml(c.suggestion)}</div>
        </div>
      </div>
    `).join('') + `<button class="btn primary full" id="btnGoMocksFromConflict">Open Mock Tracker to Reschedule</button>`;
    openSheet('Exam Schedule Overlaps', html);
    document.getElementById('btnGoMocksFromConflict').addEventListener('click', () => {
      closeSheet();
      switchTab('mocks');
    });
  }

  function openBacklogSheet() {
    const items = getBacklogTasks();
    if (!items.length) {
      openSheet('Catch-Up Backlog', '<div class="empty-state">Zero backlog — you are 100% caught up!</div>');
      return;
    }
    const html = `
      <div class="card-sub" style="margin-bottom:10px">Check off done items, move high-yield tasks to Today, or forgive low-yield items so backlog never blocks you.</div>
      <div style="display:flex;gap:6px;margin-bottom:10px">
        <button class="btn sm danger full" id="btnForgiveAllBacklog">🧹 Forgive & Clear All (${items.length})</button>
      </div>
      <div class="task-list">
        ${items.map((t) => `
          <div class="task-item">
            <button class="check-btn" data-bl-done="${escapeHtml(t.sourceDate)}|${escapeHtml(t.id)}|${t.custom ? '1' : '0'}"></button>
            <div class="task-body">
              <div class="task-text" style="font-size:13px">${escapeHtml(t.text)}</div>
              <div class="task-tags">
                <span class="badge ${t.goal}">${goalLabel(t.goal)}</span>
                <span class="badge">${escapeHtml(t.sourceLabel)}</span>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:4px">
              <button class="btn sm" data-bl-move="${escapeHtml(t.sourceDate)}|${escapeHtml(t.id)}|${t.custom ? '1' : '0'}|${t.goal}|${t.slot}">→ Today</button>
              <button class="btn sm danger" data-bl-skip="${escapeHtml(t.sourceDate)}|${escapeHtml(t.id)}|${t.custom ? '1' : '0'}">Skip</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    openSheet(`Catch-Up Backlog (${items.length})`, html);

    document.getElementById('btnForgiveAllBacklog').addEventListener('click', () => {
      if (confirm(`Archive all ${items.length} older pending tasks for a fresh start? (You can still revisit weak topics during Phase 2 Weak-Area Patching days!)`)) {
        items.forEach((t) => skipTask(t.sourceDate, t.id, t.custom));
        saveState();
        closeSheet();
        renderAll();
        showToast('Backlog cleared — fresh start!');
      }
    });

    document.querySelectorAll('[data-bl-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [iso, id, isCust] = btn.getAttribute('data-bl-done').split('|');
        toggleTask(iso, id, isCust === '1');
        openBacklogSheet();
      });
    });

    document.querySelectorAll('[data-bl-skip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [iso, id, isCust] = btn.getAttribute('data-bl-skip').split('|');
        skipTask(iso, id, isCust === '1');
        saveState();
        renderAll();
        openBacklogSheet();
      });
    });

    document.querySelectorAll('[data-bl-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [iso, id, isCust, goal, slot] = btn.getAttribute('data-bl-move').split('|');
        const orig = getTasksForDate(iso).find((x) => x.id === id);
        if (orig) {
          addCustomTask(clampToTimeline(getTodayISO()), goal, slot, `[Catch-up] ${orig.text}`);
          skipTask(iso, id, isCust === '1');
          saveState();
          renderAll();
          showToast('Moved to Today');
          openBacklogSheet();
        }
      });
    });
  }

  function openRescueSheet(selISO) {
    const dayIdx = ALL_DAYS.findIndex((d) => d.date === selISO);
    const tomorrowISO = dayIdx >= 0 && dayIdx + 1 < ALL_DAYS.length ? ALL_DAYS[dayIdx + 1].date : null;
    const catchupISO = findNextCatchupDate(selISO);
    const pendingCount = getTasksForDate(selISO).filter((t) => !t.done).length;
    const backlogCount = getBacklogTasks().length;

    openSheet('🛟 Rescue & Rebalance Day', `
      <div class="alert-card" style="margin-bottom:12px">
        <div class="alert-icon">🧭</div>
        <div>
          <div class="alert-title">Golden Rule: Never Quit Over Missed Tasks</div>
          <div class="alert-text">When overloaded, <strong>compress theory → do PYQs directly</strong>, protect your nearest deadline first (OPPE → IITM DS → GATE → SV/UVM), and absorb spillover on weekends or Days 44–46.</div>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:14px">
        <button class="btn primary full" id="btnRescueMvd">
          ⚡ ${state.mvdMode ? 'Turn OFF Minimum Viable Day (Show All)' : 'Activate Minimum Viable Day (Top ~2h Tasks Only)'}
        </button>
        ${tomorrowISO ? `<button class="btn full" id="btnRescueTomorrow">➡️ Push ${pendingCount} Unfinished Task(s) to Tomorrow (${tomorrowISO})</button>` : ''}
        <button class="btn full" id="btnRescueWeekend">📅 Push ${pendingCount} Unfinished Task(s) to Next Catch-Up Day (${catchupISO})</button>
        ${backlogCount > 0 ? `<button class="btn full" id="btnRescueBacklog">📌 Triage / Forgive Older Backlog (${backlogCount} items)</button>` : ''}
      </div>

      <div class="bp-card">
        <div class="bp-time">Emergency Triage Order (When Behind)</div>
        <div class="bp-grid">
          <div><strong>1. Never Skip:</strong> Nearest exam practice (JAVA OPPE till Jan 3 • PDSA/JAVA/MAD-2 Jan 4–10 • GATE PYQs & Full Mocks).</div>
          <div><strong>2. Compress (50% time):</strong> GATE Morning long theory — skim formula sheet in 25m and jump straight to 15–20 PYQs instead of 35.</div>
          <div><strong>3. Defer Guilt-Free:</strong> SV/UVM videos (15 full days wait after GATE on 14–28 Feb!).</div>
        </div>
      </div>
    `);

    document.getElementById('btnRescueMvd').addEventListener('click', () => {
      state.mvdMode = !state.mvdMode;
      saveState();
      closeSheet();
      renderTodayTab();
      showToast(state.mvdMode ? 'Minimum Viable Day ON — focus on essentials!' : 'Full daily schedule restored');
    });

    const tmrBtn = document.getElementById('btnRescueTomorrow');
    if (tmrBtn) tmrBtn.addEventListener('click', () => {
      const n = pushUnfinishedTasks(selISO, tomorrowISO);
      closeSheet();
      renderAll();
      if (n) showToast(`Moved ${n} task(s) to ${tomorrowISO}`);
    });

    document.getElementById('btnRescueWeekend').addEventListener('click', () => {
      const n = pushUnfinishedTasks(selISO, catchupISO);
      closeSheet();
      renderAll();
      if (n) showToast(`Moved ${n} task(s) to ${catchupISO}`);
    });

    const blBtn = document.getElementById('btnRescueBacklog');
    if (blBtn) blBtn.addEventListener('click', openBacklogSheet);
  }

  function openEditMockSheet(mockId) {
    const mock = DATA.gateMocks.find((m) => m.id === mockId);
    const sc = state.mockScores[mockId] || {};
    openSheet(`Log: ${mock.name}`, `
      <form id="mockForm">
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Score (/100)</label>
            <input class="input" id="mScore" type="number" step="0.01" min="-33" max="100" value="${escapeHtml(sc.score ?? '')}" placeholder="e.g. 64.5" />
          </div>
          <div class="form-group">
            <label class="form-label">Accuracy (%)</label>
            <input class="input" id="mAcc" type="number" step="0.1" min="0" max="100" value="${escapeHtml(sc.accuracy ?? '')}" placeholder="e.g. 84" />
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Negative Marks</label>
            <input class="input" id="mNeg" type="number" step="0.01" min="0" value="${escapeHtml(sc.negative ?? '')}" placeholder="e.g. 4.66" />
          </div>
          <div class="form-group">
            <label class="form-label">Silly Mistakes (#)</label>
            <input class="input" id="mSilly" type="number" min="0" value="${escapeHtml(sc.silly ?? '')}" placeholder="e.g. 3" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Rescheduled Date (Optional — useful for Jan 3 / Jan 10 overlaps)</label>
          <input class="input" id="mResched" type="text" value="${escapeHtml(sc.rescheduledDate ?? '')}" placeholder="e.g. 04-Jan-2027" />
        </div>
        <div class="form-group">
          <label class="form-label">Key Takeaway / Weak Subtopic to Fix</label>
          <textarea class="textarea" id="mTakeaway" placeholder="e.g., Revise Nyquist encirclements & Op-Amp slew rate">${escapeHtml(sc.takeaway ?? '')}</textarea>
        </div>
        <button class="btn primary full" type="submit">Save Mock Result</button>
      </form>
    `);

    document.getElementById('mockForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.mockScores[mockId] = {
        score: document.getElementById('mScore').value,
        accuracy: document.getElementById('mAcc').value,
        negative: document.getElementById('mNeg').value,
        silly: document.getElementById('mSilly').value,
        rescheduledDate: document.getElementById('mResched').value.trim(),
        takeaway: document.getElementById('mTakeaway').value.trim()
      };
      recordActivityToday();
      saveState();
      closeSheet();
      showToast(`${mock.name} saved`);
      renderMocksTab();
    });
  }

  function openAddMistakeSheet() {
    openSheet('Log Mistake to Notebook', `
      <form id="mistakeForm">
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Subject</label>
            <select class="select" id="errSubject">
              <option>Network Theory</option>
              <option>Signals & Systems</option>
              <option>Control Systems</option>
              <option>Digital Circuits</option>
              <option>Electronic Devices (EDC)</option>
              <option>Analog Circuits</option>
              <option>Communications</option>
              <option>Electromagnetics (EMFT)</option>
              <option>Engg Math</option>
              <option>General Aptitude</option>
              <option>JAVA OPPE</option>
              <option>IITM DS (PDSA/JAVA/MAD-2)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Error Category</label>
            <select class="select" id="errType">
              <option value="concept">Concept Gap</option>
              <option value="calc">Calculation Error</option>
              <option value="misread">Misread Question</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">What went wrong & rule to remember</label>
          <textarea class="textarea" id="errNote" required placeholder="e.g., Forgot factor of 2 in 2-port symmetric condition (A = D, not B = C)"></textarea>
        </div>
        <button class="btn primary full" type="submit">Save to Mistake Notebook</button>
      </form>
    `);

    document.getElementById('mistakeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.mistakes.unshift({
        id: Date.now(),
        subject: document.getElementById('errSubject').value,
        type: document.getElementById('errType').value,
        note: document.getElementById('errNote').value.trim(),
        fixed: false,
        date: getTodayISO()
      });
      saveState();
      closeSheet();
      showToast('Added to Mistake Notebook');
      renderMocksTab();
    });
  }

  function openEditSvuvmSheet(courseId) {
    const course = state.svuvmCourses.find((c) => c.id === courseId);
    if (!course) return;
    openSheet('Edit SVUVM Course', `
      <form id="svuvmEditForm">
        <div class="form-group">
          <label class="form-label">Course Name</label>
          <input class="input" id="svTitle" type="text" value="${escapeHtml(course.title)}" required />
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Course Code / Tag</label>
            <input class="input" id="svCode" type="text" value="${escapeHtml(course.code)}" />
          </div>
          <div class="form-group">
            <label class="form-label">Target Due Date</label>
            <input class="input" id="svDue" type="date" value="${escapeHtml(course.dueDate)}" />
          </div>
        </div>
        <button class="btn primary full" type="submit">Save Course Details</button>
      </form>
    `);

    document.getElementById('svuvmEditForm').addEventListener('submit', (e) => {
      e.preventDefault();
      course.title = document.getElementById('svTitle').value.trim() || course.title;
      course.code = document.getElementById('svCode').value.trim() || course.code;
      course.dueDate = document.getElementById('svDue').value || course.dueDate;
      saveState();
      closeSheet();
      showToast('SVUVM course updated');
      renderGoalsTab();
    });
  }

  function openInstallGuideSheet() {
    openSheet('Install QuadTrack on Mobile', `
      <div class="bp-card">
        <div class="bp-time">🤖 Android (Chrome)</div>
        <div class="bp-grid">
          <div>1. Open QuadTrack in Chrome (via GitHub Pages, Netlify Drop, or local Wi-Fi URL).</div>
          <div>2. Tap the <strong>⋮ menu</strong> at top-right → tap <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong>.</div>
          <div>3. It launches full-screen offline like a native app!</div>
        </div>
      </div>
      <div class="bp-card">
        <div class="bp-time">🍎 iPhone / iPad (Safari)</div>
        <div class="bp-grid">
          <div>1. Open QuadTrack in Safari.</div>
          <div>2. Tap the <strong>Share icon</strong> (bottom bar) → tap <strong>"Add to Home Screen"</strong>.</div>
        </div>
      </div>
      <div class="bp-card">
        <div class="bp-time">⚡ Fastest Free Hosting (30 Seconds)</div>
        <div class="bp-grid">
          <div>Drag and drop this entire <code>PHASE-3</code> folder onto <strong>app.netlify.com/drop</strong> to get an instant HTTPS link for your phone!</div>
        </div>
      </div>
    `);
  }

  // --- Backup Export / Import ---
  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quadtrack-backup-${getTodayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON downloaded');
  }

  function handleImportFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = { ...createDefaultState(), ...parsed };
        saveState();
        applyTheme();
        renderAll();
        showToast('Backup restored!');
      } catch {
        showToast('Invalid JSON backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  // --- Navigation ---
  function switchTab(tabName) {
    state.activeTab = tabName;
    saveState();
    document.querySelectorAll('.tab-view').forEach((v) => {
      v.classList.toggle('active', v.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.nav-item').forEach((n) => {
      n.classList.toggle('active', n.getAttribute('data-target') === tabName);
    });
    document.getElementById('mainContent').scrollTop = 0;

    if (tabName === 'today') renderTodayTab();
    else if (tabName === 'plan') renderPlanTab();
    else if (tabName === 'goals') renderGoalsTab();
    else if (tabName === 'mocks') renderMocksTab();
    else if (tabName === 'focus') renderFocusTab();
  }

  function renderAll() {
    updateHeader();
    renderTodayTab();
    renderPlanTab();
    renderGoalsTab();
    renderMocksTab();
    renderFocusTab();
  }

  // --- Global Event Listeners ---
  function init() {
    applyTheme();
    updateHeader();

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-target')));
    });

    document.getElementById('btnTheme').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    document.getElementById('btnQuickAdd').addEventListener('click', () => openAddTaskSheet(state.selectedDate));
    document.getElementById('btnBlueprint').addEventListener('click', openBlueprintSheet);
    document.getElementById('streakBadge').addEventListener('click', () => {
      showToast(`🔥 ${computeStreak()}-day active study streak!`);
    });

    document.getElementById('sheetClose').addEventListener('click', closeSheet);
    document.getElementById('sheetBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'sheetBackdrop') closeSheet();
    });
    document.getElementById('importFileInput').addEventListener('change', handleImportFile);

    // Register Service Worker for offline mobile PWA capability
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    switchTab(state.activeTab || 'today');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
