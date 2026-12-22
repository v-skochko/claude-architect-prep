(function () {
  const C = window.PREP_CONTENT;
  const TABS = ["overview", "plan", "topics", "materials", "exam", "tips", "settings"];
  const view = document.getElementById("view");
  const openNotes = new Set();
  let materialFilter = "all";
  let materialQuery = "";
  let tipQuery = "";
  let moreOpen = false;

  const ICONS = {
    overview: '<rect x="3" y="3" width="8" height="10" rx="1.5"/><rect x="13" y="3" width="8" height="6" rx="1.5"/><rect x="13" y="11" width="8" height="10" rx="1.5"/><rect x="3" y="15" width="8" height="6" rx="1.5"/>',
    plan: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8.5 15l2.2 2.2 4.3-4.3"/>',
    topics: '<path d="M4 6h.01M4 12h.01M4 18h.01M9 6h11M9 12h11M9 18h11"/>',
    exam: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
    materials: '<path d="M12 6.5C10 5 7 4.5 3.5 4.5v14c3.5 0 6.5 .5 8.5 2 2-1.5 5-2 8.5-2v-14c-3.5 0-6.5 .5-8.5 2zM12 6.5v14"/>',
    tips: '<path d="M4 4.5h16v12h-8.5L7 20v-3.5H4zM8 9h8M8 12.5h5"/>',
    settings: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>',
    lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.5 5 12.5 0 18-5-5.5-5-12.5 0-18z"/>',
    dark: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    menu: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/>',
    note: '<path d="M4 20h4L19.5 8.5 15.5 4.5 4 16zM13 7l4 4"/>',
    more: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/>'
  };

  function icon(name) {
    const el = h("span", { class: "icon", "aria-hidden": "true" });
    el.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[name]}</svg>`;
    return el;
  }

  function lang() { return Store.settings.lang; }
  function t(key) { return (I18N[lang()] && I18N[lang()][key]) || I18N.en[key] || key; }
  function L(obj) { return obj ? (obj[lang()] || obj.en || "") : ""; }

  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "dataset") Object.assign(el.dataset, v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children.flat(Infinity)) {
      if (c === null || c === undefined || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  function currentTab() {
    const tab = location.hash.replace("#", "").split("/")[0];
    return TABS.includes(tab) ? tab : "overview";
  }

  function allPlanItems() { return C.plan.flatMap(w => w.items); }
  function allTopics() { return C.domains.flatMap(d => d.topics); }

  function doneShare(items) {
    if (!items.length) return 0;
    return items.filter(i => Store.item(i.id).status === "done").length / items.length;
  }

  function countDone(items) {
    return items.filter(i => Store.item(i.id).status === "done").length;
  }

  function pct(x) { return `${Math.round(x * 100)}%`; }

  function bar(x) { return h("div", { class: "bar" }, h("span", { style: `width:${pct(x)}` })); }

  function navCount(id) {
    const count = items => `${countDone(items)}/${items.length}`;
    if (id === "plan") return count(allPlanItems());
    if (id === "topics") return count(allTopics());
    if (id === "materials") return count(C.materials);
    if (id === "exam") {
      const last = ExamView.summary().last;
      return last ? String(last.scaled) : "";
    }
    return "";
  }

  function navLink(id) {
    const active = id === currentTab();
    return h("a", { class: "nav-link", href: `#${id}`, title: t(`tab.${id}`), "aria-current": active ? "page" : null, dataset: { fk: `nav-${id}` } },
      icon(id), h("span", { class: "nav-label" }, t(`tab.${id}`)), h("span", { class: "nav-count" }, navCount(id)));
  }

  function navButton(name, label, onclick, extra) {
    return h("button", { type: "button", class: "nav-link", title: label, "aria-label": label, onclick, dataset: { fk: `nav-${name}` }, ...extra },
      icon(name), h("span", { class: "nav-label" }, label));
  }

  function accountLink() {
    const link = navLink("settings");
    link.querySelector(".nav-label").textContent = Sync.user ? Sync.user.email : t("tab.settings");
    link.querySelector(".nav-count").replaceWith(h("span", { class: "sync-dot" }));
    return link;
  }

  function preferenceButtons() {
    const next = Store.settings.theme === "dark" ? "light" : "dark";
    const theme = navButton(next, t(next === "light" ? "nav.toLight" : "nav.toDark"), () => { Store.saveSettings({ theme: next }); render(); });
    theme.dataset.fk = "nav-theme";
    return [
      navButton("lang", t("nav.lang"), () => { Store.saveSettings({ lang: lang() === "en" ? "uk" : "en" }); render(); }),
      theme
    ];
  }

  function renderChrome() {
    const root = document.documentElement;
    const focused = currentTab() === "exam" && ExamView.wide();
    const closed = focused || Store.settings.menu === "closed";
    root.lang = lang();
    root.dataset.theme = Store.settings.theme;
    root.dataset.menu = closed ? "closed" : "open";
    const group = key => h("div", { class: "nav-group" }, t(key));

    document.getElementById("sidebar").replaceChildren(
      h("div", { class: "brand" }, h("span", { class: "brand-mark", "aria-hidden": "true" }, "◆"), h("span", { class: "brand-name" }, "Claude Architect Prep")),
      h("nav", { "aria-label": t("nav.main") },
        group("nav.prepare"), ["overview", "plan", "topics"].map(navLink),
        group("nav.practice"), navLink("exam"),
        group("nav.reference"), ["materials", "tips"].map(navLink)),
      h("div", { class: "nav-foot" },
        accountLink(),
        preferenceButtons(),
        focused ? null : navButton("menu", t(closed ? "nav.expand" : "nav.collapse"), () => { Store.saveSettings({ menu: closed ? "open" : "closed" }); render(); }, { "aria-expanded": String(!closed) })));

    const bottom = document.getElementById("bottombar");
    bottom.setAttribute("aria-label", t("nav.main"));
    bottom.replaceChildren(
      ...["overview", "plan", "topics", "exam"].map(id => {
        const link = navLink(id);
        if (id === "exam") link.querySelector(".nav-label").textContent = t("nav.examShort");
        return link;
      }),
      navButton("more", t("nav.more"), () => { moreOpen = !moreOpen; renderChrome(); }, {
        "aria-expanded": String(moreOpen),
        "aria-current": ["materials", "tips", "settings"].includes(currentTab()) ? "page" : null
      })
    );
    const sheet = document.getElementById("moreSheet");
    sheet.classList.toggle("open", moreOpen);
    sheet.replaceChildren(navLink("materials"), navLink("tips"), accountLink(), ...preferenceButtons());
    renderSyncDot();
  }

  function syncLabel() {
    if (Sync.state === "error") return `${t("sync.error")}: ${Sync.lastError}`;
    if (Sync.state === "ok") return `${t("sync.ok")} ${Sync.lastSyncedAt ? Sync.lastSyncedAt.toLocaleTimeString() : ""}`;
    return t(`sync.${Sync.state}`);
  }

  function renderSyncDot() {
    document.querySelectorAll(".sync-dot").forEach(dot => {
      dot.dataset.state = Sync.state;
      dot.title = syncLabel();
    });
    const banner = document.getElementById("syncBanner");
    if (!banner) return;
    if (Sync.state !== "error") {
      banner.hidden = true;
      banner.replaceChildren();
      return;
    }
    banner.hidden = false;
    banner.replaceChildren(
      h("span", { class: "sync-banner-text" }, `${t("sync.error")}: ${Sync.lastError}`),
      h("button", { type: "button", onclick: () => Sync.syncNow() }, t("sync.retry")),
      h("button", { type: "button", onclick: () => { location.hash = "settings"; } }, t("sync.settings"))
    );
  }

  function noteArea(id, attrs) {
    let timer = null;
    const area = h("textarea", { placeholder: t("note.placeholder"), ...attrs });
    const save = () => {
      clearTimeout(timer);
      if (area.value !== Store.item(id).note) Store.update(id, { note: area.value });
    };
    area.value = Store.item(id).note;
    area.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(save, 500); });
    area.addEventListener("blur", save);
    return area;
  }

  // One click moves the status on: not started, in progress, done.
  function tick(id, labels, name) {
    const status = Store.item(id).status;
    const label = t(`${labels}.${status}`);
    return h("button", {
      type: "button",
      class: "tick",
      title: label,
      "aria-label": `${label}: ${name}`,
      dataset: { status, fk: `tick-${id}` },
      onclick: () => { Store.cycleStatus(id); render(); }
    }, h("span", {}, status === "done" ? "✓" : ""));
  }

  function noteButton(id) {
    const hasNote = Boolean(Store.item(id).note);
    return h("button", {
      type: "button",
      class: `note-btn${hasNote ? " has-note" : ""}`,
      title: t("note"),
      "aria-label": t("note"),
      "aria-expanded": String(openNotes.has(id)),
      dataset: { fk: `note-${id}` },
      onclick: () => {
        if (openNotes.has(id)) openNotes.delete(id); else openNotes.add(id);
        render();
        const area = openNotes.has(id) && view.querySelector(`[data-note="${id}"]`);
        if (area) area.focus();
      }
    }, icon("note"));
  }

  function noteBox(id) {
    if (openNotes.has(id)) return h("div", { class: "note-box" }, noteArea(id, { "aria-label": t("note"), dataset: { note: id } }));
    const note = Store.item(id).note;
    return note ? h("p", { class: "note-preview" }, note) : null;
  }

  function doingLabel(id, labels) {
    return Store.item(id).status === "doing" ? h("span", { class: "doing" }, t(`${labels}.doing`)) : null;
  }

  // Filters the cards already on the page, so typing never loses the cursor.
  function searchBox(value, onQuery) {
    const input = h("input", { type: "search", class: "search", placeholder: t("search"), "aria-label": t("search") });
    const empty = h("p", { class: "note-muted", hidden: true }, t("search.none"));
    const apply = () => {
      const q = input.value.trim().toLowerCase();
      onQuery(input.value);
      const cards = [...view.querySelectorAll("[data-search]")];
      cards.forEach(el => { el.hidden = !el.dataset.search.includes(q); });
      view.querySelectorAll("[data-group]").forEach(g => { g.hidden = !g.querySelector("[data-search]:not([hidden])"); });
      empty.hidden = cards.some(el => !el.hidden);
    };
    input.value = value;
    input.addEventListener("input", apply);
    if (value) queueMicrotask(apply);
    return { input, empty };
  }

  function weightedReadiness() {
    return C.domains.reduce((sum, d) => sum + d.weight * doneShare(d.topics), 0) /
      C.domains.reduce((sum, d) => sum + d.weight, 0);
  }

  function stat(tab, label, value, small, share) {
    return h("a", { class: "stat", href: `#${tab}` },
      h("div", { class: "stat-label" }, label),
      h("div", { class: "stat-value" }, value, " ", h("small", {}, small)),
      bar(share));
  }

  function firstOpen(items) {
    return items.find(i => Store.item(i.id).status === "doing") || items.find(i => Store.item(i.id).status === "todo") || null;
  }

  // A topic in progress comes first, then the domain with the most exam weight still to cover.
  function nextTopic() {
    const doing = allTopics().find(i => Store.item(i.id).status === "doing");
    if (doing) return doing;
    const left = d => d.weight * (1 - doneShare(d.topics));
    return firstOpen([...C.domains].sort((a, b) => left(b) - left(a))[0].topics);
  }

  function nextCard(label, item, from, href, action, primary) {
    return h("div", { class: "next" },
      h("div", { class: "next-label" }, label),
      h("p", { class: "next-title" }, item ? L(item.text) : t("overview.allDone")),
      item ? h("p", { class: "next-from" }, from) : null,
      h("div", { class: "btn-row" },
        h("button", { type: "button", class: primary ? "btn-primary" : "", onclick: () => { location.hash = item ? href : "exam"; } }, item ? action : t("overview.toExam"))));
  }

  function renderOverview() {
    const plan = allPlanItems();
    const topics = allTopics();
    const w = weightedReadiness();
    const mock = ExamView.summary().last;
    const task = firstOpen(plan);
    const topic = nextTopic();
    const week = task && C.plan.find(x => x.items.includes(task));
    const domain = topic && C.domains.find(d => d.topics.includes(topic));
    const ofTotal = items => `${t("of")} ${items.length}`;
    return h("div", { class: "ov" },
      h("section", { class: "card ov-ready" },
        h("div", { class: "ring", style: `--p:${Math.round(w * 100)}` }, h("b", {}, pct(w))),
        h("div", { class: "ready-text" }, h("h1", {}, t("overview.title")), h("p", {}, t("overview.weightedHint")))),
      h("section", { class: "card ov-next" },
        nextCard(t("overview.nextTopic"), topic, domain ? `${L(domain.title)} · ${domain.weight}% ${t("overview.ofExam")}` : "", topic ? `topics/${topic.id}` : "", t("overview.openTopic"), true),
        nextCard(t("overview.nextTask"), task, week ? L(week.title) : "", "plan", t("overview.openPlan"), false)),
      h("section", { class: "card ov-stats" },
        stat("plan", t("overview.plan"), countDone(plan), ofTotal(plan), doneShare(plan)),
        stat("topics", t("overview.topics"), countDone(topics), ofTotal(topics), doneShare(topics)),
        stat("materials", t("overview.materials"), countDone(C.materials), ofTotal(C.materials), doneShare(C.materials)),
        stat("exam", t("overview.mockShort"), mock ? mock.scaled : "—", t("overview.mockTarget"), mock ? Math.max(0, (mock.scaled - 100) / 900) : 0)),
      h("section", { class: "card ov-domains" },
        h("h2", {}, t("overview.domains")),
        C.domains.map(d => h("a", { class: "domain-row", href: `#topics/${(firstOpen(d.topics) || d.topics[0]).id}` },
          h("span", { class: "domain-name" }, L(d.title)),
          h("span", { class: "domain-num" }, `${countDone(d.topics)}/${d.topics.length} · ${d.weight}% ${t("overview.ofExam")}`),
          bar(doneShare(d.topics))))),
      h("section", { class: "card ov-facts" },
        h("h2", {}, t("overview.exam")),
        h("ul", { class: "facts" }, C.exam.facts.map(f => h("li", {}, L(f)))),
        h("div", { class: "note-muted" }, L(C.exam.note)))
    );
  }

  function splitWeek(title) {
    const at = title.indexOf(" · ");
    return at < 0 ? ["", title] : [title.slice(0, at), title.slice(at + 3)];
  }

  function renderPlan() {
    const current = C.plan.find(w => countDone(w.items) < w.items.length);
    return [
      h("header", { class: "page-head" }, h("h1", {}, t("plan.title")), h("p", { class: "sub" }, t("plan.sub"))),
      h("div", { class: "weeks" }, C.plan.map(week => {
        const [no, title] = splitWeek(L(week.title));
        return h("section", { class: `card week${week === current ? " current" : ""}` },
          h("div", { class: "week-top" },
            h("span", { class: "week-no" }, no, week === current ? ` · ${t("plan.now")}` : ""),
            h("span", { class: "group-count" }, `${countDone(week.items)} ${t("of")} ${week.items.length}`)),
          h("h2", {}, title),
          bar(doneShare(week.items)),
          h("ul", { class: "tasks" }, week.items.map(i =>
            h("li", { class: "task", dataset: { status: Store.item(i.id).status } },
              tick(i.id, "status", L(i.text)),
              h("div", { class: "task-text" }, L(i.text), doingLabel(i.id, "status"), noteBox(i.id)),
              noteButton(i.id)))));
      }))
    ];
  }

  function splitNumber(text) {
    const m = /^(\d+\.\d+)\s+(.*)$/.exec(text);
    return m ? [m[1], m[2]] : ["", text];
  }

  function sentences(text) {
    return text.split(/(?<=[.!?])\s+(?=["“«(]?[A-ZА-ЯІЇЄҐ])/);
  }

  function statusPicker(id) {
    const current = Store.item(id).status;
    return h("div", { class: "segmented", role: "group", "aria-label": t("topics.status") }, ["todo", "doing", "done"].map(s =>
      h("button", { type: "button", "aria-pressed": String(s === current), dataset: { fk: `st-${s}` }, onclick: () => {
        if (s !== current) Store.update(id, { status: s });
        render();
      } }, t(`status.${s}`))));
  }

  function renderTopics() {
    const topics = allTopics();
    const wanted = location.hash.split("/")[1];
    const picked = topics.find(i => i.id === wanted);
    const topic = picked || firstOpen(topics) || topics[0];
    const domain = C.domains.find(d => d.topics.includes(topic));
    const at = topics.indexOf(topic);
    const step = (item, label) => item ? h("a", { href: `#topics/${item.id}` }, label(L(item.text))) : h("span", {});

    return h("div", { class: `topics${picked ? " picked" : ""}` },
      h("nav", { class: "topic-list", "aria-label": t("topics.title"), dataset: { scroll: "topics" } },
        h("div", { class: "topic-list-head" }, h("h1", {}, t("topics.title")), h("p", {}, t("topics.short"))),
        C.domains.map(d => [
          h("h2", { class: "topic-group" }, L(d.title), h("span", {}, `${countDone(d.topics)}/${d.topics.length} · ${d.weight}%`)),
          d.topics.map(i => {
            const [num, name] = splitNumber(L(i.text));
            const status = Store.item(i.id).status;
            return h("a", { class: "topic-link", href: `#topics/${i.id}`, "aria-current": i === topic ? "true" : null, dataset: { status, fk: `topic-${i.id}` } },
              h("span", { class: "dot", dataset: { status }, role: "img", "aria-label": t(`status.${status}`) }), h("span", { class: "topic-num" }, num), h("span", {}, name));
          })
        ])),
      h("article", { class: "topic-detail" },
        h("a", { class: "topic-back", href: "#topics" }, `← ${t("topics.back")}`),
        h("p", { class: "topic-from" }, `${L(domain.title)} · ${domain.weight}% ${t("overview.ofExam")}`),
        h("div", { class: "topic-top" }, h("h2", {}, L(topic.text)), statusPicker(topic.id)),
        h("div", { class: "topic-body" },
          h("ul", { class: "points" }, sentences(L(topic.desc)).map(x => h("li", {}, x))),
          h("div", { class: "topic-note" }, h("label", { for: "topicNote" }, t("topics.note")), noteArea(topic.id, { id: "topicNote" }))),
        h("div", { class: "topic-foot" }, step(topics[at - 1], x => `← ${x}`), step(topics[at + 1], x => `${x} →`)))
    );
  }

  function renderMaterials() {
    const kinds = ["all", ...new Set(C.materials.map(m => m.kind))];
    const ofKind = k => C.materials.filter(m => k === "all" || m.kind === k);
    const search = searchBox(materialQuery, q => { materialQuery = q; });
    return [
      h("header", { class: "page-head" },
        h("h1", {}, t("materials.title")),
        h("p", { class: "sub" }, t("materials.sub"))),
      h("div", { class: "toolbar" },
        search.input,
        h("div", { class: "filters" }, kinds.map(k =>
          h("button", { type: "button", class: k === materialFilter ? "active" : "", "aria-pressed": String(k === materialFilter), dataset: { fk: `kind-${k}` }, onclick: () => { materialFilter = k; render(); } },
            k === "all" ? t("filter.all") : t(`kind.${k}`), h("span", { class: "n" }, ofKind(k).length))))),
      search.empty,
      h("div", { class: "materials" }, ofKind(materialFilter).map(m => {
        const host = new URL(m.url).hostname.replace(/^www\./, "");
        return h("article", { class: "card material", dataset: { status: Store.item(m.id).status, search: `${L(m.title)} ${host} ${t(`kind.${m.kind}`)}`.toLowerCase() } },
          tick(m.id, "read", L(m.title)),
          h("div", { class: "task-text" },
            h("a", { href: m.url, target: "_blank", rel: "noopener noreferrer" }, L(m.title)),
            h("div", { class: "note-muted" }, h("span", { class: "kind" }, t(`kind.${m.kind}`)), ` · ${host}`, doingLabel(m.id, "read")),
            noteBox(m.id)),
          noteButton(m.id));
      }))
    ];
  }

  function renderTips() {
    const T = window.PREP_TIPS;
    if (!T) return [h("h1", {}, t("tips.title")), h("div", { class: "card placeholder" }, t("tips.missing"))];
    const search = searchBox(tipQuery, q => { tipQuery = q; });
    return [
      h("header", { class: "page-head" },
        h("h1", {}, t("tips.title")),
        h("p", { class: "sub" }, t("tips.sub"))),
      h("div", { class: "toolbar" }, search.input),
      search.empty,
      T.groups.map(g => h("section", { class: "tip-group", dataset: { group: "" } },
        h("h2", {}, L(g.title)),
        h("div", { class: "tips-grid" }, g.cards.map(c =>
          h("article", { class: "tip", dataset: { search: [c.stat, c.title, c.text, c.note].map(L).join(" ").toLowerCase() } },
            c.stat ? h("div", { class: "tip-stat" }, L(c.stat)) : null,
            h("h3", { class: "tip-title" }, L(c.title)),
            h("p", { class: "tip-text" }, L(c.text)),
            c.note ? h("p", { class: "tip-note" }, L(c.note)) : null))))),
      h("p", { class: "note-muted" }, t("tips.disclaimer"))
    ];
  }

  function renderExam() {
    return ExamView.render();
  }

  function accountCard() {
    const status = h("p", { class: "sync-line" }, h("span", { class: "sync-dot", dataset: { state: Sync.state } }), h("span", {}, syncLabel()));
    const signedIn = Boolean(Sync.user);
    return h("section", { class: "card" },
      h("h2", {}, t("settings.account")),
      signedIn ? h("p", {}, `${t("settings.signedIn")} `, h("strong", {}, Sync.user.email)) : h("p", {}, t("settings.signedOut")),
      status,
      h("div", { class: "btn-row" }, signedIn
        ? [
          h("button", { type: "button", class: "btn-primary", onclick: () => Sync.syncNow() }, t("settings.push")),
          h("button", { type: "button", onclick: () => Sync.signOut() }, t("settings.signOut"))
        ]
        : h("button", { type: "button", class: "btn-primary", onclick: () => Sync.signIn() }, t("settings.signIn"))));
  }

  function adoptCard() {
    if (!Sync.user || !Store.hasLocalData()) return null;
    return h("div", { class: "card" },
      h("p", {}, t("settings.adoptText")),
      h("div", { class: "btn-row" },
        h("button", { type: "button", class: "btn-primary", onclick: () => {
          Store.adoptLocal();
          ExamView.accountChanged();
          render();
          Sync.syncNow();
        } }, t("settings.adopt"))));
  }

  function renderSettings() {
    const message = h("div", { class: "log" });
    const fileInput = h("input", { type: "file", accept: "application/json", style: "display:none" });
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files[0];
      if (!file) return;
      try {
        const imported = Store.normalize(JSON.parse(await file.text()));
        Store.replaceProgress(Store.merge(Store.progress, imported));
        render();
        Sync.schedule();
      } catch (e) {
        message.textContent = e.message;
      }
    });

    return [
      h("header", { class: "page-head" },
        h("h1", {}, t("settings.title")),
        h("p", { class: "sub" }, t("settings.sub"))),
      adoptCard(),
      h("div", { class: "settings-grid" },
        accountCard(),
        h("section", { class: "card" },
          h("h2", {}, t("settings.copy")),
          h("p", {}, t("settings.copyText")),
          h("div", { class: "btn-row" },
            h("button", { type: "button", onclick: exportJson }, t("settings.export")),
            h("button", { type: "button", onclick: () => fileInput.click() }, t("settings.import"))),
          message,
          fileInput),
        h("section", { class: "card" },
          h("h2", {}, t("settings.remove")),
          h("p", {}, t(Sync.user ? "settings.removeTextIn" : "settings.removeText")),
          h("div", { class: "btn-row" },
            h("button", { type: "button", onclick: () => {
              if (!confirm(t("settings.resetConfirm"))) return;
              Store.reset();
              render();
              Sync.restart();
            } }, t("settings.reset")),
            Sync.user ? h("button", { type: "button", class: "btn-danger", onclick: () => {
              if (confirm(t("settings.deleteConfirm"))) Sync.deleteMyData();
            } }, t("settings.delete")) : null)))
    ];
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(Store.progress, null, 2) + "\n"], { type: "application/json" });
    const a = h("a", { href: URL.createObjectURL(blob), download: "progress.json" });
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const renderers = {
    overview: renderOverview,
    plan: renderPlan,
    topics: renderTopics,
    materials: renderMaterials,
    exam: renderExam,
    tips: renderTips,
    settings: renderSettings
  };

  function render() {
    const scroll = window.scrollY;
    const focus = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.fk : null;
    const inner = new Map([...view.querySelectorAll("[data-scroll]")].map(el => [el.dataset.scroll, el.scrollTop]));
    const tab = currentTab();
    renderChrome();
    view.replaceChildren(...[renderers[tab]()].flat(Infinity).filter(c => c !== null && c !== undefined && c !== false));
    window.scrollTo(0, scroll);
    view.querySelectorAll("[data-scroll]").forEach(el => {
      el.scrollTop = inner.get(el.dataset.scroll) || 0;
      const current = el.querySelector('[aria-current="true"]');
      if (!current) return;
      const box = el.getBoundingClientRect();
      const item = current.getBoundingClientRect();
      if (item.top < box.top + 60 || item.bottom > box.bottom) el.scrollTop += item.top - box.top - box.height / 3;
    });
    if (focus) {
      const target = [...document.querySelectorAll(`[data-fk="${focus}"]`)].find(el => el.offsetWidth);
      if (target) target.focus({ preventScroll: true });
    }
  }

  function safeToRerender() {
    if (currentTab() === "exam" && ExamView.busy()) return false;
    return !document.activeElement || !document.activeElement.matches("textarea, input");
  }

  document.addEventListener("click", e => {
    // composedPath still holds the clicked button after renderChrome has replaced it.
    const inside = e.composedPath().some(el => el.id === "moreSheet" || el.id === "bottombar");
    if (!moreOpen || inside) return;
    moreOpen = false;
    renderChrome();
  });

  window.addEventListener("hashchange", () => { moreOpen = false; window.scrollTo(0, 0); render(); });
  Store.onChange(() => Sync.schedule());
  Store.onExternalChange(() => {
    if (safeToRerender()) render(); else renderChrome();
  });
  Sync.onChange(() => {
    renderSyncDot();
    if ((Sync.state === "ok" || currentTab() === "settings") && safeToRerender()) render();
  });
  Sync.onAccountChange(() => {
    ExamView.accountChanged();
    render();
  });

  ExamView.init({ h, t, L, lang, rerender: render });
  render();
  Sync.init();
})();
