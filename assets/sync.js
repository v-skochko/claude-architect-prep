// Progress sync with Cloud Firestore.
//   users/{uid}                 { items: { itemId: { status, note, updatedAt } } }
//   users/{uid}/attempts/{id}   one finished exam or study attempt
// Listeners only merge into Store and never cause a write by themselves; a write happens
// only for records whose updatedAt differs from the last synced one, so there is no write loop.
window.Sync = (function () {
  const SDK = "https://www.gstatic.com/firebasejs/13.5.1/";
  const MAX_ATTEMPTS_PER_WRITE = 100;
  const CURSOR_OVERLAP_MS = 60000;

  let state = Store.account ? "busy" : "off";
  let lastError = "";
  let lastSyncedAt = null;
  let user = null;
  let auth = null;
  let authApi = null;
  let db = null;
  let fs = null;
  let sdkPromise = null;
  let timer = null;
  let running = null;
  let unsubscribers = [];
  let generation = 0;
  let ready = { items: false, attempts: false };
  const listeners = [];
  const accountListeners = [];

  function setState(s, err) {
    state = s;
    lastError = err || "";
    if (s === "ok") lastSyncedAt = new Date();
    listeners.forEach(fn => fn());
  }

  function fail(e) {
    const code = (e && e.code) || "";
    if (code.includes("permission-denied")) {
      stopListening();
      setState("denied");
    } else if (!navigator.onLine || code.includes("unavailable")) {
      setState("offline");
    } else {
      setState("error", (e && e.message) || String(e));
    }
  }

  function loadAuth() {
    if (!sdkPromise) {
      sdkPromise = (async () => {
        const [appApi, aApi] = await Promise.all([import(`${SDK}firebase-app.js`), import(`${SDK}firebase-auth.js`)]);
        const app = appApi.getApps()[0] || appApi.initializeApp(window.FIREBASE_CONFIG);
        authApi = aApi;
        auth = aApi.getAuth(app);
        aApi.onAuthStateChanged(auth, onUser);
      })().catch(e => { sdkPromise = null; throw e; });
    }
    return sdkPromise;
  }

  async function loadFirestore() {
    if (db) return;
    const api = await import(`${SDK}firebase-firestore.js`);
    fs = api;
    db = api.getFirestore(auth.app);
  }

  async function onUser(next) {
    user = next;
    stopListening();
    clearTimeout(timer);
    const uid = next ? next.uid : null;
    if (Store.account !== uid) Store.useAccount(uid);
    accountListeners.forEach(fn => fn());
    if (!next) { setState("off"); return; }
    await listen();
  }

  function stopListening() {
    generation++;
    unsubscribers.forEach(fn => fn());
    unsubscribers = [];
    ready = { items: false, attempts: false };
  }

  function userRef(uid) { return fs.doc(db, "users", uid); }
  function attemptsRef(uid) { return fs.collection(db, "users", uid, "attempts"); }

  async function listen() {
    stopListening();
    const gen = generation;
    const uid = user.uid;
    setState(navigator.onLine ? "busy" : "offline");
    try {
      await loadFirestore();
    } catch (e) {
      if (gen === generation) fail(e);
      return;
    }
    if (gen !== generation) return;

    const onError = e => { if (gen === generation) fail(e); };
    const options = { includeMetadataChanges: true };

    unsubscribers.push(fs.onSnapshot(userRef(uid), options, snap => {
      if (gen !== generation || snap.metadata.fromCache) return;
      if (snap.exists()) Store.mergeRemote({ items: snap.data().items || {} });
      arrived("items");
    }, onError));

    const since = fs.Timestamp.fromMillis(Math.max(0, Store.syncMeta().cursor - CURSOR_OVERLAP_MS));
    const recent = fs.query(attemptsRef(uid), fs.where("syncedAt", ">=", since), fs.orderBy("syncedAt"));
    unsubscribers.push(fs.onSnapshot(recent, options, snap => {
      if (gen !== generation || snap.metadata.fromCache) return;
      const attempts = {};
      let cursor = 0;
      snap.docChanges().forEach(change => {
        if (change.type === "removed") return;
        const { syncedAt, ...attempt } = change.doc.data();
        if (!syncedAt) return;
        attempts[change.doc.id] = attempt;
        cursor = Math.max(cursor, syncedAt.toMillis());
      });
      if (cursor) Store.mergeRemote({ attempts }, cursor);
      arrived("attempts");
    }, onError));
  }

  function arrived(part) {
    ready[part] = true;
    if (!ready.items || !ready.attempts) return;
    if (Store.hasUnsynced()) flush();
    else if (!running) setState("ok");
  }

  async function writeOnce(uid) {
    const { items, attempts } = Store.unsynced(MAX_ATTEMPTS_PER_WRITE);
    await fs.runTransaction(db, async tx => {
      if (Object.keys(items).length) {
        const snap = await tx.get(userRef(uid));
        const remote = (snap.exists() && snap.data().items) || {};
        const changed = {};
        for (const [id, item] of Object.entries(items)) {
          if (!remote[id] || item.updatedAt > remote[id].updatedAt) changed[id] = item;
        }
        if (Object.keys(changed).length) {
          tx.set(userRef(uid), { items: changed, updatedAt: fs.serverTimestamp() }, { merge: true });
        }
      }
      for (const [id, attempt] of Object.entries(attempts)) {
        tx.set(fs.doc(attemptsRef(uid), id), Object.assign(JSON.parse(JSON.stringify(attempt)), { syncedAt: fs.serverTimestamp() }));
      }
    });
    if (Store.account === uid) Store.markSynced({ items, attempts });
  }

  function flush() {
    if (!user || !ready.items || !ready.attempts) return Promise.resolve();
    if (running) return running;
    clearTimeout(timer);
    const gen = generation;
    const uid = user.uid;
    running = (async () => {
      if (!navigator.onLine) { setState("offline"); return; }
      setState("busy");
      try {
        while (gen === generation && Store.hasUnsynced()) await writeOnce(uid);
        if (gen === generation) setState("ok");
      } catch (e) {
        if (gen === generation) fail(e);
      }
    })().finally(() => {
      running = null;
      // The account changed or the listeners restarted during the write.
      if (gen !== generation && ready.items && ready.attempts) arrived("items");
    });
    return running;
  }

  async function syncNow() {
    if (!user) return;
    if (ready.items && ready.attempts) await flush();
    else await listen();
  }

  async function signIn() {
    try {
      await loadAuth();
      const provider = new authApi.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await authApi.signInWithPopup(auth, provider);
    } catch (e) {
      const code = (e && e.code) || "";
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return;
      setState("error", (e && e.message) || String(e));
    }
  }

  // The local copy of an account is removed on sign-out only when everything in it is already in the cloud.
  async function signOut() {
    if (!user) return;
    const uid = user.uid;
    await flush();
    const safeToForget = !Store.hasUnsynced();
    await authApi.signOut(auth);
    if (safeToForget) Store.forgetAccount(uid);
  }

  async function deleteMyData() {
    if (!user) return;
    const current = user;
    const uid = current.uid;
    if (running) await running;
    stopListening();
    clearTimeout(timer);
    setState("busy");
    try {
      await loadFirestore();
      const docs = (await fs.getDocsFromServer(attemptsRef(uid))).docs;
      for (let i = 0; i < docs.length; i += 400) {
        const batch = fs.writeBatch(db);
        docs.slice(i, i + 400).forEach(d => batch.delete(d.ref));
        await batch.commit();
      }
      await fs.deleteDoc(userRef(uid));
    } catch (e) {
      fail(e);
      return;
    }
    try {
      await authApi.deleteUser(current);
    } catch (e) {
      await authApi.signOut(auth);
    }
    Store.forgetAccount(uid, true);
  }

  window.addEventListener("online", () => syncNow());
  window.addEventListener("offline", () => { if (user) setState("offline"); });

  return {
    get state() { return state; },
    get lastError() { return lastError; },
    get lastSyncedAt() { return lastSyncedAt; },
    get user() { return user ? { email: user.email, name: user.displayName } : null; },
    init() {
      return loadAuth().catch(e => { if (Store.account) fail(e); else setState("off"); });
    },
    signIn,
    signOut,
    deleteMyData,
    syncNow,
    restart: () => (user ? listen() : Promise.resolve()),
    schedule() {
      if (!user) return;
      clearTimeout(timer);
      timer = setTimeout(flush, 4000);
    },
    onChange(fn) { listeners.push(fn); },
    onAccountChange(fn) { accountListeners.push(fn); }
  };
})();
