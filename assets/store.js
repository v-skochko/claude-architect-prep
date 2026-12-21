window.Store = (function () {
  const PROGRESS_KEY = "cap.progress.v1";
  const SETTINGS_KEY = "cap.settings.v1";
  const STATUSES = ["todo", "doing", "done"];
  const EPOCH = new Date(0).toISOString();

  const defaultSettings = {
    lang: "en",
    theme: "dark",
    owner: "v-skochko",
    repo: "claude-architect-prep",
    branch: "main",
    path: "data/progress.json",
    token: ""
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  let settings = Object.assign({}, defaultSettings, read(SETTINGS_KEY, {}));
  let progress = normalize(read(PROGRESS_KEY, null));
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
    progress = merge(normalize(read(PROGRESS_KEY, null)), normalize(next));
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }

  function item(id) {
    return progress.items[id] || { status: "todo", note: "", updatedAt: null };
  }

  function notify(id) {
    listeners.forEach(fn => fn(id));
  }

  function update(id, patch) {
    const fresh = normalize(read(PROGRESS_KEY, null));
    progress = merge(fresh, progress);
    const current = item(id);
    progress.items[id] = Object.assign({}, current, patch, { updatedAt: new Date().toISOString() });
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
    const next = merge(normalize(read(PROGRESS_KEY, null)), progress);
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

  window.addEventListener("storage", e => {
    if (e.key === PROGRESS_KEY) {
      progress = merge(normalize(read(PROGRESS_KEY, null)), progress);
      externalListeners.forEach(fn => fn());
    } else if (e.key === SETTINGS_KEY) {
      settings = Object.assign({}, defaultSettings, read(SETTINGS_KEY, {}));
      externalListeners.forEach(fn => fn());
    }
  });

  return {
    get settings() { return settings; },
    get progress() { return progress; },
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
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    }
  };
})();
