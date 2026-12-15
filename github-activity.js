/* GitHub activity: actual public daily contribution counts for @inputtext. */
(() => {
  'use strict';
  const grid = document.getElementById('githubGrid');
  const months = document.getElementById('githubMonths');
  const status = document.getElementById('githubActivityStatus');
  if (!grid || !months || !status) return;

  const API = 'https://github-contributions-api.jogruber.de/v4/inputtext?y=last';
  const CACHE_KEY = 'inputtext-github-activity-v1';
  const REFRESH_MS = 60 * 60 * 1000;
  const DAY_MS = 86400000;
  const number = new Intl.NumberFormat('en-US');
  const readable = new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  let lastFetch = 0;
  let fetching = false;
  let hasData = false;
  const iso = d => d.toISOString().slice(0, 10);
  const parseDay = s => new Date(s + 'T00:00:00.000Z');
  const today = () => iso(new Date());

  function render(payload, label) {
    if (!payload || !Array.isArray(payload.contributions)) throw new Error('Invalid contribution calendar');
    const byDate = new Map();
    for (const entry of payload.contributions) {
      if (!entry || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date) ||
          !Number.isSafeInteger(entry.count) || entry.count < 0 ||
          !Number.isInteger(entry.level) || entry.level < 0 || entry.level > 4) continue;
      byDate.set(entry.date, { date: entry.date, count: entry.count, level: entry.level });
    }
    const known = [...byDate.keys()].filter(date => date <= today()).sort();
    if (!known.length) throw new Error('No contribution dates');
    const end = parseDay(known[known.length - 1]);
    const start = new Date(end.getTime() - 364 * DAY_MS);
    const days = [];
    for (let i = 0; i < 365; i++) {
      const key = iso(new Date(start.getTime() + i * DAY_MS));
      const item = byDate.get(key);
      if (!item) throw new Error('Incomplete daily contribution data');
      days.push(item);
    }

    const origin = new Date(start.getTime() - start.getUTCDay() * DAY_MS);
    const endOfWeek = new Date(end.getTime() + (6 - end.getUTCDay()) * DAY_MS);
    const weeks = Math.round((endOfWeek - origin) / DAY_MS / 7) + 1;
    const tiles = document.createDocumentFragment();
    const levels = new Map(days.map(day => [day.date, day]));
    for (let d = origin.getTime(); d <= endOfWeek.getTime(); d += DAY_MS) {
      const key = iso(new Date(d));
      const day = levels.get(key);
      const cell = document.createElement('span');
      cell.className = 'github-cell';
      if (day) {
        cell.classList.add('github-level-' + day.level);
        cell.setAttribute('role', 'img'); // aria-label is valid on an explicit image role
        const tip = number.format(day.count) + (day.count === 1 ? ' contribution on ' : ' contributions on ') + readable.format(parseDay(key));
        cell.title = tip;
        cell.setAttribute('aria-label', tip);
        cell.setAttribute('data-tip', tip);
        if (day.count > 0) cell.tabIndex = 0;
      } else {
        cell.classList.add('github-cell-outside');
        cell.setAttribute('aria-hidden', 'true');
      }
      tiles.append(cell);
    }
    grid.replaceChildren(tiles);
    grid.style.setProperty('--github-weeks', String(weeks));
    months.style.setProperty('--github-weeks', String(weeks));
    months.replaceChildren();
    for (let date = new Date(start); date <= end; date.setUTCDate(date.getUTCDate() + 1)) {
      if (date.getTime() !== start.getTime() && date.getUTCDate() !== 1) continue;
      const labelNode = document.createElement('span');
      labelNode.textContent = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short' }).format(date);
      labelNode.style.gridColumn = String(Math.floor((date.getTime() - origin.getTime()) / (7 * DAY_MS)) + 1);
      months.append(labelNode);
    }

    const total = days.reduce((sum, d) => sum + d.count, 0);
    let longest = 0;
    let streak = 0;
    for (const day of days) {
      streak = day.count > 0 ? streak + 1 : 0;
      longest = Math.max(longest, streak);
    }
    let current = 0;
    let index = days.length - 1;
    // GitHub's today-grace convention: an unfinished zero day does not break yesterday's streak.
    if (days[index].date === today() && days[index].count === 0) index--;
    for (; index >= 0 && days[index].count > 0; index--) current++;
    document.getElementById('githubTotal').textContent = number.format(total);
    document.getElementById('githubCurrentStreak').textContent = number.format(current) + ' days';
    document.getElementById('githubLongestStreak').textContent = number.format(longest) + ' days';
    document.getElementById('githubDateRange').textContent = readable.format(start).replace(/^\w+, /, '') + ' – ' + readable.format(end).replace(/^\w+, /, '');
    grid.setAttribute('aria-label', 'Actual GitHub contribution calendar for @inputtext, last 365 days. Total ' + number.format(total) + ' contributions.');
    status.textContent = label + ' · @inputtext · data through ' + end.toISOString().slice(0, 10);
    hasData = true;
  }

  function cached() {
    try {
      const data = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      return data && typeof data.at === 'number' && data.value && Date.now() - data.at < 24 * REFRESH_MS ? data : null;
    } catch { return null; }
  }

  async function refresh(force = false) {
    if (fetching || (hasData && !force && Date.now() - lastFetch < REFRESH_MS)) return;
    fetching = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 13000);
    try {
      const response = await fetch(API, { signal: controller.signal, mode: 'cors' });
      if (!response.ok) throw new Error('GitHub data provider returned ' + response.status);
      const payload = await response.json();
      render(payload, 'Live GitHub contributions');
      lastFetch = Date.now();
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: lastFetch, value: payload })); } catch {}
    } catch (error) {
      if (!hasData) {
        status.textContent = 'Could not load actual GitHub activity. View the contribution graph on GitHub ↗';
        grid.replaceChildren();
        months.replaceChildren();
      } else {
        status.textContent = 'Showing last loaded GitHub data · refresh unavailable';
      }
      console.warn('GitHub contribution calendar:', error);
    } finally {
      clearTimeout(timeout);
      fetching = false;
    }
  }

  const saved = cached();
  if (saved) {
    try {
      render(saved.value, 'Cached GitHub contributions');
      lastFetch = saved.at;
    } catch { hasData = false; }
  }
  if (!saved || Date.now() - saved.at >= REFRESH_MS || !hasData) refresh(true);
  setInterval(() => { if (!document.hidden && Date.now() - lastFetch >= REFRESH_MS) refresh(true); }, 15 * 60 * 1000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - lastFetch >= REFRESH_MS) refresh(true);
  });
})();