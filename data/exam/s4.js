(window.EXAM_BANK = window.EXAM_BANK || []).push({
  scenario: {
    id: "S4",
    title: { en: "Developer Productivity with Claude", uk: "Продуктивність розробників із Claude" },
    text: {
      en: "Your platform team builds developer productivity tools for 80 engineers who maintain a 1.4-million-line repository: a 12-year-old Java billing service, TypeScript web apps and Python data jobs. The main tool is Wayfinder, an agent built with the Claude Agent SDK. It helps engineers explore unfamiliar code, understand legacy modules, generate boilerplate and automate repetitive chores such as dependency bumps and config updates. Wayfinder uses the built-in tools (Read, Write, Edit, Bash, Grep, Glob) and connects to three MCP servers: an in-house code-index server with cross-reference search, the issue tracker and an internal documentation server. Engineers also use Claude Code directly in the repository, with CLAUDE.md files, skills and MCP configuration committed next to the code. You own Wayfinder's architecture, its tool and MCP integration, and the team-wide Claude Code setup.",
      uk: "Ваша платформна команда створює інструменти продуктивності для 80 інженерів, які підтримують репозиторій на 1,4 мільйона рядків: 12-річний сервіс білінгу на Java, вебзастосунки на TypeScript і задачі обробки даних на Python. Головний інструмент — Wayfinder, агент на Claude Agent SDK. Він допомагає інженерам досліджувати незнайомий код, розбиратися в legacy-модулях, генерувати шаблонний код і автоматизувати рутину, як-от оновлення залежностей і конфігурацій. Wayfinder використовує вбудовані інструменти (Read, Write, Edit, Bash, Grep, Glob) і підключається до трьох MCP-серверів: власного сервера індексу коду з пошуком перехресних посилань, трекера задач і внутрішнього сервера документації. Інженери також працюють із Claude Code безпосередньо в репозиторії, де поруч із кодом закомічено файли CLAUDE.md, skills і конфігурацію MCP. Ви відповідаєте за архітектуру Wayfinder, інтеграцію його інструментів і MCP та спільне для команди налаштування Claude Code."
    }
  },
  items: [
    {
      id: "S4-01",
      domain: "D1",
      ts: "1.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "Wayfinder's nightly dependency-bump job runs its own loop on the Claude API instead of the SDK's built-in loop. In 34% of runs the job stops right after Claude's first tool request, leaving lockfiles half updated. Every early-stop run ends on a response whose stop_reason is \"tool_use\" and whose content holds a short text block (\"Next I'll update the lockfile.\") followed by a tool_use block. Runs where Claude calls tools without any preceding text finish normally, and the loop's 40-iteration cap is never reached. What is the most likely root cause?",
        uk: "Нічна задача Wayfinder з оновлення залежностей працює у власному циклі на Claude API, а не у вбудованому циклі SDK. У 34% запусків задача зупиняється одразу після першого запиту Claude на виклик інструмента, і lockfile-и лишаються оновленими наполовину. Кожен такий запуск закінчується відповіддю, у якій stop_reason дорівнює \"tool_use\", а вміст складається з короткого текстового блоку («Далі я оновлю lockfile.») і блоку tool_use після нього. Запуски, де Claude викликає інструменти без попереднього тексту, завершуються нормально, а ліміту циклу в 40 ітерацій не досягає жоден запуск. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The loop treats an assistant text block as the signal that the task is finished, instead of continuing while stop_reason is \"tool_use\" and stopping on \"end_turn\".", uk: "Цикл сприймає текстовий блок асистента як сигнал, що задачу завершено, замість того щоб продовжувати, поки stop_reason дорівнює \"tool_use\", і зупинятися на \"end_turn\"." },
          why: { en: "Treating text content as a completion signal is a named anti-pattern; stop_reason \"tool_use\" means a requested tool must run and the loop must continue.", uk: "Текст у відповіді як ознака завершення — відомий антипатерн; stop_reason \"tool_use\" означає, що запитаний інструмент треба виконати, а цикл — продовжити." }
        },
        {
          key: false, code: "MA", near: true,
          text: { en: "The loop does not append tool results to the conversation history, so Claude loses track of which packages it has already updated and abandons the run partway through.", uk: "Цикл не додає результати інструментів до історії розмови, тому Claude втрачає облік уже оновлених пакетів і кидає запуск на півдорозі." },
          why: { en: "Missing tool results would cause repeated or confused calls later, but these runs stop before the first tool even runs, and text-free runs complete with the same result handling.", uk: "Без результатів інструментів Claude згодом повторював би чи плутав виклики, але ці запуски зупиняються ще до виконання першого інструмента, а запуски без тексту з тією самою обробкою результатів завершуються успішно." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "A low max_tokens setting truncates the response right after the text block, so Claude never issues the rest of its planned tool calls.", uk: "Низьке значення max_tokens обрізає відповідь одразу після текстового блоку, тож Claude так і не видає решту запланованих викликів інструментів." },
          why: { en: "A truncated response would report stop_reason \"max_tokens\", but the failing responses report \"tool_use\" and contain a complete tool_use block.", uk: "Обрізана відповідь мала б stop_reason \"max_tokens\", а проблемні відповіді мають \"tool_use\" і містять повний блок tool_use." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Claude is narrating its plan instead of acting, because the system prompt does not forbid explanatory text before tool calls.", uk: "Claude розповідає про план замість діяти, бо системний промпт не забороняє пояснювального тексту перед викликами інструментів." },
          why: { en: "Text before a tool call is normal model behaviour; forbidding it by prompt treats the symptom and leaves the faulty termination check in place.", uk: "Текст перед викликом інструмента — нормальна поведінка моделі; заборона в промпті лікує симптом і лишає хибну перевірку завершення на місці." }
        }
      ],
      explanation: {
        en: "An agentic loop must be driven by stop_reason: run the requested tools and continue while it is \"tool_use\", stop on \"end_turn\". Claude often writes a short sentence before a tool call, so text in a response says nothing about completion. The evidence isolates the variable: only responses with text before a tool_use block end the run. Checking stop_reason instead removes the cause; the cap, max_tokens and tool-result handling all behave correctly.",
        uk: "Агентний цикл має керуватися stop_reason: виконувати запитані інструменти й продовжувати, поки він дорівнює \"tool_use\", і зупинятися на \"end_turn\". Claude часто пише коротке речення перед викликом інструмента, тому текст у відповіді нічого не каже про завершення. Докази ізолюють змінну: запуск обривають лише відповіді з текстом перед блоком tool_use. Перевірка stop_reason натомість усуває причину; ліміт ітерацій, max_tokens і обробка результатів працюють правильно."
      },
      drift: {
        en: "The API now documents seven stop_reason values, adding max_tokens, stop_sequence, pause_turn, refusal and model_context_window_exceeded; a production loop should handle them, but the guide's core rule is unchanged.",
        uk: "Зараз API документує сім значень stop_reason, серед них також max_tokens, stop_sequence, pause_turn, refusal і model_context_window_exceeded; продакшн-цикл має їх обробляти, але базове правило посібника не змінилося."
      },
      refs: ["https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons", "https://code.claude.com/docs/en/agent-sdk/agent-loop"]
    },
    {
      id: "S4-02",
      domain: "D1",
      ts: "1.3",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "When an engineer asks Wayfinder for a briefing on an unfamiliar service, its coordinator spawns four subagents with the Task tool: entry points, data model, external integrations and test coverage. The four questions are independent. Traces show the coordinator emits one Task call per response and waits for each result before spawning the next, so a briefing takes about 5.5 minutes at roughly 80 seconds per subagent. The target is under 2 minutes, and the depth of each investigation must not drop. Given these constraints, which change should you make?",
        uk: "Коли інженер просить Wayfinder коротко пояснити незнайомий сервіс, координатор запускає через інструмент Task чотири субагенти: точки входу, модель даних, зовнішні інтеграції та покриття тестами. Ці чотири питання незалежні. Журнали трасування показують, що координатор видає один виклик Task на відповідь і чекає на результат, перш ніж запустити наступний, тож пояснення триває близько 5,5 хвилини, приблизно по 80 секунд на субагента. Ціль — менше 2 хвилин, і глибина кожного дослідження не має зменшитися. Яку зміну слід зробити з огляду на ці обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have the coordinator emit all four Task calls in one response, so the independent subagents run in parallel instead of one after another.", uk: "Налаштуйте координатора так, щоб він видавав усі чотири виклики Task в одній відповіді, і незалежні субагенти працювали паралельно, а не один за одним." },
          why: { en: "Several Task calls in one response launch the subagents in parallel, removing the sequential wait without changing how deeply each one investigates.", uk: "Кілька викликів Task в одній відповіді запускають субагентів паралельно, і послідовне очікування зникає без зміни глибини кожного дослідження." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Run the four subagents on a smaller, faster model while keeping the coordinator on the current model, which cuts the running time of each investigation.", uk: "Переведіть чотири субагенти на меншу й швидшу модель, а координатора лишіть на поточній, щоб скоротити час кожного дослідження." },
          why: { en: "A faster model can shorten each run, but it trades away investigation depth, which the stem says must not drop.", uk: "Швидша модель може скоротити кожен запуск, але ціною глибини дослідження, яка за умовою не має зменшитися." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Drop the subagents and have the coordinator answer all four questions itself with Grep and Read, avoiding the overhead of spawning.", uk: "Відмовтеся від субагентів, і нехай координатор сам відповідає на всі чотири питання через Grep і Read, без накладних витрат на запуск." },
          why: { en: "The coordinator would still work through the questions one after another and would fill its own context with verbose discovery output.", uk: "Координатор однаково проходив би питання одне за одним і заповнив би власний контекст багатослівними результатами пошуку." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Build a job queue that starts four separate SDK processes, one per question, and merges their outputs in a post-processing script.", uk: "Побудуйте чергу задач, яка запускає чотири окремі процеси SDK, по одному на питання, і зводить їхні результати скриптом постобробки." },
          why: { en: "External orchestration rebuilds what the SDK already provides; parallel Task calls reach the same latency with no new infrastructure.", uk: "Зовнішня оркестрація заново будує те, що SDK вже має; паралельні виклики Task дають ту саму затримку без нової інфраструктури." }
        }
      ],
      explanation: {
        en: "Independent subtasks should be spawned in parallel by emitting several Task tool calls in one coordinator response, not one per turn. The delay here comes from sequencing, not from the speed of any single subagent, so parallel spawning brings the briefing close to the slowest subagent's 80 seconds while each investigation stays as deep as before. Options that shorten each subagent's work trade away the depth the stem protects.",
        uk: "Незалежні підзадачі слід запускати паралельно: координатор видає кілька викликів Task в одній відповіді, а не по одному за хід. Затримку тут спричиняє послідовність, а не швидкість окремого субагента, тому паралельний запуск наближає час пояснення до 80 секунд найповільнішого субагента, а кожне дослідження лишається таким самим глибоким. Варіанти, що скорочують роботу кожного субагента, жертвують глибиною, яку захищає умова."
      },
      drift: {
        en: "Claude Code 2.1.63 renamed the Task tool to Agent, and Task still works as an alias. Subagents now also run in the background by default, but emitting the calls in one response remains the guide's pattern for parallel work.",
        uk: "У Claude Code 2.1.63 інструмент Task перейменовано на Agent, а Task і далі працює як псевдонім. Тепер субагенти також типово працюють у фоні, але виклики в одній відповіді лишаються шаблоном посібника для паралельної роботи."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents"]
    },
    {
      id: "S4-03",
      domain: "D1",
      ts: "1.7",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "On Monday an engineer used a named session, ledger-audit, in which Claude read 40 files of the ledger module and recorded how postings flow. On Thursday a merged refactor changed 26 of those 40 files: classes were renamed and two packages moved. The engineer ran claude --resume ledger-audit, and Claude now cites LedgerPoster.post(), which no longer exists, answering from tool results gathered on Monday. What is the most effective way to continue the investigation?",
        uk: "У понеділок інженер працював в іменованій сесії ledger-audit, де Claude прочитав 40 файлів модуля ledger і записав, як рухаються проведення. У четвер злитий рефакторинг змінив 26 із цих 40 файлів: класи перейменовано, два пакети перенесено. Інженер запустив claude --resume ledger-audit, і тепер Claude посилається на LedgerPoster.post(), якого вже не існує, бо відповідає з результатів інструментів, зібраних у понеділок. Який найефективніший спосіб продовжити дослідження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Start a new session seeded with a structured summary of Monday's conclusions that still hold and the list of changed files to analyze again.", uk: "Почніть нову сесію і передайте в неї структурований підсумок понеділкових висновків, які досі чинні, та список змінених файлів для повторного аналізу." },
          why: { en: "With most earlier tool results stale, a fresh session seeded with a structured summary avoids reasoning over outdated file contents.", uk: "Коли більшість попередніх результатів інструментів застаріла, нова сесія зі структурованим підсумком не міркує над старим вмістом файлів." }
        },
        {
          key: false, code: "TM", near: true,
          text: { en: "Keep the resumed session and tell Claude which 26 files changed, so it re-reads those files and corrects its earlier findings.", uk: "Залиште відновлену сесію і скажіть Claude, які 26 файлів змінилися, щоб він перечитав їх і виправив попередні висновки." },
          why: { en: "Telling a resumed session about specific changes works when its context is mostly valid, but here 26 of 40 files changed and the stale results stay in context.", uk: "Повідомити відновлену сесію про конкретні зміни доречно, коли її контекст здебільшого чинний, але тут змінилися 26 із 40 файлів, а застарілі результати лишаються в контексті." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Fork the ledger-audit session with fork_session and continue in the fork, keeping Monday's original analysis untouched for comparison.", uk: "Створіть форк сесії ledger-audit через fork_session і продовжуйте в ньому, зберігши понеділковий аналіз недоторканим для порівняння." },
          why: { en: "A fork copies the same conversation history, so it inherits every stale tool result.", uk: "Форк копіює ту саму історію розмови, тож успадковує всі застарілі результати інструментів." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Run /compact in the resumed session so that Monday's bulky tool results are condensed into a short summary before the engineer asks any further questions.", uk: "Виконайте /compact у відновленій сесії, щоб громіздкі понеділкові результати інструментів стиснулися до короткого підсумку, перш ніж інженер поставить нові питання." },
          why: { en: "Compaction condenses the stale results rather than replacing them, so outdated names and structures survive in the summary.", uk: "Стиснення ущільнює застарілі результати, а не замінює їх, тож старі назви й структура переходять у підсумок." }
        }
      ],
      explanation: {
        en: "Resume a session when its earlier context is mostly still valid, and tell it which files changed. When most of the tool results it holds are stale, start fresh and inject a structured summary instead. Here about two-thirds of the analyzed files changed, so the resumed context keeps pulling Claude toward code that no longer exists. A new session with the still-valid conclusions and the list of changed files drops those stale results and keeps Monday's useful work.",
        uk: "Відновлюйте сесію, коли її попередній контекст здебільшого ще чинний, і повідомляйте їй, які файли змінилися. Коли більшість результатів інструментів у ній застаріла, почніть заново й передайте структурований підсумок. Тут змінилося близько двох третин проаналізованих файлів, тож відновлений контекст тягне Claude до коду, якого вже немає. Нова сесія з чинними висновками і списком змінених файлів позбувається застарілих результатів і зберігає корисну понеділкову роботу."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/sessions", "https://code.claude.com/docs/en/cli-reference"]
    },
    {
      id: "S4-04",
      domain: "D1",
      ts: "1.7",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Wayfinder spent 50 minutes and about 120 tool calls building an analysis of the payment-retry module: its call graph, side effects and test gaps. The team now wants two refactoring plans drafted from that same analysis, one extracting strategy classes and one introducing a state machine. Each plan must be developed without the other plan's reasoning influencing it, and the analysis must not be redone. Both plans are design documents only; no files change yet. What is the most effective approach?",
        uk: "Wayfinder витратив 50 хвилин і близько 120 викликів інструментів на аналіз модуля payment-retry: граф викликів, побічні ефекти й прогалини в тестах. Тепер команда хоче на основі цього самого аналізу підготувати два плани рефакторингу: один із виділенням класів-стратегій, другий із запровадженням скінченного автомата. Кожен план треба розробити так, щоб міркування іншого плану на нього не впливали, і аналіз не можна робити заново. Обидва плани — лише проєктні документи; файли поки не змінюються. Який підхід найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Resume the analysis session twice with fork_session enabled and draft one plan in each fork, so both start from the same analysis and diverge independently.", uk: "Відновіть сесію аналізу двічі з увімкненим fork_session і підготуйте по одному плану в кожному форку, щоб обидва почалися з того самого аналізу й розвивалися незалежно." },
          why: { en: "fork_session branches the conversation from a shared baseline into independent sessions, which meets both stated requirements.", uk: "fork_session розгалужує розмову від спільної бази на незалежні сесії, що задовольняє обидві вимоги з умови." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Resume the analysis session, draft the strategy-class plan first and then the state-machine plan in the same conversation, and compare the two plans side by side at the end.", uk: "Відновіть сесію аналізу, підготуйте спочатку план із класами-стратегіями, а потім план зі скінченним автоматом у тій самій розмові й наприкінці порівняйте обидва плани." },
          why: { en: "One conversation reuses the analysis, but the second plan is drafted with the first plan's reasoning in context, which breaks the independence requirement.", uk: "Одна розмова повторно використовує аналіз, але другий план готується з міркуваннями першого в контексті, а це порушує вимогу незалежності." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Start two new sessions, run the module analysis again in each, and draft one plan per session so neither sees the other's reasoning.", uk: "Почніть дві нові сесії, проведіть аналіз модуля заново в кожній і підготуйте по одному плану на сесію, щоб жоден не бачив міркувань іншого." },
          why: { en: "Separate sessions keep the plans independent, but they repeat 50 minutes of analysis the stem rules out, and the two analyses may disagree.", uk: "Окремі сесії зберігають незалежність планів, але повторюють 50 хвилин аналізу, який умова забороняє повторювати, і два аналізи можуть розійтися." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Spawn two general-purpose subagents from the analysis session and tell each to base its plan on the analysis above in the conversation.", uk: "Запустіть із сесії аналізу два субагенти general-purpose і скажіть кожному будувати план на аналізі, що вище в розмові." },
          why: { en: "Regular subagents do not inherit the parent conversation, so the analysis is not in their context unless it is passed in their prompts.", uk: "Звичайні субагенти не успадковують батьківську розмову, тож аналізу немає в їхньому контексті, доки його не передано в промпті." }
        }
      ],
      explanation: {
        en: "fork_session creates independent branches from a shared analysis baseline, the pattern the guide gives for comparing two refactoring or testing approaches. Each fork starts with the full 120-call analysis and then diverges, so neither plan sees the other's reasoning and nothing is explored twice. Forking branches the conversation, not the filesystem: if the plans later become code changes, implement each in its own git branch or worktree.",
        uk: "fork_session створює незалежні гілки від спільної бази аналізу; саме цей шаблон посібник наводить для порівняння двох підходів до рефакторингу чи тестування. Кожен форк починається з повного аналізу на 120 викликів і далі розвивається окремо, тож жоден план не бачить міркувань іншого, і нічого не досліджується двічі. Форк розгалужує розмову, а не файлову систему: якщо плани згодом стануть змінами коду, реалізуйте кожен в окремій git-гілці чи worktree."
      },
      drift: {
        en: "In TypeScript the option is forkSession, and the CLI combines --resume with --fork-session. Claude Code also has a fork subagent type that copies the conversation, which the guide does not cover; general-purpose subagents still start without the parent's history.",
        uk: "У TypeScript ця опція називається forkSession, а в CLI --resume поєднують із --fork-session. У Claude Code також є тип субагента fork, що копіює розмову, і посібник його не розглядає; субагенти general-purpose і далі стартують без історії батьківської сесії."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/sessions"]
    },
    {
      id: "S4-05",
      domain: "D2",
      ts: "2.4",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "Two MCP servers need configuring. The issue-tracker server must be available in every engineer's Claude Code session in the repository; each engineer authenticates with a personal token held in the environment variable TRACKER_TOKEN, and last quarter a token committed to git had to be revoked. Separately, one engineer wants to try an experimental profiling server in every project on their own machine, without teammates seeing it. Where should each server be configured?",
        uk: "Треба налаштувати два MCP-сервери. Сервер трекера задач має бути доступний у сесії Claude Code кожного інженера в цьому репозиторії; кожен інженер автентифікується особистим токеном зі змінної середовища TRACKER_TOKEN, а минулого кварталу довелося відкликати токен, закомічений у git. Окремо один інженер хоче спробувати експериментальний сервер профілювання в усіх проєктах на своїй машині, так щоб колеги його не бачили. Де слід налаштувати кожен сервер?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Issue tracker in the repository's .mcp.json with the token as ${TRACKER_TOKEN}; profiling server in user scope in ~/.claude.json, added with claude mcp add --scope user.", uk: "Трекер задач — у .mcp.json репозиторію з токеном у вигляді ${TRACKER_TOKEN}; сервер профілювання — в області user у ~/.claude.json, доданий через claude mcp add --scope user." },
          why: { en: "Project scope shares the tracker through version control while ${TRACKER_TOKEN} keeps each secret out of the file; user scope loads the profiler in all of that engineer's projects only.", uk: "Область project поширює трекер через систему контролю версій, а ${TRACKER_TOKEN} тримає секрет поза файлом; область user завантажує профайлер в усіх проєктах лише цього інженера." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Issue tracker in the repository's .mcp.json with the token as ${TRACKER_TOKEN}; profiling server added with a plain claude mcp add, which uses the default local scope.", uk: "Трекер задач — у .mcp.json репозиторію з токеном у вигляді ${TRACKER_TOKEN}; сервер профілювання — доданий простим claude mcp add, тобто в типовій області local." },
          why: { en: "The tracker half is right, but local scope loads a server only in the project where it was added, not in every project as the engineer wants.", uk: "Частина про трекер правильна, але область local завантажує сервер лише в тому проєкті, де його додали, а не в усіх проєктах, як хоче інженер." }
        },
        {
          key: false, code: "CV", near: false,
          text: { en: "Both servers in each engineer's user scope in ~/.claude.json, with the tracker token typed in directly, so nothing about either server is ever committed to the repository.", uk: "Обидва сервери — в області user кожного інженера в ~/.claude.json, з токеном трекера, вписаним напряму, щоб нічого про жоден сервер не потрапило в репозиторій." },
          why: { en: "This keeps secrets out of git, but the team server is no longer shared through version control, so 80 engineers must each configure it by hand.", uk: "Так секрети не потрапляють у git, але командний сервер більше не поширюється через контроль версій, тож кожен із 80 інженерів мусить налаштовувати його вручну." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Issue tracker in .mcp.json with the literal token and .mcp.json added to .gitignore; profiling server in user scope in ~/.claude.json.", uk: "Трекер задач — у .mcp.json із токеном, вписаним як є, а .mcp.json додано до .gitignore; сервер профілювання — в області user у ~/.claude.json." },
          why: { en: "Ignoring .mcp.json stops the team configuration from being shared at all and still leaves a plaintext token in a file.", uk: "Якщо .mcp.json ігнорується, командна конфігурація взагалі не поширюється, а токен однаково лежить у файлі відкритим текстом." }
        }
      ],
      explanation: {
        en: "Claude Code has three MCP scopes: project (.mcp.json, shared through version control), user (~/.claude.json, all of one person's projects) and local (the default for claude mcp add, one project only, not shared). Team tooling belongs in .mcp.json, with ${VAR} or ${VAR:-default} expansion so credentials come from each engineer's environment rather than the committed file. A personal experiment meant for every project belongs in user scope.",
        uk: "У Claude Code є три області MCP: project (.mcp.json, поширюється через контроль версій), user (~/.claude.json, усі проєкти однієї людини) і local (типова для claude mcp add, лише один проєкт, не поширюється). Командні інструменти належать до .mcp.json із підстановкою ${VAR} або ${VAR:-default}, щоб облікові дані бралися із середовища кожного інженера, а не з закоміченого файлу. Особистий експеримент для всіх проєктів належить до області user."
      },
      drift: {
        en: "The guide names only project and user scope. Current Claude Code adds local scope, the default for claude mcp add, stored in ~/.claude.json under the project's path.",
        uk: "Посібник називає лише області project і user. Поточний Claude Code додає область local, типову для claude mcp add; вона зберігається в ~/.claude.json під шляхом проєкту."
      },
      refs: ["https://code.claude.com/docs/en/mcp"]
    },
    {
      id: "S4-06",
      domain: "D2",
      ts: "2.4",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Wayfinder answers \"how do I…\" questions through the documentation MCP server, which offers two tools: search_docs and get_doc. Traces from 200 sessions show a median of nine search_docs calls before the first get_doc, mostly guessed keywords such as \"deploy\", \"release\" and \"ship\", and 31% of sessions never find a runbook that does exist. The agent always picks the right tool; it simply cannot see which documents exist. The documentation team can change what the server exposes. What is the most effective change?",
        uk: "Wayfinder відповідає на питання «як мені…» через MCP-сервер документації, що має два інструменти: search_docs і get_doc. Журнали трасування 200 сесій показують медіану в дев'ять викликів search_docs до першого get_doc, здебільшого з навмання вгаданими ключовими словами на кшталт «deploy», «release» і «ship», а 31% сесій так і не знаходять runbook, який насправді існує. Агент завжди обирає правильний інструмент; він просто не бачить, які документи є. Команда документації може змінити те, що надає сервер. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Expose the documentation hierarchy, with titles, paths and one-line summaries, as an MCP resource, so the agent can see what exists before it calls get_doc.", uk: "Надайте ієрархію документації з назвами, шляхами й однорядковими описами як MCP-ресурс, щоб агент бачив, що існує, ще до виклику get_doc." },
          why: { en: "A resource gives the agent a catalog of available content up front, which removes the exploratory search calls at their source.", uk: "Ресурс одразу дає агентові каталог доступного вмісту, і це усуває пошукові виклики-розвідки в самому джерелі." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Expand the search_docs description with example queries, synonyms and the main section names, so the agent writes better keywords and finds the right page on its first attempt.", uk: "Розширте опис search_docs прикладами запитів, синонімами й назвами основних розділів, щоб агент писав кращі ключові слова і знаходив потрібну сторінку з першої спроби." },
          why: { en: "Richer descriptions fix tool selection, but selection is already correct; the agent still cannot see which documents exist and keeps guessing.", uk: "Докладніші описи виправляють вибір інструмента, але вибір уже правильний; агент і далі не бачить, які документи є, і вгадує." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Replace search_docs with a semantic search service backed by an embedding index of every page, so guessed keywords still match related runbooks.", uk: "Замініть search_docs сервісом семантичного пошуку на основі індексу ембедингів усіх сторінок, щоб навіть вгадані слова знаходили пов'язані runbook-и." },
          why: { en: "An embedding service is heavy new infrastructure, and outside this exam's scope, when exposing a catalog closes the actual gap.", uk: "Сервіс ембедингів — важка нова інфраструктура, до того ж поза межами іспиту, тоді як каталог закриває справжню прогалину." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Have the agent call get_doc on every document at the start of each session, so the whole documentation set is already in context.", uk: "Нехай агент на початку кожної сесії викликає get_doc для кожного документа, щоб уся документація вже була в контексті." },
          why: { en: "Loading every document floods the context window with mostly irrelevant content and slows every session down.", uk: "Завантаження всіх документів заповнює контекстне вікно здебільшого непотрібним вмістом і сповільнює кожну сесію." }
        }
      ],
      explanation: {
        en: "MCP resources expose content catalogs, such as documentation hierarchies, issue summaries or database schemas, so an agent can see what data exists without exploratory tool calls. The traces show correct tool choice but blind searching: nine guessed queries and a 31% miss rate on runbooks that exist. A catalog resource lets Wayfinder go straight to the right document and leaves search_docs for genuinely open-ended questions.",
        uk: "MCP-ресурси надають каталоги вмісту, як-от ієрархію документації, підсумки задач чи схеми баз даних, щоб агент бачив наявні дані без пошукових викликів-розвідок. Журнали трасування показують правильний вибір інструмента, але пошук наосліп: дев'ять вгаданих запитів і 31% промахів повз runbook-и, що існують. Ресурс-каталог дає Wayfinder змогу одразу йти до потрібного документа, а search_docs лишається для справді відкритих питань."
      },
      drift: null,
      refs: ["https://modelcontextprotocol.io/specification/latest/server/resources", "https://code.claude.com/docs/en/mcp"]
    },
    {
      id: "S4-07",
      domain: "D2",
      ts: "2.4",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "The code-index MCP server offers xref_find, which resolves a symbol to its definition and every call site, including calls made through reflection and generated stubs that plain text search misses. Its description reads \"Finds references.\" Over two weeks, Wayfinder used Grep for 91% of \"who calls X?\" questions, and reviewers found missed reflective callers in 14 answers. Grep remains the right tool for log messages and config strings. What should you do first?",
        uk: "MCP-сервер індексу коду має інструмент xref_find, який знаходить для символу його визначення й усі місця виклику, зокрема виклики через рефлексію та згенеровані заглушки, які звичайний текстовий пошук пропускає. Його опис: «Finds references.» За два тижні Wayfinder використав Grep для 91% питань «хто викликає X?», і рецензенти знайшли пропущені рефлексивні виклики в 14 відповідях. Для повідомлень у логах і рядків конфігурації Grep лишається правильним інструментом. Що слід зробити спочатку?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Rewrite the xref_find description to state what it resolves, including reflective calls and generated stubs, what it returns, and when to prefer it over Grep.", uk: "Перепишіть опис xref_find: що він знаходить, зокрема рефлексивні виклики й згенеровані заглушки, що повертає і коли його слід обирати замість Grep." },
          why: { en: "The description is the main signal for tool choice, and a two-word description gives the model no reason to prefer xref_find over the familiar Grep.", uk: "Опис — головний сигнал для вибору інструмента, а опис із двох слів не дає моделі жодної причини віддати перевагу xref_find перед звичним Grep." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Remove Grep from Wayfinder's tool set, so that xref_find becomes the only way the agent can search for where symbols are used.", uk: "Приберіть Grep з набору інструментів Wayfinder, щоб xref_find став єдиним способом шукати, де використовуються символи." },
          why: { en: "Removing Grep forces the choice, but it breaks the stated need to search log messages and config strings.", uk: "Без Grep вибір стає вимушеним, але це ламає зазначену потребу шукати повідомлення в логах і рядки конфігурації." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Add a PreToolUse hook that denies Grep calls whose pattern looks like a code identifier, and its deny reason tells Claude to retry the same lookup with xref_find instead.", uk: "Додайте hook PreToolUse, який забороняє виклики Grep із шаблоном, схожим на ідентифікатор у коді, а в причині відмови велить Claude повторити той самий пошук через xref_find." },
          why: { en: "A deny hook guesses intent from patterns, blocks legitimate identifier searches in logs and configs, and is premature before the two-word description has been fixed.", uk: "Hook-заборона вгадує намір за шаблоном, блокує законні пошуки ідентифікаторів у логах і конфігурації й передчасна, доки не виправлено опис із двох слів." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Add several few-shot examples to the system prompt showing \"who calls X?\" questions being answered with xref_find rather than Grep.", uk: "Додайте до системного промпту кілька few-shot-прикладів, де на питання «хто викликає X?» відповідають через xref_find, а не через Grep." },
          why: { en: "Examples add tokens and cover only the phrasings shown, while the uninformative description that causes the misrouting stays in place.", uk: "Приклади додають токени й покривають лише показані формулювання, а беззмістовний опис, який і спричиняє хибний вибір, лишається." }
        }
      ],
      explanation: {
        en: "Tool descriptions are the primary input for tool selection. When an MCP tool is more capable than a built-in tool but its description does not say so, the agent falls back on the familiar built-in. Describing what xref_find resolves, what it returns and when to prefer it over Grep is a low-effort fix aimed at the root cause, and it keeps Grep available for plain-text searches.",
        uk: "Описи інструментів — головне, на що спирається модель, обираючи інструмент. Коли MCP-інструмент здатний на більше, ніж вбудований, але його опис про це мовчить, агент повертається до звичного вбудованого. Описати, що знаходить xref_find, що він повертає і коли він кращий за Grep, — недороге виправлення, спрямоване на першопричину, і Grep лишається доступним для текстового пошуку."
      },
      drift: {
        en: "With MCP tool search, on by default in Claude Code, only tool names and server instructions load at session start and full definitions load on demand, so clear names and descriptions matter even more for discovery.",
        uk: "З пошуком інструментів MCP (tool search), що в Claude Code типово ввімкнений, на старті сесії завантажуються лише назви інструментів та інструкції серверів, а повні визначення — на вимогу, тож чіткі назви й описи ще важливіші для пошуку."
      },
      refs: ["https://code.claude.com/docs/en/mcp", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S4-08",
      domain: "D2",
      ts: "2.5",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "Wayfinder is automating a config change in deploy/jobs.yaml: only the second of three generated retry blocks, the one for the reconciliation job, must change max_attempts from 3 to 5. The three blocks and the lines around them are byte-for-byte identical; jobs are told apart only by their order in the file. Edit has failed twice with \"old_string matches 3 locations\", and the agent is about to retry the same call. What is the best recovery?",
        uk: "Wayfinder автоматизує зміну конфігурації в deploy/jobs.yaml: лише в другому з трьох згенерованих блоків retry, що належить задачі reconciliation, max_attempts має змінитися з 3 на 5. Три блоки й рядки навколо них ідентичні до байта; задачі розрізняються лише порядком у файлі. Edit двічі завершився помилкою «old_string matches 3 locations», і агент збирається повторити той самий виклик. Який спосіб відновлення найкращий?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Read the whole file, change max_attempts only in the second retry block, and Write the complete file back, since Edit has no unique anchor to match.", uk: "Прочитайте весь файл через Read, змініть max_attempts лише в другому блоці retry і запишіть увесь файл назад через Write, бо Edit не має унікального якоря." },
          why: { en: "When Edit cannot find unique anchor text, Read plus Write is the reliable fallback and changes exactly one block.", uk: "Коли Edit не може знайти унікальний текст-якір, Read із Write — надійний запасний шлях, що змінює рівно один блок." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Call Edit again with replace_all enabled, so the uniqueness check no longer applies and the matching max_attempts line changes wherever it appears in the file.", uk: "Викличте Edit ще раз з увімкненим replace_all, щоб перевірка унікальності не застосовувалася і відповідний рядок max_attempts змінився скрізь, де він є у файлі." },
          why: { en: "replace_all removes the uniqueness error but changes all three jobs, while only the reconciliation job may change.", uk: "replace_all прибирає помилку унікальності, але змінює всі три задачі, тоді як змінити можна лише reconciliation." }
        },
        {
          key: false, code: "WK", near: false,
          text: { en: "Run sed -i through Bash with the line number of the second block, bypassing the file-editing tools altogether.", uk: "Запустіть через Bash sed -i з номером рядка другого блоку, оминувши інструменти редагування файлів." },
          why: { en: "A shell edit keyed to a line number is brittle and sidesteps the documented Read and Write fallback for exactly this case.", uk: "Редагування оболонкою за номером рядка крихке й оминає задокументований запасний шлях через Read і Write саме для такого випадку." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Retry the same Edit call up to five more times with a short delay, in case the earlier failures were transient.", uk: "Повторіть той самий виклик Edit ще до п'яти разів із короткою паузою, на випадок якщо попередні збої були тимчасовими." },
          why: { en: "The failure is deterministic because the text is not unique, so repeating the identical call cannot succeed.", uk: "Збій детермінований, бо текст не унікальний, тож повтор ідентичного виклику не може вдатися." }
        }
      ],
      explanation: {
        en: "Edit makes targeted changes by matching unique text. When the text appears several times with identical surroundings, Edit cannot target one occurrence, and repeating the call changes nothing. The documented fallback is to Read the full file, make the change in the right place and Write the whole file back. That edits exactly the reconciliation job's block and leaves the other two untouched.",
        uk: "Edit вносить точкові зміни, зіставляючи унікальний текст. Коли текст трапляється кілька разів з однаковим оточенням, Edit не може влучити в одне входження, а повтор виклику нічого не змінює. Задокументований запасний шлях — прочитати весь файл через Read, внести зміну в потрібному місці й записати весь файл через Write. Так змінюється рівно блок задачі reconciliation, а два інші лишаються недоторканими."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://code.claude.com/docs/en/agent-sdk/agent-loop"]
    },
    {
      id: "S4-09",
      domain: "D2",
      ts: "2.5",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Wayfinder's system prompt for \"explain this module\" requests says: \"Before answering, Read every file in the module directory.\" On the 380-file billing-core module, sessions use about 210k tokens before the first answer, and one in four hits the context limit. Most answers end up citing fewer than 15 files. A teammate proposes a PreToolUse hook that denies Read after the 30th call in a task. What is the best assessment of the proposal?",
        uk: "Системний промпт Wayfinder для запитів «поясни цей модуль» каже: «Перш ніж відповідати, прочитай через Read кожен файл у каталозі модуля». На модулі billing-core із 380 файлів сесії витрачають близько 210 тис. токенів до першої відповіді, і кожна четверта впирається в ліміт контексту. Більшість відповідей зрештою посилається менш ніж на 15 файлів. Колега пропонує hook PreToolUse, який забороняє Read після 30-го виклику в задачі. Яка найкраща оцінка цієї пропозиції?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Reject it and replace the instruction: Grep for entry points and key symbols first, then Read only the files that imports and call paths lead to.", uk: "Відхилити її і замінити інструкцію: спершу Grep для пошуку точок входу й ключових символів, далі Read лише тих файлів, до яких ведуть імпорти й шляхи викликів." },
          why: { en: "The prompt itself causes the bloat; incremental Grep-then-Read exploration loads only what an answer needs, typically the few files it cites.", uk: "Роздування спричиняє сам промпт; поступове дослідження «спершу Grep, потім Read» завантажує лише потрібне для відповіді, зазвичай ті кілька файлів, на які вона посилається." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Reject it and have an Explore subagent read the whole module and return a summary, so the main conversation's context stays small however large the module is.", uk: "Відхилити її і доручити субагенту Explore прочитати весь модуль і повернути підсумок, щоб контекст основної розмови лишався малим, хоч яким великим буде модуль." },
          why: { en: "Isolating the reading in a subagent protects the main context, but it still reads all 380 files and leaves the faulty instruction in place.", uk: "Винесення читання в субагента захищає основний контекст, але все одно читає всі 380 файлів і лишає хибну інструкцію на місці." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Accept it, since a hard cap on Read calls guarantees that every session stays within the context window, whatever the size of the module that the engineer asks about.", uk: "Прийняти її, бо жорсткий ліміт на виклики Read гарантує, що кожна сесія вкладеться в контекстне вікно, хоч яким великим буде модуль, про який питає інженер." },
          why: { en: "A cap stops sessions at an arbitrary point, often before the relevant files, and adds enforcement for a problem the instruction itself created.", uk: "Ліміт обриває сесію в довільній точці, часто ще до потрібних файлів, і додає примус для проблеми, яку створила сама інструкція." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Accept it, and also move Wayfinder to a model with a larger context window so that big modules no longer hit the limit.", uk: "Прийняти її і заодно перевести Wayfinder на модель із більшим контекстним вікном, щоб великі модулі більше не впиралися в ліміт." },
          why: { en: "A larger window postpones the limit but keeps the wasteful read-everything strategy, and its cost, intact.", uk: "Більше вікно лише відсуває ліміт, а марнотратна стратегія «прочитати все» і її вартість лишаються." }
        }
      ],
      explanation: {
        en: "Build codebase understanding incrementally: Grep to find entry points, then Read to follow imports and trace flows, instead of reading every file up front. The evidence points to guidance, not missing enforcement: the system prompt orders a full read, while answers need fewer than 15 files. Changing that one instruction removes the root cause; a deny hook or a bigger window only limits or absorbs the damage.",
        uk: "Розуміння кодової бази слід будувати поступово: Grep, щоб знайти точки входу, потім Read, щоб іти за імпортами й простежувати потоки, а не читати всі файли наперед. Докази вказують на інструкцію, а не на брак примусу: системний промпт велить прочитати все, а відповідям потрібно менше 15 файлів. Зміна цієї однієї інструкції усуває першопричину; hook-заборона чи більше вікно лише обмежують або поглинають шкоду."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S4-10",
      domain: "D3",
      ts: "3.2",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "The team skill /scaffold-endpoint lives in .claude/skills/scaffold-endpoint/SKILL.md in the repository and is used by all 80 engineers. One engineer wants a variant that also generates contract tests in their preferred layout. The variant is for them alone, and they still run the unchanged team skill when pairing with colleagues. Where should the variant be created?",
        uk: "Командний skill /scaffold-endpoint лежить у .claude/skills/scaffold-endpoint/SKILL.md у репозиторії, і ним користуються всі 80 інженерів. Один інженер хоче варіант, який додатково генерує контрактні тести в структурі, звичній для цього інженера. Варіант потрібен лише цьому інженерові, а під час парної роботи з колегами інженер і далі запускає незмінений командний skill. Де слід створити цей варіант?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "In ~/.claude/skills/ under a different name, such as scaffold-endpoint-contract, so it stays personal and the team skill remains available unchanged.", uk: "У ~/.claude/skills/ під іншою назвою, наприклад scaffold-endpoint-contract, щоб варіант лишився особистим, а командний skill — доступним і незмінним." },
          why: { en: "Personal skills in ~/.claude/skills/ are not shared through version control, and a distinct name avoids colliding with the team skill.", uk: "Особисті skills у ~/.claude/skills/ не поширюються через контроль версій, а окрема назва уникає конфлікту з командним skill." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "In ~/.claude/skills/scaffold-endpoint/, keeping the same name, so that the familiar /scaffold-endpoint command runs the personal variant whenever this engineer works on their own machine.", uk: "У ~/.claude/skills/scaffold-endpoint/ з тією самою назвою, щоб звична команда /scaffold-endpoint запускала особистий варіант щоразу, коли цей інженер працює на власній машині." },
          why: { en: "A personal skill with the same name takes precedence over the project skill, so the engineer could no longer run the unchanged team version.", uk: "Особистий skill з тією самою назвою має пріоритет над проєктним, тож інженер більше не зміг би запускати незмінену командну версію." }
        },
        {
          key: false, code: "WS", near: false,
          text: { en: "In .claude/skills/scaffold-endpoint-contract/ in the repository, with a description stating that it is one engineer's personal variant and should not be used by others.", uk: "У .claude/skills/scaffold-endpoint-contract/ у репозиторії, з описом, що це особистий варіант одного інженера й іншим ним користуватися не слід." },
          why: { en: "Anything under the repository's .claude/skills/ is committed and appears for all 80 engineers, whatever its description says.", uk: "Усе в .claude/skills/ репозиторію комітиться й з'являється в усіх 80 інженерів, хоч би що було в описі." }
        },
        {
          key: false, code: "NX", near: false,
          text: { en: "In the team skill's own SKILL.md, inside a visibility: personal frontmatter block that applies only to this engineer's user account and is ignored for everyone else.", uk: "У SKILL.md самого командного skill, у блоці frontmatter visibility: personal, який діє лише для облікового запису цього інженера й ігнорується для решти." },
          why: { en: "SKILL.md has no visibility field; a skill's scope comes from where its file lives, not from frontmatter.", uk: "У SKILL.md немає поля visibility; область skill визначає розташування файлу, а не frontmatter." }
        }
      ],
      explanation: {
        en: "Skill scope follows location: .claude/skills/ in the repository is shared with everyone through version control, while ~/.claude/skills/ is personal to one user across their projects. The guide's pattern for personal customization is a variant in ~/.claude/skills/ with a different name. The distinct name matters here, because a same-named personal skill would override the project skill for an engineer who still needs the original.",
        uk: "Область skill визначається розташуванням: .claude/skills/ у репозиторії поширюється на всіх через контроль версій, а ~/.claude/skills/ — особистий для одного користувача в усіх проєктах цього користувача. Шаблон посібника для особистих налаштувань — варіант у ~/.claude/skills/ під іншою назвою. Окрема назва тут важлива, бо однойменний особистий skill перекрив би проєктний для інженера, якому досі потрібен оригінал."
      },
      drift: {
        en: "Custom commands have been merged into skills; .claude/commands/ files still work, and a skill wins when both share a name. Skill precedence is enterprise, then personal, then project.",
        uk: "Користувацькі команди злито зі skills; файли .claude/commands/ і далі працюють, а за збігу назв перемагає skill. Пріоритет skills: enterprise, потім personal, потім project."
      },
      refs: ["https://code.claude.com/docs/en/skills"]
    },
    {
      id: "S4-11",
      domain: "D3",
      ts: "3.2",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The project skill /map-legacy traces call graphs through the billing service and prints every path it finds. Engineers report that after two runs, Claude Code stops honouring design decisions made earlier in the same conversation. Runs scoped to a single module through the skill's argument still print about 30k tokens each, and /context shows conversation messages filling 62% of the window, mostly the skill's printed paths. Engineers only ever need a short summary of the traced paths. What is the most likely root cause?",
        uk: "Проєктний skill /map-legacy трасує графи викликів у сервісі білінгу й виводить кожен знайдений шлях. Інженери повідомляють, що після двох запусків Claude Code перестає дотримуватися проєктних рішень, ухвалених раніше в тій самій розмові. Навіть запуски, обмежені одним модулем через аргумент skill, виводять приблизно по 30 тис. токенів, а /context показує, що повідомлення розмови займають 62% вікна, здебільшого це виведені skill шляхи. Інженерам завжди потрібен лише короткий підсумок знайдених шляхів. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The skill runs inline, so each run's full trace stays in the main conversation; it lacks context: fork, which would run it in an isolated subagent.", uk: "Skill виконується в основній розмові, тож повне трасування кожного запуску лишається в ній; бракує context: fork, який запускав би skill в ізольованому субагенті." },
          why: { en: "Inline skills leave their output in the main conversation, while context: fork runs them in a subagent that returns only a summary.", uk: "Skills без ізоляції лишають свій вивід в основній розмові, а context: fork запускає їх у субагенті, який повертає лише підсумок." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Engineers invoke the skill without an argument, so it traces the entire billing service rather than the one module they need.", uk: "Інженери викликають skill без аргументу, тож він трасує весь сервіс білінгу, а не той один модуль, який їм потрібен." },
          why: { en: "Scoping does shrink output, but the stem shows that scoped runs still add about 30k tokens each, so argument use is not the cause.", uk: "Обмеження справді зменшує вивід, але за умовою навіть обмежені запуски додають приблизно по 30 тис. токенів, тож справа не в аргументі." }
        },
        {
          key: false, code: "MA", near: false,
          text: { en: "The project CLAUDE.md has grown too large and crowds the engineers' earlier design decisions out of the context window.", uk: "Проєктний CLAUDE.md надто розрісся і витісняє з контекстного вікна попередні проєктні рішення інженерів." },
          why: { en: "/context shows the space going to conversation messages, mostly the skill's output, not to memory files such as CLAUDE.md.", uk: "/context показує, що місце займають повідомлення розмови, здебільшого вивід skill, а не файли пам'яті на кшталт CLAUDE.md." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "The workflow is packaged as a skill rather than as a command in .claude/commands/, and skills load far more of their content into the main conversation window.", uk: "Процес оформлено як skill, а не як команду в .claude/commands/, а skills завантажують в основну розмову значно більше свого вмісту." },
          why: { en: "Commands and skills both run inline by default; the packaging format does not change how much output stays in context.", uk: "І команди, і skills типово виконуються в основній розмові; формат оформлення не змінює, скільки виводу лишається в контексті." }
        }
      ],
      explanation: {
        en: "A skill without context: fork runs in the main conversation, so everything it reads and prints accumulates there and pushes out earlier decisions. Setting context: fork in the SKILL.md frontmatter runs the skill in an isolated subagent that does not see the conversation and returns only its summary, which is all engineers need. That contains verbose analysis output at its source.",
        uk: "Skill без context: fork виконується в основній розмові, тож усе, що він читає й виводить, накопичується там і витісняє попередні рішення. Параметр context: fork у frontmatter SKILL.md запускає skill в ізольованому субагенті, який не бачить розмови й повертає лише підсумок, а інженерам більше й не треба. Так багатослівний вивід аналізу ізолюється в самому джерелі."
      },
      drift: {
        en: "A context: fork skill now runs in the background by default (background: false makes the turn wait for it), and its agent field picks the subagent type, such as Explore or general-purpose.",
        uk: "Skill із context: fork тепер типово працює у фоні (background: false змушує хід чекати на результат), а поле agent задає тип субагента, наприклад Explore чи general-purpose."
      },
      refs: ["https://code.claude.com/docs/en/skills"]
    },
    {
      id: "S4-12",
      domain: "D3",
      ts: "3.4",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The billing service must move from a homegrown ORM to JPA. A spike found 57 affected files, two viable approaches (a compatibility adapter or rewriting each repository class) and different test-infrastructure needs for each. A teammate proposes starting in plan mode to explore the code and choose an approach, then switching to direct execution to implement the approved plan. What is the best assessment of this proposal?",
        uk: "Сервіс білінгу треба перевести з власної ORM на JPA. Дослідний спайк виявив 57 зачеплених файлів, два життєздатні підходи (адаптер сумісності або переписування кожного класу-репозиторію) і різні вимоги кожного з них до тестової інфраструктури. Колега пропонує почати в plan mode, щоб дослідити код і обрати підхід, а потім перейти до прямого виконання (direct execution), щоб реалізувати затверджений план. Яка найкраща оцінка цієї пропозиції?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Adopt it: the migration has a wide footprint and an architectural choice, so plan first, then implement the approved plan with direct execution.", uk: "Прийняти її: міграція зачіпає багато файлів і вимагає архітектурного вибору, тож спочатку план, а потім реалізація затвердженого плану прямим виконанням." },
          why: { en: "Plan mode fits multi-file changes with competing approaches, and direct execution is efficient once the approach is settled.", uk: "Plan mode підходить для змін у багатьох файлах із конкурентними підходами, а пряме виконання ефективне, щойно підхід визначено." }
        },
        {
          key: false, code: "WM", near: true,
          text: { en: "Modify it: skip plan mode, have the Explore subagent list every ORM call site across the service, then implement the change directly from that list.", uk: "Змінити її: пропустити plan mode, доручити субагенту Explore скласти список усіх місць виклику ORM у сервісі, а потім реалізувати зміну напряму за цим списком." },
          why: { en: "Explore isolates discovery output, but it neither weighs the two approaches nor produces a plan to approve before 57 files change.", uk: "Explore ізолює вивід пошуку, але не зважує два підходи й не дає плану на затвердження до зміни 57 файлів." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "Reject it: implement the change directly, one file at a time, and let the failing tests reveal which of the two approaches works better for this codebase.", uk: "Відхилити її: реалізовувати зміну напряму, файл за файлом, і нехай тести, що падають, покажуть, який із двох підходів краще пасує цій кодовій базі." },
          why: { en: "Finding the right approach through failing tests after edits begin invites costly rework across dozens of files.", uk: "Шукати правильний підхід через тести, що падають, уже після початку правок — це дорога переробка в десятках файлів." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Modify it: stay in plan mode for the implementation as well, so that every file change is made under plan mode's safeguards.", uk: "Змінити її: лишатися в plan mode і під час реалізації, щоб кожна зміна файлу відбувалася під захистом plan mode." },
          why: { en: "Plan mode is for exploring and designing; it blocks file edits until a plan is approved, so it cannot carry out the implementation.", uk: "Plan mode призначений для дослідження й проєктування; він блокує редагування файлів до затвердження плану, тож реалізувати зміни в ньому не вийде." }
        }
      ],
      explanation: {
        en: "Plan mode fits work that touches many files, has more than one workable design or needs an architecture choice; direct execution fits a change whose scope is already clear. A library migration across 57 files with two viable designs needs exploration and a decision before any edits, and once the plan is approved, the implementation is well-scoped. Investigating in plan mode and then implementing through direct execution is exactly the pairing the guide recommends, so the teammate's proposal is sound.",
        uk: "Plan mode підходить для задач із масштабними змінами, кількома валідними підходами й архітектурними рішеннями; пряме виконання — для чітко окреслених змін. Міграція бібліотеки в 57 файлах із двома життєздатними варіантами потребує дослідження й рішення до будь-яких правок, а після затвердження плану реалізація вже чітко окреслена. Поєднання plan mode для дослідження з прямим виконанням для реалізації — саме той шаблон, який описує посібник, тож пропозиція колеги слушна."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/permission-modes"]
    },
    {
      id: "S4-13",
      domain: "D3",
      ts: "3.4",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "An engineer asks Claude Code to replace the legacy TaxCalc utility: find every usage, agree on a replacement design, then implement it. A first attempt failed. Grep returned 1,900 matches across 410 files, the discovery output filled most of the context window, and by the implementation phase Claude no longer followed the design agreed earlier in the conversation. On the next attempt, the design discussion must stay intact in the main conversation. Given that constraint, which approach should the engineer take?",
        uk: "Інженер просить Claude Code замінити застарілу утиліту TaxCalc: знайти всі використання, погодити дизайн заміни, потім реалізувати його. Перша спроба провалилася. Grep повернув 1900 збігів у 410 файлах, результати пошуку заповнили більшу частину контекстного вікна, і на етапі реалізації Claude вже не дотримувався дизайну, погодженого раніше в розмові. У наступній спробі обговорення дизайну має лишитися в основній розмові без втрат. Який підхід слід обрати інженерові з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Delegate the discovery phase to the Explore subagent, so the search output stays in its own context and only a summary of usages returns.", uk: "Доручіть етап пошуку субагенту Explore, щоб результати пошуку лишалися в його власному контексті, а повертався лише підсумок використань." },
          why: { en: "The Explore subagent isolates verbose discovery and hands back a summary, keeping the main conversation free for the design discussion.", uk: "Субагент Explore ізолює багатослівний пошук і повертає підсумок, тож основна розмова лишається вільною для обговорення дизайну." }
        },
        {
          key: false, code: "TM", near: true,
          text: { en: "Run discovery in the main conversation as before, then use /compact with instructions to keep the agreed design before implementing.", uk: "Проведіть пошук в основній розмові, як раніше, а потім виконайте /compact з інструкцією зберегти погоджений дизайн перед реалізацією." },
          why: { en: "Compaction frees space only after discovery has flooded the context, and it condenses the design discussion that must stay intact.", uk: "Стиснення звільняє місце лише після того, як пошук уже переповнив контекст, і ущільнює обговорення дизайну, яке має лишитися без втрат." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Use a separate session for each phase and have the engineer paste the agreed design and the usage list into each new session.", uk: "Використовуйте окрему сесію для кожного етапу, а інженер нехай вставляє погоджений дизайн і список використань у кожну нову сесію." },
          why: { en: "Manual copying between sessions shifts context management onto the engineer and risks dropping details.", uk: "Ручне копіювання між сесіями перекладає керування контекстом на інженера й загрожує втратою деталей." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Switch to a model with a larger context window, so the 1,900 matches and the design discussion both fit in one conversation.", uk: "Перейдіть на модель із більшим контекстним вікном, щоб 1900 збігів і обговорення дизайну вмістилися в одну розмову." },
          why: { en: "A larger window delays exhaustion but leaves the verbose output competing with the design for the model's attention.", uk: "Більше вікно відкладає переповнення, але багатослівний вивід і далі конкурує з дизайном за увагу моделі." }
        }
      ],
      explanation: {
        en: "In multi-phase tasks, the Explore subagent keeps verbose discovery output out of the main conversation and returns a summary. Here discovery produced 1,900 matches, enough to crowd out the design agreed earlier. Sending discovery to Explore leaves the main conversation holding the design and a compact usage summary, so implementation follows the agreed approach. Compacting afterwards is too late and would condense the very discussion that must stay intact.",
        uk: "У багатоетапних задачах субагент Explore тримає багатослівні результати пошуку поза основною розмовою й повертає підсумок. Тут пошук дав 1900 збігів, чого досить, щоб витіснити погоджений раніше дизайн. Якщо доручити пошук Explore, в основній розмові лишаються дизайн і стислий підсумок використань, тож реалізація йде за погодженим підходом. Стиснення після пошуку запізнє й ущільнило б саме те обговорення, яке має лишитися без втрат."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/sub-agents"]
    },
    {
      id: "S4-14",
      domain: "D5",
      ts: "5.4",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "An engineer has spent four hours in one Claude Code session mapping the ledger subsystem, with two more days of investigation planned. Early on, Claude identified LedgerPoster and AccrualWindow as the core classes; now it says postings are \"typically handled by a service layer\" and names a class that does not exist. git log shows no changes to the module since the session began, and the context is 88% full of search results and file dumps. What is the best way to recover and continue?",
        uk: "Інженер уже чотири години досліджує підсистему ledger в одній сесії Claude Code, і заплановано ще два дні роботи. На початку Claude визначив LedgerPoster і AccrualWindow як основні класи; тепер він каже, що проведення «зазвичай обробляє сервісний шар», і називає клас, якого не існує. git log не показує змін у модулі від початку сесії, а контекст на 88% заповнений результатами пошуку й вмістом файлів. Який найкращий спосіб відновитися й продовжити?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have Claude write the verified findings, such as classes, call paths and open questions, to a scratchpad file, then continue in a fresh context that consults and updates it.", uk: "Нехай Claude запише перевірені висновки, як-от класи, шляхи викликів і відкриті питання, у файл-чернетку (scratchpad), а далі працюйте в чистому контексті, звертаючись до цього файлу й оновлюючи його." },
          why: { en: "A scratchpad keeps key findings outside the degraded context and across sessions, so later questions start from verified facts.", uk: "Файл-чернетка зберігає ключові висновки поза деградованим контекстом і між сесіями, тож наступні питання спираються на перевірені факти." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Run /compact with instructions to keep class names and call paths, then continue in the same session for the rest of the investigation.", uk: "Виконайте /compact з інструкцією зберегти назви класів і шляхи викликів, а потім продовжуйте в тій самій сесії до кінця дослідження." },
          why: { en: "Compaction reduces context within this session, but its summary is lossy and does not carry the findings across the two days still planned.", uk: "Стиснення зменшує контекст у межах цієї сесії, але його підсумок втрачає деталі й не переносить висновки на ще два заплановані дні." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add a CLAUDE.md rule telling Claude to name only classes it has found in the code and never to describe typical patterns.", uk: "Додайте до CLAUDE.md правило: називати лише класи, знайдені в коді, і ніколи не описувати типові патерни." },
          why: { en: "An instruction cannot restore findings buried in a bloated context; the degradation comes from the context, not from missing rules.", uk: "Інструкція не поверне висновків, похованих у роздутому контексті; деградацію спричиняє контекст, а не брак правил." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "End the session now and resume it tomorrow with claude --resume, so the full history, including the early findings, is loaded again.", uk: "Завершіть сесію зараз і завтра відновіть її через claude --resume, щоб уся історія разом із ранніми висновками завантажилася знову." },
          why: { en: "Resuming reloads the same overloaded history, so the degradation returns at once.", uk: "Відновлення завантажує ту саму переповнену історію, тож деградація одразу повертається." }
        }
      ],
      explanation: {
        en: "Long exploration sessions degrade: the model starts citing \"typical patterns\" instead of classes it found earlier. The module has not changed, so the findings are still valid; they are only buried in verbose context. Recording them in a scratchpad file and working from a fresh context restores specific answers, and the file survives the two further days of work. /compact helps within one session, but it is lossy and session-bound.",
        uk: "Довгі сесії дослідження деградують: модель починає посилатися на «типові патерни» замість класів, знайдених раніше. Модуль не змінювався, тож висновки досі чинні; вони лише поховані в багатослівному контексті. Запис їх у файл-чернетку й робота з чистого контексту повертають конкретні відповіді, а файл переживе ще два дні роботи. /compact допомагає в межах однієї сесії, але втрачає деталі й прив'язаний до сесії."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://code.claude.com/docs/en/commands"]
    },
    {
      id: "S4-15",
      domain: "D5",
      ts: "5.4",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "Wayfinder works in phases. Phase 1 maps the notifications service; phase 2 spawns three subagents, each drafting the migration of one sub-module. Traces show each phase-2 subagent spends its first 25 or so tool calls repeating Grep and Read searches that phase 1 already ran, and one draft contradicts a phase-1 finding about the retry queue. Each subagent's prompt contains only its sub-module name, and the phase-1 transcript is about 140k tokens. What should you change first?",
        uk: "Wayfinder працює етапами. Етап 1 досліджує сервіс notifications; етап 2 запускає три субагенти, кожен з яких готує міграцію одного підмодуля. Журнали трасування показують, що кожен субагент етапу 2 витрачає перші приблизно 25 викликів інструментів на повторення пошуків Grep і Read, які етап 1 уже виконав, а одна чернетка суперечить висновку етапу 1 про чергу повторних спроб. Промпт кожного субагента містить лише назву його підмодуля, а стенограма етапу 1 має близько 140 тис. токенів. Що слід змінити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have the coordinator summarize phase 1's key findings, including components, call paths and the retry-queue conclusion, and put that summary in each subagent's prompt.", uk: "Нехай координатор підсумує ключові висновки етапу 1, зокрема компоненти, шляхи викликів і висновок про чергу повторних спроб, і додасть цей підсумок у промпт кожного субагента." },
          why: { en: "Subagents start with only what their prompt contains, and a concise summary of phase-1 findings removes both the re-discovery and the contradiction.", uk: "Субагенти стартують лише з тим, що є в їхньому промпті, і стислий підсумок висновків етапу 1 усуває і повторний пошук, і суперечність." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Pass the full 140k-token phase-1 transcript into each subagent's prompt, so that none of the earlier findings can be lost or misread.", uk: "Передайте повну стенограму етапу 1 на 140 тис. токенів у промпт кожного субагента, щоб жоден попередній висновок не загубився і не був хибно прочитаний." },
          why: { en: "The full transcript carries the findings, but it floods each subagent with verbose discovery output and defeats the isolation subagents exist to provide.", uk: "Повна стенограма містить висновки, але заливає кожного субагента багатослівними результатами пошуку й зводить нанівець ізоляцію, заради якої субагенти й існують." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Build a findings database behind a new MCP server that phase 1 writes to and that every phase-2 subagent queries before it starts searching the code.", uk: "Створіть базу висновків за новим MCP-сервером, у яку пише етап 1 і до якої кожен субагент етапу 2 звертається, перш ніж почати пошук у коді." },
          why: { en: "A new server and database is heavy infrastructure for a gap that a summary in the prompt closes.", uk: "Новий сервер і база даних — важка інфраструктура для прогалини, яку закриває підсумок у промпті." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Give the subagents the same system prompt as the phase-1 agent, so that they share its understanding of the notifications service.", uk: "Дайте субагентам той самий системний промпт, що й агентові етапу 1, щоб вони поділяли його розуміння сервісу notifications." },
          why: { en: "A system prompt carries instructions, not the findings gathered during phase 1's conversation, so the subagents would still start blind.", uk: "Системний промпт несе інструкції, а не висновки, зібрані в розмові етапу 1, тож субагенти однаково стартували б наосліп." }
        }
      ],
      explanation: {
        en: "Subagents do not inherit the coordinator's context or an earlier phase's history; whatever they need must be in their prompt. Summarizing the key findings of one exploration phase before spawning the next phase's subagents, and injecting that summary into their initial context, prevents repeated searches and conflicting conclusions. A summary keeps the facts and leaves out the 140k tokens of verbose discovery that would degrade each subagent's context.",
        uk: "Субагенти не успадковують контексту координатора чи історії попереднього етапу; усе потрібне має бути в їхньому промпті. Якщо перед запуском субагентів наступного етапу підсумувати ключові висновки попереднього етапу дослідження й передати цей підсумок у їхній початковий контекст, повторних пошуків і суперечливих висновків не буде. Підсумок зберігає факти й відкидає 140 тис. токенів багатослівного пошуку, що погіршили б контекст кожного субагента."
      },
      drift: {
        en: "Claude Code now also has a fork subagent type that copies the conversation; the guide's model, and general-purpose subagents, still start without the parent's history.",
        uk: "У Claude Code тепер є ще й тип субагента fork, що копіює розмову; у моделі посібника, як і в субагентів general-purpose, субагент стартує без історії батьківської сесії."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents"]
    }
  ]
});
