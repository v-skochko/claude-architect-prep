(function () {
  const C = window.PREP_CONTENT;
  const TABS = ["overview", "plan", "topics", "materials", "exam", "tips", "settings"];
  const view = document.getElementById("view");
  const openNotes = new Set();
  let materialFilter = "all";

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
    const tab = location.hash.replace("#", "");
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

  function renderChrome() {
    document.documentElement.lang = lang();
    document.documentElement.dataset.theme = Store.settings.theme;
    const tabs = document.getElementById("tabs");
    tabs.replaceChildren(...TABS.map(id =>
      h("button", { type: "button", class: id === currentTab() ? "active" : "", onclick: () => { location.hash = id; } }, t(`tab.${id}`))
    ));
    document.getElementById("langToggle").textContent = lang() === "en" ? "UA" : "EN";
    document.getElementById("themeToggle").textContent = Store.settings.theme === "dark" ? "☀" : "☾";
    renderSyncDot();
    const topbar = document.querySelector(".topbar");
    if (topbar) document.documentElement.style.setProperty("--topbar-h", `${topbar.offsetHeight}px`);
  }

  function syncLabel() {
    if (!Sync.configured()) return t("sync.off");
    if (Sync.state === "busy") return t("sync.busy");
    if (Sync.state === "error") return `${t("sync.error")}: ${Sync.lastError}`;
    if (Sync.state === "readonly") return t("sync.readonly");
    if (Sync.state === "ok") return `${t("sync.ok")} ${Sync.lastSyncedAt ? Sync.lastSyncedAt.toLocaleTimeString() : ""}`;
    return t("sync.idle");
  }

  function renderSyncDot() {
    const dot = document.getElementById("syncDot");
    dot.dataset.state = Sync.state;
    dot.title = syncLabel();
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
      h("button", { type: "button", onclick: () => Sync.push() }, t("sync.retry")),
      h("button", { type: "button", onclick: () => { location.hash = "settings"; } }, t("sync.settings"))
    );
  }

  function statusButton(id, labels) {
    const status = Store.item(id).status;
    return h("button", {
      type: "button",
      class: "status",
      dataset: { status },
      onclick: () => { Store.cycleStatus(id); render(); }
    }, t(`${labels}.${status}`));
  }

  function noteButton(id) {
    const hasNote = Boolean(Store.item(id).note);
    return h("button", {
      type: "button",
      class: `note-btn${hasNote ? " has-note" : ""}`,
      onclick: () => {
        if (openNotes.has(id)) openNotes.delete(id); else openNotes.add(id);
        render();
      }
    }, t("note"));
  }

  function noteBox(id) {
    if (!openNotes.has(id)) return null;
    let timer = null;
    const area = h("textarea", { placeholder: t("note.placeholder") });
    area.value = Store.item(id).note;
    area.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => Store.update(id, { note: area.value }), 500);
    });
    area.addEventListener("blur", () => {
      clearTimeout(timer);
      if (area.value !== Store.item(id).note) Store.update(id, { note: area.value });
    });
    return h("div", { class: "note-box" }, area);
  }

  function itemRow(id, content, labels) {
    return h("div", { class: "item", dataset: { status: Store.item(id).status } },
      h("div", { class: "item-row" },
        h("div", { class: "item-text" }, content),
        h("div", { class: "item-actions" }, noteButton(id), statusButton(id, labels))
      ),
      noteBox(id)
    );
  }

  function weightedReadiness() {
    return C.domains.reduce((sum, d) => sum + d.weight * doneShare(d.topics), 0) /
      C.domains.reduce((sum, d) => sum + d.weight, 0);
  }

  function statCard(label, value, share) {
    return h("div", { class: "card" },
      h("div", { class: "stat-value" }, value),
      h("div", { class: "stat-label" }, label),
      bar(share)
    );
  }

  function renderOverview() {
    const plan = allPlanItems();
    const topics = allTopics();
    const w = weightedReadiness();
    const mock = ExamView.summary();
    const mockShare = mock.last ? Math.max(0, (mock.last.scaled - 100) / 900) : 0;
    return [
      h("h1", {}, t("overview.title")),
      h("p", { class: "sub" }, t("overview.sub")),
      h("div", { class: "grid" },
        statCard(`${t("overview.weighted")} · ${t("overview.weightedHint")}`, pct(w), w),
        statCard(t("overview.plan"), `${countDone(plan)} ${t("of")} ${plan.length}`, doneShare(plan)),
        statCard(t("overview.topics"), `${countDone(topics)} ${t("of")} ${topics.length}`, doneShare(topics)),
        statCard(t("overview.materials"), `${countDone(C.materials)} ${t("of")} ${C.materials.length}`, doneShare(C.materials)),
        statCard(`${t("overview.mock")} · ${t("overview.mockHint")}`, mock.last ? String(mock.last.scaled) : "—", mockShare)
      ),
      h("h2", {}, t("overview.domains")),
      h("div", { class: "card" }, C.domains.map(d =>
        h("div", { class: "domain-row" },
          h("div", {}, L(d.title), bar(doneShare(d.topics))),
          h("div", { class: "weight" }, `${d.weight}%`),
          h("div", { class: "pct" }, pct(doneShare(d.topics)))
        )
      )),
      h("h2", {}, t("overview.exam")),
      h("div", { class: "card" },
        h("strong", {}, L(C.exam.name)),
        h("ul", { class: "facts" }, C.exam.facts.map(f => h("li", {}, L(f)))),
        h("div", { class: "note-muted" }, L(C.exam.note))
      )
    ];
  }

  function groupHead(title, items, suffix) {
    return h("div", { class: "group-head" },
      h("h2", {}, title),
      h("span", { class: "group-count" }, `${suffix ? suffix + " · " : ""}${countDone(items)} ${t("of")} ${items.length}`)
    );
  }

  function renderPlan() {
    return [
      h("h1", {}, t("plan.title")),
      h("p", { class: "sub" }, t("plan.sub")),
      C.plan.map(week => [
        groupHead(L(week.title), week.items),
        h("div", { class: "card" }, week.items.map(i => itemRow(i.id, L(i.text), "status")))
      ])
    ];
  }

  function renderTopics() {
    return [
      h("h1", {}, t("topics.title")),
      h("p", { class: "sub" }, t("topics.sub")),
      C.domains.map(d => [
        groupHead(L(d.title), d.topics, `${d.weight}%`),
        h("div", { class: "card" }, d.topics.map(i => itemRow(i.id, [h("div", {}, L(i.text)), i.desc ? h("div", { class: "note-muted" }, L(i.desc)) : null], "status")))
      ])
    ];
  }

  function renderMaterials() {
    const kinds = ["all", ...new Set(C.materials.map(m => m.kind))];
    const list = C.materials.filter(m => materialFilter === "all" || m.kind === materialFilter);
    return [
      h("h1", {}, t("materials.title")),
      h("p", { class: "sub" }, t("materials.sub")),
      h("div", { class: "filters" }, kinds.map(k =>
        h("button", { type: "button", class: k === materialFilter ? "active" : "", onclick: () => { materialFilter = k; render(); } },
          k === "all" ? t("filter.all") : t(`kind.${k}`))
      )),
      h("div", { class: "card" }, list.map(m => itemRow(m.id, [
        h("span", { class: "kind" }, t(`kind.${m.kind}`)),
        h("a", { href: m.url, target: "_blank", rel: "noopener noreferrer" }, L(m.title))
      ], "read")))
    ];
  }

  function renderTips() {
    const T = window.PREP_TIPS;
    if (!T) return [h("h1", {}, t("tips.title")), h("div", { class: "card placeholder" }, t("tips.missing"))];
    return [
      h("h1", {}, t("tips.title")),
      h("p", { class: "sub" }, t("tips.sub")),
      T.groups.map(g => [
        h("div", { class: "group-head" }, h("h2", {}, L(g.title)), h("span", { class: "group-count" }, String(g.cards.length))),
        h("div", { class: "tips-grid" }, g.cards.map(c =>
          h("article", { class: "tip" },
            c.stat ? h("div", { class: "tip-stat" }, L(c.stat)) : null,
            h("h3", { class: "tip-title" }, L(c.title)),
            h("p", { class: "tip-text" }, L(c.text)),
            c.note ? h("p", { class: "tip-note" }, L(c.note)) : null)))
      ]),
      h("p", { class: "note-muted" }, t("tips.disclaimer"))
    ];
  }

  function renderExam() {
    return ExamView.render();
  }

  function field(key, name, type) {
    const input = h("input", { name, type: type || "text", autocomplete: "off", spellcheck: "false" });
    input.value = Store.settings[name] || "";
    return h("div", { class: "form-row" }, h("label", {}, t(key)), input);
  }

  function renderSettings() {
    const log = h("div", { class: "log" }, syncLabel());
    const form = h("form", {
      onsubmit: e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        for (const k of Object.keys(data)) data[k] = data[k].trim();
        Store.saveSettings(data);
        log.textContent = t("settings.saved");
        Sync.pull();
      }
    },
      h("div", { class: "form-inline" },
        field("settings.owner", "owner"),
        field("settings.repo", "repo"),
        field("settings.branch", "branch"),
        field("settings.path", "path")
      ),
      field("settings.token", "token", "password"),
      h("div", { class: "note-muted" }, t("settings.tokenHint")),
      h("div", { class: "btn-row" },
        h("button", { type: "submit", class: "btn-primary" }, t("settings.save")),
        h("button", { type: "button", onclick: () => Sync.pull() }, t("settings.pull")),
        h("button", { type: "button", onclick: () => Sync.push() }, t("settings.push"))
      )
    );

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
        log.textContent = e.message;
      }
    });

    return [
      h("h1", {}, t("settings.title")),
      h("p", { class: "sub" }, t("settings.sub")),
      h("div", { class: "card" }, form, log),
      h("div", { class: "card" },
        h("div", { class: "btn-row" },
          h("button", { type: "button", onclick: exportJson }, t("settings.export")),
          h("button", { type: "button", onclick: () => fileInput.click() }, t("settings.import")),
          h("button", { type: "button", onclick: () => { if (confirm(t("settings.resetConfirm"))) { Store.reset(); render(); } } }, t("settings.reset"))
        ),
        fileInput
      )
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
    renderChrome();
    view.classList.toggle("wide", currentTab() === "exam" && ExamView.wide());
    view.replaceChildren(...[renderers[currentTab()]()].flat(Infinity).filter(c => c !== null && c !== undefined && c !== false));
    window.scrollTo(0, scroll);
  }

  function safeToRerender() {
    if (currentTab() === "settings") return false;
    if (currentTab() === "exam" && ExamView.busy()) return false;
    return !document.activeElement || !document.activeElement.matches("textarea, input");
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    Store.saveSettings({ lang: lang() === "en" ? "uk" : "en" });
    render();
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    Store.saveSettings({ theme: Store.settings.theme === "dark" ? "light" : "dark" });
    render();
  });

  window.addEventListener("hashchange", () => { window.scrollTo(0, 0); render(); });
  Store.onChange(() => Sync.schedule());
  Store.onExternalChange(() => {
    if (safeToRerender()) render(); else renderChrome();
  });
  Sync.onChange(() => {
    renderSyncDot();
    if ((Sync.state === "ok" || Sync.state === "readonly") && safeToRerender()) render();
    if (currentTab() === "settings") {
      const log = view.querySelector(".log");
      if (log) log.textContent = syncLabel();
    }
  });

  ExamView.init({ h, t, L, lang, rerender: render });
  render();
  Sync.pull();
})();
