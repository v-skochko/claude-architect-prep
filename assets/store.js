window.Store = (function () {
  const PROGRESS_BASE = "cap.progress.v1";
  const SESSION_BASE = "cap.exam.session.v1";
  const META_BASE = "cap.sync.v1";
  const SETTINGS_KEY = "cap.settings.v1";
  const STATUSES = ["todo", "doing", "done"];
  const EPOCH = new Date(0).toISOString();

  const defaultSettings = {
    lang: "en",
    theme: "dark",
    menu: "open",
    account: null
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function loadSettings() {
    const raw = read(SETTINGS_KEY, {});
    const known = {};
    for (const k of Object.keys(defaultSettings)) if (k in raw) known[k] = raw[k];
    return Object.assign({}, defaultSettings, known);
  }

  let settings = loadSettings();
  // Drops the GitHub token and the other settings of the old GitHub sync from localStorage.
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));

  // Every account has its own keys, so two people can share one browser. Without an account the base key is used.
  let account = settings.account;
  function scoped(base, uid) { return uid ? `${base}.${uid}` : base; }
  function progressKey() { return scoped(PROGRESS_BASE, account); }

  let progress = normalize(read(progressKey(), null));
  const listeners = [];
  const externalListeners = [];

  function normalize(p) {
    const out = { version: 1, items: {}, attempts: {} };
    if (p && p.items && typeof p.items === "object") {
      for (const [id, v] of Object.entries(p.items)) {
        if (!v || typeof v !== "object") continue;
        out.items[id] = {
          status: STATUSES.includes(v.status) ? v.status : "todo",
          note: typeof v.note === "string" ? v.note : "",
          updatedAt: typeof v.updatedAt === "string" ? v.updatedAt : EPOCH
        };
      }
    }
    if (p && p.attempts && typeof p.attempts === "object") {
      for (const [id, a] of Object.entries(p.attempts)) {
        if (!a || typeof a !== "object" || !Array.isArray(a.items)) continue;
        out.attempts[id] = Object.assign({}, a, {
          id,
          updatedAt: typeof a.updatedAt === "string" ? a.updatedAt : EPOCH
        });
      }
    }
    return out;
  }

  function newer(x, y) {
    if (!x) return y;
    if (!y) return x;
    return x.updatedAt >= y.updatedAt ? x : y;
  }

  function merge(a, b) {
    const out = { version: 1, items: {}, attempts: {} };
    for (const id of new Set([...Object.keys(a.items), ...Object.keys(b.items)])) {
      out.items[id] = newer(a.items[id], b.items[id]);
    }
    for (const id of new Set([...Object.keys(a.attempts), ...Object.keys(b.attempts)])) {
      out.attempts[id] = newer(a.attempts[id], b.attempts[id]);
    }
    return out;
  }

  // Another tab may have written newer data since this tab loaded, so every write
  // merges with what is in localStorage now instead of overwriting it.
  function commit(next) {
    progress = merge(normalize(read(progressKey(), null)), normalize(next));
    localStorage.setItem(progressKey(), JSON.stringify(progress));
  }

  function item(id) {
    return progress.items[id] || { status: "todo", note: "", updatedAt: null };
  }

  function notify(id) {
    listeners.forEach(fn => fn(id));
  }

  // Always later than the previous change, even when this device's clock is behind the one that made it.
  function nextStamp(previous) {
    const last = previous ? Date.parse(previous) || 0 : 0;
    return new Date(Math.max(Date.now(), last + 1)).toISOString();
  }

  function update(id, patch) {
    const fresh = normalize(read(progressKey(), null));
    progress = merge(fresh, progress);
    const current = item(id);
    progress.items[id] = Object.assign({}, current, patch, { updatedAt: nextStamp(current.updatedAt) });
    commit(progress);
    notify(id);
  }

  function cycleStatus(id) {
    const next = STATUSES[(STATUSES.indexOf(item(id).status) + 1) % STATUSES.length];
    update(id, { status: next });
    return next;
  }

  function saveAttempt(attempt) {
    const a = Object.assign({}, attempt, { updatedAt: new Date().toISOString() });
    const next = merge(normalize(read(progressKey(), null)), progress);
    next.attempts[a.id] = a;
    commit(next);
    notify(a.id);
  }

  function attempts() {
    return Object.values(progress.attempts).sort((x, y) => (y.finishedAt || "").localeCompare(x.finishedAt || ""));
  }

  function replaceProgress(p) {
    commit(p);
  }

  function saveSettings(patch) {
    settings = Object.assign({}, settings, patch);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }

  function useAccount(uid) {
    account = uid || null;
    saveSettings({ account });
    progress = normalize(read(progressKey(), null));
  }

  function syncMeta() {
    const m = read(scoped(META_BASE, account), null) || {};
    return { cursor: m.cursor || 0, items: m.items || {}, attempts: m.attempts || {} };
  }

  function saveMeta(m) {
    localStorage.setItem(scoped(META_BASE, account), JSON.stringify(m));
  }

  function unsynced(maxAttempts) {
    const fresh = merge(normalize(read(progressKey(), null)), progress);
    const meta = syncMeta();
    const pick = (all, known) => Object.entries(all).filter(([id, v]) => known[id] !== v.updatedAt);
    return {
      items: Object.fromEntries(pick(fresh.items, meta.items)),
      attempts: Object.fromEntries(pick(fresh.attempts, meta.attempts).slice(0, maxAttempts || Infinity))
    };
  }

  function hasUnsynced() {
    const u = unsynced();
    return Object.keys(u.items).length + Object.keys(u.attempts).length > 0;
  }

  function markSynced(part, cursor) {
    const meta = syncMeta();
    for (const kind of ["items", "attempts"]) {
      for (const [id, v] of Object.entries(part[kind] || {})) meta[kind][id] = v.updatedAt;
    }
    if (cursor) meta.cursor = Math.max(meta.cursor, cursor);
    saveMeta(meta);
  }

  function mergeRemote(part, cursor) {
    const remote = normalize(part);
    commit(merge(progress, remote));
    markSynced(remote, cursor);
  }

  function hasLocalData() {
    const p = normalize(read(PROGRESS_BASE, null));
    return Object.keys(p.items).length + Object.keys(p.attempts).length > 0;
  }

  // Moves the progress saved without an account into the current account.
  function adoptLocal() {
    if (!account) return;
    commit(merge(progress, normalize(read(PROGRESS_BASE, null))));
    localStorage.removeItem(PROGRESS_BASE);
    const session = localStorage.getItem(SESSION_BASE);
    const own = scoped(SESSION_BASE, account);
    if (session && !localStorage.getItem(own)) {
      localStorage.setItem(own, session);
      localStorage.removeItem(SESSION_BASE);
    }
  }

  function forgetAccount(uid, withSession) {
    [PROGRESS_BASE, META_BASE].concat(withSession ? [SESSION_BASE] : []).forEach(base => localStorage.removeItem(scoped(base, uid)));
    if (account === uid) progress = normalize(null);
  }

  window.addEventListener("storage", e => {
    if (e.key === progressKey()) {
      progress = merge(normalize(read(progressKey(), null)), progress);
      externalListeners.forEach(fn => fn());
    } else if (e.key === SETTINGS_KEY) {
      settings = loadSettings();
      externalListeners.forEach(fn => fn());
    }
  });

  return {
    get settings() { return settings; },
    get progress() { return progress; },
    get account() { return account; },
    sessionKey: () => scoped(SESSION_BASE, account),
    useAccount,
    syncMeta,
    unsynced,
    hasUnsynced,
    markSynced,
    mergeRemote,
    hasLocalData,
    adoptLocal,
    forgetAccount,
    item,
    update,
    cycleStatus,
    saveAttempt,
    attempts,
    merge,
    normalize,
    replaceProgress,
    saveSettings,
    onChange(fn) { listeners.push(fn); },
    onExternalChange(fn) { externalListeners.push(fn); },
    reset() {
      progress = normalize(null);
      localStorage.setItem(progressKey(), JSON.stringify(progress));
      localStorage.removeItem(scoped(META_BASE, account));
    }
  };
})();
