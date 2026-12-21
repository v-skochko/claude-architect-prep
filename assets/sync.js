window.Sync = (function () {
  let state = "idle";
  let lastError = "";
  let lastSyncedAt = null;
  let timer = null;
  let running = null;
  const listeners = [];

  function setState(s, err) {
    state = s;
    lastError = err || "";
    if (s === "ok") lastSyncedAt = new Date();
    listeners.forEach(fn => fn());
  }

  function cfg() {
    return Store.settings;
  }

  function configured() {
    const c = cfg();
    return Boolean(c.owner && c.repo && c.branch && c.path);
  }

  function canWrite() {
    return configured() && Boolean(cfg().token);
  }

  function url() {
    const c = cfg();
    const path = c.path.split("/").map(encodeURIComponent).join("/");
    return `https://api.github.com/repos/${encodeURIComponent(c.owner)}/${encodeURIComponent(c.repo)}/contents/${path}`;
  }

  function headers() {
    const h = { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
    if (cfg().token) h.Authorization = `Bearer ${cfg().token}`;
    return h;
  }

  function encode(text) {
    const bytes = new TextEncoder().encode(text);
    let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(bin);
  }

  function decode(b64) {
    const bin = atob(b64.replace(/\s/g, ""));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  async function fetchRemote() {
    const res = await fetch(`${url()}?ref=${encodeURIComponent(cfg().branch)}`, { headers: headers(), cache: "no-store" });
    if (res.status === 404) return { data: Store.normalize(null), sha: null, raw: null };
    if (!res.ok) throw new Error(`GET ${res.status}: ${(await res.text()).slice(0, 200)}`);
    const body = await res.json();
    const raw = decode(body.content || "");
    let parsed = null;
    try { parsed = JSON.parse(raw); } catch (e) { parsed = null; }
    return { data: Store.normalize(parsed), sha: body.sha, raw };
  }

  async function putRemote(data, sha) {
    const text = JSON.stringify(data, null, 2) + "\n";
    const body = {
      message: `progress: update ${new Date().toISOString()}`,
      content: encode(text),
      branch: cfg().branch
    };
    if (sha) body.sha = sha;
    const res = await fetch(url(), {
      method: "PUT",
      headers: Object.assign({ "Content-Type": "application/json" }, headers()),
      body: JSON.stringify(body)
    });
    if (res.status === 409 || res.status === 422) return false;
    if (!res.ok) throw new Error(`PUT ${res.status}: ${(await res.text()).slice(0, 200)}`);
    return true;
  }

  async function run(write) {
    if (!configured()) { setState("off"); return; }
    setState("busy");
    try {
      for (let attempt = 0; attempt < 3; attempt++) {
        const remote = await fetchRemote();
        Store.replaceProgress(Store.merge(Store.progress, remote.data));
        const merged = Store.progress;
        const mergedText = JSON.stringify(merged, null, 2) + "\n";
        if (!write || !canWrite() || mergedText === remote.raw) {
          setState(canWrite() ? "ok" : "readonly");
          return;
        }
        if (await putRemote(merged, remote.sha)) {
          setState("ok");
          return;
        }
      }
      throw new Error("Conflict: the file changed on GitHub three times in a row");
    } catch (e) {
      setState("error", e.message);
    }
  }

  function sync(write) {
    if (running) return running.then(() => sync(write));
    running = run(write).finally(() => { running = null; });
    return running;
  }

  return {
    get state() { return state; },
    get lastError() { return lastError; },
    get lastSyncedAt() { return lastSyncedAt; },
    configured,
    canWrite,
    pull: () => sync(false),
    push: () => sync(true),
    schedule() {
      if (!canWrite()) return;
      clearTimeout(timer);
      timer = setTimeout(() => sync(true), 4000);
    },
    onChange(fn) { listeners.push(fn); }
  };
})();
