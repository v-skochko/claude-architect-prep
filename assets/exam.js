(function () {
  const CFG = {
    itemCount: 60,
    scenariosPerForm: 4,
    itemsPerScenario: 15,
    timeLimitSec: 7200,
    warnAtSec: 300,
    scaleMin: 100,
    scaleMax: 1000,
    cut: 720,
    rawCutShare: 43 / 60,
    marginScore: 852,
    readyFresh: 0.8,
    readyRuns: 2,
    domainTargets: { D1: 16, D2: 11, D3: 12, D4: 12, D5: 9 }
  };
  const LETTERS = "ABCDEFGH";

  const DOMAINS = {
    D1: { en: "Agentic Architecture & Orchestration", uk: "Агентна архітектура й оркестрація", w: 27 },
    D2: { en: "Tool Design & MCP Integration", uk: "Дизайн інструментів та інтеграція MCP", w: 18 },
    D3: { en: "Claude Code Configuration & Workflows", uk: "Конфігурація й робочі процеси Claude Code", w: 20 },
    D4: { en: "Prompt Engineering & Structured Output", uk: "Промпт-інжиніринг і структурований вивід", w: 20 },
    D5: { en: "Context Management & Reliability", uk: "Керування контекстом і надійність", w: 15 }
  };

  const CODES = {
    P: { en: "Prompt instead of a guarantee", uk: "Промпт замість гарантії" },
    SU: { en: "Scaling up", uk: "Масштабування" },
    O: { en: "Over-engineered infrastructure", uk: "Надмірна інфраструктура" },
    SY: { en: "Symptom, not the cause", uk: "Симптом замість причини" },
    DP: { en: "Solves a different problem", uk: "Розв'язує іншу проблему" },
    WS: { en: "Wrong scope or size", uk: "Хибний масштаб чи обсяг" },
    WM: { en: "Real mechanism, wrong job", uk: "Справжній механізм не для цієї задачі" },
    TM: { en: "Wrong timing or order", uk: "Хибний момент чи порядок" },
    UC: { en: "Unreliable signal", uk: "Ненадійний сигнал" },
    FB: { en: "Fabricates a missing value", uk: "Вигадує відсутнє значення" },
    MA: { en: "Blames a working component", uk: "Звинувачує справний компонент" },
    SC: { en: "Hides the error", uk: "Приховує помилку" },
    XT: { en: "Overreaction", uk: "Надреакція" },
    OP: { en: "Excessive permissions or tools", uk: "Надлишкові права чи інструменти" },
    H: { en: "Shifts the work to humans", uk: "Перекладає роботу на людей" },
    BU: { en: "Batches urgent work", uk: "Батчить термінове" },
    CV: { en: "Breaks another stated requirement", uk: "Ламає іншу вказану вимогу" },
    AG: { en: "Aggregate hides a failure", uk: "Агрегат ховає провал" },
    NX: { en: "Non-existent feature", uk: "Неіснуюча функція" },
    MC: { en: "Wrong belief about the product", uk: "Хибне уявлення про продукт" },
    WK: { en: "OS-level workaround", uk: "Обхідний шлях на рівні ОС" }
  };

  const CRITERIA = {
    most_effective: { en: "Most effective", uk: "Найефективніше" },
    first_step: { en: "First step", uk: "Перший крок" },
    root_cause: { en: "Root cause", uk: "Першопричина" },
    most_maintainable: { en: "Most maintainable", uk: "Найпростіше в підтримці" },
    where_to_configure: { en: "Where to configure", uk: "Де налаштувати" },
    best_recovery: { en: "Best recovery", uk: "Найкраще відновлення" },
    evaluate_proposal: { en: "Evaluate a proposal", uk: "Оцінка пропозиції" },
    under_constraint: { en: "Under a constraint", uk: "За обмеження" }
  };

  const STR = {
    en: {
      "exam.title": "Practice exam",
      "exam.name": "Claude Certified Architect – Foundations",
      "exam.sub": "A mock of CCAR-F (guide v1.2): 60 single-answer questions, 4 of 6 scenarios with 15 questions each, 120 minutes, pass mark 720 on a 100–1000 scale.",
      "exam.modeExam": "Exam mode",
      "exam.examLine1": "Confidentiality screen and instructions, then a 120:00 countdown that keeps running if you reload or leave.",
      "exam.examLine2": "4 random scenarios with 15 questions each; Previous and Next, flag and strike-out, a review screen at the end.",
      "exam.examLine3": "No feedback until you submit; unanswered questions count as wrong.",
      "exam.examLine4": "A score report like the real one, then a full study report with explanations.",
      "exam.startExam": "Start exam",
      "exam.modeStudy": "Study mode",
      "exam.studyLine": "No timer. Check each answer and read why every option is right or wrong.",
      "exam.studyScenarios": "Scenarios",
      "exam.studyDomains": "Domains",
      "exam.studyPool": "Questions",
      "exam.pool.all": "All",
      "exam.pool.unseen": "Not seen yet",
      "exam.pool.wrong": "Wrong last time",
      "exam.studyLimit": "How many",
      "exam.limitAll": "All",
      "exam.matching": "Matching questions: {n}",
      "exam.startStudy": "Start study",
      "exam.readiness": "Readiness",
      "exam.readyRule": "Target: {score}+ (about 51 of 60) on two exam attempts in a row, each with at least 80% questions you had not seen before.",
      "exam.ready": "Ready: the last two exam attempts meet the target.",
      "exam.notReady": "Not there yet.",
      "exam.bank": "Question bank",
      "exam.bankNote": "Each exam takes 15 questions from each of 4 scenarios and matches the guide's domain weights (16/11/12/12/9). Questions you have not seen yet come first, so the first 3–4 exams are mostly new; study sessions count as seen too. The freshness value shows how much of a form was new to you.",
      "exam.colScenario": "Scenario",
      "exam.colItems": "Questions",
      "exam.colSeen": "Seen",
      "exam.colDomains": "Domains",
      "exam.history": "History",
      "exam.noHistory": "No attempts yet.",
      "exam.colDate": "Date",
      "exam.colMode": "Mode",
      "exam.colScore": "Score",
      "exam.colResult": "Result",
      "exam.colCorrect": "Correct",
      "exam.colFresh": "Fresh",
      "exam.colTime": "Time",
      "exam.open": "Report",
      "exam.mode.exam": "Exam",
      "exam.mode.study": "Study",
      "exam.disclaimer": "Original practice questions written from the public exam guide; they are not real exam questions. The 100–1000 conversion is an estimate from public score reports.",
      "exam.inProgress": "Session in progress",
      "exam.inProgressLine": "{answered} of {total} answered · {left}",
      "exam.noTimer": "no timer",
      "exam.continue": "Continue",
      "exam.discard": "Discard",
      "exam.discardConfirm": "Discard this session? Nothing will be saved.",
      "exam.ndaTitle": "Confidentiality agreement",
      "exam.ndaText1": "The real exam starts with a non-disclosure agreement. If you decline it, the session ends and the fee is not refunded.",
      "exam.ndaText2": "Rehearse it here: read, then accept to continue. The timer has not started yet.",
      "exam.accept": "I accept",
      "exam.decline": "I decline",
      "exam.declined": "Session ended: the agreement was declined. Nothing was saved.",
      "exam.instrTitle": "Instructions",
      "exam.instr1": "60 questions in 4 scenarios, 15 per scenario. Each question has exactly one correct answer.",
      "exam.instr2": "You have 120 minutes. The timer keeps running if you reload or leave the page.",
      "exam.instr3": "Unanswered questions count as wrong. There is no penalty for guessing.",
      "exam.instr4": "Flag questions to revisit them from the review screen after the last question.",
      "exam.instr5": "Ending the exam needs two confirmations; after that you cannot go back.",
      "exam.instr6": "Keys: 1–4 or A–D select an answer, F flags, ← and → move between questions.",
      "exam.startTimer": "Start the exam",
      "exam.cancel": "Cancel",
      "exam.scenario": "Scenario",
      "exam.question": "Question",
      "exam.map": "All questions",
      "exam.timeLeft": "Time left",
      "exam.flag": "Flag for review",
      "exam.flagged": "Flagged",
      "exam.strike": "Strike out this option",
      "exam.prev": "Previous",
      "exam.next": "Next",
      "exam.toReview": "Review",
      "exam.backToReview": "Back to review screen",
      "exam.check": "Check answer",
      "exam.finishStudy": "Finish",
      "exam.endStudy": "End session",
      "exam.correct": "Correct",
      "exam.incorrect": "Incorrect",
      "exam.blank": "Not answered",
      "exam.drift": "Product note:",
      "exam.refs": "Docs",
      "exam.missingItem": "This question is no longer in the bank.",
      "exam.reviewTitle": "Review",
      "exam.reviewSub": "Open any question to change your answer. The timer is still running.",
      "exam.filter.all": "Review all",
      "exam.filter.incomplete": "Review incomplete",
      "exam.filter.flagged": "Review flagged",
      "exam.answered": "Answered",
      "exam.incomplete": "Incomplete",
      "exam.nothing": "Nothing here.",
      "exam.lastQuestion": "Last question",
      "exam.endExam": "End exam",
      "exam.confirm1": "You have {incomplete} incomplete and {flagged} flagged questions. Do you want to end the exam?",
      "exam.confirm2": "Your answers will be submitted and you cannot return to the exam. Submit now?",
      "exam.submit": "Submit answers",
      "exam.discardAttempt": "Discard this attempt",
      "exam.scoreReport": "Practice score report",
      "exam.pass": "PASS",
      "exam.fail": "FAIL",
      "exam.date": "Date",
      "exam.passing": "Passing score",
      "exam.yourScore": "Your score",
      "exam.approximate": "approximate",
      "exam.correctCount": "Correct answers",
      "exam.timeUsed": "Time used",
      "exam.fresh": "New to you",
      "exam.endedBy.timeout": "Time ran out; the answers were submitted automatically.",
      "exam.band.fail": "Below the 720 pass mark.",
      "exam.band.risk": "A pass, but in the risk zone: candidates report real scores 20–250 points below their practice scores.",
      "exam.band.margin": "A pass with a margin; 852+ is the readiness target.",
      "exam.staleWarn": "Less than 80% of this form was new to you, so repetition inflates the score and it does not count toward readiness.",
      "exam.byDomain": "By domain",
      "exam.colDomain": "Domain",
      "exam.colWeight": "Weight",
      "exam.colPct": "Correct",
      "exam.scaleNote": "Only the total scaled score decides pass or fail. Domain percentages are feedback, as on the real report.",
      "exam.studyReport": "Study report",
      "exam.studyResult": "Study session result",
      "exam.home": "Back to practice exam",
      "exam.analytics": "Analysis",
      "exam.traps": "Traps you chose",
      "exam.trapsHint": "Distractor families behind your wrong answers.",
      "exam.trapsNone": "No wrong answers with a trap code.",
      "exam.byTs": "By task statement",
      "exam.byCriterion": "By question type",
      "exam.pacing": "Pacing",
      "exam.pacingLine": "After question {n}: {used} (target {target})",
      "exam.questions": "Questions",
      "exam.filterR.all": "All",
      "exam.filterR.wrong": "Wrong",
      "exam.filterR.flagged": "Flagged",
      "exam.filterR.blank": "Not answered",
      "exam.showScenario": "Scenario text",
      "exam.noBank": "The question bank did not load.",
      "exam.noForm": "An exam needs at least 4 scenarios with 15 questions each in the bank.",
      "exam.noStudy": "No questions match these filters.",
      "overview.mock": "Last mock exam",
      "overview.mockHint": "target 852+ twice",
      "sync.retry": "Retry",
      "sync.settings": "Sync settings"
    },
    uk: {
      "exam.title": "Пробний іспит",
      "exam.name": "Claude Certified Architect – Foundations",
      "exam.sub": "Макет CCAR-F (гайд v1.2): 60 питань з однією відповіддю, 4 з 6 сценаріїв по 15 питань, 120 хвилин, прохідний бал 720 на шкалі 100–1000.",
      "exam.modeExam": "Режим іспиту",
      "exam.examLine1": "Екран угоди про конфіденційність та інструкції, потім відлік 120:00, який не зупиняється, якщо перезавантажити чи піти зі сторінки.",
      "exam.examLine2": "4 випадкові сценарії по 15 питань; Назад і Далі, прапорець і закреслення, екран огляду наприкінці.",
      "exam.examLine3": "Жодних підказок до здачі; питання без відповіді зараховується як хибне.",
      "exam.examLine4": "Звіт про бал як на справжньому іспиті, потім повний розбір із поясненнями.",
      "exam.startExam": "Почати іспит",
      "exam.modeStudy": "Режим навчання",
      "exam.studyLine": "Без таймера. Перевіряй кожну відповідь і читай, чому кожен варіант правильний чи хибний.",
      "exam.studyScenarios": "Сценарії",
      "exam.studyDomains": "Домени",
      "exam.studyPool": "Питання",
      "exam.pool.all": "Усі",
      "exam.pool.unseen": "Ще не бачені",
      "exam.pool.wrong": "Хибні минулого разу",
      "exam.studyLimit": "Скільки",
      "exam.limitAll": "Усі",
      "exam.matching": "Підходить питань: {n}",
      "exam.startStudy": "Почати навчання",
      "exam.readiness": "Готовність",
      "exam.readyRule": "Ціль: {score}+ (близько 51 з 60) на двох спробах іспиту поспіль, у кожній щонайменше 80% питань, яких ти ще не бачив.",
      "exam.ready": "Готовий: дві останні спроби іспиту досягають цілі.",
      "exam.notReady": "Ще не досягнуто.",
      "exam.bank": "Банк питань",
      "exam.bankNote": "Кожен іспит бере по 15 питань із 4 сценаріїв і тримає ваги доменів із гайду (16/11/12/12/9). Спершу йдуть питання, яких ти ще не бачив, тож перші 3–4 іспити здебільшого нові; навчальні сесії теж рахуються як бачене. Показник «нові» каже, яка частка форми була для тебе новою.",
      "exam.colScenario": "Сценарій",
      "exam.colItems": "Питань",
      "exam.colSeen": "Бачено",
      "exam.colDomains": "Домени",
      "exam.history": "Історія",
      "exam.noHistory": "Спроб ще немає.",
      "exam.colDate": "Дата",
      "exam.colMode": "Режим",
      "exam.colScore": "Бал",
      "exam.colResult": "Результат",
      "exam.colCorrect": "Правильно",
      "exam.colFresh": "Нові",
      "exam.colTime": "Час",
      "exam.open": "Звіт",
      "exam.mode.exam": "Іспит",
      "exam.mode.study": "Навчання",
      "exam.disclaimer": "Оригінальні тренувальні питання, написані за публічним гайдом іспиту; це не справжні питання іспиту. Перерахунок у 100–1000 — оцінка за публічними звітами кандидатів.",
      "exam.inProgress": "Сесія триває",
      "exam.inProgressLine": "Відповідей: {answered} з {total} · {left}",
      "exam.noTimer": "без таймера",
      "exam.continue": "Продовжити",
      "exam.discard": "Скасувати",
      "exam.discardConfirm": "Скасувати цю сесію? Нічого не збережеться.",
      "exam.ndaTitle": "Угода про конфіденційність",
      "exam.ndaText1": "Справжній іспит починається з угоди про нерозголошення. Якщо відмовитися, сесія завершується, а оплату не повертають.",
      "exam.ndaText2": "Відрепетируй це тут: прочитай і прийми, щоб продовжити. Таймер ще не почався.",
      "exam.accept": "Приймаю",
      "exam.decline": "Відмовляюся",
      "exam.declined": "Сесію завершено: угоду відхилено. Нічого не збережено.",
      "exam.instrTitle": "Інструкції",
      "exam.instr1": "60 питань у 4 сценаріях, по 15 на сценарій. У кожному питанні рівно одна правильна відповідь.",
      "exam.instr2": "Маєш 120 хвилин. Таймер іде далі, якщо перезавантажити чи залишити сторінку.",
      "exam.instr3": "Питання без відповіді зараховується як хибне. Штрафу за вгадування немає.",
      "exam.instr4": "Познач питання прапорцем, щоб повернутися до нього з екрана огляду після останнього питання.",
      "exam.instr5": "Завершення іспиту треба підтвердити двічі; після цього повернутися не можна.",
      "exam.instr6": "Клавіші: 1–4 або A–D обирають відповідь, F ставить прапорець, ← і → переходять між питаннями.",
      "exam.startTimer": "Почати іспит",
      "exam.cancel": "Скасувати",
      "exam.scenario": "Сценарій",
      "exam.question": "Питання",
      "exam.map": "Усі питання",
      "exam.timeLeft": "Залишилось",
      "exam.flag": "Позначити для огляду",
      "exam.flagged": "Позначено",
      "exam.strike": "Закреслити цей варіант",
      "exam.prev": "Назад",
      "exam.next": "Далі",
      "exam.toReview": "Огляд",
      "exam.backToReview": "До екрана огляду",
      "exam.check": "Перевірити",
      "exam.finishStudy": "Завершити",
      "exam.endStudy": "Завершити сесію",
      "exam.correct": "Правильно",
      "exam.incorrect": "Хибно",
      "exam.blank": "Без відповіді",
      "exam.drift": "Примітка щодо продукту:",
      "exam.refs": "Документація",
      "exam.missingItem": "Цього питання вже немає в банку.",
      "exam.reviewTitle": "Огляд",
      "exam.reviewSub": "Відкрий будь-яке питання, щоб змінити відповідь. Таймер іде.",
      "exam.filter.all": "Усі",
      "exam.filter.incomplete": "Без відповіді",
      "exam.filter.flagged": "Позначені",
      "exam.answered": "Є відповідь",
      "exam.incomplete": "Без відповіді",
      "exam.nothing": "Тут нічого немає.",
      "exam.lastQuestion": "Останнє питання",
      "exam.endExam": "Завершити іспит",
      "exam.confirm1": "Без відповіді: {incomplete}, позначено: {flagged}. Завершити іспит?",
      "exam.confirm2": "Відповіді буде здано, і повернутися до іспиту не вийде. Здати зараз?",
      "exam.submit": "Здати відповіді",
      "exam.discardAttempt": "Скасувати цю спробу",
      "exam.scoreReport": "Звіт про бал (тренувальний)",
      "exam.pass": "СКЛАДЕНО",
      "exam.fail": "НЕ СКЛАДЕНО",
      "exam.date": "Дата",
      "exam.passing": "Прохідний бал",
      "exam.yourScore": "Твій бал",
      "exam.approximate": "приблизно",
      "exam.correctCount": "Правильних відповідей",
      "exam.timeUsed": "Витрачено часу",
      "exam.fresh": "Нових для тебе",
      "exam.endedBy.timeout": "Час вийшов; відповіді здано автоматично.",
      "exam.band.fail": "Нижче прохідного балу 720.",
      "exam.band.risk": "Складено, але в зоні ризику: кандидати повідомляють, що реальний бал на 20–250 нижчий за тренувальний.",
      "exam.band.margin": "Складено із запасом; 852+ — ціль готовності.",
      "exam.staleWarn": "Нових питань у цій формі менше за 80%, тож повторення завищує бал, і спроба не враховується в готовність.",
      "exam.byDomain": "За доменами",
      "exam.colDomain": "Домен",
      "exam.colWeight": "Вага",
      "exam.colPct": "Правильно",
      "exam.scaleNote": "Склав чи ні, вирішує лише загальний масштабований бал. Відсотки за доменами — зворотний зв'язок, як у справжньому звіті.",
      "exam.studyReport": "Розбір",
      "exam.studyResult": "Результат навчальної сесії",
      "exam.home": "До пробного іспиту",
      "exam.analytics": "Аналіз",
      "exam.traps": "Пастки, які ти обрав",
      "exam.trapsHint": "Родини дистракторів за твоїми хибними відповідями.",
      "exam.trapsNone": "Хибних відповідей із кодом пастки немає.",
      "exam.byTs": "За task statements",
      "exam.byCriterion": "За типом питання",
      "exam.pacing": "Темп",
      "exam.pacingLine": "Після питання {n}: {used} (ціль {target})",
      "exam.questions": "Питання",
      "exam.filterR.all": "Усі",
      "exam.filterR.wrong": "Хибні",
      "exam.filterR.flagged": "Позначені",
      "exam.filterR.blank": "Без відповіді",
      "exam.showScenario": "Текст сценарію",
      "exam.noBank": "Банк питань не завантажився.",
      "exam.noForm": "Для іспиту в банку потрібно щонайменше 4 сценарії по 15 питань.",
      "exam.noStudy": "Немає питань під ці фільтри.",
      "overview.mock": "Останній пробний іспит",
      "overview.mockHint": "ціль 852+ двічі",
      "sync.retry": "Повторити",
      "sync.settings": "Налаштування синку"
    }
  };
  Object.assign(I18N.en, STR.en);
  Object.assign(I18N.uk, STR.uk);

  const SCENARIOS = new Map();
  const ITEMS = new Map();
  for (const pack of (window.EXAM_BANK || [])) {
    if (!pack || !pack.scenario || !pack.scenario.id || !Array.isArray(pack.items)) continue;
    const sid = pack.scenario.id;
    SCENARIOS.set(sid, Object.assign({}, pack.scenario, { itemIds: [] }));
    for (const it of pack.items) {
      if (!it || !it.id || ITEMS.has(it.id) || !Array.isArray(it.options)) continue;
      if (it.options.filter(o => o && o.key).length !== 1) continue;
      ITEMS.set(it.id, Object.assign({ scenarioId: sid }, it));
      SCENARIOS.get(sid).itemIds.push(it.id);
    }
  }
  const SCENARIO_IDS = [...SCENARIOS.keys()].sort();

  let api = null;
  let S = loadSession();
  let ticker = null;
  let ui = { screen: "home", attemptId: null, confirm: 0, reviewFilter: "all", reportFilter: "all", message: "" };
  const study = { scen: new Set(SCENARIO_IDS), dom: new Set(Object.keys(DOMAINS)), pool: "all", limit: 15 };

  function h(...args) { return api.h(...args); }
  function t(key) { return api.t(key); }
  function L(obj) { return api.L(obj); }
  function fill(str, vars) { return str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)); }

  function rand(n) {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0] % n;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = rand(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fmt(sec) {
    const s = Math.max(0, Math.round(sec));
    const hh = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    return `${hh}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }

  function fmtDate(iso) {
    if (!iso) return "";
    return new Date(iso).toLocaleString(api.lang() === "uk" ? "uk-UA" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
  }

  function pctStr(x) { return `${Math.round((x || 0) * 100)}%`; }

  function paras(text) {
    return String(text || "").split(/\n+/).filter(Boolean).map(p => h("p", {}, p));
  }

  function scenarioTitle(sid) {
    const sc = SCENARIOS.get(sid);
    return sc ? L(sc.title) : sid;
  }

  // Attempts are the only synced record; "seen" and "wrong last time" are derived from them.
  function history() { return Store.attempts(); }

  function seenCounts() {
    const m = new Map();
    for (const a of history()) for (const r of a.items) m.set(r.id, (m.get(r.id) || 0) + 1);
    return m;
  }

  function lastWrong() {
    const latest = new Map();
    for (const a of history().slice().reverse()) for (const r of a.items) latest.set(r.id, r.c === 1);
    return new Set([...latest].filter(([, ok]) => !ok).map(([id]) => id));
  }

  function scaledScore(correct, total) {
    if (!total) return CFG.scaleMin;
    const p = correct / total;
    const c = CFG.rawCutShare;
    const s = p <= c
      ? CFG.scaleMin + (p / c) * (CFG.cut - CFG.scaleMin)
      : CFG.cut + ((p - c) / (1 - c)) * (CFG.scaleMax - CFG.cut);
    return Math.round(Math.min(CFG.scaleMax, Math.max(CFG.scaleMin, s)));
  }

  function bandOf(scaled) {
    if (scaled < CFG.cut) return "fail";
    return scaled < CFG.marginScore ? "risk" : "margin";
  }

  function readiness() {
    const runs = history().filter(a => a.mode === "exam" && a.total === CFG.itemCount).slice(0, CFG.readyRuns);
    const ok = runs.length === CFG.readyRuns && runs.every(a => a.scaled >= CFG.marginScore && a.fresh >= CFG.readyFresh);
    return { runs, ok };
  }

  // The key goes to a pre-balanced position, so each letter is the key about equally often in a form.
  function orderOptions(item, keyPos) {
    const keyIdx = item.options.findIndex(o => o.key);
    const others = shuffle(item.options.map((_, i) => i).filter(i => i !== keyIdx));
    const pos = Math.min(keyPos, item.options.length - 1);
    const order = [];
    for (let p = 0, k = 0; p < item.options.length; p++) order.push(p === pos ? keyIdx : others[k++]);
    return order;
  }

  function finalizeForm(refs, scenarios, seen) {
    const positions = shuffle(refs.map((_, i) => i % 4));
    refs.forEach((r, i) => { r.order = orderOptions(ITEMS.get(r.id), positions[i]); });
    const fresh = refs.length ? refs.filter(r => !seen.get(r.id)).length / refs.length : 0;
    return { refs, scenarios, fresh };
  }

  function examReady() {
    return SCENARIO_IDS.filter(id => SCENARIOS.get(id).itemIds.length >= CFG.itemsPerScenario).length >= CFG.scenariosPerForm;
  }

  // How many items of each domain to take from each scenario: closest to the domain targets first,
  // then as many unseen items as those quotas allow. Unit moves inside one scenario converge quickly.
  function domainQuotas(picked, seen) {
    const doms = Object.keys(CFG.domainTargets);
    const avail = picked.map(sid => doms.map(d => SCENARIOS.get(sid).itemIds.filter(id => ITEMS.get(id).domain === d)));
    const all = avail.map(row => row.map(ids => ids.length));
    const unseen = avail.map(row => row.map(ids => ids.filter(id => !seen.get(id)).length));
    const x = picked.map((_, s) => {
      const q = doms.map(() => 0);
      for (let n = 0; n < CFG.itemsPerScenario; n++) {
        let best = -1;
        let bestScore = -Infinity;
        doms.forEach((d, i) => {
          if (q[i] >= all[s][i]) return;
          const score = CFG.domainTargets[d] / picked.length - q[i] + (q[i] < unseen[s][i] ? 0.5 : 0) + Math.random() * 0.01;
          if (score > bestScore) { bestScore = score; best = i; }
        });
        if (best < 0) break;
        q[best]++;
      }
      return q;
    });
    const cost = () => {
      let err = 0;
      let fresh = 0;
      doms.forEach((d, i) => { err += Math.abs(x.reduce((sum, q) => sum + q[i], 0) - CFG.domainTargets[d]); });
      x.forEach((q, s) => q.forEach((v, i) => { fresh += Math.min(v, unseen[s][i]); }));
      return err * 1000 - fresh;
    };
    let current = cost();
    for (let improved = true; improved;) {
      improved = false;
      for (const s of shuffle(x.map((_, k) => k))) {
        for (const i of shuffle(doms.map((_, k) => k))) {
          for (const j of shuffle(doms.map((_, k) => k))) {
            if (i === j || x[s][i] === 0 || x[s][j] >= all[s][j]) continue;
            x[s][i]--;
            x[s][j]++;
            const next = cost();
            if (next < current) { current = next; improved = true; } else { x[s][i]++; x[s][j]--; }
          }
        }
      }
    }
    return { doms, avail, x };
  }

  // Random, but a scenario with more unseen items is more likely to be drawn, so forms stay fresh longer.
  function pickScenarios(eligible, seen) {
    const pool = eligible.map(sid => ({ sid, w: 1 + SCENARIOS.get(sid).itemIds.filter(id => !seen.get(id)).length }));
    const picked = [];
    while (picked.length < CFG.scenariosPerForm && pool.length) {
      const total = pool.reduce((sum, p) => sum + p.w, 0);
      let r = (rand(1e9) / 1e9) * total;
      let k = 0;
      while (k < pool.length - 1 && r >= pool[k].w) { r -= pool[k].w; k++; }
      picked.push(pool.splice(k, 1)[0].sid);
    }
    return picked;
  }

  function assembleExam() {
    const seen = seenCounts();
    const eligible = SCENARIO_IDS.filter(id => SCENARIOS.get(id).itemIds.length >= CFG.itemsPerScenario);
    if (eligible.length < CFG.scenariosPerForm) return null;
    const picked = pickScenarios(eligible, seen);
    const { avail, x } = domainQuotas(picked, seen);
    const refs = [];
    picked.forEach((sid, s) => {
      const chosen = [];
      avail[s].forEach((ids, i) => {
        const ranked = shuffle(ids).sort((a, b) => (seen.get(a) || 0) - (seen.get(b) || 0));
        chosen.push(...ranked.slice(0, x[s][i]));
      });
      shuffle(chosen).forEach(id => refs.push({ id, s: sid }));
    });
    return finalizeForm(refs, picked, seen);
  }

  function studyCandidates() {
    const seen = seenCounts();
    const wrong = lastWrong();
    let list = [...ITEMS.values()].filter(it => study.scen.has(it.scenarioId) && study.dom.has(it.domain));
    if (study.pool === "unseen") list = list.filter(it => !seen.get(it.id));
    if (study.pool === "wrong") list = list.filter(it => wrong.has(it.id));
    return { list, seen };
  }

  function assembleStudy() {
    const { list, seen } = studyCandidates();
    let pick = shuffle(list);
    if (study.limit > 0) pick = pick.slice(0, study.limit);
    if (!pick.length) return null;
    const order = shuffle([...new Set(pick.map(it => it.scenarioId))]);
    const refs = [];
    for (const sid of order) pick.filter(it => it.scenarioId === sid).forEach(it => refs.push({ id: it.id, s: sid }));
    return finalizeForm(refs, order, seen);
  }

  function loadSession() {
    try {
      const s = JSON.parse(localStorage.getItem(Store.sessionKey()));
      return s && s.v === 1 && Array.isArray(s.items) && s.items.length ? s : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession() {
    if (S) localStorage.setItem(Store.sessionKey(), JSON.stringify(S));
  }

  function clearSession() {
    S = null;
    localStorage.removeItem(Store.sessionKey());
  }

  function newSession(mode, form) {
    const n = form.refs.length;
    const now = new Date().toISOString();
    S = {
      v: 1,
      id: `att-${Date.now().toString(36)}-${rand(1679616).toString(36)}`,
      mode,
      phase: mode === "exam" ? "nda" : "question",
      createdAt: now,
      startedAt: mode === "exam" ? null : now,
      deadline: null,
      scenarios: form.scenarios,
      items: form.refs,
      fresh: form.fresh,
      answers: Array(n).fill(null),
      flags: Array(n).fill(false),
      strikes: form.refs.map(r => r.order.map(() => false)),
      checked: Array(n).fill(false),
      time: Array(n).fill(0),
      current: 0,
      fromReview: false,
      enteredAt: Date.now()
    };
    saveSession();
  }

  function timeLeft() {
    if (!S || S.mode !== "exam") return null;
    if (!S.deadline) return CFG.timeLimitSec;
    return Math.max(0, Math.ceil((S.deadline - Date.now()) / 1000));
  }

  function leaveItem() {
    if (!S || S.phase !== "question") return;
    const now = Date.now();
    if (S.enteredAt) S.time[S.current] += Math.max(0, now - S.enteredAt) / 1000;
    S.enteredAt = now;
  }

  function rerender(top) {
    api.rerender();
    if (top) window.scrollTo(0, 0);
  }

  function go(i) {
    leaveItem();
    S.current = Math.max(0, Math.min(S.items.length - 1, i));
    S.phase = "question";
    S.enteredAt = Date.now();
    ui.confirm = 0;
    saveSession();
    rerender(true);
  }

  function toReview() {
    leaveItem();
    S.phase = "review";
    S.fromReview = true;
    ui.confirm = 0;
    saveSession();
    rerender(true);
  }

  function select(orig) {
    if (S.mode === "study" && S.checked[S.current]) return;
    S.answers[S.current] = orig;
    saveSession();
    rerender();
  }

  function toggleStrike(pos) {
    S.strikes[S.current][pos] = !S.strikes[S.current][pos];
    saveSession();
    rerender();
  }

  function toggleFlag() {
    S.flags[S.current] = !S.flags[S.current];
    saveSession();
    rerender();
  }

  function check() {
    if (S.answers[S.current] === null) return;
    leaveItem();
    S.checked[S.current] = true;
    saveSession();
    rerender();
  }

  function finish(reason, onlyChecked) {
    leaveItem();
    const now = new Date();
    let rows = S.items.map((r, i) => {
      const it = ITEMS.get(r.id);
      const a = S.answers[i];
      const opt = it && a !== null ? it.options[a] : null;
      const ok = Boolean(opt && opt.key);
      return {
        id: r.id,
        s: r.s,
        d: it ? it.domain : null,
        ts: it ? it.ts : null,
        cr: it ? it.criterion : null,
        o: r.order,
        a,
        c: ok ? 1 : 0,
        x: opt && !ok ? (opt.code || null) : null,
        f: S.flags[i] ? 1 : 0,
        t: Math.round(S.time[i])
      };
    });
    if (onlyChecked) rows = rows.filter((_, i) => S.checked[i]);
    const mode = S.mode;
    if (!rows.length) {
      clearSession();
      ui = Object.assign(ui, { screen: "home", attemptId: null, confirm: 0 });
      return;
    }
    const correct = rows.reduce((sum, r) => sum + r.c, 0);
    const startedAt = S.startedAt || S.createdAt;
    const attempt = {
      id: S.id,
      mode,
      lang: api.lang(),
      startedAt,
      finishedAt: now.toISOString(),
      durationSec: Math.round((now - new Date(startedAt)) / 1000),
      endedBy: reason,
      scenarios: S.scenarios,
      total: rows.length,
      correct,
      scaled: scaledScore(correct, rows.length),
      fresh: Math.round(S.fresh * 100) / 100,
      items: rows
    };
    clearSession();
    Store.saveAttempt(attempt);
    ui = Object.assign(ui, { screen: mode === "exam" ? "report" : "details", attemptId: attempt.id, confirm: 0, reportFilter: "all", message: "" });
  }

  function ensureTicker() {
    if (ticker || !S || S.mode !== "exam") return;
    ticker = setInterval(tick, 1000);
  }

  function stopTicker() {
    clearInterval(ticker);
    ticker = null;
  }

  function tick() {
    if (!S || S.mode !== "exam") { stopTicker(); return; }
    if (!S.deadline) return;
    const left = timeLeft();
    const el = document.getElementById("examTimer");
    if (el) {
      el.textContent = fmt(left);
      const bar = el.closest(".exam-bar");
      if (bar) bar.classList.toggle("warn", left <= CFG.warnAtSec);
    }
    if (left <= 0) {
      stopTicker();
      finish("timeout");
      rerender(true);
    }
  }

  function onKey(e) {
    if (!S || S.phase !== "question" || location.hash.replace("#", "") !== "exam") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target && e.target.closest && e.target.closest("input, textarea, select")) return;
    const ref = S.items[S.current];
    const it = ITEMS.get(ref.id);
    const k = e.key.toLowerCase();
    let pos = "1234".indexOf(k);
    if (pos < 0) pos = "abcd".indexOf(k);
    if (it && pos >= 0 && k.length === 1 && pos < ref.order.length) {
      e.preventDefault();
      select(ref.order[pos]);
      return;
    }
    if (k === "f") { e.preventDefault(); toggleFlag(); return; }
    if (k === "arrowleft" && S.current > 0) { e.preventDefault(); go(S.current - 1); return; }
    if (k === "arrowright") {
      if (S.mode === "study" && !S.checked[S.current]) return;
      e.preventDefault();
      if (S.current < S.items.length - 1) go(S.current + 1);
      else if (S.mode === "exam") toReview();
      return;
    }
    if (k === "enter" && S.mode === "study" && !S.checked[S.current] && S.answers[S.current] !== null) {
      e.preventDefault();
      check();
    }
  }

  // ---------- shared pieces ----------

  function badge(text, cls) { return h("span", { class: `badge${cls ? " " + cls : ""}` }, text); }

  function refsList(it) {
    if (!Array.isArray(it.refs) || !it.refs.length) return null;
    return h("div", { class: "refs" }, h("span", { class: "note-muted" }, `${t("exam.refs")}: `),
      it.refs.map((url, i) => [i ? " · " : "", h("a", { href: url, target: "_blank", rel: "noopener noreferrer" }, url.replace(/^https?:\/\//, ""))]));
  }

  function itemMeta(it) {
    return h("div", { class: "item-meta" },
      badge(`${it.domain} · ${L(DOMAINS[it.domain]) || ""}`),
      badge(`TS ${it.ts}`),
      it.criterion && CRITERIA[it.criterion] ? badge(L(CRITERIA[it.criterion])) : null);
  }

  function groupStats(rows, keyFn) {
    const m = new Map();
    for (const r of rows) {
      const k = keyFn(r);
      if (k === null || k === undefined) continue;
      const v = m.get(k) || { n: 0, c: 0 };
      v.n += 1;
      v.c += r.c;
      m.set(k, v);
    }
    return m;
  }

  function domainTable(stats) {
    return h("table", { class: "simple" },
      h("thead", {}, h("tr", {}, h("th", {}, t("exam.colDomain")), h("th", { class: "num" }, t("exam.colWeight")), h("th", { class: "num" }, t("exam.colItems")), h("th", { class: "num" }, t("exam.colPct")))),
      h("tbody", {}, Object.keys(DOMAINS).map(d => {
        const v = stats.get(d);
        return h("tr", {},
          h("td", {}, `${d} · ${L(DOMAINS[d])}`, v ? h("div", { class: "bar" }, h("span", { style: `width:${pctStr(v.c / v.n)}` })) : null),
          h("td", { class: "num" }, `${DOMAINS[d].w}%`),
          h("td", { class: "num" }, v ? String(v.n) : "0"),
          h("td", { class: "num" }, v ? pctStr(v.c / v.n) : "—"));
      })));
  }

  function statTable(stats, labelFn) {
    const keys = [...stats.keys()].sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }));
    return h("table", { class: "simple" }, h("tbody", {}, keys.map(k => {
      const v = stats.get(k);
      return h("tr", {}, h("td", {}, labelFn(k)), h("td", { class: "num" }, `${v.c}/${v.n}`), h("td", { class: "num" }, pctStr(v.c / v.n)));
    })));
  }

  function trapsTable(a) {
    const counts = new Map();
    for (const r of a.items) if (r.x) counts.set(r.x, (counts.get(r.x) || 0) + 1);
    if (!counts.size) return h("p", { class: "note-muted" }, t("exam.trapsNone"));
    return [
      h("p", { class: "note-muted" }, t("exam.trapsHint")),
      h("table", { class: "simple" }, h("tbody", {}, [...counts].sort((x, y) => y[1] - x[1]).map(([code, n]) =>
        h("tr", {}, h("td", {}, h("strong", {}, code), " ", CODES[code] ? L(CODES[code]) : ""), h("td", { class: "num" }, String(n))))))
    ];
  }

  function pacing(a) {
    const marks = [15, 30, 45, 60].filter(n => n <= a.items.length);
    let sum = 0;
    const cumulative = a.items.map(r => (sum += r.t || 0));
    return [
      h("h3", {}, t("exam.pacing")),
      h("ul", { class: "facts" }, marks.map(n => h("li", {}, fill(t("exam.pacingLine"), {
        n,
        used: fmt(cumulative[n - 1]),
        target: fmt((n / CFG.itemCount) * CFG.timeLimitSec)
      }))))
    ];
  }

  function examBar() {
    const ref = S.items[S.current];
    const left = timeLeft();
    const blockNo = S.scenarios.indexOf(ref.s) + 1;
    const where = S.phase === "review"
      ? t("exam.reviewTitle")
      : `${t("exam.scenario")} ${blockNo}/${S.scenarios.length} · ${scenarioTitle(ref.s)}`;
    return h("div", { class: `exam-bar${left !== null && left <= CFG.warnAtSec && S.deadline ? " warn" : ""}` },
      h("div", { class: "exam-bar-title" }, t("exam.name")),
      h("div", { class: "exam-bar-scen" }, where),
      h("div", { class: "grow" }),
      S.phase === "question" ? h("div", { class: "exam-bar-count" }, `${t("exam.question")} ${S.current + 1} ${t("of")} ${S.items.length}`) : null,
      left !== null
        ? h("div", { class: "timer-wrap" }, h("span", { class: "timer-label" }, t("exam.timeLeft")), h("span", { class: "timer", id: "examTimer" }, fmt(left)))
        : h("button", { type: "button", onclick: () => { finish("submit", true); rerender(true); } }, t("exam.endStudy")));
  }

  // ---------- session screens ----------

  function renderNda() {
    return h("div", { class: "narrow" }, [
      h("h1", {}, t("exam.ndaTitle")),
      h("div", { class: "card" },
        h("p", {}, t("exam.ndaText1")),
        h("p", { class: "note-muted" }, t("exam.ndaText2")),
        h("div", { class: "btn-row" },
          h("button", { type: "button", class: "btn-primary", onclick: () => { S.phase = "instructions"; saveSession(); rerender(true); } }, t("exam.accept")),
          h("button", { type: "button", onclick: () => { clearSession(); ui.message = t("exam.declined"); rerender(true); } }, t("exam.decline"))))
    ]);
  }

  function renderInstructions() {
    return h("div", { class: "narrow" }, [
      h("h1", {}, t("exam.instrTitle")),
      h("div", { class: "card" },
        h("ul", { class: "facts" }, [1, 2, 3, 4, 5, 6].map(n => h("li", {}, t(`exam.instr${n}`)))),
        h("div", { class: "btn-row" },
          h("button", {
            type: "button",
            class: "btn-primary",
            onclick: () => {
              S.startedAt = new Date().toISOString();
              S.deadline = Date.now() + CFG.timeLimitSec * 1000;
              S.phase = "question";
              S.current = 0;
              S.enteredAt = Date.now();
              saveSession();
              ensureTicker();
              rerender(true);
            }
          }, t("exam.startTimer")),
          h("button", { type: "button", onclick: () => { clearSession(); rerender(true); } }, t("exam.cancel"))))
    ]);
  }

  function optionView(it, orig, pos, opts) {
    const o = it.options[orig];
    const cls = ["option"];
    if (opts.selected) cls.push("selected");
    if (opts.struck) cls.push("struck");
    if (opts.reveal) {
      if (o.key) cls.push("is-key");
      else if (opts.selected) cls.push("is-wrong");
    }
    const mark = opts.reveal ? (o.key ? "✓" : (opts.selected ? "✗" : null)) : null;
    const body = [
      h("span", { class: "letter" }, LETTERS[pos]),
      h("span", { class: "option-text" }, L(o.text)),
      mark ? h("span", { class: "mark" }, mark) : null
    ];
    const main = opts.interactive
      ? h("button", { type: "button", class: "option-main", dataset: { fk: `option-${pos}` }, role: "radio", "aria-checked": opts.selected ? "true" : "false", onclick: () => select(orig) }, body)
      : h("div", { class: "option-main" }, body);
    return h("div", { class: cls.join(" ") },
      h("div", { class: "option-row" },
        main,
        opts.interactive ? h("button", { type: "button", class: "strike", dataset: { fk: `strike-${pos}` }, title: t("exam.strike"), "aria-label": t("exam.strike"), onclick: () => toggleStrike(pos) }, h("span", {}, "abc")) : null),
      opts.reveal ? h("div", { class: "why" }, o.code ? badge(`${o.code} · ${CODES[o.code] ? L(CODES[o.code]) : ""}`) : null, " ", L(o.why)) : null);
  }

  function navRow() {
    const i = S.current;
    const last = i === S.items.length - 1;
    const isStudy = S.mode === "study";
    const checked = isStudy && S.checked[i];
    const flagged = S.flags[i];
    return h("div", { class: "exam-nav" },
      h("button", { type: "button", disabled: i === 0 || null, onclick: () => go(i - 1) }, `← ${t("exam.prev")}`),
      h("button", { type: "button", class: `flag${flagged ? " on" : ""}`, "aria-pressed": flagged ? "true" : "false", onclick: toggleFlag }, flagged ? `⚑ ${t("exam.flagged")}` : `⚐ ${t("exam.flag")}`),
      h("div", { class: "grow" }),
      !isStudy && S.fromReview ? h("button", { type: "button", onclick: toReview }, t("exam.backToReview")) : null,
      isStudy && !checked ? h("button", { type: "button", class: "btn-primary", disabled: S.answers[i] === null || null, onclick: check }, t("exam.check")) : null,
      isStudy && checked && last ? h("button", { type: "button", class: "btn-primary", onclick: () => { finish("submit"); rerender(true); } }, t("exam.finishStudy")) : null,
      (!isStudy || checked) && !last ? h("button", { type: "button", class: "btn-primary", onclick: () => go(i + 1) }, `${t("exam.next")} →`) : null,
      !isStudy && last ? h("button", { type: "button", class: "btn-primary", onclick: toReview }, `${t("exam.toReview")} →`) : null);
  }

  // Every question at a glance. In study mode only the questions already reached can be opened.
  function questionMap() {
    const study = S.mode === "study";
    const firstOpen = S.checked.indexOf(false);
    const reach = study && firstOpen >= 0 ? Math.max(firstOpen, S.current) : S.items.length - 1;
    const cell = i => {
      const it = ITEMS.get(S.items[i].id);
      const a = S.answers[i];
      const cls = ["cell"];
      if (a !== null) cls.push("answered");
      if (S.flags[i]) cls.push("flagged");
      if (study && S.checked[i] && it && a !== null) cls.push(it.options[a].key ? "right" : "wrong");
      const state = [a === null ? t("exam.incomplete") : t("exam.answered"), S.flags[i] ? t("exam.flagged") : ""].filter(Boolean).join(", ");
      return h("button", {
        type: "button",
        class: cls.join(" "),
        "aria-current": i === S.current ? "true" : null,
        "aria-label": `${t("exam.question")} ${i + 1}: ${state}`,
        disabled: i > reach || null,
        dataset: { fk: `cell-${i}` },
        onclick: () => go(i)
      }, String(i + 1));
    };
    return h("aside", { class: "card question-map", "aria-label": t("exam.map"), dataset: { scroll: "map" } },
      h("div", { class: "map-head" }, h("strong", {}, t("exam.map")), h("span", { class: "note-muted" }, `${S.answers.filter(a => a !== null).length}/${S.items.length}`)),
      S.scenarios.map(sid => h("div", { class: "map-group" },
        h("div", { class: "note-muted" }, scenarioTitle(sid)),
        h("div", { class: "cells" }, S.items.map((r, i) => (r.s === sid ? cell(i) : null))))));
  }

  function renderQuestion() {
    const i = S.current;
    const ref = S.items[i];
    const it = ITEMS.get(ref.id);
    const sc = SCENARIOS.get(ref.s);
    if (!it) return [examBar(), h("div", { class: "card" }, t("exam.missingItem")), navRow()];
    const reveal = S.mode === "study" && S.checked[i];
    const answer = S.answers[i];
    const correct = reveal && answer !== null && it.options[answer] && it.options[answer].key;
    return h("div", { class: "exam-live" },
      examBar(),
      h("div", { class: "exam-grid" },
        h("section", { class: "card scenario-panel", dataset: { scroll: `scenario-${ref.s}` } },
          h("div", { class: "panel-label" }, t("exam.scenario")),
          h("h3", {}, sc ? L(sc.title) : ref.s),
          sc ? paras(L(sc.text)) : null),
        h("section", { class: "question-panel" },
          h("div", { class: "question-scroll", dataset: { scroll: `question-${i}` } },
            h("div", { class: "stem" }, paras(L(it.stem))),
            h("div", { class: "options", role: "radiogroup" }, ref.order.map((orig, pos) => optionView(it, orig, pos, {
              selected: answer === orig,
              struck: S.strikes[i][pos],
              reveal,
              interactive: !reveal
            }))),
            reveal ? h("div", { class: `card feedback ${correct ? "right" : "wrong"}` },
              h("div", { class: "feedback-head" }, correct ? t("exam.correct") : t("exam.incorrect")),
              paras(L(it.explanation)),
              it.drift ? h("div", { class: "drift" }, h("strong", {}, t("exam.drift")), " ", L(it.drift)) : null,
              itemMeta(it),
              refsList(it)) : null),
          navRow()),
        questionMap()));
  }

  function endExamBlock(incomplete, flagged) {
    if (ui.confirm === 1) {
      return h("div", { class: "card confirm" },
        h("p", {}, fill(t("exam.confirm1"), { incomplete, flagged })),
        h("div", { class: "btn-row" },
          h("button", { type: "button", class: "btn-primary", onclick: () => { ui.confirm = 2; rerender(); } }, t("exam.endExam")),
          h("button", { type: "button", onclick: () => { ui.confirm = 0; rerender(); } }, t("exam.cancel"))));
    }
    if (ui.confirm === 2) {
      return h("div", { class: "card confirm" },
        h("p", {}, t("exam.confirm2")),
        h("div", { class: "btn-row" },
          h("button", { type: "button", class: "btn-primary", onclick: () => { finish("submit"); rerender(true); } }, t("exam.submit")),
          h("button", { type: "button", onclick: () => { ui.confirm = 0; rerender(); } }, t("exam.cancel"))));
    }
    return h("div", { class: "btn-row" },
      h("button", { type: "button", onclick: () => go(S.items.length - 1) }, t("exam.lastQuestion")),
      h("button", { type: "button", class: "btn-primary", onclick: () => { ui.confirm = 1; rerender(); } }, t("exam.endExam")),
      h("div", { class: "grow" }),
      h("button", { type: "button", class: "link-btn", onclick: () => { if (confirm(t("exam.discardConfirm"))) { clearSession(); stopTicker(); rerender(true); } } }, t("exam.discardAttempt")));
  }

  function renderReview() {
    const rows = S.items.map((r, i) => ({ i, r, answered: S.answers[i] !== null, flagged: S.flags[i] }));
    const incomplete = rows.filter(x => !x.answered).length;
    const flagged = rows.filter(x => x.flagged).length;
    const counts = { all: rows.length, incomplete, flagged };
    const shown = rows.filter(x => ui.reviewFilter === "all" ||
      (ui.reviewFilter === "incomplete" && !x.answered) ||
      (ui.reviewFilter === "flagged" && x.flagged));
    return [
      examBar(),
      h("h1", {}, t("exam.reviewTitle")),
      h("p", { class: "sub" }, t("exam.reviewSub")),
      h("div", { class: "filters" }, ["all", "incomplete", "flagged"].map(f =>
        h("button", { type: "button", class: ui.reviewFilter === f ? "active" : "", onclick: () => { ui.reviewFilter = f; rerender(); } }, `${t(`exam.filter.${f}`)} (${counts[f]})`))),
      h("div", { class: "card review-list" }, shown.length
        ? shown.map(x => h("button", { type: "button", class: "review-row", onclick: () => go(x.i) },
          h("span", { class: "num" }, String(x.i + 1)),
          h("span", { class: "scen", title: scenarioTitle(x.r.s) }, scenarioTitle(x.r.s)),
          h("span", { class: `state${x.answered ? "" : " incomplete"}` }, x.answered ? t("exam.answered") : t("exam.incomplete")),
          h("span", { class: "flagcell" }, x.flagged ? "⚑" : "")))
        : h("div", { class: "note-muted" }, t("exam.nothing"))),
      endExamBlock(incomplete, flagged)
    ];
  }

  // ---------- reports ----------

  function findAttempt(id) { return history().find(a => a.id === id) || null; }

  function home() {
    ui = Object.assign(ui, { screen: "home", attemptId: null, confirm: 0, message: "" });
    rerender(true);
  }

  function infoRow(label, value) {
    return h("tr", {}, h("th", {}, label), h("td", {}, value));
  }

  function renderScoreReport(a) {
    const band = bandOf(a.scaled);
    const passed = band !== "fail";
    return [
      h("header", { class: "page-head" }, h("h1", {}, t("exam.scoreReport")), h("p", { class: "sub" }, `${t("exam.name")} · ${fmtDate(a.finishedAt)}`)),
      h("div", { class: "report-grid" },
        h("section", { class: "card score-report" },
          h("div", { class: "sr-head" },
            h("div", { class: "big-score" }, String(a.scaled)),
            h("div", { class: `sr-result ${passed ? "pass" : "fail"}` }, passed ? t("exam.pass") : t("exam.fail"))),
          h("div", { class: "scale", style: `--at:${((a.scaled - CFG.scaleMin) / (CFG.scaleMax - CFG.scaleMin)) * 100}%;--cut:${((CFG.cut - CFG.scaleMin) / (CFG.scaleMax - CFG.scaleMin)) * 100}%` }, h("span", {})),
          h("p", { class: "band" }, t(`exam.band.${band}`)),
          h("table", { class: "simple kv" }, h("tbody", {},
            infoRow(t("exam.passing"), String(CFG.cut)),
            infoRow(t("exam.yourScore"), `${a.scaled} (${t("exam.approximate")})`),
            infoRow(t("exam.correctCount"), `${a.correct} ${t("of")} ${a.total}`),
            infoRow(t("exam.timeUsed"), fmt(Math.min(a.durationSec || 0, CFG.timeLimitSec))),
            infoRow(t("exam.fresh"), pctStr(a.fresh)))),
          a.endedBy === "timeout" ? h("p", { class: "note-muted" }, t("exam.endedBy.timeout")) : null,
          a.fresh < CFG.readyFresh ? h("p", { class: "note-muted" }, t("exam.staleWarn")) : null),
        h("section", { class: "card" },
          h("h3", {}, t("exam.byDomain")),
          domainTable(groupStats(a.items, r => r.d)),
          h("p", { class: "note-muted" }, t("exam.scaleNote")))),
      h("div", { class: "btn-row" },
        h("button", { type: "button", class: "btn-primary", onclick: () => { ui.screen = "details"; ui.reportFilter = "all"; rerender(true); } }, t("exam.studyReport")),
        h("button", { type: "button", onclick: home }, t("exam.home")))
    ];
  }

  function itemReview(r, i) {
    const it = ITEMS.get(r.id);
    const state = r.c ? ["ok", t("exam.correct")] : (r.a === null ? ["bad", t("exam.blank")] : ["bad", t("exam.incorrect")]);
    const head = h("div", { class: "ir-head" },
      h("strong", {}, `${i + 1}.`),
      badge(state[1], state[0]),
      r.f ? badge("⚑") : null,
      h("span", { class: "note-muted" }, `${scenarioTitle(r.s)} · ${r.d || ""} · TS ${r.ts || ""} · ${fmt(r.t || 0)}`));
    if (!it) return h("div", { class: "card" }, head, h("p", { class: "note-muted" }, t("exam.missingItem")));
    const order = Array.isArray(r.o) && r.o.length === it.options.length ? r.o : it.options.map((_, k) => k);
    const sc = SCENARIOS.get(r.s);
    return h("article", { class: "card item-review" },
      head,
      h("div", { class: "ir-body" },
        h("div", {},
          sc ? h("details", {}, h("summary", {}, t("exam.showScenario")), paras(L(sc.text))) : null,
          h("div", { class: "stem" }, paras(L(it.stem))),
          order.map((orig, pos) => optionView(it, orig, pos, { selected: r.a === orig, struck: false, reveal: true, interactive: false }))),
        h("div", { class: "ir-why" },
          paras(L(it.explanation)),
          it.drift ? h("div", { class: "drift" }, h("strong", {}, t("exam.drift")), " ", L(it.drift)) : null,
          itemMeta(it),
          refsList(it))));
  }

  function renderDetails(a) {
    const filters = ["all", "wrong", "flagged", "blank"];
    const match = (r, f) => f === "all" || (f === "wrong" && !r.c) || (f === "flagged" && r.f) || (f === "blank" && r.a === null);
    const rows = a.items.map((r, i) => ({ r, i }));
    const shown = rows.filter(({ r }) => match(r, ui.reportFilter));
    return [
      h("h1", {}, a.mode === "exam" ? t("exam.studyReport") : t("exam.studyResult")),
      h("p", { class: "sub" }, `${fmtDate(a.finishedAt)} · ${a.correct} ${t("of")} ${a.total} · ${a.scaled} (${t("exam.approximate")})`),
      h("div", { class: "btn-row" },
        a.mode === "exam" ? h("button", { type: "button", onclick: () => { ui.screen = "report"; rerender(true); } }, t("exam.scoreReport")) : null,
        h("button", { type: "button", onclick: home }, t("exam.home"))),
      h("h2", {}, t("exam.analytics")),
      h("div", { class: "grid2" },
        h("div", { class: "card" }, h("h3", {}, t("exam.byDomain")), domainTable(groupStats(a.items, r => r.d))),
        h("div", { class: "card" }, h("h3", {}, t("exam.traps")), trapsTable(a)),
        h("div", { class: "card" }, h("h3", {}, t("exam.byTs")), statTable(groupStats(a.items, r => r.ts), k => `TS ${k}`)),
        h("div", { class: "card" },
          h("h3", {}, t("exam.byCriterion")),
          statTable(groupStats(a.items, r => r.cr), k => (CRITERIA[k] ? L(CRITERIA[k]) : k)),
          a.mode === "exam" ? pacing(a) : null)),
      h("h2", {}, t("exam.questions")),
      h("div", { class: "filters" }, filters.map(f =>
        h("button", { type: "button", class: ui.reportFilter === f ? "active" : "", onclick: () => { ui.reportFilter = f; rerender(); } },
          `${t(`exam.filterR.${f}`)} (${rows.filter(({ r }) => match(r, f)).length})`))),
      shown.length ? shown.map(({ r, i }) => itemReview(r, i)) : h("div", { class: "card note-muted" }, t("exam.nothing"))
    ];
  }

  // ---------- home ----------

  function checkbox(label, checked, onchange) {
    return h("label", { class: "check" },
      h("input", { type: "checkbox", checked: checked || null, onchange }),
      h("span", {}, label));
  }

  function studyForm() {
    const count = studyCandidates().list.length;
    const toggle = (set, key) => e => { if (e.target.checked) set.add(key); else set.delete(key); rerender(); };
    return h("div", { class: "study-form" },
      h("div", { class: "form-label" }, t("exam.studyScenarios")),
      h("div", { class: "checks" }, SCENARIO_IDS.map(id => checkbox(scenarioTitle(id), study.scen.has(id), toggle(study.scen, id)))),
      h("div", { class: "form-label" }, t("exam.studyDomains")),
      h("div", { class: "checks" }, Object.keys(DOMAINS).map(d => checkbox(`${d} · ${L(DOMAINS[d])}`, study.dom.has(d), toggle(study.dom, d)))),
      h("div", { class: "form-label" }, t("exam.studyPool")),
      h("div", { class: "filters" }, ["all", "unseen", "wrong"].map(p =>
        h("button", { type: "button", class: study.pool === p ? "active" : "", onclick: () => { study.pool = p; rerender(); } }, t(`exam.pool.${p}`)))),
      h("div", { class: "form-label" }, t("exam.studyLimit")),
      h("div", { class: "filters" }, [10, 15, 30, 0].map(n =>
        h("button", { type: "button", class: study.limit === n ? "active" : "", onclick: () => { study.limit = n; rerender(); } }, n ? String(n) : t("exam.limitAll")))),
      h("p", { class: "note-muted" }, fill(t("exam.matching"), { n: count })),
      h("div", { class: "btn-row" },
        h("button", {
          type: "button",
          class: "btn-primary",
          disabled: (S || !count) ? true : null,
          onclick: () => {
            const form = assembleStudy();
            if (!form) { ui.message = t("exam.noStudy"); rerender(); return; }
            newSession("study", form);
            ui.message = "";
            rerender(true);
          }
        }, t("exam.startStudy"))));
  }

  function bankTable() {
    const seen = seenCounts();
    return h("table", { class: "simple" },
      h("thead", {}, h("tr", {}, h("th", {}, t("exam.colScenario")), h("th", { class: "num" }, t("exam.colItems")), h("th", { class: "num" }, t("exam.colSeen")), h("th", { class: "extra" }, t("exam.colDomains")))),
      h("tbody", {}, SCENARIO_IDS.map(id => {
        const ids = SCENARIOS.get(id).itemIds;
        const doms = {};
        for (const iid of ids) { const d = ITEMS.get(iid).domain; doms[d] = (doms[d] || 0) + 1; }
        return h("tr", {},
          h("td", {}, `${id} · ${scenarioTitle(id)}`),
          h("td", { class: "num" }, String(ids.length)),
          h("td", { class: "num" }, String(ids.filter(x => seen.get(x)).length)),
          h("td", { class: "muted-cell extra" }, Object.keys(DOMAINS).filter(d => doms[d]).map(d => `${d}:${doms[d]}`).join(" ")));
      })));
  }

  function historyTable(list) {
    return h("div", { class: "table-wrap" }, h("table", { class: "simple" },
      h("thead", {}, h("tr", {},
        h("th", {}, t("exam.colDate")), h("th", { class: "extra" }, t("exam.colMode")), h("th", { class: "num" }, t("exam.colScore")),
        h("th", { class: "extra" }, t("exam.colResult")), h("th", { class: "num" }, t("exam.colCorrect")), h("th", { class: "num extra" }, t("exam.colFresh")),
        h("th", { class: "num extra" }, t("exam.colTime")), h("th", {}, ""))),
      h("tbody", {}, list.map(a => {
        const band = bandOf(a.scaled);
        return h("tr", {},
          h("td", {}, fmtDate(a.finishedAt)),
          h("td", { class: "extra" }, t(`exam.mode.${a.mode}`)),
          h("td", { class: "num" }, String(a.scaled)),
          h("td", { class: "extra" }, a.mode === "exam" ? (band === "fail" ? t("exam.fail") : t("exam.pass")) : "—"),
          h("td", { class: "num" }, `${a.correct}/${a.total}`),
          h("td", { class: "num extra" }, pctStr(a.fresh)),
          h("td", { class: "num extra" }, fmt(a.durationSec || 0)),
          h("td", {}, h("button", { type: "button", onclick: () => { ui = Object.assign(ui, { screen: a.mode === "exam" ? "report" : "details", attemptId: a.id, reportFilter: "all" }); rerender(true); } }, t("exam.open"))));
      }))));
  }

  function resumeCard() {
    const answered = S.answers.filter(x => x !== null).length;
    const left = S.mode === "exam" && S.deadline ? fmt(timeLeft()) : t("exam.noTimer");
    return h("div", { class: "card notice" },
      h("strong", {}, `${t("exam.inProgress")} · ${t(`exam.mode.${S.mode}`)}`),
      h("p", {}, fill(t("exam.inProgressLine"), { answered, total: S.items.length, left })),
      h("div", { class: "btn-row" },
        h("button", { type: "button", class: "btn-primary", onclick: () => rerender(true) }, t("exam.continue")),
        h("button", { type: "button", onclick: () => { if (confirm(t("exam.discardConfirm"))) { clearSession(); stopTicker(); rerender(); } } }, t("exam.discard"))));
  }

  function renderHome() {
    if (!ITEMS.size) return [h("h1", {}, t("exam.title")), h("div", { class: "card placeholder" }, t("exam.noBank"))];
    const r = readiness();
    const hist = history();
    return [
      h("header", { class: "page-head" }, h("h1", {}, t("exam.title")), h("p", { class: "sub" }, t("exam.sub"))),
      ui.message ? h("div", { class: "card notice" }, ui.message) : null,
      h("div", { class: "exam-home" },
        h("section", { class: "card" },
          h("h2", {}, t("exam.modeExam")),
          h("ul", { class: "facts" }, [1, 2, 3, 4].map(n => h("li", {}, t(`exam.examLine${n}`)))),
          examReady() ? null : h("p", { class: "note-muted" }, t("exam.noForm")),
          h("div", { class: "btn-row" },
            h("button", {
              type: "button",
              class: "btn-primary btn-big",
              disabled: (S || !examReady()) ? true : null,
              onclick: () => {
                const form = assembleExam();
                if (!form) { ui.message = t("exam.noForm"); rerender(); return; }
                newSession("exam", form);
                ui.message = "";
                rerender(true);
              }
            }, t("exam.startExam"))),
          h("div", { class: "ready-box" },
            h("h3", {}, t("exam.readiness")),
            h("p", {}, fill(t("exam.readyRule"), { score: CFG.marginScore })),
            h("p", { class: r.ok ? "ready yes" : "ready" }, r.ok ? t("exam.ready") : t("exam.notReady"),
              r.runs.length ? ` ${r.runs.map(a => `${a.scaled} (${pctStr(a.fresh)})`).join(", ")}` : ""))),
        h("section", { class: "card" },
          h("h2", {}, t("exam.modeStudy")),
          h("p", { class: "note-muted" }, t("exam.studyLine")),
          studyForm()),
        h("section", { class: "card" },
          h("h2", {}, t("exam.history")),
          hist.length ? historyTable(hist) : h("p", { class: "note-muted" }, t("exam.noHistory"))),
        h("section", { class: "card" },
          h("h2", {}, t("exam.bank")),
          h("p", { class: "note-muted" }, t("exam.bankNote")),
          h("div", { class: "table-wrap" }, bankTable()))),
      h("p", { class: "note-muted" }, t("exam.disclaimer"))
    ];
  }

  function render() {
    if (S) {
      if (S.mode === "exam" && S.deadline && timeLeft() <= 0) {
        stopTicker();
        finish("timeout");
      } else {
        ensureTicker();
        if (S.phase === "nda") return renderNda();
        if (S.phase === "instructions") return renderInstructions();
        if (S.phase === "review") return renderReview();
        return renderQuestion();
      }
    }
    if (ui.screen === "report" || ui.screen === "details") {
      const a = findAttempt(ui.attemptId);
      if (a) return ui.screen === "report" ? renderScoreReport(a) : renderDetails(a);
      ui.screen = "home";
    }
    return renderHome();
  }

  window.ExamView = {
    init(a) {
      api = a;
      document.addEventListener("keydown", onKey);
      window.addEventListener("storage", e => {
        if (e.key !== Store.sessionKey()) return;
        S = loadSession();
        if (!S) stopTicker();
        if (location.hash.replace("#", "") === "exam") api.rerender();
      });
      if (S) ensureTicker();
    },
    render,
    accountChanged() {
      stopTicker();
      S = loadSession();
      ui = Object.assign(ui, { screen: "home", attemptId: null, confirm: 0, message: "" });
      if (S) ensureTicker();
    },
    busy() { return Boolean(S && (S.phase === "question" || S.phase === "review")); },
    wide() { return Boolean(S && (S.phase === "question" || S.phase === "review")); },
    summary() {
      const last = history().find(a => a.mode === "exam") || null;
      return { last, ready: readiness().ok, band: last ? bandOf(last.scaled) : null };
    },
    scaledScore,
    assembleExam
  };
})();
