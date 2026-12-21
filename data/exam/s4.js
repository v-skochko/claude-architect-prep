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
        en: "To plan a Jackson 2 to 3 upgrade, Wayfinder's coordinator first runs dep-mapper, which takes about 9 minutes and returns a 4k-token table of 47 call sites with file, line and usage type, including 2 reflection-based uses. It then spawns migration-planner, a regular custom subagent, with the prompt \"Plan the Jackson upgrade; dependency analysis found 47 call sites.\" In 11 of 15 runs the planner searched the repository again, and 6 plans skipped the reflection-based uses. The whole run must finish within 15 minutes. Given this constraint, which change should you make?",
        uk: "Щоб спланувати оновлення Jackson з версії 2 до 3, координатор Wayfinder спершу запускає dep-mapper: той працює близько 9 хвилин і повертає таблицю на 4 тис. токенів із 47 місцями виклику з файлом, рядком і типом використання, серед них 2 використання через рефлексію. Потім координатор запускає migration-planner, звичайного кастомного субагента, з промптом «Plan the Jackson upgrade; dependency analysis found 47 call sites.» У 11 з 15 запусків планувальник знову обшукував репозиторій, а 6 планів пропустили використання через рефлексію. Увесь запуск має вкластися в 15 хвилин. Яку зміну слід зробити з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have the coordinator put dep-mapper's complete table, every call site with its file, line and usage type, directly into migration-planner's prompt.", uk: "Нехай координатор вставить повну таблицю dep-mapper, тобто кожне місце виклику з файлом, рядком і типом використання, безпосередньо в промпт migration-planner." },
          why: { en: "A regular subagent sees only its prompt, so the full table gives the planner every call site, the reflection uses included, without a second scan.", uk: "Звичайний субагент бачить лише свій промпт, тож повна таблиця дає планувальнику кожне місце виклику, зокрема використання через рефлексію, без повторного сканування." }
        },
        {
          key: false, code: "AG", near: true,
          text: { en: "Give migration-planner a compact digest of dep-mapper's results, such as call-site counts per module and the riskiest modules, so its prompt stays short.", uk: "Передайте migration-planner стислий підсумок результатів dep-mapper, наприклад кількість місць виклику на модуль і найризикованіші модулі, щоб його промпт лишався коротким." },
          why: { en: "A digest is explicit context and helps, but counts per module hide the individual call sites, so the reflection uses can still drop out of the plan.", uk: "Підсумок — це явний контекст, і він допомагає, але кількості на модуль ховають окремі місця виклику, тож використання через рефлексію однаково можуть випасти з плану." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Tell migration-planner that dep-mapper has already analyzed the repository, so it should recall those results instead of searching the code again.", uk: "Скажіть migration-planner, що dep-mapper уже проаналізував репозиторій, тож йому слід пригадати ці результати, а не шукати в коді знову." },
          why: { en: "Subagents share no memory between invocations, so the planner has nothing to recall and will either search again or guess.", uk: "Субагенти не мають спільної пам'яті між викликами, тож планувальнику нічого пригадувати: він або знову шукатиме, або вгадуватиме." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Remove Grep and Glob from migration-planner's tools, so it cannot spend the run searching and has to plan from the prompt it receives.", uk: "Приберіть Grep і Glob з інструментів migration-planner, щоб він не міг витрачати запуск на пошук і мусив планувати з отриманого промпту." },
          why: { en: "Blocking the tools stops the repeated search, but the planner still lacks the call sites and would plan from a one-line summary.", uk: "Заборона інструментів зупиняє повторний пошук, але планувальник і далі не має місць виклику й планував би з однорядкового підсумку." }
        }
      ],
      explanation: {
        en: "Subagents do not inherit the coordinator's context or share memory with each other, so what one subagent found reaches the next only if the coordinator writes it into that subagent's prompt. Here the coordinator holds dep-mapper's full table but passes one sentence, so the planner either repeats a 9-minute scan or plans without the reflection uses. Passing the complete findings, which are compact, fixes both within the time limit; a digest still loses the individual call sites.",
        uk: "Субагенти не успадковують контекст координатора й не мають спільної пам'яті між собою, тож знайдене одним субагентом потрапляє до наступного, лише якщо координатор впише це в його промпт. Тут координатор має повну таблицю dep-mapper, але передає одне речення, тож планувальник або повторює 9-хвилинне сканування, або планує без використань через рефлексію. Передача повних результатів, які й так компактні, усуває обидві проблеми в межах ліміту часу; стислий підсумок однаково втрачає окремі місця виклику."
      },
      drift: {
        en: "Claude Code 2.1.63 renamed the Task tool to Agent, with Task kept as an alias. A new fork subagent type inherits the parent conversation, but a regular custom subagent such as migration-planner still sees only the prompt it is given.",
        uk: "У Claude Code 2.1.63 інструмент Task перейменовано на Agent, а Task лишився псевдонімом. Новий тип субагента fork успадковує розмову батьківського агента, але звичайний кастомний субагент, як-от migration-planner, і далі бачить лише переданий йому промпт."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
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
        en: "An engineer asked Wayfinder to replace the error message \"Settlement window closed\" with the code SETTLE_409 everywhere the code raises it. Wayfinder ran Glob with **/*Settlement*.{java,ts,py}, read the 6 matching files and changed the message in 5 of them. After the release, logs still show the old message from 4 places, including LedgerGuard.java and payout_rules.py, whose names do not mention settlement. The repository holds about 31,000 source files. What is the best recovery?",
        uk: "Інженер попросив Wayfinder замінити повідомлення про помилку «Settlement window closed» на код SETTLE_409 скрізь, де його генерує код. Wayfinder запустив Glob із шаблоном **/*Settlement*.{java,ts,py}, прочитав 6 знайдених файлів і змінив повідомлення в 5 із них. Після релізу журнали досі показують старе повідомлення з 4 місць, серед них LedgerGuard.java і payout_rules.py, у назвах яких немає слова settlement. У репозиторії близько 31 000 файлів вихідного коду. Який спосіб відновлення найкращий?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Grep the repository for the exact message text, which lists every file whose content holds it whatever the file is called, then change each match.", uk: "Виконайте Grep по репозиторію за точним текстом повідомлення, щоб отримати кожен файл, у вмісті якого воно є, хоч би як той називався, і змініть кожен збіг." },
          why: { en: "Grep searches file contents, so it finds the message in LedgerGuard.java, payout_rules.py and any file the logs have not shown yet.", uk: "Grep шукає у вмісті файлів, тож знаходить повідомлення в LedgerGuard.java, payout_rules.py і будь-якому файлі, якого журнали ще не показали." }
        },
        {
          key: false, code: "WM", near: true,
          text: { en: "Run Glob again with wider name patterns, such as **/*Ledger* and **/*payout*, to add the files that the first pattern did not match.", uk: "Запустіть Glob ще раз із ширшими шаблонами назв, як-от **/*Ledger* і **/*payout*, щоб додати файли, яких не охопив перший шаблон." },
          why: { en: "Wider patterns catch the two files already seen, but a file name says nothing about its content, so other files raising the message still slip through.", uk: "Ширші шаблони ловлять два вже відомі файли, але назва файлу нічого не каже про його вміст, тож інші файли з цим повідомленням однаково прослизнуть." }
        },
        {
          key: false, code: "WS", near: false,
          text: { en: "Have Wayfinder Read every source file in the billing, web and data directories and check each one for the message before editing anything.", uk: "Нехай Wayfinder прочитає через Read кожен файл вихідного коду в каталогах billing, web і data і перевірить кожен на це повідомлення, перш ніж щось редагувати." },
          why: { en: "Reading thousands of files to find one string floods the context and costs far more than a content search that returns only the matches.", uk: "Читання тисяч файлів заради одного рядка завалює контекст і коштує набагато більше, ніж пошук у вмісті, що повертає лише збіги." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Find the four remaining places from the stack traces in the production logs, fix them with Edit, and repeat whenever the logs show the message again.", uk: "Знайдіть чотири місця, що лишилися, за стек-трейсами в продакшн-журналах, виправте їх через Edit і повторюйте це щоразу, коли повідомлення знову з'явиться в журналах." },
          why: { en: "Logs show only code paths that have already run, so places that rarely raise the message stay unfixed until they fail in production.", uk: "Журнали показують лише шляхи коду, які вже виконувалися, тож місця, що рідко генерують повідомлення, лишаються невиправленими, доки не спрацюють у продакшні." }
        }
      ],
      explanation: {
        en: "Glob matches file paths and names, while Grep matches what files contain. This task is defined by content, a message string, and the files that raise it have unrelated names, so any name pattern misses some of them. A content search for the exact text lists every occurrence across the 31,000 files at once, and Wayfinder can then edit only those files. Reading every file wastes context, and log-driven fixes wait for each remaining path to fail first.",
        uk: "Glob зіставляє шляхи й назви файлів, а Grep — їхній вміст. Цю задачу визначає вміст, рядок повідомлення, а файли, що його генерують, мають не пов'язані з ним назви, тож будь-який шаблон назв частину з них пропустить. Пошук у вмісті за точним текстом одразу показує всі входження серед 31 000 файлів, і Wayfinder може редагувати лише ці файли. Читання кожного файлу марнує контекст, а виправлення за журналами чекають, доки кожен шлях, що лишився, спершу дасть збій."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/tools-reference", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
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
    },
    {
      id: "S4-16",
      domain: "D1",
      ts: "1.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "Wayfinder's config-update chore runs in a custom loop on the Claude API. To save tokens, each request carries only the system prompt, the original task and the newest tool result pasted in as user text; earlier assistant turns are dropped. Across 200 runs, Claude repeated a Grep it had already made in 41% of runs, the median run took 26 iterations against 9 in the SDK's built-in loop, and 12 runs edited the same file twice. What is the most likely root cause?",
        uk: "Рутинна задача Wayfinder з оновлення конфігурацій працює у власному циклі на Claude API. Щоб заощадити токени, кожен запит містить лише системний промпт, початкове завдання і найновіший результат інструмента, вставлений як текст користувача; попередні ходи асистента відкидаються. У 200 запусках Claude повторював уже зроблений Grep у 41% запусків, медіанний запуск тривав 26 ітерацій проти 9 у вбудованому циклі SDK, а 12 запусків редагували той самий файл двічі. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The loop does not append each assistant response and its tool results to the conversation history, so Claude cannot see which actions it has already taken.", uk: "Цикл не додає кожну відповідь асистента та її результати інструментів до історії розмови, тож Claude не бачить, які дії вже виконав." },
          why: { en: "Claude decides its next step from the history it is sent; without earlier calls and results it repeats searches and edits it has already made.", uk: "Claude обирає наступний крок за історією, яку йому надсилають; без попередніх викликів і результатів він повторює вже зроблені пошуки й правки." }
        },
        {
          key: false, code: "MA", near: true,
          text: { en: "Grep returns very long outputs, so the earlier findings are pushed out of the context window before Claude has a chance to use them in its next request.", uk: "Grep повертає дуже довгий вивід, тож попередні знахідки витісняються з контекстного вікна, перш ніж Claude встигає використати їх у своєму наступному запиті." },
          why: { en: "Verbose output can crowd a context, but here earlier results are never sent at all, and the built-in loop with the same Grep finishes in 9 iterations.", uk: "Багатослівний вивід може переповнювати контекст, але тут попередні результати взагалі не надсилаються, а вбудований цикл із тим самим Grep завершується за 9 ітерацій." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "The loop's iteration cap is set too high; lowering it to 10 would end runs before Claude starts repeating its searches and edits.", uk: "Ліміт ітерацій циклу завеликий; якщо знизити його до 10, запуски завершуватимуться раніше, ніж Claude почне повторювати пошуки й правки." },
          why: { en: "A lower cap cuts runs short without restoring the missing history, so chores would simply stop unfinished.", uk: "Нижчий ліміт обриває запуски, але не повертає втраченої історії, тож задачі просто зупинялися б незавершеними." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Nothing stops duplicate actions; add a database that logs every tool call and a check that rejects any call already made in the run.", uk: "Ніщо не запобігає повторним діям; додайте базу даних, що журналює кожен виклик інструмента, і перевірку, яка відхиляє вже зроблений у запуску виклик." },
          why: { en: "External tracking rebuilds what a normal message history already provides and still leaves Claude reasoning without its earlier results.", uk: "Зовнішній облік заново будує те, що вже дає звичайна історія повідомлень, а Claude і далі міркує без своїх попередніх результатів." }
        }
      ],
      explanation: {
        en: "In an agentic loop, each assistant response and the tool results that answer it are appended to the conversation, so the next request shows Claude everything it has done and learned. This loop sends only the newest result, so Claude chooses each step almost blind and repeats earlier searches and edits. Keeping the full history removes the cause. A lower cap, an external call log or blaming Grep's output size leave Claude without the context it reasons from.",
        uk: "В агентному циклі кожна відповідь асистента і результати інструментів, що на неї відповідають, додаються до розмови, тож наступний запит показує Claude усе, що він зробив і дізнався. Цей цикл надсилає лише найновіший результат, тому Claude обирає кожен крок майже наосліп і повторює попередні пошуки й правки. Повна історія усуває причину. Нижчий ліміт, зовнішній журнал викликів чи звинувачення розміру виводу Grep лишають Claude без контексту, з якого він міркує."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview", "https://code.claude.com/docs/en/agent-sdk/agent-loop"]
    },
    {
      id: "S4-17",
      domain: "D1",
      ts: "1.2",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "For migration-readiness reports, Wayfinder's coordinator splits the billing service by flow: one subagent analyzes the payment path, one the invoicing path and one the persistence layer. All three prompts reach into the shared billing-core package, 38 of the service's 120 classes. Across the last 12 reports, billing-core findings appear two or three times each, and 5 reports contradict themselves, for example on whether RateTable is thread-safe. A teammate proposes a fourth subagent that reconciles conflicting findings before synthesis. What is the best assessment of this proposal?",
        uk: "Для звітів про готовність до міграції координатор Wayfinder ділить сервіс білінгу за потоками: один субагент аналізує шлях платежів, другий — шлях виставлення рахунків, третій — шар зберігання даних. Промпти всіх трьох заходять у спільний пакет billing-core, тобто 38 зі 120 класів сервісу. В останніх 12 звітах кожен висновок щодо billing-core трапляється по два-три рази, а 5 звітів суперечать самі собі, наприклад у тому, чи потокобезпечний RateTable. Колега пропонує четвертого субагента, який узгоджуватиме суперечливі висновки перед синтезом. Яка найкраща оцінка цієї пропозиції?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Reject it: have the coordinator partition the scope so that each package, billing-core included, is assigned to exactly one subagent.", uk: "Відхилити її: нехай координатор розділить обсяг так, щоб кожен пакет, зокрема billing-core, був закріплений рівно за одним субагентом." },
          why: { en: "Distinct scopes stop the same classes from being analyzed twice, which removes both the duplicates and the conflicts where they start.", uk: "Окремі обсяги не дають аналізувати ті самі класи двічі, і це прибирає і дублікати, і суперечності там, де вони виникають." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Modify it: keep the overlapping scopes, but have the coordinator itself compare the reports and keep the most detailed finding for each class.", uk: "Змінити її: лишити обсяги, що перетинаються, але нехай координатор сам порівнює звіти й залишає для кожного класу найдокладніший висновок." },
          why: { en: "Comparing afterwards trims the duplicates, but the most detailed finding is not always the correct one, and the overlapping work is still paid for.", uk: "Порівняння постфактум скорочує дублікати, але найдокладніший висновок не завжди правильний, а за роботу, що перетинається, однаково доводиться платити." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Accept it: a reconciling subagent gives each conflict a fresh look, and some duplicated analysis is a fair price for thorough coverage.", uk: "Прийняти її: субагент-узгоджувач свіжим поглядом розбере кожну суперечність, а трохи дубльованого аналізу — справедлива ціна за повне покриття." },
          why: { en: "It adds an agent to clean up a problem the coordinator's own split creates, while the duplicated analysis and its cost remain.", uk: "Вона додає агента, щоб прибирати наслідки проблеми, яку створює поділ самого координатора, а дубльований аналіз і його вартість лишаються." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Reject it: go back to a single agent that analyzes the whole service, so that no two agents can ever disagree about one class.", uk: "Відхилити її: повернутися до одного агента, який аналізує весь сервіс, щоб двоє агентів ніколи не могли розійтися в оцінці одного класу." },
          why: { en: "One agent avoids conflicts but gives up the focused, parallel analysis that the subagents provide on a 120-class service.", uk: "Один агент уникає суперечностей, але відмовляється від сфокусованого паралельного аналізу, який дають субагенти на сервісі зі 120 класів." }
        }
      ],
      explanation: {
        en: "When a coordinator delegates, it should give each subagent a distinct slice of the scope, such as separate modules or packages. Splitting by flow made three scopes overlap on billing-core, so its classes were analyzed up to three times and the copies disagreed. Assigning each package to one subagent removes the overlap at its source. A reconciler or an after-the-fact merge only cleans up after duplicated work, and a single agent gives up the benefits of delegation.",
        uk: "Делегуючи роботу, координатор має давати кожному субагенту окрему частину обсягу, наприклад різні модулі чи пакети. Поділ за потоками змусив три обсяги перетнутися на billing-core, тож його класи аналізувалися до трьох разів, і копії висновків розходилися. Закріплення кожного пакета за одним субагентом прибирає перетин там, де він виникає. Узгоджувач чи злиття постфактум лише прибирають наслідки дубльованої роботи, а один агент відмовляється від переваг делегування."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/multi-agent-research-system", "https://code.claude.com/docs/en/agent-sdk/subagents"]
    },
    {
      id: "S4-18",
      domain: "D1",
      ts: "1.3",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "Wayfinder's coordinator gives its module-analysis subagent a 14-step procedure: open the controllers folder, list the REST endpoints, read each service class, and so on. It works on the Java billing service, but on the Python data jobs, which have no controllers or service classes, 23 of 40 analyses stopped at step 2 with \"folder not found\" and returned nothing useful. The platform team expects more languages and repository layouts next year. Which change is the most maintainable?",
        uk: "Координатор Wayfinder дає субагенту аналізу модулів процедуру з 14 кроків: відкрити папку controllers, перелічити REST-ендпоінти, прочитати кожен сервісний клас і так далі. На Java-сервісі білінгу це працює, але на Python-задачах обробки даних, де немає ні контролерів, ні сервісних класів, 23 із 40 аналізів зупинилися на кроці 2 з помилкою «folder not found» і не повернули нічого корисного. Наступного року платформна команда очікує більше мов і структур репозиторію. Яка зміна найпростіша в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Rewrite the subagent's prompt to state the analysis goal and the quality bar a result must meet, and let it decide how to explore each layout.", uk: "Перепишіть промпт субагента так, щоб він задавав мету аналізу і планку якості для результату, а як досліджувати кожну структуру, вирішував сам субагент." },
          why: { en: "Goals and quality criteria let the subagent adapt to any layout, so new languages need no new instructions.", uk: "Мета й критерії якості дають субагентові змогу пристосуватися до будь-якої структури, тож нові мови не потребують нових інструкцій." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Write a separate step-by-step procedure for each of the three languages, and have the coordinator pick the matching one before it spawns the subagent.", uk: "Напишіть окрему покрокову процедуру для кожної з трьох мов, і нехай координатор обирає відповідну перед запуском субагента." },
          why: { en: "This fixes today's Python failures, but every new language or layout needs another procedure, and each one breaks on the next unusual module.", uk: "Це виправляє сьогоднішні збої на Python, але кожна нова мова чи структура потребує ще однієї процедури, і кожна ламається на наступному нетиповому модулі." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Have the subagent abort the analysis and escalate to the engineer whenever any step of the procedure fails, so that it never returns an analysis built on missing folders.", uk: "Нехай субагент перериває аналіз і передає справу інженерові щоразу, коли будь-який крок процедури зазнає невдачі, щоб ніколи не повертати аналізу, побудованого на відсутніх папках." },
          why: { en: "Aborting on any failed step would turn the 23 weak analyses into 23 escalations and does nothing about the rigid procedure.", uk: "Переривання на будь-якому невдалому кроці перетворило б 23 слабкі аналізи на 23 ескалації й нічого не змінює в жорсткій процедурі." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Keep the procedure and add a line in capital letters telling the subagent to skip any step whose folder does not exist and carry on.", uk: "Залиште процедуру й додайте рядок великими літерами, який велить субагентові пропускати кожен крок, чия папка не існує, і рухатися далі." },
          why: { en: "Skipping steps avoids the error, but on a layout with no matching folders the subagent would skip nearly everything and still learn little.", uk: "Пропуск кроків усуває помилку, але на структурі без відповідних папок субагент пропустив би майже все й однаково мало що дізнався б." }
        }
      ],
      explanation: {
        en: "Coordinator prompts work best when they set out what the subagent must achieve and how good the result must be, not a fixed procedure. A procedure written for the Java service fails on the Python jobs because their structure differs, and every future layout would need its own script. Stating the goal and the quality bar lets the subagent explore whatever structure it meets, which is what keeps the design maintainable as languages are added.",
        uk: "Промпти координатора працюють найкраще, коли задають, чого субагент має досягти і якої якості має бути результат, а не фіксовану процедуру. Процедура, написана для Java-сервісу, ламається на Python-задачах, бо їхня структура інша, і кожна майбутня структура потребувала б власного сценарію. Мета і планка якості дають субагентові змогу досліджувати будь-яку структуру, яку він зустріне, і саме це робить дизайн простим у підтримці, коли додаються мови."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents", "https://www.anthropic.com/engineering/multi-agent-research-system"]
    },
    {
      id: "S4-19",
      domain: "D1",
      ts: "1.4",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "When a dependency bump fails its tests and Wayfinder cannot fix it in three attempts, it hands the work to the owning team through a tracker ticket that reads \"Automated bump of jackson-databind failed; please investigate.\" Owners cannot open Wayfinder's session transcripts, and they report a median of 45 minutes spent re-running the bump just to see what broke. The ticket must give owners what they need to act without the session. Given this constraint, which change should you make?",
        uk: "Коли оновлення залежності не проходить тести, а Wayfinder не може виправити це за три спроби, він передає роботу команді-власниці через тікет у трекері з текстом «Automated bump of jackson-databind failed; please investigate.» Власники не мають доступу до стенограм сесій Wayfinder і повідомляють, що в медіані витрачають 45 хвилин на повторний запуск оновлення, лише щоб побачити, що зламалося. Тікет має давати власникам усе потрібне, щоб діяти без сесії. Яку зміну слід зробити з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have Wayfinder write a structured ticket: the version change, failing tests with error excerpts, the fixes it tried and their results, the suspected cause and a recommended next step.", uk: "Нехай Wayfinder пише структурований тікет: зміна версії, тести, що падають, з уривками помилок, спробувані виправлення та їхні результати, ймовірна причина і рекомендований наступний крок." },
          why: { en: "A structured handoff carries exactly what owners need to continue, so they act on the ticket instead of reproducing the session.", uk: "Структурована передача містить саме те, що власникам потрібно для продовження, тож вони діють за тікетом, а не відтворюють сесію." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Attach the full session transcript to each ticket as a file, so owners can read every step Wayfinder took before they start investigating.", uk: "Додавайте до кожного тікета повну стенограму сесії як файл, щоб власники могли прочитати кожен крок Wayfinder, перш ніж почати розслідування." },
          why: { en: "The transcript gives owners access, but they must dig the failure, attempts and cause out of hundreds of tool calls themselves.", uk: "Стенограма дає власникам доступ, але причину збою, спроби й ймовірну причину їм доводиться самим вишукувати серед сотень викликів інструментів." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Ask owners to rerun the failed bump themselves in Claude Code with the same prompt, so they can watch the failure happen in their own session.", uk: "Попросіть власників самостійно повторювати невдале оновлення в Claude Code з тим самим промптом, щоб вони бачили збій у власній сесії." },
          why: { en: "This formalizes the 45-minute rerun the ticket is meant to remove and throws away what Wayfinder already learned.", uk: "Так узаконюється той самий 45-хвилинний повторний запуск, який тікет мав прибрати, а все, що Wayfinder уже з'ясував, відкидається." }
        },
        {
          key: false, code: "SC", near: false,
          text: { en: "Have Wayfinder skip the failing package, mark the rest of the bump as successful, and list the skipped package in the weekly chore summary.", uk: "Нехай Wayfinder пропускає пакет, що не проходить тести, позначає решту оновлення як успішну і вносить пропущений пакет до щотижневого звіту про рутинні задачі." },
          why: { en: "Reporting the run as a success buries the failure in a weekly digest and gives owners even less to act on.", uk: "Звіт про запуск як про успіх ховає збій у щотижневому дайджесті й дає власникам ще менше інформації для дій." }
        }
      ],
      explanation: {
        en: "When an agent hands work to people who cannot see its conversation, the handoff must stand on its own: what changed, what failed with evidence, what was tried, the likely cause and a recommended action. The current one-line ticket forces owners to rebuild that context by repeating the work. A raw transcript technically gives access, but it shifts the summarizing onto the owners, while a structured ticket delivers the conclusions they need directly.",
        uk: "Коли агент передає роботу людям, які не бачать його розмови, передача має бути самодостатньою: що змінилося, що зламалося і з якими доказами, що вже спробовано, ймовірна причина і рекомендована дія. Нинішній однорядковий тікет змушує власників відновлювати цей контекст, повторюючи роботу. Сира стенограма формально дає доступ, але перекладає підсумовування на власників, тоді як структурований тікет одразу дає їм потрібні висновки."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S4-20",
      domain: "D1",
      ts: "1.5",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "Files under billing/ledger/ are regulated: every change needs a change request approved by the ledger team. Wayfinder's system prompt says never to edit them, yet an audit found 4 of about 1,100 chore runs last quarter that edited ledger files anyway, each while renaming a config key across the repository. The ledger team wants zero such edits, and chores must still finish the rest of their work. Where should this rule be enforced?",
        uk: "Файли в billing/ledger/ регульовані: кожна зміна потребує запиту на зміну, затвердженого командою ledger. Системний промпт Wayfinder забороняє їх редагувати, але аудит виявив, що минулого кварталу 4 з приблизно 1100 запусків рутинних задач однаково змінили файли ledger, щоразу під час перейменування ключа конфігурації в усьому репозиторії. Команда ledger хоче нуль таких правок, а рутинні задачі мають і далі завершувати решту роботи. Де слід примусово застосувати це правило?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "In a PreToolUse hook in Wayfinder's SDK options, matched to Edit and Write, that denies ledger paths with a reason telling Claude to open a ledger-team ticket.", uk: "У hook PreToolUse в опціях SDK Wayfinder для Edit і Write, який відхиляє шляхи ledger із причиною, що велить Claude відкрити тікет для команди ledger." },
          why: { en: "The hook blocks the call before it runs, every time, and its reason redirects Claude so the rest of the chore continues.", uk: "Hook блокує виклик до його виконання, щоразу, а причина відмови спрямовує Claude далі, тож решта задачі продовжується." }
        },
        {
          key: false, code: "P", near: true,
          text: { en: "In the system prompt, rewritten to explain why ledger files are regulated and to list every ledger path that chores must leave alone.", uk: "У системному промпті, переписаному так, щоб пояснити, чому файли ledger регульовані, і перелічити кожен шлях ledger, якого рутинні задачі не мають торкатися." },
          why: { en: "Clearer wording may lower the rate, but a prompt still fails now and then, and the ledger team requires zero edits.", uk: "Чіткіше формулювання може знизити частоту, але промпт час від часу однаково не спрацьовує, а команда ledger вимагає нуля правок." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "In a PostToolUse hook matched to Edit and Write that detects ledger paths and restores the file with git checkout after the edit.", uk: "У hook PostToolUse для Edit і Write, який виявляє шляхи ledger і відновлює файл через git checkout після правки." },
          why: { en: "PostToolUse runs after the edit has already happened, so the regulated file is changed first and repaired afterwards, which the rule forbids.", uk: "PostToolUse спрацьовує вже після правки, тож регульований файл спершу змінюється, а потім лагодиться, а правило це забороняє." }
        },
        {
          key: false, code: "WM", near: false,
          text: { en: "In the project CLAUDE.md, in a section on regulated code, so that every Claude Code session and every Wayfinder chore run reads the same ledger rule first.", uk: "У проєктному CLAUDE.md, у розділі про регульований код, щоб кожна сесія Claude Code і кожен запуск рутинної задачі Wayfinder насамперед читали те саме правило про ledger." },
          why: { en: "CLAUDE.md is still guidance the model may not follow, so it moves the same instruction to another file without enforcing it.", uk: "CLAUDE.md — це однаково настанова, якої модель може не дотриматися, тож та сама інструкція просто переїжджає в інший файл без примусу." }
        }
      ],
      explanation: {
        en: "When a rule must hold every time, enforce it in code rather than in instructions. A PreToolUse hook runs in Wayfinder's process before each matching tool call, can deny the call, and passes its reason back to Claude, which can then open a ticket and carry on with the rest of the chore. The prompt and CLAUDE.md are probabilistic, so they explain the 4 violations rather than prevent them, and a PostToolUse hook fires only after the regulated file has changed.",
        uk: "Коли правило має виконуватися щоразу, його примушують кодом, а не інструкціями. Hook PreToolUse працює в процесі Wayfinder перед кожним відповідним викликом інструмента, може відхилити виклик і передає причину назад Claude, який тоді відкриває тікет і продовжує решту задачі. Промпт і CLAUDE.md імовірнісні, тож вони пояснюють 4 порушення, а не запобігають їм, а hook PostToolUse спрацьовує лише після того, як регульований файл уже змінився."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S4-21",
      domain: "D1",
      ts: "1.6",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "Before the Java billing service is split up, architects asked Wayfinder to analyze its 14 modules: what each does and which module owns each of 30 shared tables. Wayfinder read all 14 modules in one pass in a single session. The report covered the first and last modules in depth but gave modules 6 to 10 two lines each, and it named both Ledger and Payouts as the only writer of the settlement table. The architects need full depth on every module and one consistent ownership map. Given these requirements, which decomposition should you use?",
        uk: "Перед поділом Java-сервісу білінгу архітектори попросили Wayfinder проаналізувати його 14 модулів: що робить кожен і який модуль володіє кожною з 30 спільних таблиць. Wayfinder прочитав усі 14 модулів за один прохід в одній сесії. Звіт докладно описав перші й останні модулі, але модулям 6–10 дав по два рядки, а єдиним модулем, що пише в таблицю settlement, назвав і Ledger, і Payouts. Архітекторам потрібна повна глибина для кожного модуля й одна узгоджена мапа власності. Яку декомпозицію слід використати з огляду на ці вимоги?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Analyze each module in its own pass, recording its duties and the tables it reads or writes, then settle table ownership in a separate cross-module pass.", uk: "Проаналізуйте кожен модуль в окремому проході, фіксуючи його обов'язки й таблиці, які він читає чи пише, а потім визначте власність таблиць в окремому міжмодульному проході." },
          why: { en: "Per-module passes give every module full attention, and the cross-module pass compares all table claims in one place, resolving conflicts such as the settlement table.", uk: "Проходи по модулях дають кожному модулю повну увагу, а міжмодульний прохід зводить в одному місці всі заяви про таблиці й розв'язує конфлікти, як-от щодо таблиці settlement." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Analyze each module in its own pass and join the 14 module reports into one document, so that every module gets the model's full attention.", uk: "Проаналізуйте кожен модуль в окремому проході й об'єднайте 14 звітів модулів в один документ, щоб кожен модуль отримав повну увагу моделі." },
          why: { en: "This restores depth, but no step compares claims across modules, so two modules can still each claim the settlement table as their own.", uk: "Так повертається глибина, але жоден крок не порівнює заяви різних модулів, тож два модулі однаково можуть кожен вважати таблицю settlement своєю." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Keep the single pass but run it on a model with a larger context window, so that all 14 modules fit with plenty of room to spare.", uk: "Залиште один прохід, але запускайте його на моделі з більшим вікном контексту, щоб усі 14 модулів уміщалися з великим запасом." },
          why: { en: "The modules already fit; the problem is attention spread over too much material at once, which a bigger window does not fix.", uk: "Модулі вже вміщаються; проблема в увазі, розпорошеній на завеликий обсяг матеріалу водночас, і більше вікно цього не виправляє." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Keep the single pass and instruct Claude to give every module equal depth and to check its own ownership claims for contradictions before it finishes.", uk: "Залиште один прохід і накажіть Claude приділяти кожному модулю однакову глибину й перед завершенням перевіряти власні заяви про власність на суперечності." },
          why: { en: "An instruction cannot stop attention thinning across 14 modules in one pass, and it asks the pass that made the conflict to catch it.", uk: "Інструкція не зупинить розпорошення уваги на 14 модулів за один прохід, а конфлікт просить упіймати той самий прохід, який його створив." }
        }
      ],
      explanation: {
        en: "A large analysis done in one pass spreads attention thin: some parts get shallow coverage, and findings about different parts contradict each other. The remedy is a chain of focused per-module passes for local facts, followed by a separate integration pass that works across modules. Here the shallow middle modules show the dilution, and the two owners of the settlement table show the missing cross-module check. Joining per-module reports restores depth but leaves conflicts unresolved, and a bigger window or a stronger instruction keeps the single pass.",
        uk: "Великий аналіз за один прохід розпорошує увагу: частина матеріалу отримує поверхове покриття, а висновки про різні частини суперечать один одному. Рішення — ланцюжок сфокусованих проходів по модулях для локальних фактів, а за ним окремий інтеграційний прохід, що працює між модулями. Тут поверхові середні модулі показують розпорошення, а два власники таблиці settlement — відсутність міжмодульної перевірки. Об'єднання звітів по модулях повертає глибину, але лишає конфлікти нерозв'язаними, а більше вікно чи суворіша інструкція зберігають один прохід."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/building-effective-agents", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S4-22",
      domain: "D1",
      ts: "1.7",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "An engineer runs two long investigations in the same repository directory: one into an invoice-rounding bug and one into slow ledger exports. Each morning they type claude --continue, and twice this week it reopened the rounding session when they meant the export one, costing about 20 minutes each time to notice and switch. Both sessions still hold valid context that they want to keep using for several more days. What should the engineer do first?",
        uk: "Інженер веде два довгі дослідження в тому самому каталозі репозиторію: одне про помилку округлення в рахунках, друге про повільний експорт ledger. Щоранку інженер вводить claude --continue, і цього тижня двічі відкривалася сесія про округлення, коли потрібна була сесія про експорт; щоразу минало близько 20 хвилин, поки це помічали й перемикалися. Обидві сесії досі мають чинний контекст, яким інженер хоче користуватися ще кілька днів. Що інженерові слід зробити спочатку?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Give each session a name, such as invoice-rounding and ledger-export, and resume the intended one with claude --resume followed by its name.", uk: "Дайте кожній сесії назву, наприклад invoice-rounding і ledger-export, і відновлюйте потрібну через claude --resume з її назвою." },
          why: { en: "Named resumption opens a specific prior conversation, while --continue always picks the most recent one in the directory.", uk: "Відновлення за назвою відкриває конкретну попередню розмову, а --continue завжди бере найновішу в цьому каталозі." }
        },
        {
          key: false, code: "WK", near: true,
          text: { en: "Clone the repository a second time and run each investigation in its own directory, so claude --continue always picks the matching session.", uk: "Склонуйте репозиторій ще раз і ведіть кожне дослідження в окремому каталозі, щоб claude --continue завжди підхоплював відповідну сесію." },
          why: { en: "Separate directories would work for new sessions, but the existing ones belong to the original directory, so one investigation's context is left behind.", uk: "Окремі каталоги спрацювали б для нових сесій, але наявні сесії належать початковому каталогу, тож контекст одного з досліджень лишиться позаду." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Fork the export session with fork_session each morning, so that the fork always starts from the export investigation instead of the rounding one.", uk: "Щоранку робіть форк сесії про експорт через fork_session, щоб форк завжди починався з дослідження експорту, а не округлення." },
          why: { en: "Forking still requires resuming the right session first, and it creates a new branch each day instead of continuing one investigation.", uk: "Для форку однаково треба спершу відновити правильну сесію, а щодня створюється нова гілка замість продовження одного дослідження." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Start a fresh session each morning and paste in a summary of the previous day's findings for whichever investigation they want to continue.", uk: "Щоранку починайте нову сесію і вставляйте в неї підсумок учорашніх висновків того дослідження, яке хочете продовжити." },
          why: { en: "A fresh start with a summary suits stale context, but here the context is still valid, so it discards useful history for nothing.", uk: "Новий старт із підсумком доречний, коли контекст застарів, але тут контекст чинний, тож корисна історія відкидається даремно." }
        }
      ],
      explanation: {
        en: "claude --continue reopens the most recent conversation in the current directory, which is the wrong one whenever two investigations share a directory. Naming sessions and resuming them with claude --resume and the name continues a specific investigation across days. The prior context is still valid, so resuming beats starting over with a summary, and neither a second clone nor a daily fork addresses which session gets opened.",
        uk: "claude --continue відкриває найновішу розмову в поточному каталозі, а це хибна розмова щоразу, коли два дослідження ділять один каталог. Якщо назвати сесії й відновлювати їх через claude --resume з назвою, конкретне дослідження продовжується день у день. Попередній контекст досі чинний, тож відновлення краще за новий старт із підсумком, а ні другий клон, ні щоденний форк не вирішують, яка сесія відкривається."
      },
      drift: {
        en: "In current Claude Code a session is named at start with -n or --name, or later with /rename, and claude --resume without a name opens a session picker.",
        uk: "У поточному Claude Code сесію називають на старті через -n чи --name або пізніше через /rename, а claude --resume без назви відкриває список для вибору сесії."
      },
      refs: ["https://code.claude.com/docs/en/cli-reference", "https://code.claude.com/docs/en/agent-sdk/sessions"]
    },
    {
      id: "S4-23",
      domain: "D2",
      ts: "2.1",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "The code-index MCP server exposes a single tool, index_query, with a mode parameter that accepts seven values, such as defs, refs, impls and callers_transitive, plus a free-form options object whose meaning changes with the mode. Traces show Wayfinder picks the wrong mode in 27% of calls, mostly refs when it needed callers_transitive, and often passes options the chosen mode ignores. The index team plans four more modes this year. Which change is the most maintainable?",
        uk: "MCP-сервер індексу коду надає єдиний інструмент index_query з параметром mode, що приймає сім значень, як-от defs, refs, impls і callers_transitive, а також довільний об'єкт options, зміст якого залежить від режиму. Журнали трасування показують, що Wayfinder обирає хибний режим у 27% викликів, здебільшого refs, коли потрібен був callers_transitive, і часто передає параметри, які обраний режим ігнорує. Цього року команда індексу планує ще чотири режими. Яка зміна найпростіша в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Split index_query into purpose-specific tools, such as find_definition and list_transitive_callers, each with its own input schema, output contract and usage guidance.", uk: "Розділіть index_query на інструменти з конкретним призначенням, як-от find_definition і list_transitive_callers, кожен із власною схемою вводу, контрактом виводу й настановою щодо використання." },
          why: { en: "Separate tools with defined inputs and outputs make each choice explicit, and each new mode becomes one more clearly described tool.", uk: "Окремі інструменти з визначеними входами й виходами роблять кожен вибір явним, а кожен новий режим стає ще одним чітко описаним інструментом." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Keep index_query and expand its description with a table of all seven modes, the options each mode accepts and an example query for every one of them.", uk: "Залиште index_query і розширте його опис таблицею всіх семи режимів, параметрів кожного режиму та прикладом запиту для кожного з них." },
          why: { en: "A fuller description helps today, but one overloaded tool keeps growing with every mode, and its options object still accepts invalid combinations.", uk: "Повніший опис допомагає сьогодні, але один перевантажений інструмент розростається з кожним режимом, а його об'єкт options і далі приймає недійсні комбінації." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add a system-prompt rule telling Wayfinder to call index_query with callers_transitive whenever an engineer asks who depends on a symbol.", uk: "Додайте до системного промпту правило: викликати index_query з callers_transitive щоразу, коли інженер питає, хто залежить від символу." },
          why: { en: "A rule covers one confusion, and each new mode would need more rules that live apart from the tool they describe.", uk: "Правило покриває одну плутанину, а кожен новий режим потребуватиме нових правил, що живуть окремо від інструмента, який вони описують." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Put a small classifier model in front of index_query that reads each request and fills in the mode and options before the call is made.", uk: "Поставте перед index_query невелику модель-класифікатор, яка читає кожен запит і заповнює mode та options до виконання виклику." },
          why: { en: "A classifier adds a second model to train and maintain for a problem caused by the tool's interface.", uk: "Класифікатор додає другу модель, яку треба навчати й підтримувати, для проблеми, спричиненої інтерфейсом інструмента." }
        }
      ],
      explanation: {
        en: "A generic tool whose behaviour depends on a mode string and a loosely typed options object forces the model to pick both the operation and its arguments from one description. Splitting it into purpose-specific tools, each with a clear name, input schema, output contract and guidance on when to use it, turns mode errors into ordinary tool selection, which descriptions handle well. Future modes then become new, separately described tools instead of growing one overloaded interface.",
        uk: "Загальний інструмент, поведінка якого залежить від рядка режиму й слабко типізованого об'єкта параметрів, змушує модель обирати і операцію, і її аргументи з одного опису. Поділ на інструменти з конкретним призначенням, кожен із чіткою назвою, схемою вводу, контрактом виводу й настановою, коли його використовувати, перетворює помилки режиму на звичайний вибір інструмента, з яким описи добре справляються. Майбутні режими тоді стають новими окремо описаними інструментами, а не розширюють один перевантажений інтерфейс."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools", "https://www.anthropic.com/engineering/writing-tools-for-agents"]
    },
    {
      id: "S4-24",
      domain: "D2",
      ts: "2.2",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "Wayfinder told an engineer that parse_legacy_rate() had no callers, and the engineer deleted it; that night two Python data jobs failed. The code-index log shows xref_find timed out on the Python shard and returned {\"results\": []} without an error flag, the same response it gives for a symbol that truly has no callers. Last month 3% of xref_find calls hit shard timeouts. Wayfinder's tool choice and reasoning were otherwise sound. What is the most likely root cause?",
        uk: "Wayfinder сказав інженерові, що в parse_legacy_rate() немає викликів, і інженер цю функцію видалив; тієї ж ночі впали дві Python-задачі обробки даних. Журнал індексу коду показує, що xref_find перевищив час очікування на Python-шарді й повернув {\"results\": []} без позначки помилки, тобто ту саму відповідь, що й для символу, який справді ніхто не викликає. Минулого місяця 3% викликів xref_find упиралися в тайм-аут шарду. В іншому вибір інструмента й міркування Wayfinder були правильні. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The server reports a shard timeout as an empty result, so Wayfinder cannot tell a failed lookup from a symbol that really has no callers.", uk: "Сервер повідомляє про тайм-аут шарду як про порожній результат, тож Wayfinder не може відрізнити невдалий пошук від символу, який справді ніхто не викликає." },
          why: { en: "An access failure disguised as a valid empty result hides the error; an isError response marked as transient would let the agent retry or warn.", uk: "Збій доступу, замаскований під чинний порожній результат, ховає помилку; відповідь з isError, позначена як тимчасова, дала б агентові змогу повторити спробу або попередити." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Wayfinder's prompt has no rule to confirm dead code with a second search, such as Grep, before it tells an engineer that a function is unused.", uk: "У промпті Wayfinder немає правила підтверджувати мертвий код другим пошуком, наприклад через Grep, перш ніж казати інженерові, що функція не використовується." },
          why: { en: "A second check might have caught this case, but the server would still pass off every timeout as a confident empty answer.", uk: "Друга перевірка могла б упіймати цей випадок, але сервер і далі видавав би кожен тайм-аут за впевнену порожню відповідь." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "The Python shard is undersized and times out too often; it needs more memory and CPU so that lookups finish within the server's time limit.", uk: "Python-шард замалий і надто часто перевищує час очікування; йому потрібно більше пам'яті й процесора, щоб пошуки вкладалися в ліміт часу сервера." },
          why: { en: "Fewer timeouts lower the rate, but any timeout that still occurs would be reported as an empty result again.", uk: "Менше тайм-аутів знижує частоту, але кожен тайм-аут, що все ж станеться, знову подаватиметься як порожній результат." }
        },
        {
          key: false, code: "MA", near: false,
          text: { en: "Claude invented the no-callers claim instead of reading the tool result, since its answer contradicts what the index actually contains.", uk: "Claude вигадав твердження про відсутність викликів замість того, щоб прочитати результат інструмента, бо його відповідь суперечить тому, що насправді є в індексі." },
          why: { en: "Claude reported exactly what the tool returned; the empty list it received was the faulty part.", uk: "Claude передав саме те, що повернув інструмент; хибним був отриманий порожній список." }
        }
      ],
      explanation: {
        en: "MCP tools should signal failures with isError and enough structure, such as a transient category and a retryable flag, for the agent to choose a recovery. A valid empty result means the query succeeded and found nothing. Here the server returns the same empty list for both, so a timeout reads as \"no callers\", and the agent acts on it confidently. Distinguishing access failures from genuine empty results removes the cause; extra checks or a bigger shard only reduce how often it bites.",
        uk: "MCP-інструменти мають сигналізувати про збої через isError із достатньою структурою, як-от категорією «тимчасова» і прапорцем можливості повтору, щоб агент обрав спосіб відновлення. Чинний порожній результат означає, що запит виконано й нічого не знайдено. Тут сервер повертає однаковий порожній список в обох випадках, тож тайм-аут читається як «викликів немає», і агент упевнено на цьому діє. Розрізнення збоїв доступу і справді порожніх результатів усуває причину; додаткові перевірки чи більший шард лише зменшують частоту проблеми."
      },
      drift: {
        en: "isError is part of the MCP specification, while fields such as errorCategory and isRetryable are an application convention carried in the result payload.",
        uk: "isError є частиною специфікації MCP, а поля на кшталт errorCategory та isRetryable — це домовленість застосунку, що передається у вмісті результату."
      },
      refs: ["https://modelcontextprotocol.io/specification/latest/server/tools"]
    },
    {
      id: "S4-25",
      domain: "D2",
      ts: "2.3",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "Wayfinder's doc-writer subagent drafts module READMEs and has only Read and Write. Whenever it needs to confirm that a class or method it mentions still exists, it returns to the coordinator, which runs the lookup and spawns it again; traces show about 35 such round trips per README and 40% of drafting time spent waiting. Security review insists the doc-writer must not get the code-index server's full toolset, which includes tools that rebuild and annotate the index. Given this constraint, which change should you make?",
        uk: "Субагент doc-writer у Wayfinder готує README модулів і має лише Read і Write. Щоразу, коли йому треба підтвердити, що згаданий клас чи метод досі існує, він повертається до координатора, який виконує пошук і запускає субагента знову; журнали трасування показують близько 35 таких кругообігів на один README і 40% часу підготовки, витраченого на очікування. Перевірка безпеки наполягає, що doc-writer не має отримати повного набору інструментів сервера індексу коду, серед яких є інструменти перебудови й анотування індексу. Яку зміну слід зробити з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Give the doc-writer one narrow lookup tool, such as symbol_exists, and keep routing more complex code questions through the coordinator.", uk: "Дайте doc-writer один вузький інструмент пошуку, наприклад symbol_exists, а складніші питання про код і далі спрямовуйте через координатора." },
          why: { en: "A scoped cross-role tool covers the frequent need directly while the subagent's toolset stays minimal and read-only.", uk: "Вузький міжрольовий інструмент напряму покриває часту потребу, а набір інструментів субагента лишається мінімальним і лише для читання." }
        },
        {
          key: false, code: "OP", near: true,
          text: { en: "Give the doc-writer every read-only tool from the code-index server, so that it can answer any code question itself without the coordinator.", uk: "Дайте doc-writer усі інструменти сервера індексу коду, що лише читають, щоб він сам відповідав на будь-яке питання про код без координатора." },
          why: { en: "This avoids the rebuild and annotate tools, but a writing agent with a full analysis toolset drifts into investigating instead of drafting.", uk: "Так інструменти перебудови й анотування лишаються осторонь, але агент для письма з повним набором аналітичних інструментів починає досліджувати замість писати." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "Have the coordinator verify every symbol in the finished README in one batch after drafting, instead of the doc-writer checking while it writes.", uk: "Нехай координатор після підготовки перевіряє всі символи готового README одним пакетом, а не doc-writer під час написання." },
          why: { en: "Checking afterwards removes the waits but finds missing symbols only once the text is written around them, which forces rewrites.", uk: "Перевірка після написання прибирає очікування, але виявляє відсутні символи, лише коли текст навколо них уже написаний, і це змушує переписувати." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Merge the doc-writer into the coordinator, so that one agent both drafts each README and runs every code-index lookup itself.", uk: "Об'єднайте doc-writer з координатором, щоб один агент і готував кожен README, і сам виконував усі пошуки в індексі коду." },
          why: { en: "This removes the round trips by giving the drafting agent the coordinator's full toolset, which the security review rules out.", uk: "Так кругообіги зникають, але агент, що пише, отримує повний набір інструментів координатора, а перевірка безпеки це забороняє." }
        }
      ],
      explanation: {
        en: "Each agent should get the tools its role needs, plus narrowly scoped cross-role tools for needs that come up constantly. Checking that a symbol exists is the doc-writer's most frequent need, so one read-only lookup tool removes most of the 35 round trips, while deeper questions still go through the coordinator. Granting a broad toolset, even a read-only one, invites cross-specialization misuse, and merging the agents gives the drafter tools the security review forbids.",
        uk: "Кожен агент має отримувати інструменти, потрібні для його ролі, плюс вузькі міжрольові інструменти для потреб, що виникають постійно. Перевірка існування символу — найчастіша потреба doc-writer, тож один інструмент пошуку лише для читання прибирає більшість із 35 кругообігів, а глибші питання і далі йдуть через координатора. Широкий набір інструментів, навіть лише для читання, підштовхує до використання не за спеціалізацією, а злиття агентів дає тому, хто пише, інструменти, які забороняє перевірка безпеки."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S4-26",
      domain: "D2",
      ts: "2.4",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The issue tracker Wayfinder uses is the company's Jira Cloud site. A teammate proposes spending 6 weeks on a custom MCP server for it, with tools to search, read, create and comment on issues, so the team controls every tool. A widely used Jira MCP server already offers those operations, and the team's only Jira-specific need is a custom field, billing_impact, which that server reads like any other field. What is the best assessment of this proposal?",
        uk: "Трекер задач, яким користується Wayfinder, — це сайт Jira Cloud компанії. Колега пропонує витратити 6 тижнів на власний MCP-сервер для нього з інструментами пошуку, читання, створення й коментування задач, щоб команда контролювала кожен інструмент. Поширений MCP-сервер для Jira вже має ці операції, а єдина специфічна для команди потреба в Jira — власне поле billing_impact, яке цей сервер читає, як будь-яке інше поле. Яка найкраща оцінка цієї пропозиції?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Reject it: use the existing Jira MCP server for this standard integration, and keep custom server work for team-specific tooling such as the code index.", uk: "Відхилити її: для цієї стандартної інтеграції використати наявний MCP-сервер для Jira, а власні сервери робити для специфічних інструментів команди, як-от індекс коду." },
          why: { en: "An established server already covers every operation and the custom field, so 6 weeks of work would buy only a copy to maintain.", uk: "Готовий сервер уже покриває всі операції й власне поле, тож 6 тижнів роботи дали б лише копію, яку доведеться підтримувати." }
        },
        {
          key: false, code: "O", near: true,
          text: { en: "Modify it: build a small custom server only for the billing_impact field, and use the existing Jira server for every other operation.", uk: "Змінити її: зробити невеликий власний сервер лише для поля billing_impact, а для всіх інших операцій використати наявний сервер для Jira." },
          why: { en: "Using the existing server is right, but the custom field needs no server of its own, because the existing one already reads it.", uk: "Використати наявний сервер — правильно, але власне поле не потребує окремого сервера, бо наявний уже його читає." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Accept it, since owning every tool description is the only way to make sure Wayfinder picks the right Jira tool for each request.", uk: "Прийняти її, бо лише власні описи всіх інструментів гарантують, що Wayfinder обиратиме правильний інструмент Jira для кожного запиту." },
          why: { en: "Good descriptions matter, but nothing in the stem shows the existing server's tools being misrouted, so there is no reason to rebuild them.", uk: "Добрі описи важливі, але ніщо в умові не показує, що інструменти наявного сервера обираються хибно, тож переробляти їх нема причини." }
        },
        {
          key: false, code: "WK", near: false,
          text: { en: "Reject it and have Wayfinder call the Jira REST API with curl through Bash, which needs no MCP server at all.", uk: "Відхилити її, і нехай Wayfinder викликає REST API Jira через curl у Bash, для чого MCP-сервер узагалі не потрібен." },
          why: { en: "Raw curl calls give the agent no described tools, so it must build requests and parse responses itself on every call.", uk: "Сирі виклики curl не дають агентові описаних інструментів, тож він мусить сам будувати запити й розбирати відповіді щоразу." }
        }
      ],
      explanation: {
        en: "For standard integrations such as Jira, prefer an existing, maintained MCP server and save custom servers for workflows specific to the team, such as Wayfinder's code index. The proposal would spend 6 weeks recreating operations that already exist, and the one team-specific need, a custom field, is already readable through the existing server. Shell calls to the REST API avoid the server but give up described tools and structured results.",
        uk: "Для стандартних інтеграцій, як-от Jira, краще брати наявний підтримуваний MCP-сервер, а власні сервери лишати для процесів, специфічних для команди, таких як індекс коду Wayfinder. Пропозиція витратила б 6 тижнів на відтворення операцій, які вже існують, а єдина специфічна потреба, власне поле, вже читається через наявний сервер. Виклики REST API з оболонки обходяться без сервера, але втрачають описані інструменти й структуровані результати."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/mcp", "https://modelcontextprotocol.io/docs/getting-started/intro"]
    },
    {
      id: "S4-27",
      domain: "D2",
      ts: "2.5",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "A chore must add a license header to every Python data-job module; by convention each is named *_job.py and lives somewhere under jobs/. Wayfinder ran Grep for \"def run(\" across the repository and got 2,300 matches in 640 files, including tests, helper scripts and vendored code, then spent 50 tool calls filtering the list. It still missed 11 job files whose entry point is called main. What is the most effective way to find the files?",
        uk: "Рутинна задача має додати заголовок ліцензії до кожного модуля Python-задач обробки даних; за домовленістю кожен із них називається *_job.py і лежить десь у jobs/. Wayfinder запустив Grep для «def run(» по всьому репозиторію й отримав 2300 збігів у 640 файлах, серед них тести, допоміжні скрипти й vendored-код, а потім витратив 50 викликів інструментів на фільтрування списку. І все одно пропустив 11 файлів задач, у яких точка входу називається main. Який найефективніший спосіб знайти ці файли?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Use Glob with the pattern jobs/**/*_job.py, which selects files by their name and location instead of by what their code contains.", uk: "Використайте Glob із шаблоном jobs/**/*_job.py, який обирає файли за назвою й розташуванням, а не за тим, що містить їхній код." },
          why: { en: "The files are defined by a naming convention, and Glob matches path patterns directly, with no content noise to filter.", uk: "Файли визначає домовленість про назви, а Glob напряму зіставляє шаблони шляхів, без шуму у вмісті, який треба фільтрувати." }
        },
        {
          key: false, code: "WM", near: true,
          text: { en: "Run Grep only inside jobs/ for both \"def run(\" and \"def main(\", so fewer unrelated files match and neither entry-point name is missed.", uk: "Запустіть Grep лише в jobs/ для «def run(» і «def main(», щоб збігалося менше сторонніх файлів і жодна з назв точок входу не загубилася." },
          why: { en: "Narrowing helps, but content search still catches helpers inside jobs/ and misses any job with a third entry-point name.", uk: "Звуження допомагає, але пошук за вмістом і далі чіпляє допоміжні файли в jobs/ і пропускає кожну задачу з третьою назвою точки входу." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Ask the code-index server for every module that imports the shared job base class, then add the header to each file it returns.", uk: "Попросіть сервер індексу коду знайти кожен модуль, що імпортує спільний базовий клас задач, і додайте заголовок до кожного поверненого файлу." },
          why: { en: "Nothing says every job imports that base class, so the result tracks code structure rather than the naming rule that defines a job file.", uk: "Ніщо не каже, що кожна задача імпортує цей базовий клас, тож результат відбиває структуру коду, а не правило назв, яке й визначає файл задачі." }
        },
        {
          key: false, code: "WK", near: false,
          text: { en: "Run find jobs -name '*_job.py' through Bash and paste its output into the next step, bypassing the dedicated file tools.", uk: "Запустіть find jobs -name '*_job.py' через Bash і вставте його вивід у наступний крок, оминаючи спеціалізовані інструменти для файлів." },
          why: { en: "The shell command finds the same files, but it sidesteps the built-in tool designed for exactly this kind of lookup.", uk: "Команда оболонки знаходить ті самі файли, але оминає вбудований інструмент, створений саме для такого пошуку." }
        }
      ],
      explanation: {
        en: "Glob finds files by path and name patterns, such as **/*_job.py; Grep searches file contents. The set of files here is defined by a naming convention, not by any code they share, so content search both overmatches, with 2,300 hits to filter, and undermatches, missing jobs whose entry point has another name. A single Glob call returns exactly the convention's files, and the chore can then add each header with targeted edits.",
        uk: "Glob знаходить файли за шаблонами шляхів і назв, як-от **/*_job.py; Grep шукає у вмісті файлів. Набір файлів тут визначає домовленість про назви, а не спільний код, тож пошук за вмістом водночас знаходить забагато, 2300 збігів для фільтрування, і замало, пропускаючи задачі з іншою назвою точки входу. Один виклик Glob повертає рівно файли за домовленістю, і задача може далі додати кожен заголовок точковими правками."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/agent-loop", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S4-28",
      domain: "D3",
      ts: "3.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "Three engineers who joined the billing team in October say Claude Code ignores Java conventions everyone else gets: constructor injection, BigDecimal for money and no Lombok. Their sessions follow the root CLAUDE.md, which covers only TypeScript and Python. The tech lead's sessions follow the Java rules, and /memory in the tech lead's session lists them in ~/.claude/CLAUDE.md. A repository search finds BigDecimal in no CLAUDE.md or rules file. What is the most likely root cause?",
        uk: "Троє інженерів, які приєдналися до команди білінгу в жовтні, кажуть, що Claude Code ігнорує Java-домовленості, яких дотримується для всіх інших: впровадження через конструктор, BigDecimal для грошей і жодного Lombok. Їхні сесії дотримуються кореневого CLAUDE.md, який охоплює лише TypeScript і Python. Сесії техліда дотримуються Java-правил, і /memory у сесії техліда показує їх у ~/.claude/CLAUDE.md. Пошук у репозиторії не знаходить BigDecimal у жодному CLAUDE.md чи файлі правил. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The Java conventions sit in the tech lead's user-level CLAUDE.md, which applies only to that person's sessions and is never shared through the repository.", uk: "Java-домовленості лежать у CLAUDE.md рівня користувача в техліда, а він діє лише для сесій цієї людини й ніколи не поширюється через репозиторій." },
          why: { en: "User-level memory is personal, so teammates who clone the repository never receive it; the rules belong in project-level memory.", uk: "Пам'ять рівня користувача особиста, тож колеги, які клонують репозиторій, її не отримують; правилам місце в пам'яті рівня проєкту." }
        },
        {
          key: false, code: "MA", near: true,
          text: { en: "The new engineers' own user-level CLAUDE.md files override the project file and suppress the team's Java conventions in their sessions.", uk: "Власні CLAUDE.md рівня користувача в нових інженерів перекривають проєктний файл і пригнічують командні Java-домовленості в їхніх сесіях." },
          why: { en: "Personal files add instructions rather than erase others, and the Java rules are in no project file for anything to override.", uk: "Особисті файли додають інструкції, а не стирають інші, і Java-правил немає в жодному проєктному файлі, щоб їх щось перекривало." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Claude Code reads CLAUDE.md only the first time it runs on a machine, so engineers who joined later still work from an older cached copy.", uk: "Claude Code читає CLAUDE.md лише під час першого запуску на машині, тож інженери, які прийшли пізніше, і далі працюють зі старою кешованою копією." },
          why: { en: "Memory files load at the start of each session; there is no per-machine cache, and the rules were never in the repository at all.", uk: "Файли пам'яті завантажуються на старті кожної сесії; кешу на рівні машини немає, а правил у репозиторії взагалі ніколи не було." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "The Java conventions are worded as soft preferences rather than firm rules, so Claude applies them inconsistently for less experienced engineers.", uk: "Java-домовленості сформульовано як м'які побажання, а не тверді правила, тож Claude застосовує їх непослідовно для менш досвідчених інженерів." },
          why: { en: "Wording cannot explain why the rules never reach these sessions at all, while the tech lead gets them every time.", uk: "Формулювання не пояснює, чому правила взагалі не доходять до цих сесій, тоді як техлід отримує їх щоразу." }
        }
      ],
      explanation: {
        en: "CLAUDE.md has user, project and directory levels. Instructions in ~/.claude/CLAUDE.md apply only to the person who wrote them and are not shared through version control. The evidence fits exactly: the tech lead's sessions list the Java rules from the user-level file, and nothing in the repository mentions them. Moving the conventions into the project CLAUDE.md or a project rules file gives every engineer the same instructions.",
        uk: "CLAUDE.md має рівні користувача, проєкту й каталогу. Інструкції в ~/.claude/CLAUDE.md діють лише для людини, яка їх написала, і не поширюються через контроль версій. Докази збігаються точно: сесії техліда показують Java-правила з файлу рівня користувача, а в репозиторії їх ніде немає. Перенесення домовленостей у проєктний CLAUDE.md чи проєктний файл правил дає кожному інженерові ті самі інструкції."
      },
      drift: {
        en: "/memory lists and opens memory files; /context all is now the documented way to see which files actually loaded in a session.",
        uk: "/memory показує й відкриває файли пам'яті; тепер задокументований спосіб побачити, які файли справді завантажилися в сесії, — /context all."
      },
      refs: ["https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S4-29",
      domain: "D3",
      ts: "3.2",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "On the billing team, 14 engineers keep their own copy of an explain-legacy prompt for walking through old Java modules, each saved as a personal command in ~/.claude/commands/. A comparison found nine diverging versions: only three include the step added in September that flags reflective calls, and two still link to a retired wiki page. The team wants one version that changes through code review and reaches every engineer automatically. Which approach is the most maintainable?",
        uk: "У команді білінгу 14 інженерів тримають власні копії промпту explain-legacy для розбору старих Java-модулів, кожну збережено як особисту команду в ~/.claude/commands/. Порівняння виявило дев'ять версій, що розійшлися: лише три містять доданий у вересні крок, який позначає рефлексивні виклики, а дві досі посилаються на виведену з ужитку сторінку вікі. Команда хоче одну версію, яка змінюється через код-рев'ю і автоматично доходить до кожного інженера. Який підхід найпростіший у підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Commit a single explain-legacy skill under .claude/skills/ in the repository, so it is reviewed like code and every engineer gets updates with a pull.", uk: "Закомітьте один skill explain-legacy у .claude/skills/ репозиторію, щоб його рецензували як код, а кожен інженер отримував оновлення разом із pull." },
          why: { en: "Project-scoped skills are shared through version control, so one reviewed file replaces fourteen drifting copies.", uk: "Skills рівня проєкту поширюються через контроль версій, тож один рецензований файл замінює чотирнадцять копій, що розходяться." }
        },
        {
          key: false, code: "WM", near: true,
          text: { en: "Paste the agreed explain-legacy instructions into the project CLAUDE.md, so every engineer's sessions always have the same version loaded.", uk: "Вставте погоджені інструкції explain-legacy у проєктний CLAUDE.md, щоб у сесіях кожного інженера завжди була завантажена та сама версія." },
          why: { en: "CLAUDE.md is shared and reviewed, but it loads this task-specific workflow into every session, including ones that never touch legacy Java.", uk: "CLAUDE.md спільний і рецензований, але він завантажує цей вузький процес у кожну сесію, навіть ту, що ніколи не торкається legacy-Java." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Email a canonical version every month and ask each engineer to replace the file in their own ~/.claude/commands/ folder.", uk: "Щомісяця розсилайте канонічну версію поштою і просіть кожного інженера замінити файл у власній папці ~/.claude/commands/." },
          why: { en: "Manual copying is how the nine versions arose; it bypasses code review and depends on fourteen people acting every month.", uk: "Саме ручне копіювання й породило дев'ять версій; воно оминає код-рев'ю і залежить від того, чи чотирнадцять людей щомісяця це зроблять." }
        },
        {
          key: false, code: "WK", near: false,
          text: { en: "Store the command on a shared network drive and have each engineer replace their ~/.claude/commands/ folder with a symlink to it.", uk: "Зберігайте команду на спільному мережевому диску, і нехай кожен інженер замінить свою папку ~/.claude/commands/ символьним посиланням на неї." },
          why: { en: "A symlinked drive gives one copy but no review, no history and a dependency on the network share.", uk: "Посилання на диск дає одну копію, але без рев'ю, без історії й із залежністю від мережевого ресурсу." }
        }
      ],
      explanation: {
        en: "Where a command or skill lives decides who gets it. Files under ~/.claude/ are personal, which is why fourteen copies drifted apart. A skill committed under .claude/skills/ in the repository is shared through version control, changes go through the same review as code, and every engineer receives them with their next pull. CLAUDE.md is also shared, but it is always loaded and suits universal standards rather than an on-demand workflow.",
        uk: "Розташування команди чи skill визначає, хто її отримує. Файли в ~/.claude/ особисті, тому чотирнадцять копій і розійшлися. Skill, закомічений у .claude/skills/ репозиторію, поширюється через контроль версій, зміни проходять те саме рев'ю, що й код, і кожен інженер отримує їх із наступним pull. CLAUDE.md теж спільний, але завантажується завжди й підходить для універсальних стандартів, а не для процесу на вимогу."
      },
      drift: {
        en: "Custom commands have been merged into skills: a project command in .claude/commands/ still works, and a skill is the recommended form for new workflows.",
        uk: "Користувацькі команди злито зі skills: проєктна команда в .claude/commands/ і далі працює, а для нових процесів рекомендовано форму skill."
      },
      refs: ["https://code.claude.com/docs/en/skills"]
    },
    {
      id: "S4-30",
      domain: "D3",
      ts: "3.3",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "Two convention sets have grown the root CLAUDE.md to 1,900 lines. The Java money-handling rules matter only for Java files under billing/, and the TypeScript testing rules apply to *.test.ts files spread across 31 folders in four web apps. Sessions on the Python jobs still load both sets, about 6k tokens each. Each set should load only when Claude works on files it covers. Where should the two sets go?",
        uk: "Через два набори домовленостей кореневий CLAUDE.md розрісся до 1900 рядків. Java-правила роботи з грошима стосуються лише Java-файлів у billing/, а правила тестування TypeScript — файлів *.test.ts, розкиданих по 31 папці в чотирьох вебзастосунках. Сесії над Python-задачами однаково завантажують обидва набори, приблизно по 6 тис. токенів кожен. Кожен набір має завантажуватися лише тоді, коли Claude працює з файлами, яких він стосується. Куди слід перенести ці два набори?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Into two files in .claude/rules/, each with a paths field in its YAML frontmatter: billing/**/*.java for one and **/*.test.ts for the other.", uk: "У два файли в .claude/rules/, кожен із полем paths у YAML-frontmatter: billing/**/*.java для одного і **/*.test.ts для другого." },
          why: { en: "Path-scoped rules load only when Claude works on matching files, and a glob reaches test files wherever they sit.", uk: "Правила з областю за шляхами завантажуються лише під час роботи з відповідними файлами, а glob охоплює тестові файли, де б вони не лежали." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Into billing/CLAUDE.md for the Java rules, and into a CLAUDE.md in each of the 31 test folders for the TypeScript testing rules.", uk: "У billing/CLAUDE.md для Java-правил і в CLAUDE.md кожної з 31 тестової папки для правил тестування TypeScript." },
          why: { en: "A directory file suits billing/, but 31 copies of the testing rules drift apart and miss any test folder added later.", uk: "Файл каталогу підходить для billing/, але 31 копія правил тестування розходиться і пропускає кожну тестову папку, додану пізніше." }
        },
        {
          key: false, code: "WM", near: false,
          text: { en: "Into two project skills that Claude invokes when it judges them relevant, with descriptions naming Java billing code and TypeScript tests.", uk: "У два проєктні skills, які Claude викликає, коли вважає їх доречними, з описами, що називають Java-код білінгу і тести TypeScript." },
          why: { en: "Skills are on-demand workflows; conventions that must apply whenever matching files are edited should not depend on Claude choosing to invoke them.", uk: "Skills — це процеси на вимогу; домовленості, що мають діяти щоразу під час редагування відповідних файлів, не повинні залежати від того, чи Claude вирішить їх викликати." }
        },
        {
          key: false, code: "NX", near: false,
          text: { en: "Into the root CLAUDE.md under two headings, each tagged with a load-when attribute that holds the glob pattern for its set.", uk: "У кореневий CLAUDE.md під двома заголовками, кожен із позначкою load-when, що містить glob-шаблон свого набору." },
          why: { en: "CLAUDE.md has no load-when attribute; everything in it loads in every session.", uk: "У CLAUDE.md немає атрибута load-when; усе, що в ньому є, завантажується в кожній сесії." }
        }
      ],
      explanation: {
        en: "Files in .claude/rules/ can carry a paths field in YAML frontmatter with glob patterns, and such a rule loads only when Claude works on matching files. That keeps the Java rules out of Python sessions and applies the testing rules to every *.test.ts file wherever it lives. A directory-level CLAUDE.md fits a convention tied to one folder, but conventions spread across many folders are better served by a single glob-scoped rule.",
        uk: "Файли в .claude/rules/ можуть мати поле paths у YAML-frontmatter із glob-шаблонами, і таке правило завантажується лише тоді, коли Claude працює з відповідними файлами. Так Java-правила не потрапляють у Python-сесії, а правила тестування діють для кожного файлу *.test.ts, хоч би де він лежав. CLAUDE.md рівня каталогу підходить для домовленості, прив'язаної до однієї папки, але домовленостям, розкиданим по багатьох папках, краще служить одне правило з областю за glob."
      },
      drift: {
        en: "SKILL.md now also accepts a paths field, but .claude/rules/ with paths remains the documented way to load conventions automatically by file pattern.",
        uk: "Тепер SKILL.md також приймає поле paths, але .claude/rules/ з paths лишається задокументованим способом автоматично завантажувати домовленості за шаблоном файлів."
      },
      refs: ["https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S4-31",
      domain: "D3",
      ts: "3.4",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "An engineer asked Claude Code to split invoice generation out of the Java billing service into its own service and let it start editing straight away. After 34 files had changed, review showed the new service reads the billing database directly, but the platform rule is that services talk only through APIs; going through an API means a different module boundary and a different test setup. Nothing is merged, and the edits sit on a feature branch. What is the best recovery?",
        uk: "Інженер попросив Claude Code винести генерацію рахунків із Java-сервісу білінгу в окремий сервіс і дозволив одразу почати редагування. Після зміни 34 файлів рев'ю показало, що новий сервіс читає базу даних білінгу напряму, хоча правило платформи вимагає, щоб сервіси спілкувалися лише через API; перехід на API означає іншу межу модулів і інше налаштування тестів. Нічого не злито, а правки лежать у feature-гілці. Який спосіб відновлення найкращий?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Discard the edits, restart in plan mode to explore the module boundary and weigh integration options against the API rule, then implement the approved plan.", uk: "Відкиньте правки, почніть заново в plan mode, щоб дослідити межу модулів і зважити варіанти інтеграції з огляду на правило API, а потім реалізуйте затверджений план." },
          why: { en: "The service boundary is an architectural choice, so exploring and approving a design before any edit avoids a second round of rework.", uk: "Межа сервісу — архітектурний вибір, тож дослідження й затвердження дизайну до будь-якої правки запобігає другому колу переробок." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Discard the edits and redo the split with direct execution, this time stating the API-only rule in the prompt from the very first message of the session.", uk: "Відкиньте правки й зробіть поділ заново прямим виконанням, цього разу зазначивши правило «лише через API» в промпті з першого ж повідомлення сесії." },
          why: { en: "Stating the rule fixes the known violation, but the boundary and test setup are still chosen mid-edit with no design reviewed first.", uk: "Зазначене правило виправляє відоме порушення, але межа модулів і налаштування тестів і далі обираються посеред правок, без попередньо переглянутого дизайну." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "Keep the 34 changed files and switch to plan mode now to design an API layer that sits on top of what has already been edited.", uk: "Залиште 34 змінені файли й перейдіть у plan mode зараз, щоб спроєктувати шар API поверх уже відредагованого." },
          why: { en: "Planning now builds on a module boundary drawn for direct database access, so the design inherits the wrong foundation.", uk: "Планування тепер спирається на межу модулів, проведену під прямий доступ до бази, тож дизайн успадковує хибну основу." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Hand the branch to the platform team to rework the database access by hand, since Claude has shown it cannot follow the API rule.", uk: "Передайте гілку платформній команді, щоб вона вручну переробила доступ до бази, бо Claude показав, що не здатен дотримуватися правила API." },
          why: { en: "Claude was never shown the rule or asked for a design; the failure lies in how the task was run, not in what Claude can do.", uk: "Claude ніхто не показував правила й не просив дизайну; збій у тому, як вели задачу, а не в тому, на що здатен Claude." }
        }
      ],
      explanation: {
        en: "Plan mode suits work with architectural consequences, such as drawing a new service boundary across many files, because it lets Claude explore and propose a design before anything changes. Direct execution suits changes whose shape is already settled. Here the boundary was effectively chosen by the first edits, and it turned out wrong. Since nothing is merged, the cheapest path is to discard the edits, plan the split against the API rule, and implement only the approved design.",
        uk: "Plan mode підходить для роботи з архітектурними наслідками, як-от проведення нової межі сервісу через багато файлів, бо дає Claude змогу дослідити й запропонувати дизайн до будь-яких змін. Пряме виконання підходить для змін, форма яких уже визначена. Тут межу фактично обрали перші правки, і вона виявилася хибною. Оскільки нічого не злито, найдешевший шлях — відкинути правки, спланувати поділ з урахуванням правила API і реалізувати лише затверджений дизайн."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/permission-modes", "https://code.claude.com/docs/en/common-workflows"]
    },
    {
      id: "S4-32",
      domain: "D3",
      ts: "3.5",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "An engineer must put a cache in front of the code-index server, whose cross-reference lookups take 1.8 seconds at the median. The engineer has never built a cache and is unsure how entries should expire when the index is rebuilt every 15 minutes, what should happen if the cache service is down, and how large the cache may grow. Claude's first draft simply picked a 24-hour TTL without asking. What should the engineer do first?",
        uk: "Інженер має поставити кеш перед сервером індексу коду, пошук перехресних посилань у якому в медіані триває 1,8 секунди. Інженер ніколи не будував кешу й не певен, як мають застарівати записи, коли індекс перебудовується кожні 15 хвилин, що має відбуватися, якщо сервіс кешу недоступний, і до якого розміру кеш може зрости. Перша чернетка Claude просто обрала TTL у 24 години, нічого не спитавши. Що інженерові слід зробити спочатку?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Ask Claude to interview them first, raising questions about invalidation on index rebuilds, outage behaviour and size limits before it writes any code.", uk: "Попросіть Claude спершу провести з інженером інтерв'ю і поставити питання про інвалідацію під час перебудови індексу, поведінку під час збою та межі розміру, перш ніж писати код." },
          why: { en: "The interview pattern surfaces design decisions the engineer had not considered, so the cache is built on answers rather than guesses.", uk: "Шаблон інтерв'ю виявляє проєктні рішення, про які інженер не подумав, тож кеш будується на відповідях, а не на здогадках." }
        },
        {
          key: false, code: "TM", near: true,
          text: { en: "Write a test suite for the cache that covers expiry, outage and size behaviour, then have Claude iterate on the code until all the tests pass.", uk: "Напишіть набір тестів для кешу, що охоплює застарівання, поведінку під час збою і розмір, а потім нехай Claude доопрацьовує код, доки всі тести не пройдуть." },
          why: { en: "Tests first is a strong technique, but the engineer does not yet know what behaviour the tests should require, so the open questions come first.", uk: "Тести наперед — сильна техніка, але інженер ще не знає, якої поведінки тести мають вимагати, тож спершу треба відповісти на відкриті питання." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Tell Claude, in capital letters, to choose sensible defaults for expiry, failures and size, and to explain each choice in a code comment.", uk: "Скажіть Claude великими літерами обрати розумні значення за замовчуванням для застарівання, збоїв і розміру й пояснити кожен вибір у коментарі в коді." },
          why: { en: "Firmer wording still leaves Claude guessing at decisions, like the 24-hour TTL, that depend on facts only the team holds.", uk: "Жорсткіше формулювання однаково лишає Claude вгадувати рішення, як-от TTL у 24 години, що залежать від фактів, відомих лише команді." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Have Claude build three complete caches with different strategies, then load-test all three and keep whichever one performs best.", uk: "Нехай Claude збудує три повні кеші з різними стратегіями, а потім проведе навантажувальне тестування всіх трьох і залишить найшвидший." },
          why: { en: "Speed in a load test says nothing about stale results after a rebuild, and three builds triple the work before any decision is made.", uk: "Швидкість у навантажувальному тесті нічого не каже про застарілі результати після перебудови, а три реалізації потроюють роботу ще до будь-якого рішення." }
        }
      ],
      explanation: {
        en: "In an unfamiliar domain, have Claude ask questions before it implements. The interview pattern surfaces considerations such as invalidation strategy and failure modes that the developer may not have anticipated. The draft's 24-hour TTL, which ignores the 15-minute rebuild, shows Claude guessing at exactly those decisions. Test-driven iteration is valuable once the expected behaviour is known, which is what the interview establishes.",
        uk: "У незнайомій предметній галузі нехай Claude ставить питання до реалізації. Шаблон інтерв'ю виявляє міркування на кшталт стратегії інвалідації й режимів збою, яких розробник міг не передбачити. TTL у 24 години в чернетці, що ігнорує перебудову кожні 15 хвилин, показує, як Claude вгадує саме ці рішення. Ітерації через тести цінні, щойно очікувану поведінку визначено, а саме це й дає інтерв'ю."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/best-practices", "https://code.claude.com/docs/en/common-workflows"]
    },
    {
      id: "S4-33",
      domain: "D3",
      ts: "3.6",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "A nightly CI job runs claude -p to generate unit tests for the TypeScript modules changed that day. Reviewers rejected 61% of last month's 480 generated tests, and 290 of the rejected ones duplicated scenarios already covered in the module's existing *.test.ts file. The prompt includes the changed source files and the team's testing standards from CLAUDE.md, but not the current tests. What is the most effective change?",
        uk: "Нічна задача CI запускає claude -p, щоб генерувати модульні тести для TypeScript-модулів, змінених за день. Рецензенти відхилили 61% із 480 тестів, згенерованих минулого місяця, і 290 відхилених дублювали сценарії, які вже покриває наявний файл *.test.ts модуля. Промпт містить змінені вихідні файли і командні стандарти тестування з CLAUDE.md, але не наявні тести. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Include each module's existing test file in the job's context and ask Claude to add only scenarios that those tests do not already cover.", uk: "Додайте наявний тестовий файл кожного модуля до контексту задачі й попросіть Claude додавати лише сценарії, яких ці тести ще не покривають." },
          why: { en: "Claude can avoid duplicate scenarios only if it can see the ones that already exist.", uk: "Claude може уникати дублікатів лише тоді, коли бачить сценарії, що вже існують." }
        },
        {
          key: false, code: "P", near: true,
          text: { en: "Add a rule to CLAUDE.md telling Claude never to write a test that duplicates a scenario already covered anywhere in the repository.", uk: "Додайте до CLAUDE.md правило ніколи не писати тест, що дублює сценарій, уже покритий будь-де в репозиторії." },
          why: { en: "CLAUDE.md is the right place for standards, but the rule cannot work while the job never shows Claude the existing tests.", uk: "CLAUDE.md — правильне місце для стандартів, але правило не спрацює, доки задача не показує Claude наявних тестів." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Add a post-processing step that compares generated test names with existing test names and deletes any match before review.", uk: "Додайте крок постобробки, який порівнює назви згенерованих тестів із назвами наявних і видаляє збіги до рев'ю." },
          why: { en: "Name matching misses duplicates written under different names and still pays for generating tests that are thrown away.", uk: "Порівняння назв пропускає дублікати з іншими назвами й однаково оплачує генерацію тестів, які потім викидаються." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Move the job to the Message Batches API, so that generating the extra tests costs half as much while reviewers keep filtering them out.", uk: "Переведіть задачу на Message Batches API, щоб генерація зайвих тестів коштувала вдвічі менше, а рецензенти й далі їх відсіювали." },
          why: { en: "Lower cost does not reduce the duplicates or the reviewers' time, which is the actual problem.", uk: "Нижча вартість не зменшує ні кількості дублікатів, ні часу рецензентів, а саме це і є проблемою." }
        }
      ],
      explanation: {
        en: "Test generation in CI improves when Claude sees the existing test files, so it can target uncovered behaviour instead of repeating scenarios. The job already supplies the standards through CLAUDE.md; what it lacks is the current tests, and most rejections are duplicates. A rule against duplicates cannot be followed without that context, name matching catches only the obvious cases, and a cheaper API leaves the review load unchanged.",
        uk: "Генерація тестів у CI покращується, коли Claude бачить наявні тестові файли, тож може цілитися в непокриту поведінку, а не повторювати сценарії. Стандарти задача вже передає через CLAUDE.md; бракує їй поточних тестів, а більшість відхилень — дублікати. Правила проти дублікатів неможливо дотриматися без цього контексту, порівняння назв ловить лише очевидні випадки, а дешевший API не змінює навантаження на рецензентів."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/headless", "https://code.claude.com/docs/en/github-actions"]
    },
    {
      id: "S4-34",
      domain: "D4",
      ts: "4.1",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Wayfinder's module health report uses a system prompt that says: \"Rate each finding critical, high, medium or low based on its risk to the business.\" Three runs on the same ledger module produced the same 22 findings, but 9 of them received different severities, and one unchecked cast in posting code came out critical, high and medium. Teams use severity to decide what enters the next sprint. What is the most effective change to the system prompt?",
        uk: "Звіт Wayfinder про стан модуля використовує системний промпт зі словами: «Rate each finding critical, high, medium or low based on its risk to the business.» Три запуски на тому самому модулі ledger дали ті самі 22 знахідки, але 9 із них отримали різну серйозність, а одне неперевірене приведення типу в коді проведень вийшло і critical, і high, і medium. Команди за серйозністю вирішують, що потрапить у наступний спринт. Яка зміна системного промпту найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Define each severity level with explicit criteria and a concrete code example, such as critical meaning money can post wrongly, shown with an unchecked cast.", uk: "Визначте кожен рівень серйозності явними критеріями й конкретним прикладом коду, наприклад critical означає, що гроші можуть провестися хибно, з прикладом неперевіреного приведення типу." },
          why: { en: "Explicit criteria with code examples give every run the same yardstick, so the same finding lands at the same level.", uk: "Явні критерії з прикладами коду дають кожному запуску ту саму мірку, тож та сама знахідка отримує той самий рівень." }
        },
        {
          key: false, code: "UC", near: true,
          text: { en: "Ask Claude to attach a confidence score to every severity it assigns, and send each rating below 0.8 to a human reviewer before the report is published.", uk: "Попросіть Claude додавати оцінку впевненості до кожної призначеної серйозності й надсилати кожну оцінку нижче 0,8 рецензентові до публікації звіту." },
          why: { en: "Routing by self-reported confidence relies on an unreliable signal and leaves the vague severity definition that causes the drift.", uk: "Маршрутизація за самооцінкою впевненості спирається на ненадійний сигнал і лишає розмите визначення серйозності, яке й спричиняє розкид." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add an instruction to be conservative and consistent, and to pick the lower severity whenever two levels both seem to fit.", uk: "Додайте інструкцію бути обережним і послідовним та обирати нижчу серйозність щоразу, коли підходять обидва рівні." },
          why: { en: "General calls for caution do not define the levels, so the boundaries stay subjective and simply shift downward.", uk: "Загальні заклики до обережності не визначають рівнів, тож межі лишаються суб'єктивними й просто зсуваються вниз." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Run the report three times for every module and give each finding whichever severity appears most often across the three runs.", uk: "Запускайте звіт тричі для кожного модуля і давайте кожній знахідці ту серйозність, що трапляється найчастіше в трьох запусках." },
          why: { en: "Voting triples the cost and can still split three ways, as the unchecked cast did, because the definitions remain vague.", uk: "Голосування потроює вартість і однаково може розділитися на три, як із неперевіреним приведенням типу, бо визначення лишаються розмитими." }
        }
      ],
      explanation: {
        en: "Inconsistent classification usually comes from vague level definitions. \"Risk to the business\" leaves each run to draw its own boundaries, so the same unchecked cast lands at three levels. Explicit criteria for each level, illustrated with concrete code examples from the team's own codebase, give the model a stable yardstick. Calls for caution, confidence-based routing and majority voting all work around the vague definition instead of replacing it.",
        uk: "Непослідовна класифікація зазвичай походить від розмитих визначень рівнів. «Ризик для бізнесу» дозволяє кожному запуску проводити власні межі, тож те саме неперевірене приведення типу потрапляє на три рівні. Явні критерії для кожного рівня, проілюстровані конкретними прикладами з коду самої команди, дають моделі стабільну мірку. Заклики до обережності, маршрутизація за впевненістю й голосування більшістю обходять розмите визначення, а не замінюють його."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S4-35",
      domain: "D4",
      ts: "4.2",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Wayfinder's bump triage reads each library changelog and labels the upgrade breaking or safe. Its system prompt already defines breaking as \"anything that changes behaviour callers rely on\". In an audit of 150 upgrades, clear removals were labelled correctly, but 17 of 21 ambiguous entries, such as changed defaults and deprecations with fallbacks, were wrong. A teammate proposes adding three or four example changelog entries to the prompt, each with its label and a sentence explaining why. What is the best assessment of the proposal?",
        uk: "Сортування оновлень у Wayfinder читає changelog кожної бібліотеки й позначає оновлення як breaking або safe. Його системний промпт уже визначає breaking як «anything that changes behaviour callers rely on». Аудит 150 оновлень показав, що явні вилучення позначено правильно, але 17 із 21 неоднозначних записів, як-от змінені значення за замовчуванням і застарілі API із запасним варіантом, позначено хибно. Колега пропонує додати до промпту три-чотири приклади записів changelog, кожен із міткою і реченням, що пояснює чому. Яка найкраща оцінка цієї пропозиції?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Adopt it: worked examples of borderline entries, with the reasoning behind each label, let Claude carry the same judgment to ambiguous entries it has not seen.", uk: "Прийняти її: розібрані приклади пограничних записів із поясненням кожної мітки дають Claude змогу переносити те саме судження на неоднозначні записи, яких він ще не бачив." },
          why: { en: "The definition already works for clear cases; examples with reasons show how it applies where the wording alone leaves room for doubt.", uk: "Визначення вже працює для явних випадків; приклади з поясненнями показують, як воно застосовується там, де саме формулювання лишає сумнів." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Modify it: turn every changed-default and deprecation pattern from the audit into an explicit rule instead, since rules are more precise than examples.", uk: "Змінити її: перетворити кожен шаблон зі зміненими значеннями за замовчуванням і застарілими API з аудиту на явне правило, бо правила точніші за приклади." },
          why: { en: "Rules fix the 21 audited patterns, but the next unusual entry matches no rule, while reasoned examples help Claude generalize.", uk: "Правила виправляють 21 шаблон з аудиту, але наступний незвичний запис не підпаде під жодне правило, тоді як приклади з поясненнями допомагають Claude узагальнювати." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Reject it: send every ambiguous entry to a second model that labels it again, because examples cannot improve judgment calls.", uk: "Відхилити її: надсилати кожен неоднозначний запис другій моделі, яка позначає його повторно, бо приклади не здатні покращити судження." },
          why: { en: "A second model adds cost and gets the same vague guidance, and examples are the standard way to teach judgment on borderline cases.", uk: "Друга модель додає витрат і отримує ту саму розмиту настанову, а приклади — стандартний спосіб навчити судження в пограничних випадках." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Reject it: have Claude rate its confidence in each label and treat every upgrade below a set threshold as breaking by default.", uk: "Відхилити її: нехай Claude оцінює впевненість у кожній мітці, а кожне оновлення нижче заданого порогу за замовчуванням вважається breaking." },
          why: { en: "Self-reported confidence is a poor proxy for correctness, and defaulting to breaking floods teams with false alarms.", uk: "Самооцінка впевненості — поганий замінник правильності, а мітка breaking за замовчуванням засипає команди хибними тривогами." }
        }
      ],
      explanation: {
        en: "Few-shot examples are the most effective way to get consistent handling of ambiguous cases when instructions alone fall short. Two to four targeted examples that show why a borderline entry is breaking or safe let the model generalize to new patterns, not just match the ones listed. The audit shows the definition works for clear removals and fails on judgment calls, which is exactly where reasoned examples help, so the teammate's proposal is sound.",
        uk: "Few-shot-приклади — найефективніший спосіб домогтися послідовної обробки неоднозначних випадків, коли самих інструкцій замало. Два-чотири цільові приклади, які показують, чому пограничний запис breaking або safe, дають моделі змогу узагальнювати на нові шаблони, а не лише зіставляти перелічені. Аудит показує, що визначення працює для явних вилучень і не справляється з випадками, що потребують судження, а саме там приклади з поясненнями й допомагають, тож пропозиція колеги слушна."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"]
    },
    {
      id: "S4-36",
      domain: "D4",
      ts: "4.3",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "Wayfinder ends each migration chore by writing a JSON report that a dashboard ingests: files changed, tests run and risks found. The system prompt describes the format in prose and ends with \"Respond only with valid JSON.\" Last month 41 of 600 reports failed to parse because of trailing commas, a sentence of preamble or a missing closing brace. The dashboard team wants syntax failures gone without any parsing workarounds. Where should the report's structure be defined?",
        uk: "Кожну міграційну рутинну задачу Wayfinder завершує JSON-звітом, який завантажує дашборд: змінені файли, запущені тести і знайдені ризики. Системний промпт описує формат прозою і закінчується словами «Respond only with valid JSON.» Минулого місяця 41 зі 600 звітів не вдалося розібрати через коми в кінці, речення вступу або відсутню закривну дужку. Команда дашборду хоче позбутися синтаксичних збоїв без жодних обхідних рішень під час розбору. Де слід визначити структуру звіту?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "As the input_schema of a report tool, such as submit_migration_report, that Wayfinder calls at the end, reading the report from the tool_use block's input.", uk: "Як input_schema інструмента звіту, наприклад submit_migration_report, який Wayfinder викликає наприкінці, а звіт береться з input блоку tool_use." },
          why: { en: "Tool use with a JSON schema returns the report as structured tool input, which removes the syntax errors at their source.", uk: "Використання інструмента з JSON-схемою повертає звіт як структурований ввід інструмента, що усуває синтаксичні помилки в самому джерелі." }
        },
        {
          key: false, code: "P", near: true,
          text: { en: "In the system prompt, as a complete JSON example of a valid report placed right after the instruction to respond only with valid JSON.", uk: "У системному промпті, як повний JSON-приклад коректного звіту одразу після інструкції відповідати лише коректним JSON." },
          why: { en: "An example improves the shape of most reports, but free text can still contain a stray comma or preamble, so syntax is not guaranteed.", uk: "Приклад покращує форму більшості звітів, але вільний текст однаково може містити зайву кому чи вступ, тож синтаксис не гарантовано." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "In a parsing step on the dashboard side that strips preamble text, removes trailing commas and closes unbalanced braces before ingestion.", uk: "У кроці розбору на боці дашборду, який прибирає текст вступу, видаляє коми в кінці та закриває незбалансовані дужки перед завантаженням." },
          why: { en: "This is the parsing workaround the dashboard team rules out, and each new kind of malformed output needs another repair rule.", uk: "Це саме те обхідне рішення під час розбору, яке команда дашборду відкидає, і кожен новий вид зіпсованого виводу потребує ще одного правила виправлення." }
        },
        {
          key: false, code: "WM", near: false,
          text: { en: "In the project CLAUDE.md, under a report-format section, so every Wayfinder run and Claude Code session uses the same JSON layout.", uk: "У проєктному CLAUDE.md, у розділі про формат звіту, щоб кожен запуск Wayfinder і кожна сесія Claude Code використовували однакову структуру JSON." },
          why: { en: "Moving the prose description to CLAUDE.md changes where the instruction lives, not whether the output is guaranteed to parse.", uk: "Перенесення опису прозою в CLAUDE.md змінює місце інструкції, а не те, чи гарантовано вивід розбиратиметься." }
        }
      ],
      explanation: {
        en: "Defining the output as a tool whose input_schema is the report format, and reading the report from the tool_use block, is the most reliable way to get schema-compliant JSON and removes syntax errors such as trailing commas and preambles. Prompt instructions and examples only make valid JSON more likely. The schema does not catch semantic mistakes, such as a files-changed count that disagrees with the file list, so the dashboard should still validate values.",
        uk: "Визначення виводу як інструмента, у якого input_schema — це формат звіту, і читання звіту з блоку tool_use — найнадійніший спосіб отримати JSON, що відповідає схемі, і він усуває синтаксичні помилки на кшталт ком у кінці чи вступного тексту. Інструкції та приклади в промпті лише роблять коректний JSON імовірнішим. Схема не ловить смислових помилок, як-от кількість змінених файлів, що не збігається зі списком файлів, тож дашборд і далі має перевіряти значення."
      },
      drift: {
        en: "The API now also offers JSON outputs (output_config.format) and strict: true on tool definitions. To force the report tool, the guide uses tool_choice; on the newest models forced tool_choice returns 400, so use auto with an instruction or JSON outputs.",
        uk: "Тепер API також пропонує JSON outputs (output_config.format) і strict: true у визначеннях інструментів. Щоб примусити виклик інструмента звіту, посібник використовує tool_choice; на найновіших моделях примусовий tool_choice повертає 400, тож використовуйте auto з інструкцією або JSON outputs."
      },
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"]
    },
    {
      id: "S4-37",
      domain: "D4",
      ts: "4.4",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "Wayfinder's legacy-risk report lists findings such as swallowed exceptions and unchecked casts, each with file, line, severity and an explanation. Engineers dismiss 38% of findings with one click, and the team wants to cut dismissals by tightening the prompt. However, the dismissal log records only finding IDs and severities, so nobody can tell which code constructs produce the findings engineers reject. What should the team do first?",
        uk: "Звіт Wayfinder про ризики legacy-коду перелічує знахідки на кшталт проковтнутих винятків і неперевірених приведень типів, кожну з файлом, рядком, серйозністю й поясненням. Інженери відхиляють 38% знахідок одним кліком, і команда хоче зменшити кількість відхилень, посиливши промпт. Проте журнал відхилень записує лише ID знахідок і серйозність, тож ніхто не може сказати, які конструкції коду породжують знахідки, що їх відхиляють інженери. Що команді слід зробити спочатку?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Add a detected_pattern field to every finding that names the construct which triggered it, then analyze dismissal rates per pattern before changing the prompt.", uk: "Додайте до кожної знахідки поле detected_pattern з назвою конструкції, що її спричинила, і проаналізуйте частку відхилень за шаблонами, перш ніж змінювати промпт." },
          why: { en: "Recording the triggering construct shows which patterns cause the dismissals, so the prompt fix targets the real false-positive sources.", uk: "Запис конструкції-тригера показує, які шаблони спричиняють відхилення, тож виправлення промпту б'є в справжні джерела хибних спрацювань." }
        },
        {
          key: false, code: "TM", near: true,
          text: { en: "Rewrite the prompt now with explicit criteria for every finding category, and check over the next month whether the dismissal rate falls.", uk: "Перепишіть промпт уже зараз з явними критеріями для кожної категорії знахідок і перевірте впродовж наступного місяця, чи зменшиться частка відхилень." },
          why: { en: "Explicit criteria are the likely fix, but without knowing which constructs are dismissed the team is guessing which criteria to change.", uk: "Явні критерії — ймовірне виправлення, але без знання, які конструкції відхиляють, команда вгадує, які критерії змінювати." }
        },
        {
          key: false, code: "AG", near: false,
          text: { en: "Track the overall dismissal rate every week and alert the team whenever it rises above 40%, so that regressions are caught early.", uk: "Відстежуйте загальну частку відхилень щотижня й сповіщайте команду, щойно вона перевищить 40%, щоб рано ловити погіршення." },
          why: { en: "One overall rate hides which patterns are failing, so it can signal trouble but never shows where to fix the prompt.", uk: "Одна загальна частка ховає, які саме шаблони підводять, тож вона може сигналізувати про проблему, але ніколи не показує, де виправляти промпт." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Ask engineers to type a free-text reason each time they dismiss a finding, and have the team read through all the reasons every sprint.", uk: "Попросіть інженерів щоразу, відхиляючи знахідку, писати причину вільним текстом, а команда нехай перечитує всі причини кожного спринту." },
          why: { en: "Free-text reasons add work for 80 engineers and still have to be read and grouped by hand before any pattern emerges.", uk: "Причини вільним текстом додають роботи 80 інженерам, і їх однаково треба вручну читати й групувати, перш ніж проявиться якийсь шаблон." }
        }
      ],
      explanation: {
        en: "A feedback loop needs data that links each outcome to its cause. Adding a detected_pattern field to every structured finding records which code construct triggered it, so dismissals can be grouped by pattern and the patterns that produce false positives become visible. Only then can the team tighten the criteria for those specific patterns. Rewriting the prompt first is guessing, an aggregate rate hides the culprits, and free-text reasons shift the analysis onto people.",
        uk: "Цикл зворотного зв'язку потребує даних, що пов'язують кожен результат із його причиною. Поле detected_pattern у кожній структурованій знахідці записує, яка конструкція коду її спричинила, тож відхилення можна групувати за шаблонами, і шаблони, що дають хибні спрацювання, стають видимими. Лише тоді команда може посилити критерії саме для цих шаблонів. Переписування промпту спочатку — це вгадування, загальна частка ховає винуватців, а причини вільним текстом перекладають аналіз на людей."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"]
    },
    {
      id: "S4-38",
      domain: "D4",
      ts: "4.6",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Wayfinder's review step checks generated migration scripts and produces about 260 findings a week. Two platform engineers can check about 60 of them, taking findings in arrival order. Last quarter 58% of the findings they checked were false, while 14 real defects waited over a week in the queue. Reviewers have already labelled 1,100 past findings as real or false. The team must stay within the engineers' capacity and still know how often unchecked findings are wrong. What is the most effective change?",
        uk: "Крок рев'ю у Wayfinder перевіряє згенеровані скрипти міграцій і дає близько 260 зауважень на тиждень. Два платформні інженери встигають перевірити приблизно 60 із них і беруть зауваження в порядку надходження. Минулого кварталу 58% перевірених ними зауважень виявилися хибними, тоді як 14 справжніх дефектів чекали в черзі понад тиждень. Рецензенти вже позначили 1 100 минулих зауважень як справжні чи хибні. Команда має вкластися в можливості інженерів і водночас знати, як часто помиляються неперевірені зауваження. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Add a verification pass that reports a confidence level with each finding, calibrate thresholds on the 1,100 labelled findings, send low-confidence ones to engineers and sample the rest.", uk: "Додайте прохід верифікації, який повідомляє рівень упевненості для кожного зауваження, відкалібруйте пороги на 1 100 позначених зауваженнях, зауваження з низькою впевненістю спрямовуйте інженерам, а решту перевіряйте вибірково." },
          why: { en: "Calibrated confidence spends the 60 weekly checks on uncertain findings, and sampling the confident ones keeps their error rate measured.", uk: "Відкалібрована впевненість спрямовує 60 щотижневих перевірок на сумнівні зауваження, а вибіркова перевірка впевнених дає змогу й далі вимірювати частку помилок серед них." }
        },
        {
          key: false, code: "UC", near: true,
          text: { en: "Add a verification pass in which the model rates its confidence in each finding, send engineers only the findings it rates below 0.7, and close the rest unchecked.", uk: "Додайте прохід верифікації, у якому модель оцінює свою впевненість у кожному зауваженні, надсилайте інженерам лише зауваження з оцінкою нижче 0,7, а решту закривайте без перевірки." },
          why: { en: "Routing by confidence is the right idea, but a 0.7 cut-off never checked against labelled findings is a guess, and closing the rest leaves their error rate unknown.", uk: "Маршрутизація за впевненістю — слушна ідея, але поріг 0,7, не перевірений на позначених зауваженнях, — це здогадка, а закриття решти лишає частку помилок серед них невідомою." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Run the review step three times on each script and pass the engineers only those findings that two or more of the three runs report.", uk: "Запускайте крок рев'ю тричі для кожного скрипту й передавайте інженерам лише ті зауваження, які повідомили щонайменше два з трьох запусків." },
          why: { en: "Consensus triples the review cost and drops real findings that only one run reports, and it still says nothing about the error rate of what goes unchecked.", uk: "Консенсус потроює вартість рев'ю і відкидає справжні зауваження, які повідомив лише один запуск, і досі нічого не каже про частку помилок серед неперевіреного." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Sort the queue by the severity the review step assigns, so that engineers check critical findings first and low-severity ones only when time allows.", uk: "Сортуйте чергу за серйозністю, яку призначає крок рев'ю, щоб інженери спершу перевіряли критичні зауваження, а малосерйозні — лише коли вистачить часу." },
          why: { en: "Severity says how bad a finding would be if real, not whether it is real, so false critical findings still use up the checks and the rest stay unmeasured.", uk: "Серйозність показує, наскільки поганим було б зауваження, якби воно було справжнім, а не те, чи справжнє воно, тож хибні критичні зауваження й далі забирають перевірки, а решта лишається невиміряною." }
        }
      ],
      explanation: {
        en: "A verification pass in which the model reports confidence with each finding lets review effort follow uncertainty instead of arrival order. The thresholds mean something only after they are checked against findings whose truth is known, and the 1,100 labelled findings serve that purpose. Low-confidence findings go to the two engineers, and a sample of high-confidence ones keeps measuring how often the confident path is wrong. A guessed cut-off, consensus runs and severity sorting each miss one of these parts.",
        uk: "Прохід верифікації, у якому модель повідомляє впевненість для кожного зауваження, дає змогу спрямовувати зусилля рев'ю за невизначеністю, а не за порядком надходження. Пороги мають сенс лише після перевірки на зауваженнях, правдивість яких відома, і для цього служать 1 100 позначених зауважень. Зауваження з низькою впевненістю йдуть двом інженерам, а вибірка з упевнених дає змогу й далі вимірювати, як часто впевнений шлях помиляється. Поріг навздогад, консенсус кількох запусків і сортування за серйозністю пропускають одну з цих частин."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S4-39",
      domain: "D5",
      ts: "5.1",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "For each briefing, Wayfinder's coordinator pastes its four subagents' full reports, about 90k tokens, into one request in a fixed order: entry points, data model, integrations, test coverage. Across 50 briefings, data-model findings were left out 38% of the time and integration findings 31%, against under 5% for the first and last reports. An engineer has just received a briefing that never mentions the service's main table. What is the best recovery?",
        uk: "Для кожного пояснення координатор Wayfinder вставляє повні звіти чотирьох субагентів, близько 90 тис. токенів, в один запит у фіксованому порядку: точки входу, модель даних, інтеграції, покриття тестами. У 50 поясненнях знахідки про модель даних випадали в 38% випадків, а про інтеграції — у 31%, проти менш ніж 5% для першого й останнього звітів. Інженер щойно отримав пояснення, де жодного разу не згадано головну таблицю сервісу. Який спосіб відновлення найкращий?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Regenerate the briefing with a key-findings summary from each report at the top of the input and the full reports below under explicit section headers.", uk: "Згенеруйте пояснення заново: на початку вводу підсумок ключових знахідок кожного звіту, а нижче повні звіти під явними заголовками розділів." },
          why: { en: "Leading with key findings and labelling each section counters the position effect that drops material from the middle of long inputs.", uk: "Ключові знахідки на початку й позначені розділи протидіють ефекту позиції, через який матеріал із середини довгого вводу випадає." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Regenerate the briefing with the four reports shuffled into a random order each time, so no single report is always stuck in the middle.", uk: "Згенеруйте пояснення заново, щоразу перемішуючи чотири звіти у випадковому порядку, щоб жоден звіт не застрягав постійно в середині." },
          why: { en: "Shuffling spreads the losses across all reports instead of reducing them, so each briefing still drops whatever lands in the middle.", uk: "Перемішування розподіляє втрати між усіма звітами, а не зменшує їх, тож кожне пояснення однаково губить те, що потрапило в середину." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Ask the engineer to name the missing table, add it to the briefing by hand, and leave the briefing pipeline as it is.", uk: "Попросіть інженера назвати пропущену таблицю, допишіть її в пояснення вручну, а конвеєр пояснень лишіть як є." },
          why: { en: "The engineer asked because the service is unfamiliar, and the next briefing will lose middle findings in the same way.", uk: "Інженер звернувся саме тому, що сервіс незнайомий, а наступне пояснення так само загубить знахідки із середини." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Send the engineer four separate briefings, one generated from each subagent report, instead of a single combined briefing for the service.", uk: "Надсилайте інженерові чотири окремі пояснення, по одному з кожного звіту субагента, замість одного об'єднаного пояснення сервісу." },
          why: { en: "Separate briefings avoid the long input but lose the synthesis that connects entry points, data and integrations, which is the briefing's purpose.", uk: "Окремі пояснення уникають довгого вводу, але втрачають синтез, що пов'язує точки входу, дані й інтеграції, а саме в ньому мета пояснення." }
        }
      ],
      explanation: {
        en: "Models reliably use the beginning and end of a long input but may skip material in the middle, and the omission rates here track position exactly. Placing a summary of key findings first and organizing the detailed reports under explicit section headers makes every report's essentials prominent regardless of order. Shuffling only moves the loss around, while splitting the briefing gives up the synthesis engineers need.",
        uk: "Моделі надійно використовують початок і кінець довгого вводу, але можуть пропускати матеріал у середині, і частки пропусків тут точно відповідають позиції. Підсумок ключових знахідок на початку і детальні звіти під явними заголовками розділів роблять головне з кожного звіту помітним незалежно від порядку. Перемішування лише переносить втрати, а поділ пояснення відмовляється від синтезу, потрібного інженерам."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", "https://platform.claude.com/docs/en/build-with-claude/context-windows"]
    },
    {
      id: "S4-40",
      domain: "D5",
      ts: "5.3",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "During a briefing, the documentation MCP server was down for 20 minutes. The docs subagent retried twice, then returned {\"status\": \"error\"}, and the coordinator aborted the whole briefing, discarding three finished reports on entry points, data model and test coverage. The engineer waited 6 minutes and got only \"Briefing failed.\" Documentation adds useful context to a briefing but is not essential to it. What is the best recovery strategy?",
        uk: "Під час підготовки пояснення MCP-сервер документації був недоступний 20 хвилин. Субагент документації двічі повторив спробу, потім повернув {\"status\": \"error\"}, і координатор перервав усе пояснення, відкинувши три готові звіти про точки входу, модель даних і покриття тестами. Інженер чекав 6 хвилин і отримав лише «Briefing failed.» Документація додає поясненню корисного контексту, але не є для нього обов'язковою. Яка стратегія відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have the docs subagent return the failure type, what it tried and any partial results, and have the coordinator finish the briefing with documentation marked as not covered.", uk: "Нехай субагент документації повертає тип збою, що він пробував, і часткові результати, а координатор завершує пояснення з позначкою, що документацію не охоплено." },
          why: { en: "Structured error context lets the coordinator continue with what it has and tell the engineer exactly which part is missing.", uk: "Структурований контекст помилки дає координатору змогу продовжити з тим, що є, і точно сказати інженерові, якої частини бракує." }
        },
        {
          key: false, code: "SC", near: true,
          text: { en: "Have the docs subagent return an empty result when the server fails, so the coordinator finishes the briefing from the other three reports as usual.", uk: "Нехай субагент документації повертає порожній результат, коли сервер не відповідає, щоб координатор як завжди завершував пояснення з трьох інших звітів." },
          why: { en: "The briefing gets finished, but an empty result reads as \"no relevant docs\", so the engineer never learns that a whole source was missing.", uk: "Пояснення завершується, але порожній результат читається як «доречної документації немає», тож інженер так і не дізнається, що цілого джерела бракувало." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Have the coordinator restart the whole briefing from scratch every 5 minutes until the documentation server responds again.", uk: "Нехай координатор перезапускає все пояснення з нуля кожні 5 хвилин, доки сервер документації знову не відповість." },
          why: { en: "Restarting redoes three finished reports for a non-essential source and keeps the engineer waiting for the whole outage.", uk: "Перезапуск заново виконує три готові звіти заради необов'язкового джерела й змушує інженера чекати весь час збою." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Deploy a second documentation server as a hot standby, so the docs subagent can fail over to it whenever the primary goes down.", uk: "Розгорніть другий сервер документації як гарячий резерв, щоб субагент документації перемикався на нього щоразу, коли основний падає." },
          why: { en: "A standby reduces outages but adds infrastructure, and any failure that still reaches the coordinator would abort the briefing again.", uk: "Резерв зменшує кількість збоїв, але додає інфраструктуру, а будь-який збій, що все ж дійде до координатора, знову перерве пояснення." }
        }
      ],
      explanation: {
        en: "Ending a whole workflow because one source failed, and hiding a failure as an empty result, are both anti-patterns. A subagent that cannot recover locally should report what failed, what it tried and any partial results, so the coordinator can decide. Since documentation is not essential, the right decision is to finish the briefing from the three completed reports and annotate it with which coverage is missing, so the engineer knows what to check separately.",
        uk: "Зупиняти весь процес через збій одного джерела і ховати збій за порожнім результатом — обидва антипатерни. Субагент, який не може відновитися сам, має повідомити, що зламалося, що він пробував, і передати часткові результати, щоб рішення ухвалив координатор. Оскільки документація не обов'язкова, правильне рішення — завершити пояснення з трьох готових звітів і позначити, якого покриття бракує, щоб інженер знав, що перевірити окремо."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/multi-agent-research-system", "https://code.claude.com/docs/en/agent-sdk/subagents"]
    }
  ]
});
