window.Store = (function () {
  const PROGRESS_KEY = "cap.progress.v1";
  const SETTINGS_KEY = "cap.settings.v1";
  const STATUSES = ["todo", "doing", "done"];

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

  function normalize(p) {
    const out = { version: 1, items: {} };
    if (p && p.items && typeof p.items === "object") {
      for (const [id, v] of Object.entries(p.items)) {
        if (!v || typeof v !== "object") continue;
        out.items[id] = {
          status: STATUSES.includes(v.status) ? v.status : "todo",
          note: typeof v.note === "string" ? v.note : "",
          updatedAt: typeof v.updatedAt === "string" ? v.updatedAt : new Date(0).toISOString()
        };
      }
    }
    return out;
  }

  function saveProgress() {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }

  function item(id) {
    return progress.items[id] || { status: "todo", note: "", updatedAt: null };
  }

  function update(id, patch) {
    const current = item(id);
    progress.items[id] = Object.assign({}, current, patch, { updatedAt: new Date().toISOString() });
    saveProgress();
    listeners.forEach(fn => fn(id));
  }

  function cycleStatus(id) {
    const next = STATUSES[(STATUSES.indexOf(item(id).status) + 1) % STATUSES.length];
    update(id, { status: next });
    return next;
  }

  function merge(a, b) {
    const out = { version: 1, items: {} };
    const ids = new Set([...Object.keys(a.items), ...Object.keys(b.items)]);
    for (const id of ids) {
      const x = a.items[id];
      const y = b.items[id];
      if (!x) out.items[id] = y;
      else if (!y) out.items[id] = x;
      else out.items[id] = x.updatedAt >= y.updatedAt ? x : y;
    }
    return out;
  }

  function replaceProgress(p) {
    progress = normalize(p);
    saveProgress();
  }

  function saveSettings(patch) {
    settings = Object.assign({}, settings, patch);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }

  return {
    get settings() { return settings; },
    get progress() { return progress; },
    item,
    update,
    cycleStatus,
    merge,
    normalize,
    replaceProgress,
    saveSettings,
    onChange(fn) { listeners.push(fn); },
    reset() { progress = normalize(null); saveProgress(); }
  };
})();
