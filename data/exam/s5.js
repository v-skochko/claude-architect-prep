(window.EXAM_BANK = window.EXAM_BANK || []).push({
  scenario: {
    id: "S5",
    title: { en: "Claude Code for Continuous Integration", uk: "Claude Code для безперервної інтеграції" },
    text: {
      en: "Your team maintains a TypeScript and Python monorepo for a freight-booking platform that merges about 40 pull requests a day. You are adding Claude Code to its CI pipeline. On every pull request, a review job runs Claude Code non-interactively and posts its findings as inline comments; the check blocks merging until it reports, so it must finish within a few minutes. A nightly job generates unit tests for the modules changed that day, and a weekly audit scans the whole repository for risky patterns. Developers stopped trusting an earlier bot that flooded pull requests with style remarks, so the new review must give actionable feedback with few false positives. The CI jobs combine Claude Code's built-in tools with MCP servers for the code host, the issue tracker and an internal test-results database. The repository has a root CLAUDE.md, shared test fixtures under tests/fixtures/, and a platform team that owns the CI configuration and the monthly model budget.",
      uk: "Ваша команда підтримує монорепозиторій на TypeScript і Python для платформи бронювання вантажних перевезень, у який щодня зливають близько 40 pull request. Ви вбудовуєте Claude Code в його CI-конвеєр. На кожен pull request завдання рев'ю запускає Claude Code в неінтерактивному режимі й публікує свої знахідки як inline-коментарі; ця перевірка блокує злиття, доки не відзвітує, тож має завершуватися за кілька хвилин. Нічне завдання генерує модульні тести для модулів, змінених за день, а щотижневий аудит сканує весь репозиторій на ризиковані патерни. Розробники перестали довіряти попередньому боту, який засипав pull request зауваженнями про стиль, тому нове рев'ю має давати практичні зауваження з мінімумом хибних спрацювань. CI-завдання поєднують вбудовані інструменти Claude Code з MCP-серверами для хостингу коду, трекера задач і внутрішньої бази результатів тестів. У репозиторії є кореневий CLAUDE.md, спільні тестові фікстури в tests/fixtures/ і платформна команда, яка відповідає за конфігурацію CI та місячний бюджет на модель."
    }
  },
  items: [
    {
      id: "S5-01",
      domain: "D3",
      ts: "3.6",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "The review job runs claude -p with default text output, and a script extracts findings with a regular expression expecting lines like path:line | severity | message before posting them as inline comments. In the last 300 runs, 37 posted nothing although the log showed findings: Claude had added an intro sentence, used a Markdown table, or wrapped a message. Reviewers rated the findings themselves as accurate. What is the most effective fix?",
        uk: "Завдання рев'ю запускає claude -p з типовим текстовим виводом, а скрипт витягує знахідки регулярним виразом, що очікує рядки на кшталт path:line | severity | message, і публікує їх як inline-коментарі. З останніх 300 запусків 37 не опублікували нічого, хоча лог показував знахідки: Claude додав вступне речення, використав Markdown-таблицю або переніс повідомлення. Самі знахідки рецензенти оцінили як точні. Яке виправлення найефективніше?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Run the job with --output-format json and --json-schema describing the findings, and have the script read them from the structured_output field.", uk: "Запускати завдання з --output-format json і --json-schema, що описує знахідки, а в скрипті читати їх із поля structured_output." },
          why: { en: "A JSON Schema makes Claude Code return validated findings in structured_output, so the script no longer depends on how the answer text is laid out.", uk: "JSON Schema змушує Claude Code повертати провалідовані знахідки в structured_output, тож скрипт більше не залежить від того, як оформлено текст відповіді." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Strengthen the prompt with 'Output only lines in the exact form path:line | severity | message, with no other text', repeated at the end of the prompt.", uk: "Посилити промпт інструкцією «Виводь лише рядки точно у формі path:line | severity | message, без жодного іншого тексту», повторивши її в кінці промпту." },
          why: { en: "A stronger instruction lowers the failure rate but cannot guarantee the layout, so some runs would still post nothing.", uk: "Сильніша інструкція зменшує частку збоїв, але не гарантує формат, тож частина запусків і далі нічого не опублікує." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Make the regular expression tolerate tables, introductory lines and wrapped messages, and log every line it cannot parse for later review.", uk: "Зробити регулярний вираз стійким до таблиць, вступних рядків і перенесених повідомлень, а кожен нерозпізнаний рядок записувати в лог для подальшого розбору." },
          why: { en: "A more tolerant parser chases each new layout variation instead of removing free text from the interface between Claude and the script.", uk: "Толерантніший парсер наздоганяє кожен новий варіант оформлення, замість того щоб прибрати вільний текст з інтерфейсу між Claude і скриптом." }
        },
        {
          key: false, code: "MC", near: true,
          text: { en: "Add --output-format json and parse the findings from the result field, since the JSON output makes the answer machine-readable.", uk: "Додати --output-format json і розбирати знахідки з поля result, адже JSON-вивід робить відповідь придатною для машинного читання." },
          why: { en: "The json format only wraps the run in metadata; the result field still holds the same free text, so the parsing problem remains.", uk: "Формат json лише обгортає запуск метаданими; поле result містить той самий вільний текст, тож проблема розбору лишається." }
        }
      ],
      explanation: {
        en: "When a pipeline must parse Claude's output, the output contract should be enforced, not requested. With -p, --output-format json and --json-schema, Claude Code validates the final answer against the schema and returns it in structured_output, so the script reads fields instead of scraping prose. The findings were already accurate; only the free-text interface between Claude and the script was failing, and the schema removes that interface.",
        uk: "Коли конвеєр мусить розбирати вивід Claude, контракт виводу треба забезпечувати, а не просити. З -p, --output-format json і --json-schema Claude Code перевіряє фінальну відповідь за схемою і повертає її в structured_output, тож скрипт читає поля, а не вишкрібає їх із прози. Знахідки вже були точними; ламався лише текстовий інтерфейс між Claude і скриптом, і схема цей інтерфейс прибирає."
      },
      drift: {
        en: "Current docs: if a run ends without valid structured output, for example after a refusal, the JSON has no structured_output field, so check for the field and for is_error before posting. Without --bare, claude -p also loads the checked-out repository's CLAUDE.md, hooks and .mcp.json servers with no trust prompt; the docs recommend --bare for scripted runs, and it is planned to become the default for -p.",
        uk: "Поточна документація: якщо запуск завершився без валідного структурованого виводу, наприклад після відмови, у JSON немає поля structured_output, тож перед публікацією перевіряйте наявність поля та is_error. Без --bare claude -p також завантажує CLAUDE.md, hooks і сервери з .mcp.json репозиторію без запиту довіри; документація радить --bare для скриптових запусків, і його планують зробити типовим для -p."
      },
      refs: ["https://code.claude.com/docs/en/headless", "https://code.claude.com/docs/en/cli-reference"]
    },
    {
      id: "S5-02",
      domain: "D3",
      ts: "3.6",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The nightly test-generation job runs claude -p with --output-format json and builds a summary from the JSON result; it usually takes 12 to 20 minutes and about $3. Twice last month a flaky test kept Claude editing and re-running for hours until the runner's 4-hour timeout killed the process, leaving no JSON result; one of those nights cost $46. Every run must end with a readable result and stay under $10. Given this constraint, which change should you make?",
        uk: "Нічне завдання генерації тестів запускає claude -p з --output-format json і складає підсумок із JSON-результату; зазвичай воно триває від 12 до 20 хвилин і коштує близько $3. Двічі минулого місяця нестабільний тест змусив Claude годинами редагувати й перезапускати тести, доки 4-годинний тайм-аут раннера не вбив процес, не лишивши JSON-результату; одна з тих ночей коштувала $46. Кожен запуск мусить завершуватися читабельним результатом і коштувати менше $10. Яку зміну слід внести з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Add --max-turns and a --max-budget-usd cap below $10, so Claude Code itself ends a runaway run and still writes its JSON result.", uk: "Додати --max-turns і ліміт --max-budget-usd нижче $10, щоб Claude Code сам зупиняв неконтрольований запуск і все одно записував свій JSON-результат." },
          why: { en: "Claude Code enforces turn and budget limits itself and ends the run with an error subtype in its result, so the summary step always has something to read; a cap below $10 leaves headroom.", uk: "Ліміти ходів і бюджету забезпечує сам Claude Code і завершує запуск із підтипом помилки в результаті, тож крок підсумку завжди має що прочитати; ліміт нижче $10 лишає запас." }
        },
        {
          key: false, code: "WK", near: true,
          text: { en: "Lower the runner's job timeout to 45 minutes, so the CI system kills a runaway run long before its spend can approach the $10 limit.", uk: "Зменшити тайм-аут завдання на раннері до 45 хвилин, щоб CI вбивала неконтрольований запуск задовго до того, як його витрати наблизяться до межі в $10." },
          why: { en: "A killed process records no result for the turn in progress, so a shorter timeout still breaks the stated requirement of a readable result.", uk: "Убитий процес не записує результату для поточного ходу, тож коротший тайм-аут і далі порушує вказану вимогу про читабельний результат." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add to the prompt: 'Stop after 30 tool calls and never spend more than $10; if you get stuck, write a summary and exit.'", uk: "Додати в промпт: «Зупинись після 30 викликів інструментів і не витрачай більше $10; якщо застряг, напиши підсумок і заверши роботу»." },
          why: { en: "A prompt instruction is not enforced, and Claude cannot see its own spend, so the bound would hold only when the model complies.", uk: "Інструкцію в промпті ніхто не забезпечує примусово, а своїх витрат Claude не бачить, тож межа триматиметься лише тоді, коли модель послухається." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Switch the nightly job to a larger model, so it diagnoses flaky tests faster and needs fewer edit-and-run iterations to finish.", uk: "Перевести нічне завдання на більшу модель, щоб вона швидше діагностувала нестабільні тести й потребувала менше циклів редагування та запуску." },
          why: { en: "A larger model bounds neither turns nor spend, so the next unusual failure can still run without limit.", uk: "Більша модель не обмежує ні кількість ходів, ні витрати, тож наступний незвичний збій знову може тривати без меж." }
        }
      ],
      explanation: {
        en: "Automated runs need limits that the runtime enforces, not the model's judgement. --max-turns caps agentic turns and --max-budget-usd caps estimated spend in print mode; when either is reached, Claude Code stops and reports the stop in its result. These are safety bounds for runaway runs, not the normal way a run ends, and unlike a CI timeout they leave a result the pipeline can read.",
        uk: "Автоматизовані запуски потребують меж, які забезпечує середовище виконання, а не судження моделі. --max-turns обмежує кількість агентних ходів, а --max-budget-usd обмежує оцінені витрати в режимі print; коли будь-яку межу досягнуто, Claude Code зупиняється й повідомляє про це в результаті. Це запобіжники від неконтрольованих запусків, а не звичайний спосіб завершення, і на відміну від тайм-ауту CI вони лишають результат, який конвеєр може прочитати."
      },
      drift: {
        en: "Current docs: the budget cap is checked against a client-side cost estimate and spend can pass it, so leave headroom; subagent spend counts toward it. A run stopped with SIGTERM exits with code 143 and records no result for the turn in progress.",
        uk: "Поточна документація: ліміт бюджету перевіряють за клієнтською оцінкою вартості, і витрати можуть його перевищити, тож залишайте запас; витрати субагентів теж ураховуються. Запуск, зупинений сигналом SIGTERM, завершується з кодом 143 і не записує результату для поточного ходу."
      },
      refs: ["https://code.claude.com/docs/en/cli-reference", "https://code.claude.com/docs/en/headless"]
    },
    {
      id: "S5-03",
      domain: "D3",
      ts: "3.6",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "To give the review job a security focus, a teammate changed --append-system-prompt-file ci/security-rubric.md to --system-prompt-file ci/security-rubric.md; the rubric file did not change. Findings now follow the rubric, but over the next 60 runs the job rarely opened related files before commenting, suggested fixes that ignore coding conventions it used to follow, and once proposed a destructive cleanup command that a permission rule denied. What is the most likely root cause?",
        uk: "Щоб зосередити завдання рев'ю на безпеці, колега замінив --append-system-prompt-file ci/security-rubric.md на --system-prompt-file ci/security-rubric.md; файл рубрики не змінювався. Тепер знахідки відповідають рубриці, але за наступні 60 запусків завдання рідко відкривало пов'язані файли перед коментарем, пропонувало виправлення, які ігнорують конвенції коду, яких воно раніше дотримувалося, і одного разу запропонувало деструктивну команду очищення, яку відхилило правило дозволів. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "--system-prompt-file replaces the entire default system prompt, so the run lost Claude Code's built-in tool guidance, safety instructions and coding conventions.", uk: "--system-prompt-file замінює весь типовий системний промпт, тож запуск утратив вбудовані в Claude Code настанови щодо інструментів, безпеки та конвенцій коду." },
          why: { en: "Replacing drops all of the default prompt, while appending keeps it and adds only the rubric, which is why the same file worked before the change.", uk: "Заміна відкидає весь типовий промпт, а дописування зберігає його й лише додає рубрику, тому той самий файл працював до зміни." }
        },
        {
          key: false, code: "MA", near: true,
          text: { en: "The security rubric tells Claude to focus on the diff, which discourages it from reading related files and following general conventions.", uk: "Рубрика безпеки велить Claude зосередитися на diff, і це відбиває в нього охоту читати пов'язані файли й дотримуватися загальних конвенцій." },
          why: { en: "The rubric was identical when it was appended and the job behaved well then, so the file is not what changed.", uk: "Рубрика була тією самою, коли її дописували до промпту, і тоді завдання поводилося добре, тож змінився не файл." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "--system-prompt-file is ignored in print mode, so the run fell back to a minimal prompt that lacks the team's review rules.", uk: "--system-prompt-file ігнорується в режимі print, тож запуск перейшов на мінімальний промпт без правил рев'ю, прийнятих у команді." },
          why: { en: "System prompt flags work in both interactive and print modes, and the findings now follow the rubric, so the flag was applied.", uk: "Прапорці системного промпту працюють і в інтерактивному режимі, і в режимі print, а знахідки тепер відповідають рубриці, тож прапорець застосовано." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "The rubric adds so much text that the model's context is overloaded, and the job needs a model with a larger context window.", uk: "Рубрика додає стільки тексту, що контекст моделі перевантажено, і завданню потрібна модель із більшим контекстним вікном." },
          why: { en: "The same rubric fit comfortably when it was appended to the longer default prompt, so context size cannot explain the change.", uk: "Та сама рубрика вільно вміщалася, коли її дописували до довшого типового промпту, тож розмір контексту не пояснює змін." }
        }
      ],
      explanation: {
        en: "--system-prompt and --system-prompt-file replace Claude Code's whole default system prompt; --append-system-prompt and its file form add text to the end of it. Replacing suits a non-coding agent whose identity differs from Claude Code's; a review job that should still behave like Claude Code with extra rules should append. The only change was the flag, so the lost default guidance is the cause, and switching back to the append flag fixes it.",
        uk: "--system-prompt і --system-prompt-file замінюють увесь типовий системний промпт Claude Code; --append-system-prompt і його файлова форма дописують текст у його кінець. Заміна підходить агентові, не пов'язаному з кодом, чия роль відрізняється від Claude Code; завдання рев'ю, яке має поводитися як Claude Code з додатковими правилами, має дописувати. Єдиною зміною був прапорець, тож причина у втрачених типових настановах, і повернення до прапорця append це виправляє."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/cli-reference#system-prompt-flags", "https://code.claude.com/docs/en/headless"]
    },
    {
      id: "S5-04",
      domain: "D3",
      ts: "3.6",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "Last month 31% of the automated review's comments landed on generated files under src/gen/ or on lockfiles, and the review never checked that new SQL queries filter by tenant_id. A draft adds three rules to the root CLAUDE.md: skip src/gen/ and lockfiles, always check tenant scoping, and post at most five nits. Teammates object: the nightly test-generation job and every interactive session also load CLAUDE.md, where these rules only add noise. Where should these rules go?",
        uk: "Минулого місяця 31% коментарів автоматичного рев'ю припали на згенеровані файли в src/gen/ або на lock-файли, а того, що нові SQL-запити фільтрують за tenant_id, рев'ю жодного разу не перевірило. Чернетка додає до кореневого CLAUDE.md три правила: пропускати src/gen/ і lock-файли, завжди перевіряти обмеження за tenant і публікувати не більше п'яти дрібних зауважень (nits). Колеги заперечують: CLAUDE.md завантажують також нічне завдання генерації тестів і кожна інтерактивна сесія, де ці правила лише додають шуму. Куди слід помістити ці правила?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "In a REVIEW.md file at the repository root, which holds repository instructions that apply only to code review.", uk: "У файл REVIEW.md у корені репозиторію, який містить інструкції репозиторію, що діють лише для code review." },
          why: { en: "REVIEW.md is the review-only counterpart of CLAUDE.md, so the rules shape what the review flags and skips without reaching test generation or interactive work.", uk: "REVIEW.md є аналогом CLAUDE.md лише для рев'ю, тож правила визначають, що рев'ю позначає й пропускає, не зачіпаючи генерацію тестів та інтерактивну роботу." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "In the root CLAUDE.md under a 'Code review only' heading, so other jobs and sessions can recognise that section and ignore it.", uk: "У кореневий CLAUDE.md під заголовком «Лише для code review», щоб інші завдання й сесії могли розпізнати цей розділ і пропустити його." },
          why: { en: "CLAUDE.md is loaded for every task, so a heading does not stop the rules from reaching test generation and interactive sessions, which is exactly the stated objection.", uk: "CLAUDE.md завантажується для кожного завдання, тож заголовок не завадить правилам потрапити в генерацію тестів та інтерактивні сесії, а саме це й заперечують колеги." }
        },
        {
          key: false, code: "WM", near: false,
          text: { en: "In a deny rule Read(src/gen/**) in .claude/settings.json, plus a project skill that reminds Claude to check tenant scoping.", uk: "У правило заборони Read(src/gen/**) у .claude/settings.json плюс проєктний skill, що нагадує Claude перевіряти обмеження за tenant." },
          why: { en: "A deny rule stops Claude from reading generated code it may need for context and cannot say what to flag, and a skill loads only on demand.", uk: "Правило заборони не дає Claude читати згенерований код, потрібний для контексту, і не може сказати, що позначати, а skill завантажується лише на вимогу." }
        },
        {
          key: false, code: "NX", near: false,
          text: { en: "In a .claude/review.json file with skipPaths, alwaysCheck and maxNits keys that the review job reads when it starts.", uk: "У файл .claude/review.json з ключами skipPaths, alwaysCheck і maxNits, який завдання рев'ю читає під час запуску." },
          why: { en: "Claude Code has no .claude/review.json configuration file; review-specific instructions belong in REVIEW.md.", uk: "У Claude Code немає конфігураційного файлу .claude/review.json; інструкції саме для рев'ю належать у REVIEW.md." }
        }
      ],
      explanation: {
        en: "CLAUDE.md carries project context for every task, while REVIEW.md carries instructions for code review alone: what to flag, at what severity, and what to skip. Moving the three rules there tunes the review, cuts comments on generated files and lockfiles, and adds the tenant check without adding noise to test generation or to developers' sessions. General project context stays in CLAUDE.md.",
        uk: "CLAUDE.md несе контекст проєкту для кожного завдання, а REVIEW.md несе інструкції лише для code review: що позначати, з якою серйозністю і що пропускати. Перенесення трьох правил туди налаштовує рев'ю, прибирає коментарі до згенерованих файлів і lock-файлів і додає перевірку tenant, не додаючи шуму генерації тестів чи сесіям розробників. Загальний контекст проєкту лишається в CLAUDE.md."
      },
      drift: {
        en: "In the current product, REVIEW.md is read by Claude Code's Code Review and by the /code-review command (root file, v2.1.333 or later), from the base or default branch rather than from the pull request's own changes. A custom claude -p prompt is not documented to load it, so such a job would pass the file explicitly, for example with --append-system-prompt-file.",
        uk: "У поточному продукті REVIEW.md читають Code Review у Claude Code і команда /code-review (кореневий файл, v2.1.333 або новіша), причому з базової чи типової гілки, а не зі змін самого pull request. Документація не описує, що його завантажує довільний промпт claude -p, тож таке завдання передає файл явно, наприклад через --append-system-prompt-file."
      },
      refs: ["https://code.claude.com/docs/en/code-review-customize"]
    },
    {
      id: "S5-05",
      domain: "D3",
      ts: "3.1",
      cognitive: "tradeoff",
      criterion: "where_to_configure",
      stem: {
        en: "The nightly test-generation job runs claude -p in the repository with three requirements: tests should preferably reuse the factories in tests/fixtures/ and follow given/when/then naming; the job must never edit files under db/migrations/; and the formatter must run on every file it writes. Last month a CLAUDE.md line saying 'never touch migrations' was ignored once, and the formatter was skipped in 3 of 20 runs. The platform team wants no custom scripts unless something must actively run. Where should each requirement be configured?",
        uk: "Нічне завдання генерації тестів запускає claude -p у репозиторії з трьома вимогами: тести бажано мають повторно використовувати фабрики з tests/fixtures/ і дотримуватися назв у стилі given/when/then; завдання ніколи не повинно редагувати файли в db/migrations/; а форматер має запускатися на кожному файлі, який воно записує. Минулого місяця рядок у CLAUDE.md «ніколи не чіпай міграції» один раз проігнорували, а форматер пропустили у 3 з 20 запусків. Платформна команда не хоче власних скриптів, хіба що щось мусить активно виконуватися. Де слід налаштувати кожну вимогу?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Fixtures and naming in CLAUDE.md, the migrations ban as a deny permission rule in project settings, and the formatter as a PostToolUse hook.", uk: "Фікстури й назви в CLAUDE.md, заборону на міграції як правило deny у налаштуваннях дозволів проєкту, а форматер як hook PostToolUse." },
          why: { en: "Each mechanism matches the nature of its requirement: guidance for a preference, a declarative rule for a prohibition, and a hook for an action that must run every time.", uk: "Кожен механізм відповідає природі вимоги: настанова для побажання, декларативне правило для заборони і hook для дії, яка мусить виконуватися щоразу." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "All three in CLAUDE.md, rewritten with MUST and NEVER in capitals and moved to the top of the file so they are read first.", uk: "Усі три в CLAUDE.md, переписані з MUST і NEVER великими літерами й перенесені на початок файлу, щоб їх читали першими." },
          why: { en: "Emphasis does not make an instruction enforced, and the log already shows a CLAUDE.md prohibition being ignored.", uk: "Наголос не робить інструкцію примусовою, а лог уже показує, що заборону в CLAUDE.md проігнорували." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Fixtures and naming in CLAUDE.md, the migrations ban as a PreToolUse hook script that blocks those paths, and the formatter as a PostToolUse hook.", uk: "Фікстури й назви в CLAUDE.md, заборону на міграції як скрипт hook PreToolUse, що блокує ці шляхи, а форматер як hook PostToolUse." },
          why: { en: "A blocking hook would enforce the ban, but it is a custom script where a declarative deny rule does the same job, which the platform team ruled out.", uk: "Блокувальний hook забезпечив би заборону, але це власний скрипт там, де те саме робить декларативне правило deny, а такі скрипти платформна команда відкинула." }
        },
        {
          key: false, code: "WM", near: false,
          text: { en: "Fixtures and naming as a PreToolUse hook that rejects tests without fixture imports, the ban as a deny rule, and the formatter as a CLAUDE.md instruction.", uk: "Фікстури й назви як hook PreToolUse, що відхиляє тести без імпорту фікстур, заборону як правило deny, а форматер як інструкцію в CLAUDE.md." },
          why: { en: "It hard-blocks a mere preference and leaves the always-run formatter to model compliance, which already failed in 3 of 20 runs.", uk: "Цей варіант жорстко блокує звичайне побажання, а форматер, що мусить запускатися завжди, лишає на розсуд моделі, і це вже не спрацювало у 3 з 20 запусків." }
        }
      ],
      explanation: {
        en: "Claude Code offers three levels of control. CLAUDE.md gives project context and preferences that Claude weighs, which suits fixture and naming conventions. A deny rule in the permission settings enforces a prohibition without code. A hook runs deterministically on every matching event, which suits the formatter. The evidence shows prompt-level rules failing for the prohibition and the always-run action, and the no-custom-scripts constraint favours a deny rule over a hook for the ban.",
        uk: "Claude Code має три рівні контролю. CLAUDE.md дає контекст проєкту й побажання, які Claude зважує, і це пасує до конвенцій щодо фікстур і назв. Правило deny в налаштуваннях дозволів забезпечує заборону без коду. Hook детерміновано спрацьовує на кожну відповідну подію, і це пасує до форматера. Докази показують, що правила рівня промпту не втримали ні заборону, ні обов'язкову дію, а обмеження «без власних скриптів» робить правило deny кращим за hook для заборони."
      },
      drift: {
        en: "Current docs: claude -p without --bare loads CLAUDE.md, project settings and hooks. With --bare, which the docs recommend for scripted runs and plan to make the default for -p, CLAUDE.md and hooks are skipped while the permission rules in settings files are still read; such a job passes context with --append-system-prompt-file, and a run that needs the formatter hook must not use --bare.",
        uk: "Поточна документація: claude -p без --bare завантажує CLAUDE.md, налаштування проєкту та hooks. З --bare, який документація радить для скриптових запусків і планує зробити типовим для -p, CLAUDE.md і hooks пропускаються, а правила дозволів із файлів налаштувань і далі читаються; таке завдання передає контекст через --append-system-prompt-file, а запуск, якому потрібен hook форматера, не повинен використовувати --bare."
      },
      refs: ["https://code.claude.com/docs/en/permissions", "https://code.claude.com/docs/en/hooks"]
    },
    {
      id: "S5-06",
      domain: "D3",
      ts: "3.6",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The review job re-runs on the full pull-request diff after every push. On one pull request with six pushes, the bot posted 41 comments: 29 repeated earlier findings, often reworded or on shifted lines, and 6 concerned issues already fixed. Developers want unfixed issues to stay visible and fixed ones to stop reappearing. A teammate proposes a posting-script filter that skips a finding whose file, line and message exactly match an earlier comment. What is the best assessment of the proposal?",
        uk: "Завдання рев'ю перезапускається на повному diff pull request після кожного push. На одному pull request із шістьма push бот опублікував 41 коментар: 29 повторювали попередні знахідки, часто іншими словами або на зсунутих рядках, а 6 стосувалися вже виправлених проблем. Розробники хочуть, щоб невиправлені проблеми лишалися видимими, а виправлені більше не з'являлися. Колега пропонує фільтр у скрипті публікації, який пропускає знахідку, чиї файл, рядок і повідомлення точно збігаються з попереднім коментарем. Як найкраще оцінити цю пропозицію?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "It falls short: wording and line numbers shift between runs; instead pass the earlier findings into each re-run and ask Claude to comment only on issues that are new or remain open.", uk: "Її недостатньо: формулювання й номери рядків між запусками зсуваються; натомість передавати попередні знахідки в кожен перезапуск і просити Claude повідомляти лише про нові або ще не виправлені проблеми." },
          why: { en: "With the prior findings in context, Claude can recognise an issue it already reported despite new wording or lines, and can tell whether it is fixed or still open.", uk: "Маючи попередні знахідки в контексті, Claude впізнає вже повідомлену проблему попри нові слова чи рядки і може сказати, виправлена вона чи ще відкрита." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "It is sound: exact matching removes repeats deterministically, adds no model cost to the job, and leaves the review prompt and schema unchanged.", uk: "Вона слушна: точний збіг детерміновано прибирає повтори, не додає витрат на модель і лишає промпт рев'ю та схему без змін." },
          why: { en: "Exact matching fails on the reworded and shifted repeats that make up most of the duplicates, and it cannot tell fixed issues from open ones.", uk: "Точний збіг не спрацьовує на перефразованих і зсунутих повторах, які становлять більшість дублікатів, і не відрізняє виправлені проблеми від відкритих." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "It targets the wrong layer; instead review only the diff of the newest push, so code that was already reviewed is never commented on again.", uk: "Вона діє не на тому рівні; натомість переглядати лише diff останнього push, щоб код, який уже пройшов рев'ю, більше ніколи не коментувався." },
          why: { en: "Reviewing only the newest push avoids repeats but loses the still-open issues developers want visible and misses problems that span several pushes.", uk: "Рев'ю лише останнього push уникає повторів, але губить ще відкриті проблеми, які розробники хочуть бачити, і пропускає проблеми, що охоплюють кілька push." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "It is too weak; add a second Claude instance after each posting run that compares every new comment with earlier ones and deletes the duplicates.", uk: "Вона заслабка; додати після кожної публікації другий екземпляр Claude, який порівнює кожен новий коментар із попередніми й видаляє дублікати." },
          why: { en: "A cleanup agent adds cost and treats duplicates after they are posted, while giving the reviewer its prior findings prevents them.", uk: "Агент-прибиральник додає витрат і лікує дублікати вже після публікації, тоді як передача рецензенту його попередніх знахідок їм запобігає." }
        }
      ],
      explanation: {
        en: "A re-review should know what it already said. Passing the previous findings, with their locations and status, into the new run and telling Claude to comment only on issues that are new or remain open lets the model match issues by meaning rather than by exact text. That removes duplicates at the source, keeps open issues visible, and stops comments on problems already fixed.",
        uk: "Повторне рев'ю має знати, що воно вже сказало. Передача попередніх знахідок із їхнім розташуванням і статусом у новий запуск та інструкція повідомляти лише про нові або ще не виправлені проблеми дають моделі зіставляти проблеми за змістом, а не за точним текстом. Це прибирає дублікати в джерелі, лишає відкриті проблеми видимими й зупиняє коментарі до вже виправленого."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-07",
      domain: "D4",
      ts: "4.1",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Two months after launch, developers dismiss 58% of the review's findings. Of 200 dismissed findings sampled, 46% are naming or formatting points the linter already enforces, 31% suggest adding comments, 15% flag patterns the surrounding module already uses, and 8% are real but minor. The prompt says: 'Be thorough but conservative and report only high-confidence issues.' No extra model calls will be funded this quarter. What is the most effective change?",
        uk: "Через два місяці після запуску розробники відхиляють 58% знахідок рев'ю. У вибірці з 200 відхилених знахідок 46% становлять зауваження щодо назв чи форматування, які вже забезпечує лінтер, 31% пропонують додати коментарі, 15% позначають патерни, які вже використовує навколишній модуль, а 8% є справжніми, але дрібними проблемами. Промпт каже: «Будь ретельним, але обережним і повідомляй лише про проблеми з високою впевненістю». Цього кварталу додаткових викликів моделі ніхто не фінансуватиме. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Replace the general instruction with explicit criteria: report bugs, security issues and data-loss risks; skip formatting, naming, comment suggestions and patterns consistent with the surrounding code.", uk: "Замінити загальну інструкцію явними критеріями: повідомляти про баги, проблеми безпеки й ризики втрати даних; пропускати форматування, назви, пропозиції коментарів і патерни, узгоджені з навколишнім кодом." },
          why: { en: "Categorical criteria tell Claude exactly which classes to report and which to skip, and they target the 92% of dismissals that fall into style, comments and local patterns.", uk: "Категорійні критерії прямо кажуть Claude, які класи повідомляти, а які пропускати, і б'ють по 92% відхилень, що припадають на стиль, коментарі й локальні патерни." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Ask Claude to attach a confidence score from 0 to 1 to each finding and post only the findings scored above 0.85.", uk: "Попросити Claude додавати до кожної знахідки оцінку впевненості від 0 до 1 і публікувати лише знахідки з оцінкою понад 0,85." },
          why: { en: "Self-reported confidence is poorly calibrated, and Claude can be confidently wrong about whether a style point matters.", uk: "Самооцінка впевненості погано відкалібрована, і Claude може бути впевнено неправим щодо того, чи важливе зауваження про стиль." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Add an independent verification pass in which a second Claude instance checks each finding against the surrounding code and drops every finding it cannot confirm.", uk: "Додати незалежний прохід перевірки, у якому другий екземпляр Claude звіряє кожну знахідку з навколишнім кодом і відкидає всі, які не може підтвердити." },
          why: { en: "A verification pass can cut false positives, but it adds the extra model calls the team will not fund this quarter.", uk: "Прохід перевірки може зменшити хибні спрацювання, але додає саме ті виклики моделі, яких команда цього кварталу не фінансує." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Strengthen the wording to 'Be extremely conservative; if you are not certain an issue matters, do not report it at all.'", uk: "Посилити формулювання до «Будь гранично обережним; якщо не впевнений, що проблема важлива, взагалі про неї не повідомляй»." },
          why: { en: "Vaguer caution does not define what is worth reporting, so it suppresses real issues without reliably removing the noise.", uk: "Розмитіша обережність не визначає, що варто повідомляти, тож пригнічує справжні проблеми, не прибираючи шум надійно." }
        }
      ],
      explanation: {
        en: "General instructions such as 'be conservative' or 'only high-confidence issues' do not improve precision because they do not say what matters. Explicit categorical criteria do: report bugs and security issues, skip style, comment suggestions and local conventions. The sample shows the false positives cluster in exactly those skippable categories, so rewriting the criteria removes the cause at no extra cost per run.",
        uk: "Загальні інструкції на кшталт «будь обережним» чи «лише проблеми з високою впевненістю» не підвищують точність, бо не кажуть, що важливо. Явні категорійні критерії кажуть: повідомляти про баги й проблеми безпеки, пропускати стиль, пропозиції коментарів і локальні конвенції. Вибірка показує, що хибні спрацювання зосереджені саме в тих категоріях, які слід пропускати, тож переписування критеріїв усуває причину без додаткових витрат на запуск."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-08",
      domain: "D4",
      ts: "4.1",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "The review reports five categories. Last month's dismissal rates: security 9%, correctness 14%, performance 22%, test gaps 25%, comment accuracy 74%. Developers now resolve bot threads in bulk without reading them, and last week two valid SQL-injection findings were closed that way. Rewriting and validating the comment-accuracy criteria will take about three weeks, and nobody has time to triage findings by hand. What is the best way to recover in the meantime?",
        uk: "Рев'ю повідомляє знахідки п'яти категорій. Частка відхилених минулого місяця: безпека 9%, коректність 14%, продуктивність 22%, прогалини в тестах 25%, точність коментарів 74%. Тепер розробники масово закривають треди бота, не читаючи їх, і минулого тижня так закрили дві слушні знахідки про SQL-ін'єкції. Переписування й валідація критеріїв для точності коментарів займуть близько трьох тижнів, а сортувати знахідки вручну ніхто не має часу. Як найкраще відновитися на цей час?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Stop reporting the comment-accuracy category for now, keep the other four, and re-enable it once its rewritten criteria pass validation.", uk: "Тимчасово припинити повідомляти категорію точності коментарів, лишити інші чотири й увімкнути її знову, коли переписані критерії пройдуть валідацію." },
          why: { en: "Removing the one high false-positive category quickly restores trust in the accurate categories while its criteria are fixed.", uk: "Вимкнення однієї категорії з високою часткою хибних спрацювань швидко відновлює довіру до точних категорій, поки її критерії виправляють." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Pause the whole review for three weeks and relaunch it only after every one of the five categories has been revalidated on past pull requests.", uk: "Призупинити все рев'ю на три тижні й перезапустити його лише після того, як кожну з п'яти категорій повторно перевірять на минулих pull request." },
          why: { en: "Pausing everything also removes the security and correctness findings that developers accept at high rates.", uk: "Пауза всього рев'ю прибирає й знахідки про безпеку та коректність, які розробники здебільшого приймають." }
        },
        {
          key: false, code: "H", near: true,
          text: { en: "Keep all five categories, but have an engineer check each finding before it is posted and discard the false positives.", uk: "Лишити всі п'ять категорій, але доручити інженерові перевіряти кожну знахідку перед публікацією й відкидати хибні спрацювання." },
          why: { en: "Manual triage would filter the noise, but the stem says no one has time to do it.", uk: "Ручне сортування відфільтрувало б шум, але в умові сказано, що на це ні в кого немає часу." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Keep all five categories and have Claude rate its confidence in each comment-accuracy finding, posting only those rated 0.9 or higher.", uk: "Лишити всі п'ять категорій і просити Claude оцінювати впевненість у кожній знахідці щодо точності коментарів, публікуючи лише ті, що мають 0,9 або більше." },
          why: { en: "Self-rated confidence is poorly calibrated, so noisy comment-accuracy findings would still get through.", uk: "Самооцінка впевненості погано відкалібрована, тож шумні знахідки щодо точності коментарів і далі проходитимуть." }
        }
      ],
      explanation: {
        en: "One noisy category can drag down trust in every category, as the bulk-closed SQL-injection findings show. Temporarily disabling the high false-positive category stops the noise at once while keeping the security and correctness findings that developers accept. The category returns after its criteria are rewritten and validated, so the fix addresses both the immediate loss of trust and its cause.",
        uk: "Одна шумна категорія може підірвати довіру до всіх, як показують масово закриті знахідки про SQL-ін'єкції. Тимчасове вимкнення категорії з високою часткою хибних спрацювань одразу зупиняє шум і зберігає знахідки про безпеку й коректність, які розробники приймають. Категорія повертається після того, як її критерії перепишуть і перевірять, тож рішення розв'язує і нагальну втрату довіри, і її причину."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-09",
      domain: "D4",
      ts: "4.2",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "The review already returns findings through --json-schema with location, issue, severity and suggested_fix fields, and every run parses. Yet in 120 sampled findings, 38% give location as a description like 'in the retry logic' instead of path:line, many fixes say only 'consider refactoring', and the same unchecked-null pattern is rated high in one pull request and low in another. The prompt already defines each field in detail. What should you do first?",
        uk: "Рев'ю вже повертає знахідки через --json-schema з полями location, issue, severity і suggested_fix, і кожен запуск успішно розбирається. Проте у вибірці зі 120 знахідок 38% подають location описом на кшталт «у логіці повторів» замість path:line, багато виправлень кажуть лише «варто відрефакторити», а той самий патерн неперевіреного null в одному pull request оцінено як high, а в іншому як low. Промпт уже детально визначає кожне поле. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Add three or four complete example findings with exact path:line locations, concrete fixes and reasoned severities, including one acceptable pattern left unflagged.", uk: "Додати три-чотири повні приклади знахідок із точними path:line, конкретними виправленнями й обґрунтованою серйозністю, зокрема один прийнятний патерн, який не позначено." },
          why: { en: "Few-shot examples show the expected format and judgement directly, which is the most effective fix when detailed instructions alone give inconsistent output.", uk: "Few-shot приклади прямо показують очікуваний формат і судження, і це найефективніше, коли самі детальні інструкції дають непослідовний вивід." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Expand the field definitions with more rules, a list of banned vague phrases and a longer explanation of each severity level.", uk: "Розширити визначення полів додатковими правилами, списком заборонених розмитих фраз і довшим поясненням кожного рівня серйозності." },
          why: { en: "More prose repeats the approach that already produces inconsistent results, since the field definitions are already detailed.", uk: "Більше прози повторює підхід, який уже дає непослідовні результати, адже визначення полів і так детальні." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Add a second Claude pass that rewrites every finding into the house format, fills in missing line numbers and reassigns severity before anything is posted.", uk: "Додати другий прохід Claude, який переписує кожну знахідку у внутрішній формат, доповнює відсутні номери рядків і переоцінює серйозність перед публікацією." },
          why: { en: "A rewrite pass adds cost and latency before the lighter prompt-level fix has been tried.", uk: "Прохід переписування додає витрат і затримки ще до того, як випробувано легше рішення на рівні промпту." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Split location in the schema into required file and integer line fields, so every finding must carry a line number.", uk: "Розділити location у схемі на обов'язкові поля file і цілочисельне line, щоб кожна знахідка мусила мати номер рядка." },
          why: { en: "The schema change fixes the location format only, leaves vague fixes and unstable severities untouched, and may push Claude to invent line numbers.", uk: "Зміна схеми виправляє лише формат location, не чіпає розмитих виправлень і нестабільної серйозності й може підштовхнути Claude вигадувати номери рядків." }
        }
      ],
      explanation: {
        en: "A schema guarantees structure, not consistent content. When detailed written definitions still give varied locations, generic fixes and unstable severities, a few targeted examples are the most effective next step: they show what a precise location, a concrete fix and a calibrated severity look like, and an unflagged acceptable pattern shows where the line is. This is a prompt-level change, so it comes before extra passes.",
        uk: "Схема гарантує структуру, а не послідовний зміст. Коли детальні письмові визначення все одно дають різнорідні location, загальні виправлення й нестабільну серйозність, кілька цільових прикладів є найефективнішим наступним кроком: вони показують, як виглядають точне розташування, конкретне виправлення й відкалібрована серйозність, а непозначений прийнятний патерн показує, де проходить межа. Це зміна на рівні промпту, тож вона йде раніше за додаткові проходи."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"]
    },
    {
      id: "S5-10",
      domain: "D4",
      ts: "4.4",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "Before posting, a validator checks each structured finding against the pull request. In the last 500 runs, 11% contained at least one finding whose line lies outside the diff hunks, so the code host rejected that inline comment. The current recovery re-runs the identical review command up to three times; 58% of those runs still fail after the third attempt, and each retry re-reviews the whole pull request. What is the best recovery design?",
        uk: "Перед публікацією валідатор звіряє кожну структуровану знахідку з pull request. З останніх 500 запусків 11% містили щонайменше одну знахідку, чий рядок лежить поза hunk-ами diff, тож хостинг коду відхилив цей inline-коментар. Поточне відновлення перезапускає ту саму команду рев'ю до трьох разів; 58% таких запусків і після третьої спроби завершуються збоєм, а кожна повторна спроба заново переглядає весь pull request. Яка схема відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Send one follow-up request with the diff, the rejected findings and the validator's exact errors, asking Claude to correct only those findings.", uk: "Надіслати один уточнювальний запит із diff, відхиленими знахідками й точними помилками валідатора і попросити Claude виправити лише ці знахідки." },
          why: { en: "Specific errors beside the failed output and the source, such as each bad line and the valid hunk ranges, tell Claude exactly what to fix, and limiting the request to rejected findings avoids a full re-review.", uk: "Конкретні помилки поруч із невдалим виводом і вихідними даними, наприклад кожен хибний рядок і допустимі діапазони hunk-ів, точно кажуть Claude, що виправити, а обмеження запиту відхиленими знахідками уникає повного повторного рев'ю." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Raise the limit to six identical retries and run the extra retries on a larger model, which is less likely to repeat the same line-number error.", uk: "Підняти ліміт до шести однакових повторних спроб і запускати додаткові спроби на більшій моделі, яка рідше повторює ту саму помилку з номером рядка." },
          why: { en: "Identical retries give the model no new information, so more of them mostly repeat both the cost and the failure.", uk: "Однакові повторні спроби не дають моделі нової інформації, тож нові спроби здебільшого повторюють і витрати, і збій." }
        },
        {
          key: false, code: "SC", near: false,
          text: { en: "Drop the findings that fail validation, post the rest, and log the number of dropped findings in the CI output.", uk: "Відкидати знахідки, що не пройшли валідацію, публікувати решту і записувати кількість відкинутих знахідок у вивід CI." },
          why: { en: "Silently dropping findings can discard real bugs whose only defect is a wrong line number.", uk: "Тихе відкидання може викинути справжні баги, чия єдина вада полягає в неправильному номері рядка." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Retry once with a note appended to the original prompt saying that some line numbers were invalid and must be fixed.", uk: "Повторити спробу один раз, дописавши до початкового промпту примітку, що деякі номери рядків були неправильні й їх треба виправити." },
          why: { en: "A generic note says something is wrong but not which findings or which ranges are valid, and it still re-reviews the whole pull request.", uk: "Загальна примітка каже, що щось не так, але не каже, які знахідки й які діапазони допустимі, і все одно заново переглядає весь pull request." }
        }
      ],
      explanation: {
        en: "Retries fix format and structural errors when the model is told precisely what failed. A good correction request includes the original input (the diff), the failed output (the rejected findings) and the specific validation errors (which lines fall outside which hunks). Identical retries add no information, and silent dropping hides real issues. The needed information is in the diff itself, so a targeted retry with error feedback is likely to succeed.",
        uk: "Повторні спроби виправляють помилки формату й структури, коли моделі точно кажуть, що не так. Добрий запит на виправлення містить вихідні дані (diff), невдалий вивід (відхилені знахідки) і конкретні помилки валідації (які рядки лежать поза якими hunk-ами). Однакові повтори не додають інформації, а тихе відкидання ховає справжні проблеми. Потрібна інформація є в самому diff, тож цільова повторна спроба зі зворотним зв'язком про помилки найімовірніше вдасться."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"]
    },
    {
      id: "S5-11",
      domain: "D4",
      ts: "4.5",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The weekly audit calls the Messages API directly: about 2,400 requests, each holding one file's source and the audit rubric, with no tools. Run synchronously, it takes 6 hours on Saturday; its report is read at Monday's 09:00 planning. A teammate proposes submitting the requests to the Message Batches API on Friday at 18:00, each with a custom_id mapped to its file through a manifest, and resubmitting only failed requests by custom_id. What is the best assessment of the proposal?",
        uk: "Щотижневий аудит викликає Messages API напряму: близько 2400 запитів, кожен із кодом одного файлу й рубрикою аудиту, без інструментів. Синхронно він виконується 6 годин у суботу; його звіт читають на плануванні в понеділок о 09:00. Колега пропонує надсилати запити в Message Batches API у п'ятницю о 18:00, кожен із custom_id, прив'язаним до файлу через маніфест, і повторно надсилати лише невдалі запити за custom_id. Як найкраще оцінити цю пропозицію?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "It is sound: the audit tolerates delay, the deadline leaves room for the 24-hour window, and custom_id ties each result to its file.", uk: "Вона слушна: аудит терпить затримку, до дедлайну вистачає місця для 24-годинного вікна, а custom_id пов'язує кожен результат із його файлом." },
          why: { en: "Batch processing suits latency-tolerant work with no mid-request tool calls, and Friday 18:00 to Monday 09:00 leaves room for the 24-hour window plus a resubmission of failures.", uk: "Пакетна обробка пасує до роботи, що терпить затримку й не має викликів інструментів посеред запиту, а проміжок від п'ятниці 18:00 до понеділка 09:00 вміщує 24-годинне вікно й повторне надсилання невдалих запитів." }
        },
        {
          key: false, code: "TM", near: true,
          text: { en: "It is unsound: the Batches API offers no latency guarantee, so a report with a fixed Monday deadline should stay synchronous.", uk: "Вона хибна: Batches API не гарантує затримки, тож звіт із фіксованим дедлайном у понеділок має лишатися синхронним." },
          why: { en: "No SLA matters for blocking work, but here the deadline is more than 60 hours away, longer than the 24-hour maximum plus a resubmission.", uk: "Відсутність SLA важлива для блокувальної роботи, але тут до дедлайну понад 60 годин, що більше за 24-годинний максимум плюс повторне надсилання." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "It is unsound: batch results come back in arbitrary order, so the findings cannot be reliably matched to their files.", uk: "Вона хибна: результати пакета повертаються в довільному порядку, тож знахідки не вдасться надійно зіставити з їхніми файлами." },
          why: { en: "Results can arrive in any order, but each carries its custom_id, which is exactly what correlates it with its request.", uk: "Результати справді можуть надходити в будь-якому порядку, але кожен несе свій custom_id, який і зіставляє його з запитом." }
        },
        {
          key: false, code: "BU", near: false,
          text: { en: "It is sound, and the blocking pre-merge review should move into the same Friday batches as well, so every automated run gets the 50% discount.", uk: "Вона слушна, і блокувальне рев'ю перед злиттям теж варто перенести в ті самі п'ятничні пакети, щоб кожен автоматичний запуск отримав знижку 50%." },
          why: { en: "The pre-merge review blocks developers until it reports, so a job that can take up to 24 hours must not gate merging.", uk: "Рев'ю перед злиттям блокує розробників, доки не відзвітує, тож робота, що може тривати до 24 годин, не повинна блокувати злиття." }
        }
      ],
      explanation: {
        en: "The Message Batches API costs 50% less but processes within up to 24 hours with no latency SLA, so it fits non-blocking, latency-tolerant jobs such as a weekly audit and not blocking pre-merge checks. Each request here is self-contained, with no tools to execute mid-request, which batches cannot do. A custom_id per request correlates results with files, and resubmitting only failed IDs handles errors.",
        uk: "Message Batches API коштує на 50% менше, але обробляє запити протягом до 24 годин без SLA щодо затримки, тож пасує до неблокувальних завдань, що терплять затримку, як-от щотижневий аудит, і не пасує до блокувальних перевірок перед злиттям. Кожен запит тут самодостатній, без інструментів, які треба виконувати посеред запиту, чого пакети не вміють. custom_id для кожного запиту зіставляє результати з файлами, а повторне надсилання лише невдалих ID обробляє помилки."
      },
      drift: {
        en: "Current docs: custom_id allows only letters, digits, underscores and hyphens, up to 64 characters, so a raw file path cannot be used directly and a manifest that maps IDs to paths is needed. Most batches finish in under an hour, but plan for the 24-hour bound.",
        uk: "Поточна документація: custom_id допускає лише літери, цифри, підкреслення й дефіси, до 64 символів, тож сирий шлях до файлу напряму не підійде і потрібен маніфест, що зіставляє ID зі шляхами. Більшість пакетів завершується менш ніж за годину, але планувати треба на межу в 24 години."
      },
      refs: ["https://platform.claude.com/docs/en/build-with-claude/batch-processing"]
    },
    {
      id: "S5-12",
      domain: "D4",
      ts: "4.6",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "A pipeline step fixes failing tests with claude -p, saves the session ID, then runs claude -p --resume with that ID and 'Review the changes you just made against our review criteria.' Over six weeks, 0 of 31 such reviews raised an issue, yet humans later found 9 regressions in those pull requests. Run as a fresh, separate job with the same criteria, the standard review flagged 7 of the 9. What is the most likely root cause?",
        uk: "Крок конвеєра виправляє тести, що падають, через claude -p, зберігає ID сесії, а потім запускає claude -p --resume з цим ID та інструкцією «Переглянь щойно внесені зміни за нашими критеріями рев'ю». За шість тижнів жодне з 31 таких рев'ю не знайшло проблем, проте згодом люди знайшли в цих pull request 9 регресій. Стандартне рев'ю з тими самими критеріями, запущене як нове окреме завдання, позначило 7 із 9. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The review runs in the session that wrote the fix, so it carries the generator's reasoning and is unlikely to question its own decisions.", uk: "Рев'ю виконується в тій самій сесії, що написала виправлення, тож несе міркування генератора й навряд чи поставить під сумнів власні рішення." },
          why: { en: "Self-review in the same context carries the reasoning that produced the code, while an independent instance without that context catches the issues, as the 7 of 9 shows.", uk: "Самоперевірка в тому самому контексті несе міркування, з яких з'явився код, а незалежний екземпляр без цього контексту знаходить проблеми, як показують 7 з 9." }
        },
        {
          key: false, code: "MA", near: true,
          text: { en: "The review criteria are too vague for generated code, so the resumed review has no concrete standard to measure the fix against.", uk: "Критерії рев'ю надто розмиті для згенерованого коду, тож відновлене рев'ю не має конкретного стандарту, з яким порівняти виправлення." },
          why: { en: "The same criteria found 7 of the 9 regressions in a fresh job, so the criteria are not what failed.", uk: "Ті самі критерії знайшли 7 з 9 регресій в окремому новому завданні, тож підвели не критерії." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Resuming restores the files as they were when the session was saved, so the reviewer reads the code from before the fix.", uk: "Відновлення сесії повертає файли до стану на момент її збереження, тож рецензент читає код, яким він був до виправлення." },
          why: { en: "A session persists the conversation, not the filesystem, so the resumed review reads the current files that contain the fix.", uk: "Сесія зберігає розмову, а не файлову систему, тож відновлене рев'ю читає поточні файли, де вже є виправлення." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "The fix consumed most of the context window, so the review needs a model with a larger context window to see the whole change at once.", uk: "Виправлення використало більшу частину контекстного вікна, тож рев'ю потребує моделі з більшим контекстним вікном, щоб побачити всю зміну одразу." },
          why: { en: "Context size does not explain why the same criteria worked in a fresh instance; the difference is the inherited reasoning, not capacity.", uk: "Розмір контексту не пояснює, чому ті самі критерії спрацювали в новому екземплярі; різниця в успадкованих міркуваннях, а не в місткості." }
        }
      ],
      explanation: {
        en: "A model that generated code keeps its reasoning in context and tends to confirm its own decisions. An independent review instance without that context catches subtle issues more reliably than self-review instructions or extra thinking. The evidence isolates the variable: same criteria, different session, very different results. Run the review as a separate claude -p invocation that receives only the diff and the project context, not as a resume of the generator's session.",
        uk: "Модель, яка згенерувала код, тримає свої міркування в контексті й схильна підтверджувати власні рішення. Незалежний екземпляр рев'ю без цього контексту надійніше ловить тонкі проблеми, ніж інструкції самоперевірки чи довше обмірковування. Докази ізолюють змінну: ті самі критерії, інша сесія, зовсім інший результат. Рев'ю слід запускати окремим викликом claude -p, який отримує лише diff і контекст проєкту, а не через --resume сесії генератора."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/best-practices", "https://code.claude.com/docs/en/agent-sdk/sessions"]
    },
    {
      id: "S5-13",
      domain: "D1",
      ts: "1.6",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Last month the review job switched to prompt-chained per-file passes because one pass over large pull requests gave uneven depth, and local findings improved. Then a pull request changed quote.ts to return integer cents. All seven per-file passes judged their files consistent, yet invoice-export.ts, in the same pull request, still divides the amount by 100 a second time. Two similar cross-file bugs have reached staging since. What is the most effective change?",
        uk: "Минулого місяця завдання рев'ю перевели на ланцюжок промптів з окремим проходом для кожного файлу, бо один прохід по великих pull request давав нерівномірну глибину, і локальні знахідки покращилися. Потім pull request змінив quote.ts, щоб той повертав цілі центи. Усі сім пофайлових проходів визнали свої файли узгодженими, але invoice-export.ts з того самого pull request і далі вдруге ділить суму на 100. Відтоді ще два схожі міжфайлові баги дійшли до staging. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Keep the per-file passes and add an integration pass that receives each file's changed interfaces and data shapes and checks data flow across files.", uk: "Лишити пофайлові проходи й додати інтеграційний прохід, який отримує змінені інтерфейси й форми даних кожного файлу та перевіряє потік даних між файлами." },
          why: { en: "Local passes keep their depth, and a separate pass dedicated to cross-file data flow catches mismatches that no single-file view can see.", uk: "Локальні проходи зберігають свою глибину, а окремий прохід для міжфайлового потоку даних ловить розбіжності, яких не видно з жодного окремого файлу." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Return to a single pass over the whole pull request on a model with a larger context window, so that every changed file is in view at once.", uk: "Повернутися до одного проходу по всьому pull request на моделі з більшим контекстним вікном, щоб усі змінені файли були в полі зору одночасно." },
          why: { en: "A larger context window does not fix attention dilution, which is why the single pass was abandoned.", uk: "Більше контекстне вікно не лікує розпорошення уваги, через яке від одного проходу й відмовилися." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Give every per-file pass the full contents of all changed files, so each pass can check how its file interacts with the others.", uk: "Давати кожному пофайловому проходу повний вміст усіх змінених файлів, щоб кожен прохід міг перевірити, як його файл взаємодіє з іншими." },
          why: { en: "Each pass would again read every file, bringing back the uneven depth the split was introduced to fix and multiplying the input per run.", uk: "Кожен прохід знову читав би всі файли, повертаючи нерівномірну глибину, яку мав виправити поділ, і множачи вхідні дані на кожен запуск." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Require authors to list every cross-file contract change in the pull request description, so the per-file passes can check each one.", uk: "Вимагати від авторів перелічувати в описі pull request кожну зміну міжфайлового контракту, щоб пофайлові проходи могли її перевірити." },
          why: { en: "It shifts detection to authors, who are the people least likely to notice the contract change they missed.", uk: "Це перекладає виявлення на авторів, які найменше схильні помітити зміну контракту, яку самі пропустили." }
        }
      ],
      explanation: {
        en: "Prompt chaining suits predictable multi-aspect reviews: review every file separately for problems inside it, then add one more pass that looks only at how the files interact. The team has the first half; the bugs that escape are exactly the cross-file data-flow issues no per-file pass can see. Adding an integration pass fed with each file's interface changes completes the chain without reintroducing attention dilution.",
        uk: "Ланцюжки промптів пасують до передбачуваних багатоаспектних рев'ю: спершу кожен файл окремо на локальні проблеми, потім окремий інтеграційний прохід на міжфайлову поведінку. Перша половина в команди вже є; баги, що проскакують, є саме тими проблемами міжфайлового потоку даних, яких не бачить жоден пофайловий прохід. Інтеграційний прохід, якому передають зміни інтерфейсів кожного файлу, завершує ланцюжок і не повертає розпорошення уваги."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-14",
      domain: "D1",
      ts: "1.6",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The nightly job must now raise branch coverage of the legacy billing/ package from 41% to 70%. It runs a fixed chain: list files alphabetically, write tests file by file, run the suite, report. After five nights coverage is 44%: most new tests cover simple getters in billing/models/, and on night two a shared clock singleton made 40 of its tests flaky, yet the job kept going file by file. Given that the job must adapt its plan to what it discovers, which approach fits?",
        uk: "Тепер нічне завдання має підняти покриття гілок у застарілому пакеті billing/ з 41% до 70%. Воно виконує фіксований ланцюжок: перелічити файли за абеткою, писати тести файл за файлом, запустити набір тестів, звітувати. Після п'яти ночей покриття становить 44%: більшість нових тестів перевіряють прості гетери в billing/models/, а на другу ніч спільний синглтон годинника зробив 40 його тестів нестабільними, проте завдання й далі йшло файл за файлом. Який підхід доречний, якщо завдання мусить коригувати план відповідно до того, що виявляє?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Decompose dynamically: map the package's structure and coverage gaps, rank high-impact untested paths, and revise the plan as dependencies like the clock appear.", uk: "Декомпонувати динамічно: скласти карту структури пакета й прогалин у покритті, ранжувати важливі непокриті шляхи й переглядати план, коли з'являються залежності на зразок годинника." },
          why: { en: "Open-ended tasks need a plan built from what the first steps reveal and revised as new dependencies surface, which a fixed sequence cannot do.", uk: "Відкриті завдання потребують плану, складеного з того, що показали перші кроки, і переглянутого, коли спливають нові залежності, а фіксована послідовність так не вміє." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Keep the fixed chain but order the files by the amount of uncovered code instead of alphabetically, so larger gaps are handled first.", uk: "Лишити фіксований ланцюжок, але впорядкувати файли за обсягом непокритого коду замість абетки, щоб більші прогалини оброблялися першими." },
          why: { en: "Better ordering helps prioritisation, but the chain still cannot react to discoveries like the clock, which the stated constraint requires.", uk: "Кращий порядок допомагає з пріоритетами, але ланцюжок усе одно не реагує на відкриття на зразок годинника, чого вимагає вказане обмеження." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Run one subagent per file in parallel, so every file in the package gets tests within a single night.", uk: "Запускати паралельно по одному субагенту на кожен файл, щоб усі файли пакета отримали тести за одну ніч." },
          why: { en: "More parallel agents spread effort over every file, trivial getters included, and still never adapt to shared dependencies.", uk: "Більше паралельних агентів розпорошують зусилля на всі файли, зокрема на тривіальні гетери, і так само не пристосовуються до спільних залежностей." }
        },
        {
          key: false, code: "WM", near: false,
          text: { en: "Reuse the review pattern: run one pass per file to write tests, then a separate cross-file integration pass that adds tests for the interactions between files.", uk: "Перейняти патерн рев'ю: окремий прохід для кожного файлу, що пише тести, а потім окремий міжфайловий інтеграційний прохід, що додає тести на взаємодію файлів." },
          why: { en: "Prompt chaining fits predictable reviews; it still follows a fixed sequence and does not reprioritise when the job learns something new.", uk: "Ланцюжок промптів пасує до передбачуваних рев'ю; він так само йде фіксованою послідовністю й не змінює пріоритетів, коли завдання дізнається щось нове." }
        }
      ],
      explanation: {
        en: "Fixed prompt chains suit predictable multi-aspect reviews; open-ended goals such as raising coverage of a legacy package need dynamic decomposition. The job should first map the structure and gaps, focus on high-impact paths, and adapt its plan as it discovers dependencies such as the shared clock. The evidence shows the fixed chain spending effort on getters and failing to react to a discovered dependency, which is what adaptive planning fixes.",
        uk: "Фіксовані ланцюжки промптів пасують до передбачуваних багатоаспектних рев'ю; відкриті цілі на кшталт підняття покриття застарілого пакета потребують динамічної декомпозиції. Завдання має спершу скласти карту структури й прогалин, зосередитися на важливих шляхах і пристосовувати план, коли виявляє залежності на зразок спільного годинника. Докази показують, що фіксований ланцюжок витрачає зусилля на гетери й не реагує на виявлену залежність, а саме це виправляє адаптивне планування."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-15",
      domain: "D5",
      ts: "5.5",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "The platform team proposes dropping the mandatory human approval for pull requests on which the review reports no high-severity findings, citing 96% precision across 1,200 findings last quarter. Of those findings, 1,050 came from the web front end and only 38 from the payments service, and nobody has measured how many real issues the review missed. What should you do first?",
        uk: "Платформна команда пропонує скасувати обов'язкове схвалення людиною для pull request, у яких рев'ю не повідомляє про знахідки високої серйозності, посилаючись на 96% точності на 1200 знахідках за минулий квартал. З цих знахідок 1050 стосувалися веб-фронтенду і лише 38 сервісу платежів, а скільки справжніх проблем рев'ю пропустило, ніхто не вимірював. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Measure precision and missed issues separately per service and finding category, with a stratified sample that over-represents low-volume areas such as payments.", uk: "Виміряти точність і пропущені проблеми окремо для кожного сервісу й категорії знахідок на стратифікованій вибірці, у якій надмірно представлені малі за обсягом зони на зразок платежів." },
          why: { en: "Segment-level and stratified measurement shows whether the review works where errors cost most, before any human check is removed.", uk: "Вимірювання за сегментами й стратифікована вибірка показують, чи рев'ю працює там, де помилки найдорожчі, ще до того, як прибрати перевірку людиною." }
        },
        {
          key: false, code: "AG", near: false,
          text: { en: "Approve the change, because 96% precision across 1,200 findings is well above the 90% bar the team set for automation.", uk: "Схвалити зміну, адже 96% точності на 1200 знахідках значно перевищують поріг 90%, який команда встановила для автоматизації." },
          why: { en: "The aggregate is dominated by front-end findings and says nothing about payments or about the issues the review missed.", uk: "Агрегат складається переважно зі знахідок фронтенду й нічого не каже ні про платежі, ні про пропущені проблеми." }
        },
        {
          key: false, code: "TM", near: true,
          text: { en: "Approve the change and start stratified sampling of the auto-approved pull requests afterwards to catch any problems that appear.", uk: "Схвалити зміну, а стратифіковану вибірку автоматично схвалених pull request запустити згодом, щоб ловити проблеми, які з'являться." },
          why: { en: "Stratified sampling is the right tool, but measuring only after human approval is removed exposes payments to unmeasured risk first.", uk: "Стратифікована вибірка є правильним інструментом, але вимірювання лише після скасування схвалення людиною спершу виставляє платежі під невиміряний ризик." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Have the review attach a self-reported confidence score to each pull request and skip human approval only when that confidence is 0.9 or higher.", uk: "Нехай рев'ю додає до кожного pull request самооцінку впевненості, а схвалення людиною пропускається лише тоді, коли ця впевненість становить 0,9 або більше." },
          why: { en: "Model self-reported confidence is not calibrated, so it is no basis for skipping human review.", uk: "Самооцінка впевненості моделі не відкалібрована, тож не може бути підставою пропускати перевірку людиною." }
        }
      ],
      explanation: {
        en: "An aggregate metric can hide a failing segment. Here 96% precision is dominated by front-end findings, payments has only 38 findings, and missed issues were never measured, so the review's real performance where errors cost most is unknown. Before reducing human review, measure accuracy by service and category with stratified sampling, including missed issues, and automate only the segments that prove reliable.",
        uk: "Агрегована метрика може ховати сегмент, що провалюється. Тут 96% точності складаються переважно зі знахідок фронтенду, на платежі припадає лише 38 знахідок, а пропущені проблеми ніхто не вимірював, тож справжня якість рев'ю там, де помилки найдорожчі, невідома. Перш ніж зменшувати перевірку людиною, виміряйте точність за сервісами й категоріями на стратифікованій вибірці, враховуючи пропущені проблеми, і автоматизуйте лише ті сегменти, які довели свою надійність."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-16",
      domain: "D1",
      ts: "1.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "A teammate wrote a flaky-test triage script on the Messages API with two tools, run_test and read_file. After each tool call, the script sends a new request that holds only the original task with the latest tool output pasted below it. In 50 logged runs, Claude requested an identical read_file or run_test call 4 to 11 times in a row, and 18 runs hit the 25-iteration cap. The loop continues on tool_use and stops on end_turn correctly. What is the most likely root cause?",
        uk: "Колега написав скрипт для розбору нестабільних тестів на Messages API з двома інструментами, run_test і read_file. Після кожного виклику інструмента скрипт надсилає новий запит, у якому є лише початкове завдання з доданим нижче останнім виводом інструмента. У 50 записаних запусках Claude запитував той самий виклик read_file або run_test від 4 до 11 разів поспіль, а 18 запусків досягли ліміту в 25 ітерацій. Цикл правильно продовжується на tool_use і зупиняється на end_turn. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The script drops the assistant turns and earlier tool results, so each request lacks the history Claude needs to see what it already ran and learned.", uk: "Скрипт відкидає ходи асистента й попередні результати інструментів, тож кожному запиту бракує історії, з якої Claude бачив би, що він уже запускав і дізнався." },
          why: { en: "Claude decides its next action from the conversation history; without earlier calls and results in it, the same call looks new every time.", uk: "Claude обирає наступну дію на основі історії розмови; без попередніх викликів і результатів у ній той самий виклик щоразу виглядає новим." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "The 25-iteration cap is too low for triaging flaky tests, so each investigation is cut off before Claude has gathered enough runs to reach a conclusion.", uk: "Ліміт у 25 ітерацій замалий для розбору нестабільних тестів, тож кожне розслідування обривається, перш ніж Claude збере достатньо запусків, щоб дійти висновку." },
          why: { en: "The runs hit the cap because Claude repeats the same calls; a higher cap would only let the repetition run longer.", uk: "Запуски впираються в ліміт, бо Claude повторює ті самі виклики; вищий ліміт лише дав би повторам тривати довше." }
        },
        {
          key: false, code: "MA", near: true,
          text: { en: "The run_test tool returns different outcomes for a flaky test, so Claude correctly re-runs it several times to gather enough evidence.", uk: "Інструмент run_test повертає різні результати для нестабільного тесту, тож Claude слушно перезапускає його кілька разів, щоб зібрати достатньо доказів." },
          why: { en: "Re-running a flaky test can be sensible, but Claude also repeats read_file on the same file, whose output never changes.", uk: "Перезапуск нестабільного тесту може мати сенс, але Claude повторює й read_file для того самого файлу, чий вивід ніколи не змінюється." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "The system prompt never tells Claude to stop after the first failing assertion, so it keeps collecting evidence that it does not need.", uk: "Системний промпт ніде не каже Claude зупинитися після першої хибної перевірки, тож він і далі збирає докази, які йому не потрібні." },
          why: { en: "Identical repeated calls point to missing memory of earlier calls, not to a missing stopping rule in the prompt.", uk: "Однакові повторні виклики вказують на те, що Claude не пам'ятає попередніх викликів, а не на відсутнє в промпті правило зупинки." }
        }
      ],
      explanation: {
        en: "In an agentic loop, each tool result is added to the conversation together with the assistant turn that requested it, and the whole history goes out with the next request. This script keeps only the latest output, so Claude cannot see which calls it already made or what they returned, and it makes them again; the cap hits follow from that. Sending the full message history, with its tool_use and tool_result blocks, removes the cause.",
        uk: "В агентному циклі кожен результат інструмента додається до розмови разом із ходом асистента, який його запитав, і вся історія йде з наступним запитом. Цей скрипт лишає тільки останній вивід, тож Claude не бачить, які виклики вже зробив і що вони повернули, і робить їх знову; звідси й упирання в ліміт. Надсилання повної історії повідомлень із блоками tool_use і tool_result усуває причину."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-17",
      domain: "D1",
      ts: "1.2",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The nightly job now runs as an Agent SDK coordinator: it sends each changed module to a test-writing subagent, then a report subagent compiles the results. On three nights the report said every changed module was covered, yet 4 of 17 modules got no new tests because their subagents stopped early on import errors. Re-running all subagents would double the $3 nightly cost, which the platform team will not approve. Given this constraint, how should the coordinator handle coverage?",
        uk: "Нічне завдання тепер працює як координатор на Agent SDK: він передає кожен змінений модуль субагентові, що пише тести, а потім субагент звіту збирає результати. Три ночі звіт стверджував, що всі змінені модулі покрито, хоча 4 із 17 модулів не отримали нових тестів, бо їхні субагенти рано зупинилися на помилках імпорту. Повторний запуск усіх субагентів подвоїв би нічну вартість у $3, а цього платформна команда не схвалить. Як координаторові обробляти покриття з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have the coordinator check the compiled report against the list of changed modules, re-delegate only the uncovered modules with targeted prompts, then recompile the report.", uk: "Доручити координаторові звіряти зібраний звіт зі списком змінених модулів, повторно делегувати лише непокриті модулі з цільовими промптами, а потім перезібрати звіт." },
          why: { en: "The coordinator evaluates the output for gaps and re-delegates only what is missing, so coverage becomes complete for a fraction of a full re-run.", uk: "Координатор перевіряє результат на прогалини й повторно делегує лише відсутнє, тож покриття стає повним за частку вартості повного перезапуску." }
        },
        {
          key: false, code: "XT", near: true,
          text: { en: "Re-run the whole pipeline, every subagent and the report, whenever any changed module ends the night without new tests.", uk: "Перезапускати весь конвеєр, кожного субагента й звіт, щойно будь-який змінений модуль завершує ніч без нових тестів." },
          why: { en: "It would close the gaps, but redoing 13 finished modules doubles the nightly cost that the platform team refused to fund.", uk: "Це закрило б прогалини, але повторна робота над 13 готовими модулями подвоює нічну вартість, яку платформна команда відмовилася фінансувати." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Have the report subagent list only the modules that received tests, so the report stops claiming coverage that the night did not deliver.", uk: "Доручити субагентові звіту перелічувати лише модулі, що отримали тести, щоб звіт більше не заявляв покриття, якого ніч не дала." },
          why: { en: "An honest report is better, but the four modules still get no tests and nothing flags them for follow-up.", uk: "Чесний звіт кращий, але чотири модулі так і лишаються без тестів, і ніщо не позначає їх для подальшої роботи." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add to each subagent's prompt: 'Never stop early; if an import fails, keep trying until tests for the module are written.'", uk: "Додати до промпту кожного субагента: «Ніколи не зупиняйся рано; якщо імпорт падає, пробуй далі, доки тести для модуля не буде написано»." },
          why: { en: "A prompt cannot guarantee success and may cause runaway retries, while the coordinator still never checks what was covered.", uk: "Промпт не гарантує успіху й може спричинити нескінченні повтори, а координатор так і не перевіряє, що покрито." }
        }
      ],
      explanation: {
        en: "Coordinators should not accept a synthesis at face value. An iterative refinement loop has the coordinator compare the output with what was required, re-delegate targeted work for the gaps, and re-run synthesis until coverage is sufficient. Here the gap is easy to detect against the list of changed modules, and re-delegating only the four uncovered modules keeps cost close to the normal night, which the budget constraint requires.",
        uk: "Координатор не повинен приймати зведений результат на віру. У циклі ітеративного уточнення координатор порівнює результат із тим, що вимагалося, повторно делегує цільову роботу для прогалин і знову запускає зведення, доки покриття не стане достатнім. Тут прогалину легко виявити за списком змінених модулів, а повторне делегування лише чотирьох непокритих модулів тримає вартість близькою до звичайної ночі, чого й вимагає обмеження бюджету."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents", "https://www.anthropic.com/engineering/multi-agent-research-system"]
    },
    {
      id: "S5-18",
      domain: "D1",
      ts: "1.3",
      cognitive: "diagnosis",
      criterion: "most_effective",
      stem: {
        en: "In a multi-agent version of the review, the coordinator gathers per-file findings and passes them to an integration subagent as one block of prose, such as 'the pricing helper now rounds earlier, and the exporter near the top divides again'. Of last week's 140 integration comments, 23 were posted on the wrong file or line, and 9 credited a per-file pass that never made the claim. Reviewers judged the cross-file analysis itself correct. What is the most effective change?",
        uk: "У багатоагентній версії рев'ю координатор збирає пофайлові знахідки й передає їх інтеграційному субагентові одним блоком прози, як-от «допоміжна функція ціноутворення тепер округлює раніше, а експортер угорі ділить ще раз». З минулотижневих 140 інтеграційних коментарів 23 опублікували не на тому файлі чи рядку, а 9 приписали твердження пофайловому проходу, який його не робив. Сам міжфайловий аналіз рецензенти визнали правильним. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Pass the per-file findings as structured records, each with file, line and source pass fields kept separate from the finding text.", uk: "Передавати пофайлові знахідки як структуровані записи, кожен із полями file, line і source pass, відокремленими від тексту знахідки." },
          why: { en: "Separating metadata from content keeps each finding's location and origin intact through the handoff, which prose blurs.", uk: "Відокремлення метаданих від змісту зберігає розташування й походження кожної знахідки під час передавання, а проза їх розмиває." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Give the integration subagent the full diff as well, so it can look up the right file and line for each finding it receives.", uk: "Давати інтеграційному субагентові ще й повний diff, щоб він міг знайти правильний файл і рядок для кожної отриманої знахідки." },
          why: { en: "It may repair some locations at extra token cost, but which pass made each claim stays lost, so misattribution remains.", uk: "Це може виправити частину розташувань ціною додаткових токенів, але те, який прохід зробив кожне твердження, і далі губиться, тож хибне приписування лишається." }
        },
        {
          key: false, code: "FB", near: false,
          text: { en: "Have the posting script attach each comment to the file whose name most closely matches the words in the comment text.", uk: "Нехай скрипт публікації прив'язує кожен коментар до файлу, чия назва найбільше схожа на слова в тексті коментаря." },
          why: { en: "Guessing a location from loose wording invents the missing metadata instead of preserving it, so wrong placements continue.", uk: "Вгадування розташування з приблизних слів вигадує відсутні метадані замість того, щоб їх зберегти, тож хибні розміщення тривають." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Instruct the integration subagent to always state an exact path:line and the source pass whenever a comment mentions code.", uk: "Інструктувати інтеграційного субагента завжди вказувати точний path:line і прохід-джерело, коли коментар згадує код." },
          why: { en: "The subagent cannot state precise metadata that its prose input no longer contains, so it would guess.", uk: "Субагент не може вказати точні метадані, яких його прозовий вхід уже не містить, тож він угадуватиме." }
        }
      ],
      explanation: {
        en: "Subagents receive only what the coordinator passes them, so the format of that context matters. When findings are flattened into prose, file paths, line numbers and the pass that made each claim are lost or blurred, and downstream comments land in the wrong place or cite the wrong source. Structured records with location and source fields kept apart from the content carry attribution intact through the handoff, while the cross-file reasoning, already correct, is unchanged.",
        uk: "Субагенти отримують лише те, що передає координатор, тож формат цього контексту важить. Коли знахідки сплющено в прозу, шляхи файлів, номери рядків і прохід, що зробив кожне твердження, губляться або розмиваються, і подальші коментарі потрапляють не туди чи посилаються не на те джерело. Структуровані записи з полями розташування й джерела, відокремленими від змісту, зберігають атрибуцію під час передавання, а міжфайлові міркування, вже правильні, не змінюються."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-19",
      domain: "D1",
      ts: "1.4",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Besides posting comments, the review job approves clean pull requests through the code host's MCP tool approve_pr, and its prompt says to run the test suite first. Of last month's 2,300 approvals, 14 had no test run in the transcript, and two of those pull requests broke the main branch. The platform team says an untested approval must never be posted. A teammate proposes rewriting the instruction as 'You MUST run the tests before approve_pr. NEVER skip this.' What is the best assessment of the proposal?",
        uk: "Окрім публікації коментарів, завдання рев'ю схвалює чисті pull request через MCP-інструмент хостингу коду approve_pr, а його промпт каже спершу запустити набір тестів. Із 2300 схвалень минулого місяця в 14 транскрипт не містив жодного запуску тестів, і два з цих pull request зламали головну гілку. Платформна команда каже, що схвалення без тестів не має публікуватися ніколи. Колега пропонує переписати інструкцію так: «You MUST run the tests before approve_pr. NEVER skip this.» Яка оцінка цієї пропозиції найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Reject it: wording leaves a non-zero miss rate; add a PreToolUse hook that denies approve_pr until a test run on the head commit has finished.", uk: "Відхилити: формулювання лишає ненульову частку пропусків; додати PreToolUse hook, який відхиляє approve_pr, доки не завершиться запуск тестів на head-коміті." },
          why: { en: "A hook runs in code before every approve_pr call, so the order holds on every run rather than on most of them.", uk: "Hook виконується в коді перед кожним викликом approve_pr, тож порядок дотримується в кожному запуску, а не лише в більшості з них." }
        },
        {
          key: false, code: "TM", near: true,
          text: { en: "Reject it, and add a nightly check that finds approvals posted without a test run and withdraws them before the next working day starts.", uk: "Відхилити й додати нічну перевірку, яка знаходить схвалення, опубліковані без запуску тестів, і відкликає їх до початку наступного робочого дня." },
          why: { en: "It catches every untested approval, but only after the pull request may already have merged and broken the main branch.", uk: "Вона виявляє кожне схвалення без тестів, але лише тоді, коли pull request уже міг бути злитий і зламати головну гілку." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Accept it: capital letters and MUST make the rule stand out, and 14 misses in 2,300 runs suggest the model needs only firmer emphasis to comply.", uk: "Прийняти: великі літери й MUST виділяють правило, а 14 пропусків на 2300 запусків свідчать, що моделі для виконання бракує лише твердішого наголосу." },
          why: { en: "Emphasis may lower the miss rate, but no prompt brings it to zero, and the team requires that an untested approval never be posted.", uk: "Наголос може знизити частку пропусків, але жоден промпт не доведе її до нуля, а команда вимагає, щоб схвалення без тестів не публікувалося ніколи." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Reject it, and take approve_pr away from the job so that a developer approves each pull request by hand after reading the findings.", uk: "Відхилити й забрати approve_pr у завдання, щоб розробник схвалював кожен pull request вручну, прочитавши знахідки." },
          why: { en: "It removes the risk by handing routine work to people, which slows 40 merges a day when a gate on one tool would do.", uk: "Це прибирає ризик, перекладаючи рутинну роботу на людей, що сповільнює 40 злиттів на день, хоча вистачило б шлюзу на одному інструменті." }
        }
      ],
      explanation: {
        en: "When one step must always come before another, as a test run before an approval, prompt wording is the wrong control: Claude follows instructions most of the time, and 14 misses in 2,300 runs show the rate is not zero. A PreToolUse hook on approve_pr that denies the call until a test run is recorded makes the order deterministic and tells Claude why it was blocked. Emphatic wording only lowers the rate, a nightly check acts after the damage, and manual approval gives up the automation.",
        uk: "Коли один крок мусить завжди передувати іншому, як запуск тестів перед схваленням, формулювання промпту є хибним засобом контролю: Claude здебільшого виконує інструкції, а 14 пропусків на 2300 запусків показують, що частка не нульова. PreToolUse hook на approve_pr, який відхиляє виклик, доки не зафіксовано запуск тестів, робить порядок детермінованим і пояснює Claude, чому виклик заблоковано. Наполегливе формулювання лише знижує частку, нічна перевірка діє вже після шкоди, а ручне схвалення відмовляється від автоматизації."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/hooks", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-20",
      domain: "D1",
      ts: "1.6",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The review runs a fixed chain: one pass per changed file, then a cross-file integration pass. Across 900 pull requests it finished in 2 to 4 minutes, and the number of findings per file varied by under 10% between re-runs of the same diff. A teammate proposes replacing the chain with a single agent that plans its own investigation for each pull request, arguing that adaptive plans will find more issues. What is the best assessment of the proposal?",
        uk: "Рев'ю виконує фіксований ланцюжок: прохід для кожного зміненого файлу, а потім міжфайловий інтеграційний прохід. На 900 pull request воно завершувалося за 2–4 хвилини, а кількість знахідок на файл відрізнялася менш ніж на 10% між повторними запусками на тому самому diff. Колега пропонує замінити ланцюжок одним агентом, який для кожного pull request сам планує своє дослідження, бо адаптивні плани нібито знайдуть більше проблем. Як найкраще оцінити цю пропозицію?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Reject it: every review checks the same aspects, so a fixed chain fits, and adaptive planning would add variance and latency to a blocking check.", uk: "Відхилити: кожне рев'ю перевіряє ті самі аспекти, тож фіксований ланцюжок пасує, а адаптивне планування додало б мінливості й затримки блокувальній перевірці." },
          why: { en: "Prompt chaining suits predictable multi-aspect reviews, and the evidence shows the chain is fast and stable with cross-file issues already covered.", uk: "Ланцюжок промптів пасує до передбачуваних багатоаспектних рев'ю, а докази показують, що ланцюжок швидкий і стабільний, і міжфайлові проблеми вже покрито." }
        },
        {
          key: false, code: "WM", near: false,
          text: { en: "Adopt it: adaptive decomposition lets the agent follow leads from file to file, which the per-file passes cannot do, so it will find more bugs.", uk: "Прийняти: адаптивна декомпозиція дає агентові йти за слідами від файлу до файлу, чого пофайлові проходи не вміють, тож він знайде більше багів." },
          why: { en: "Adaptive decomposition fits open-ended investigation; cross-file leads are already handled by the integration pass.", uk: "Адаптивна декомпозиція пасує до відкритих досліджень; міжфайлові сліди вже обробляє інтеграційний прохід." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Adopt it only for pull requests over 30 files, where an adaptive plan can choose which files deserve a deep look, and keep the chain elsewhere.", uk: "Прийняти лише для pull request понад 30 файлів, де адаптивний план може вибрати, які файли варто розглянути глибоко, а деінде лишити ланцюжок." },
          why: { en: "Large pull requests still need the same checks on every file, and skipping files by plan would cut coverage where the check blocks merging.", uk: "Великі pull request так само потребують тих самих перевірок кожного файлу, а пропуск файлів за планом зменшив би покриття там, де перевірка блокує злиття." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Reject it, and also drop the integration pass, since the per-file passes are stable and the integration pass adds most of the latency.", uk: "Відхилити, а заодно прибрати інтеграційний прохід, бо пофайлові проходи стабільні, а інтеграційний прохід додає найбільше затримки." },
          why: { en: "Removing the integration pass would reopen the cross-file blind spot that the chain was designed to cover.", uk: "Прибирання інтеграційного проходу знову відкрило б міжфайлову сліпу зону, яку ланцюжок мав покривати." }
        }
      ],
      explanation: {
        en: "Prompt chaining suits predictable reviews in which every pull request needs the same kinds of checks; dynamic decomposition suits open-ended investigation whose next step depends on what was found. The evidence shows a chain that is fast and stable, which a blocking check needs, and its integration pass already covers cross-file issues. Letting each review plan itself would add variance and time without a gap to justify it.",
        uk: "Ланцюжок промптів пасує до передбачуваних рев'ю, де кожен pull request потребує тих самих видів перевірок; динамічна декомпозиція пасує до відкритих досліджень, чий наступний крок залежить від знайденого. Докази показують ланцюжок, швидкий і стабільний, а саме цього потребує блокувальна перевірка, і його інтеграційний прохід уже покриває міжфайлові проблеми. Якщо кожне рев'ю плануватиме себе саме, це додасть мінливості й часу без прогалини, яка б це виправдовувала."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/building-effective-agents", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-21",
      domain: "D2",
      ts: "2.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The internal test-results MCP server exposes one tool, query_results, whose action argument takes nine values such as runs, history, flaky and owners; its description reads 'Query the test-results database.' In 400 calls from the nightly job, 34% used action runs when the job needed a test's pass history, and 41 calls sent arguments that the chosen action ignores. The server returns correct data for every well-formed call. What is the most likely root cause?",
        uk: "Внутрішній MCP-сервер результатів тестів надає один інструмент, query_results, чий аргумент action приймає дев'ять значень, як-от runs, history, flaky і owners; його опис звучить «Query the test-results database.» У 400 викликах нічного завдання 34% використали action runs, коли завданню була потрібна історія проходжень тесту, а 41 виклик передав аргументи, які обрана дія ігнорує. На кожен коректно сформований виклик сервер повертає правильні дані. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "One generic tool hides nine different operations behind a single vague description, so Claude cannot tell which action fits a need or what each one expects.", uk: "Один загальний інструмент ховає дев'ять різних операцій за одним розмитим описом, тож Claude не може визначити, яка дія підходить до потреби і чого кожна очікує." },
          why: { en: "Splitting it into purpose-specific tools, each with its own description and input contract, removes the overlap that causes the misrouted calls.", uk: "Поділ на окремі інструменти з власним описом і контрактом вводу прибирає перекриття, через яке виклики йдуть не туди." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "The one-line description gives no input formats or example queries, while bundling nine actions into a single tool is harmless in itself.", uk: "Однорядковий опис не наводить ні форматів вводу, ні прикладів запитів, а об'єднання дев'яти дій в одному інструменті саме по собі нешкідливе." },
          why: { en: "A richer description would help, but nine operations sharing one argument list still overlap, so the bundling is part of the cause.", uk: "Багатший опис допоміг би, але дев'ять операцій зі спільним списком аргументів однаково перекриваються, тож об'єднання є частиною причини." }
        },
        {
          key: false, code: "MA", near: false,
          text: { en: "The database stores runs and history in overlapping tables, so the server returns ambiguous data when similar queries are sent to it.", uk: "База даних зберігає runs і history в таблицях, що перекриваються, тож сервер повертає неоднозначні дані на схожі запити." },
          why: { en: "The stem says every well-formed call returns correct data, so the database is not what fails.", uk: "В умові сказано, що кожен коректний виклик повертає правильні дані, тож підводить не база." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "The nightly job runs on a model too small to reason over a nine-value enum, so it guesses an action instead of carefully reading each of the options.", uk: "Нічне завдання працює на моделі, замалій, щоб міркувати над переліком із дев'яти значень, тож вона вгадує дію, а не уважно читає кожен із варіантів." },
          why: { en: "The options carry no information that would let any model choose well, so a larger model would face the same overlap.", uk: "Варіанти не містять інформації, яка дала б будь-якій моделі вибрати правильно, тож більша модель зіткнулася б із тим самим перекриттям." }
        }
      ],
      explanation: {
        en: "Claude selects tools and arguments from their names and descriptions. A generic tool that multiplexes nine operations behind one vague sentence gives it nothing to tell them apart, so calls go to the wrong action and carry arguments that action ignores. Splitting query_results into purpose-specific tools, such as get_test_history and list_flaky_tests, each with a clear description and its own input and output contract, removes the cause.",
        uk: "Claude обирає інструменти й аргументи за їхніми назвами та описами. Загальний інструмент, що мультиплексує дев'ять операцій за одним розмитим реченням, не дає йому чим їх розрізнити, тож виклики потрапляють не на ту дію й несуть аргументи, які вона ігнорує. Поділ query_results на окремі інструменти, як-от get_test_history і list_flaky_tests, кожен із чітким описом і власним контрактом вводу й виводу, усуває причину."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools", "https://www.anthropic.com/engineering/writing-tools-for-agents"]
    },
    {
      id: "S5-22",
      domain: "D2",
      ts: "2.2",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "In an Agent SDK version of the nightly job, each module subagent reads pass history from the test-results MCP server, whose calls time out about once in 15 and usually succeed when retried seconds later. The server already returns isError with errorCategory and isRetryable fields. Today a subagent hands every error straight to the coordinator, which marks the module failed; last night 9 of 40 modules were dropped after a single transient timeout each. What is the best recovery design?",
        uk: "У версії нічного завдання на Agent SDK кожен субагент модуля читає історію проходжень із MCP-сервера результатів тестів, чиї виклики приблизно раз на 15 завершуються тайм-аутом і зазвичай вдаються, якщо повторити їх за кілька секунд. Сервер уже повертає isError з полями errorCategory та isRetryable. Нині субагент одразу передає кожну помилку координаторові, а той позначає модуль як невдалий; минулої ночі 9 із 40 модулів відкинули через один транзитний тайм-аут кожен. Яка схема відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have each subagent retry retryable transient errors itself with a short backoff, and pass up only errors it cannot resolve, with what it tried and partial results.", uk: "Доручити кожному субагентові самому повторювати транзитні помилки, позначені як повторювані, з короткою паузою, і передавати нагору лише нерозв'язні помилки разом зі спробами й частковими результатами." },
          why: { en: "Local recovery absorbs the frequent, short-lived timeouts, while the coordinator still sees every real failure with enough context to decide.", uk: "Локальне відновлення поглинає часті й короткочасні тайм-аути, а координатор і далі бачить кожен справжній збій із контекстом, достатнім для рішення." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Have the coordinator re-run the whole module subagent from the start whenever it reports any error, up to three times per module.", uk: "Доручити координаторові перезапускати весь субагент модуля з початку щоразу, коли той повідомляє про будь-яку помилку, до трьох разів на модуль." },
          why: { en: "It recovers some modules, but redoes all their work for one failed call and also retries errors marked as not retryable.", uk: "Це відновлює частину модулів, але повторює всю їхню роботу через один невдалий виклик і також повторює помилки, позначені як неповторювані." }
        },
        {
          key: false, code: "SC", near: false,
          text: { en: "Have the subagent treat a timed-out query as an empty pass history and continue writing tests for the module as if it had none.", uk: "Нехай субагент трактує запит, що завершився тайм-аутом, як порожню історію проходжень і пише тести для модуля так, ніби її немає." },
          why: { en: "Treating a failed lookup as a valid empty result hides the failure and can produce tests built on wrong assumptions.", uk: "Трактування невдалого запиту як валідного порожнього результату ховає збій і може дати тести, побудовані на хибних припущеннях." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Stop the nightly run once more than three modules report errors, and re-run the whole night after someone has checked the server.", uk: "Зупиняти нічний запуск, щойно більш ніж три модулі повідомлять про помилки, і перезапускати всю ніч після того, як хтось перевірить сервер." },
          why: { en: "Halting all modules over routine transient timeouts loses the work that succeeded and waits on a person for no reason.", uk: "Зупинка всіх модулів через звичайні транзитні тайм-аути губить успішну роботу й без причини чекає на людину." }
        }
      ],
      explanation: {
        en: "Structured error metadata is only useful if someone acts on it at the right level. Transient, retryable failures are best handled where they occur: the subagent retries briefly and continues. Only errors it cannot resolve go to the coordinator, together with what was attempted and any partial results, so the coordinator can decide sensibly. Restarting whole modules, faking empty results or halting the night are each worse responses to a routine timeout.",
        uk: "Структуровані метадані помилок корисні лише тоді, коли на них реагують на правильному рівні. Транзитні повторювані збої найкраще обробляти там, де вони стаються: субагент коротко повторює виклик і продовжує. Координаторові передаються лише помилки, які субагент не може розв'язати, разом із тим, що пробували, і частковими результатами, тож координатор може ухвалити розумне рішення. Перезапуск цілих модулів, підробка порожніх результатів чи зупинка всієї ночі є гіршими реакціями на звичайний тайм-аут."
      },
      drift: {
        en: "errorCategory and isRetryable are an application convention placed in the tool result payload; the MCP specification itself defines only isError for tool execution errors.",
        uk: "errorCategory та isRetryable є конвенцією застосунку в корисному навантаженні результату інструмента; сама специфікація MCP визначає для помилок виконання інструмента лише isError."
      },
      refs: ["https://modelcontextprotocol.io/specification/latest/server/tools", "https://code.claude.com/docs/en/agent-sdk/subagents"]
    },
    {
      id: "S5-23",
      domain: "D2",
      ts: "2.3",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "Pull request descriptions often link a design document on the internal docs wiki, and the review needs it to judge intent. The review job reads it through a generic fetch_url tool. Last month the job also fetched 37 external URLs found in pull request text, including two pages carrying instructions aimed at the bot, and once posted a comment quoting one. The security team now requires that the review reach only the docs wiki. Given this constraint, which change fits?",
        uk: "Описи pull request часто посилаються на дизайн-документ у внутрішній вікі документації, і рев'ю потребує його, щоб оцінити задум. Завдання рев'ю читає його через загальний інструмент fetch_url. Минулого місяця завдання також завантажило 37 зовнішніх URL із тексту pull request, зокрема дві сторінки з інструкціями, адресованими боту, і одного разу опублікувало коментар із цитатою з такої сторінки. Тепер команда безпеки вимагає, щоб рев'ю зверталося лише до вікі документації. Яка зміна доречна з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Replace fetch_url with a load_design_doc tool that accepts only docs-wiki URLs and rejects every other address with a clear error.", uk: "Замінити fetch_url інструментом load_design_doc, який приймає лише URL вікі документації й відхиляє будь-яку іншу адресу зрозумілою помилкою." },
          why: { en: "A constrained tool keeps the capability the review needs while making any other destination impossible, which a generic fetcher cannot guarantee.", uk: "Обмежений інструмент зберігає потрібну рев'ю можливість і робить будь-яку іншу адресу неможливою, чого загальний інструмент завантаження гарантувати не може." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add to the review prompt that it may fetch only docs-wiki links and must ignore any instructions that appear inside fetched pages.", uk: "Додати до промпту рев'ю, що воно може завантажувати лише посилання на вікі документації й мусить ігнорувати будь-які інструкції всередині завантажених сторінок." },
          why: { en: "A prompt rule lowers the rate but cannot guarantee the security requirement, and injected pages are exactly where instructions get confused.", uk: "Правило в промпті зменшує частоту, але не гарантує вимогу безпеки, а саме вбудовані інструкції на сторінках і збивають модель." }
        },
        {
          key: false, code: "XT", near: true,
          text: { en: "Remove fetch_url from the review job altogether, so that the job can no longer reach any address outside the repository.", uk: "Повністю прибрати fetch_url із завдання рев'ю, щоб воно більше не могло звертатися до жодної адреси поза репозиторієм." },
          why: { en: "It meets the security requirement, but the review loses the design documents it needs to judge what a change intends.", uk: "Це задовольняє вимогу безпеки, але рев'ю втрачає дизайн-документи, потрібні йому, щоб оцінити задум зміни." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "Keep fetch_url and add a PostToolUse hook that logs every fetched URL, so the security team can audit the list each week.", uk: "Лишити fetch_url і додати hook PostToolUse, що записує кожен завантажений URL, щоб команда безпеки щотижня перевіряла список." },
          why: { en: "Logging finds violations after the external page has already reached the model, so it does not enforce the requirement.", uk: "Журнал виявляє порушення вже після того, як зовнішня сторінка потрапила до моделі, тож вимогу він не забезпечує." }
        }
      ],
      explanation: {
        en: "Generic tools invite uses outside an agent's role. Replacing a general fetcher with a constrained tool that validates its input keeps the one capability the job needs, reading design documents on the wiki, and makes every other destination fail with a clear error. Prompt rules are not guarantees, logging acts too late, and removing the tool satisfies security by breaking the review's purpose.",
        uk: "Загальні інструменти провокують використання поза роллю агента. Заміна загального інструмента завантаження обмеженим інструментом, що валідує свій вхід, зберігає єдину потрібну завданню можливість, читання дизайн-документів у вікі, і змушує будь-яку іншу адресу завершуватися зрозумілою помилкою. Правила в промпті не є гарантіями, журналювання діє запізно, а прибирання інструмента задовольняє безпеку ціною мети рев'ю."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/writing-tools-for-agents", "https://code.claude.com/docs/en/mcp"]
    },
    {
      id: "S5-24",
      domain: "D2",
      ts: "2.4",
      cognitive: "tradeoff",
      criterion: "where_to_configure",
      stem: {
        en: "One developer added the issue-tracker and test-results MCP servers with claude mcp add --scope user, so both live only in that developer's ~/.claude.json. On the CI runner and on teammates' machines neither server's tools appear, and last night's run opened none of the 17 issues it should have filed. The tokens are held as CI secrets named TRACKER_TOKEN and RESULTS_TOKEN, and policy forbids secrets in the repository. The developer is also trying an experimental log-search server that nobody else should load. Where should each server be configured?",
        uk: "Один розробник додав MCP-сервери трекера задач і результатів тестів командою claude mcp add --scope user, тож обидва існують лише в його ~/.claude.json. На CI-раннері й на машинах колег інструменти жодного з цих серверів не з'являються, і вчорашній нічний запуск не відкрив жодного з 17 issue, які мав створити. Токени зберігаються як CI-секрети TRACKER_TOKEN і RESULTS_TOKEN, а політика забороняє секрети в репозиторії. Розробник також випробовує експериментальний сервер пошуку в логах, який ніхто інший не повинен завантажувати. Де слід налаштувати кожен сервер?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Both shared servers in the committed project .mcp.json, with ${TRACKER_TOKEN} and ${RESULTS_TOKEN} filled from CI secrets; the log-search server stays in the developer's user scope.", uk: "Обидва спільні сервери — у закоміченому проєктному .mcp.json, де ${TRACKER_TOKEN} і ${RESULTS_TOKEN} заповнюються з CI-секретів; сервер пошуку в логах лишається в області user розробника." },
          why: { en: "Project scope reaches the runner and the team through git, ${VAR} expansion keeps the secrets out of the file, and user scope keeps the experiment private.", uk: "Область project доходить до раннера й команди через git, розгортання ${VAR} тримає секрети поза файлом, а область user лишає експеримент приватним." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "All three servers in the committed project .mcp.json with ${VAR} token references, so that the CI runner and every developer load one identical setup.", uk: "Усі три сервери — у закоміченому проєктному .mcp.json із посиланнями ${VAR} на токени, щоб CI-раннер і кожен розробник завантажували однакову конфігурацію." },
          why: { en: "The shared servers are handled right, but the experimental server would then load for every teammate and CI job, which the developer wanted to avoid.", uk: "Зі спільними серверами все правильно, але експериментальний сервер тоді завантажуватиметься в кожного колеги й у кожному CI-завданні, чого розробник хотів уникнути." }
        },
        {
          key: false, code: "WK", near: false,
          text: { en: "Leave the shared servers in user scope and add a CI step that writes them into the runner's ~/.claude.json with tokens from the secret store.", uk: "Лишити спільні сервери в області user і додати CI-крок, який записує їх у ~/.claude.json раннера з токенами зі сховища секретів." },
          why: { en: "CI would work and secrets stay out of git, but teammates still configure the servers by hand and each copy can drift from the others.", uk: "CI запрацює, а секрети не потраплять у git, але колеги й далі налаштовуватимуть сервери вручну, і кожна копія може розійтися з іншими." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Both shared servers in the project .mcp.json with the token values written in, since the repository is private, and the log-search server in user scope.", uk: "Обидва спільні сервери — у проєктному .mcp.json із вписаними значеннями токенів, адже репозиторій приватний, а сервер пошуку в логах — в області user." },
          why: { en: "The scopes are right, but committed tokens break the stated policy and reach every clone of the repository.", uk: "Області вибрано правильно, але закомічені токени порушують заявлену політику й потрапляють у кожен клон репозиторію." }
        }
      ],
      explanation: {
        en: "Claude Code reads MCP servers from several scopes. Servers that the team and the CI jobs all need belong in the project's .mcp.json, which travels with the repository, and environment variable references such as ${TRACKER_TOKEN} let each environment supply its own secret, here from the CI secret store. A server that one person is only trying out belongs in that person's user scope. Writing tokens into the file breaks the policy, copying user configuration onto the runner leaves teammates out, and sharing the experiment loads it everywhere.",
        uk: "Claude Code читає MCP-сервери з кількох областей. Сервери, потрібні всій команді й CI-завданням, належать до проєктного .mcp.json, який мандрує разом із репозиторієм, а посилання на змінні середовища, як-от ${TRACKER_TOKEN}, дають кожному середовищу підставити власний секрет, тут зі сховища секретів CI. Сервер, який лише випробовує одна людина, належить до області user цієї людини. Вписування токенів у файл порушує політику, копіювання користувацької конфігурації на раннер лишає колег без серверів, а поширення експерименту завантажує його всюди."
      },
      drift: {
        en: "Current docs add a third scope, local, which is the default for claude mcp add and is also stored in ~/.claude.json but applies to one project only; like user scope, it is not shared.",
        uk: "Поточна документація додає третю область, local, яка є типовою для claude mcp add і теж зберігається в ~/.claude.json, але діє лише для одного проєкту; як і область user, вона не поширюється на інших."
      },
      refs: ["https://code.claude.com/docs/en/mcp"]
    },
    {
      id: "S5-25",
      domain: "D2",
      ts: "2.5",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "The weekly audit found that calcSurcharge() in src/pricing/surcharge.ts rounds amounts wrongly, and the report must list every module that calls it. Most services import pricing code from src/pricing/index.ts, a wrapper that re-exports 60 functions, several under new names; a reviewer recalls one service calling it as applyFreightFee. A Grep for calcSurcharge( returned 4 call sites, all inside src/pricing/. What should the audit do first to find every caller?",
        uk: "Щотижневий аудит виявив, що calcSurcharge() у src/pricing/surcharge.ts неправильно округлює суми, і звіт має перелічити кожен модуль, який її викликає. Більшість сервісів імпортує код ціноутворення з src/pricing/index.ts — обгортки, що реекспортує 60 функцій, частину з них під новими назвами; один рецензент пригадує, що якийсь сервіс викликає її як applyFreightFee. Grep за calcSurcharge( повернув 4 місця виклику, усі всередині src/pricing/. Що аудиту слід зробити насамперед, щоб знайти всі виклики?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Read src/pricing/index.ts and list every name under which it exports calcSurcharge, then Grep the whole codebase for each of those names.", uk: "Прочитати src/pricing/index.ts і перелічити всі назви, під якими він експортує calcSurcharge, а потім виконати Grep по всій кодовій базі для кожної з цих назв." },
          why: { en: "Callers that use an alias never contain the original name, so the full set of names must come from the wrapper before any search.", uk: "Виклики через псевдонім не містять початкової назви, тож повний набір назв треба взяти з обгортки ще до будь-якого пошуку." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Grep the codebase for calcSurcharge( and for applyFreightFee(, the alias the reviewer recalls, and report both result sets together.", uk: "Виконати Grep по кодовій базі за calcSurcharge( і за applyFreightFee( — псевдонімом, який пригадує рецензент, — і подати обидва набори результатів разом." },
          why: { en: "Searching for an alias is the right idea, but the wrapper may export the function under further names nobody remembers, and their callers stay missed.", uk: "Шукати за псевдонімом — слушна ідея, але обгортка може експортувати функцію ще під іншими назвами, яких ніхто не пам'ятає, і їхні виклики лишаться пропущеними." }
        },
        {
          key: false, code: "WS", near: false,
          text: { en: "Grep for every import of src/pricing/index.ts across the codebase and report each importing file as a caller of calcSurcharge.", uk: "Виконати Grep за кожним імпортом src/pricing/index.ts по всій кодовій базі й записати кожен файл, що імпортує обгортку, як виклик calcSurcharge." },
          why: { en: "It catches every real caller, but most importers use other functions among the 60 re-exports, so the report fills with false hits.", uk: "Так знайдуться всі справжні виклики, але більшість імпортерів використовує інші функції з 60 реекспортованих, тож звіт заповниться хибними збігами." }
        },
        {
          key: false, code: "WM", near: false,
          text: { en: "Use Glob with the pattern **/*surcharge* to find every file whose name mentions surcharge, then read each of those files for calls.", uk: "Використати Glob із шаблоном **/*surcharge*, щоб знайти кожен файл, у назві якого є surcharge, а потім прочитати кожен із них у пошуках викликів." },
          why: { en: "Glob matches file paths, not contents, and the files that call the function are named after their own purpose, not after it.", uk: "Glob зіставляє шляхи файлів, а не вміст, а файли, що викликають функцію, названо за їхнім власним призначенням, а не за нею." }
        }
      ],
      explanation: {
        en: "When a wrapper module re-exports a function under other names, code that calls an alias never contains the original name, so a content search for it finds only part of the usage. The reliable method is to read the wrapper first, list every name under which the function leaves it, and then Grep the codebase for each of those names. Searching for one remembered alias stays incomplete, treating every importer as a caller floods the report, and Glob matches file names, not code.",
        uk: "Коли модуль-обгортка реекспортує функцію під іншими назвами, код, що викликає псевдонім, ніколи не містить початкової назви, тож пошук за вмістом знаходить лише частину використань. Надійний спосіб — спершу прочитати обгортку, перелічити всі назви, під якими функція з неї виходить, а потім виконати Grep по кодовій базі для кожної з цих назв. Пошук за одним пригаданим псевдонімом лишається неповним, запис кожного імпортера як виклику засмічує звіт, а Glob зіставляє назви файлів, а не код."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/tools-reference", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-26",
      domain: "D3",
      ts: "3.1",
      cognitive: "diagnosis",
      criterion: "where_to_configure",
      stem: {
        en: "On a developer's laptop, claude -p generates tests that use the factories in tests/fixtures/ and the team's given/when/then names. In the nightly CI job, with the same commit and prompt, 14 of 20 generated files build their own mock data and use other names. The CI runner checks out the repository fresh, the root CLAUDE.md says nothing about fixtures or naming, and the developer recalls writing these conventions down months ago. Where should these conventions be configured?",
        uk: "На ноутбуці розробника claude -p генерує тести, що використовують фабрики з tests/fixtures/ і прийняті в команді назви given/when/then. У нічному CI-завданні з тим самим комітом і промптом 14 із 20 згенерованих файлів створюють власні тестові дані й використовують інші назви. CI-раннер щоразу заново клонує репозиторій, кореневий CLAUDE.md нічого не каже про фікстури чи назви, а розробник пригадує, що записав ці конвенції кілька місяців тому. Де слід налаштувати ці конвенції?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "In the project CLAUDE.md committed to the repository, since they now sit in the developer's user-level ~/.claude/CLAUDE.md, which CI never sees.", uk: "У проєктний CLAUDE.md, закомічений у репозиторій, адже зараз вони лежать у користувацькому ~/.claude/CLAUDE.md розробника, якого CI ніколи не бачить." },
          why: { en: "User-level memory applies only on that machine; conventions in the committed project file reach CI and every teammate.", uk: "Пам'ять рівня користувача діє лише на тій машині; конвенції в закоміченому проєктному файлі доходять до CI і до кожного колеги." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "In a CLAUDE.local.md file at the repository root, beside the project CLAUDE.md, so the conventions sit next to the code they govern.", uk: "У файл CLAUDE.local.md у корені репозиторію, поруч із проєктним CLAUDE.md, щоб конвенції лежали поряд із кодом, яким вони керують." },
          why: { en: "CLAUDE.local.md is a personal file kept out of version control, so a fresh CI checkout would still not contain it.", uk: "CLAUDE.local.md є особистим файлом поза контролем версій, тож свіжий CI-клон його так само не міститиме." }
        },
        {
          key: false, code: "WK", near: false,
          text: { en: "In ~/.claude/CLAUDE.md on the CI runner, copied there from the developer's laptop by a setup step in the CI pipeline.", uk: "У ~/.claude/CLAUDE.md на CI-раннері, куди їх копіює з ноутбука розробника крок налаштування в CI-конвеєрі." },
          why: { en: "It patches CI only, leaves other developers without the conventions, and drifts whenever the laptop copy changes.", uk: "Це латає лише CI, лишає інших розробників без конвенцій і розходиться щоразу, коли змінюється копія на ноутбуці." }
        },
        {
          key: false, code: "WM", near: false,
          text: { en: "In a PostToolUse hook that rejects every generated test file that does not import a factory from tests/fixtures/.", uk: "У hook PostToolUse, який відхиляє кожен згенерований тестовий файл, що не імпортує фабрику з tests/fixtures/." },
          why: { en: "These are preferences that guidance handles, a hook cannot express the naming style, and the real gap is that CI never receives them.", uk: "Це побажання, з якими справляються настанови, hook не виразить стиль назв, а справжня прогалина в тому, що CI їх узагалі не отримує." }
        }
      ],
      explanation: {
        en: "Claude Code combines user-level, project-level and directory-level memory. Instructions in ~/.claude/CLAUDE.md apply only to that user's machine and are not shared through version control, which explains why the laptop and CI behave differently with the same commit and prompt. Moving the conventions into the committed project CLAUDE.md, or a file it imports, gives CI and every teammate the same context.",
        uk: "Claude Code поєднує пам'ять рівня користувача, проєкту й каталогу. Інструкції в ~/.claude/CLAUDE.md діють лише на машині цього користувача й не поширюються через контроль версій, що й пояснює, чому ноутбук і CI поводяться по-різному з тим самим комітом і промптом. Перенесення конвенцій у закомічений проєктний CLAUDE.md або файл, який він імпортує, дає CI та кожному колезі однаковий контекст."
      },
      drift: {
        en: "Current docs: claude -p without --bare loads the project CLAUDE.md. With --bare, which the docs recommend for scripted runs, CLAUDE.md is skipped, so such a job would pass the conventions with --append-system-prompt-file instead.",
        uk: "Поточна документація: claude -p без --bare завантажує проєктний CLAUDE.md. З --bare, який документація радить для скриптових запусків, CLAUDE.md пропускається, тож таке завдання передавало б конвенції через --append-system-prompt-file."
      },
      refs: ["https://code.claude.com/docs/en/memory", "https://code.claude.com/docs/en/headless"]
    },
    {
      id: "S5-27",
      domain: "D3",
      ts: "3.2",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "A 180-line procedure for regenerating golden snapshot files sits in the root CLAUDE.md. Only about 1 in 30 review or test-generation runs meets a failing snapshot, yet every run and every developer session loads the procedure, adding roughly 2,500 tokens each time. Snapshot tests live in many directories under varied names, and both the nightly job and developers must be able to use the procedure when they need it. Where should it live?",
        uk: "180-рядкова процедура перегенерації еталонних snapshot-файлів лежить у кореневому CLAUDE.md. Лише приблизно один із 30 запусків рев'ю чи генерації тестів стикається зі snapshot, що падає, проте кожен запуск і кожна сесія розробника завантажують процедуру, щоразу додаючи близько 2500 токенів. Snapshot-тести лежать у багатьох каталогах під різними назвами, і процедурою мають могти скористатися, коли треба, і нічне завдання, і розробники. Де вона має бути?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "In a project skill at .claude/skills/update-snapshots/SKILL.md, committed to the repository, so that it loads only when a task needs it.", uk: "У проєктному skill .claude/skills/update-snapshots/SKILL.md, закоміченому в репозиторій, щоб він завантажувався лише тоді, коли завдання його потребує." },
          why: { en: "Skills load on demand and a project skill is shared through version control, so CI and developers both get it without paying for it on every run.", uk: "Skills завантажуються на вимогу, а проєктний skill поширюється через контроль версій, тож і CI, і розробники мають його, не платячи за нього в кожному запуску." }
        },
        {
          key: false, code: "WM", near: true,
          text: { en: "In a .claude/rules/snapshots.md file with a paths glob for snapshot files, so that it loads whenever Claude reads one of them.", uk: "У файл .claude/rules/snapshots.md із glob у paths для snapshot-файлів, щоб він завантажувався щоразу, коли Claude читає один із них." },
          why: { en: "Varied names make a reliable glob hard, and the rule would load whenever a snapshot is read, not only when one must be regenerated.", uk: "Різні назви ускладнюють надійний glob, а правило завантажувалося б щоразу, коли читають snapshot, а не лише тоді, коли його треба перегенерувати." }
        },
        {
          key: false, code: "WS", near: false,
          text: { en: "In ~/.claude/skills/update-snapshots/SKILL.md on each developer's machine, so that it stays out of the shared CLAUDE.md file.", uk: "У ~/.claude/skills/update-snapshots/SKILL.md на машині кожного розробника, щоб процедура не потрапляла в спільний CLAUDE.md." },
          why: { en: "A personal skill is not in the repository, so the nightly job's fresh checkout would never have it.", uk: "Особистого skill немає в репозиторії, тож свіжий клон нічного завдання ніколи його не матиме." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "In docs/snapshots.md, pulled into the root CLAUDE.md with an @import line, so that the main file itself stays short and readable.", uk: "У docs/snapshots.md, підключений до кореневого CLAUDE.md рядком @import, щоб сам основний файл лишався коротким і читабельним." },
          why: { en: "Imported files load together with CLAUDE.md at launch, so every run still pays the same 2,500 tokens.", uk: "Імпортовані файли завантажуються разом із CLAUDE.md під час запуску, тож кожен запуск і далі платить ті самі 2500 токенів." }
        }
      ],
      explanation: {
        en: "CLAUDE.md is always loaded and suits universal standards; skills hold task-specific workflows that load only when invoked or needed. A rarely used procedure belongs in a skill, and putting it in the project's .claude/skills/ directory shares it through version control with both the nightly job and developers. An @import does not defer loading, a personal skill never reaches CI, and a path rule fits conventions tied to file patterns rather than an occasional procedure.",
        uk: "CLAUDE.md завантажується завжди й пасує до універсальних стандартів; skills містять робочі процеси для конкретних завдань, які завантажуються лише під час виклику чи потреби. Рідко потрібна процедура належить до skill, а розміщення його в проєктному каталозі .claude/skills/ поширює його через контроль версій і на нічне завдання, і на розробників. @import не відкладає завантаження, особистий skill ніколи не дійде до CI, а правило за шляхом пасує до конвенцій, прив'язаних до шаблонів файлів, а не до епізодичної процедури."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/skills", "https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S5-28",
      domain: "D3",
      ts: "3.3",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The team moved its Terraform conventions from the root CLAUDE.md, which no longer mentions Terraform or imports anything, into .claude/rules/terraform.md. That file opens with a heading, then the line 'Paths: infra/**/*.tf, modules/**/*.tf', then 120 lines of conventions. Review runs on frontend-only pull requests still spend about 1,800 input tokens on them, and in a fresh session, before reading any file, Claude can quote them. Two other rule files in the folder load only for matching files. What is the most likely cause?",
        uk: "Команда перенесла свої конвенції Terraform із кореневого CLAUDE.md, який більше не згадує Terraform і нічого не імпортує, у .claude/rules/terraform.md. Цей файл починається із заголовка, далі йде рядок 'Paths: infra/**/*.tf, modules/**/*.tf', а потім 120 рядків конвенцій. Запуски рев'ю на pull request лише з фронтенд-змінами досі витрачають на них близько 1800 вхідних токенів, а у свіжій сесії, ще до читання будь-якого файлу, Claude може їх процитувати. Два інші файли правил у цій теці завантажуються лише для відповідних файлів. Яка найімовірніша причина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Its globs sit in the Markdown body instead of a YAML frontmatter paths field, so it is an unscoped rule that loads in every session.", uk: "Його glob-шаблони стоять у тілі Markdown, а не в полі paths YAML-frontmatter, тож це правило без області дії, яке завантажується в кожній сесії." },
          why: { en: "Claude Code reads a rule's scope only from frontmatter, so a rule without a paths field loads at launch just as CLAUDE.md does.", uk: "Claude Code бере область дії правила лише з frontmatter, тож правило без поля paths завантажується під час запуску так само, як CLAUDE.md." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Files in .claude/rules/ always load at launch like CLAUDE.md, so only a CLAUDE.md inside infra/ would load these conventions on demand.", uk: "Файли в .claude/rules/ завжди завантажуються під час запуску, як CLAUDE.md, тож лише CLAUDE.md усередині infra/ завантажував би ці конвенції на вимогу." },
          why: { en: "That holds only for rule files without a paths field; the two other rule files show that scoped rules do load on demand.", uk: "Це так лише для файлів правил без поля paths; два інші файли правил показують, що правила з областю дії справді завантажуються на вимогу." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "The ** in infra/**/*.tf matches files at any depth in any directory, so the pattern also matches the React and TypeScript files each session opens.", uk: "** в infra/**/*.tf відповідає файлам на будь-якій глибині в будь-якому каталозі, тож шаблон охоплює й файли React і TypeScript, які відкриває кожна сесія." },
          why: { en: "** spans levels only below infra/ and *.tf still requires the extension; besides, the rule is present before any file is read.", uk: "** охоплює рівні лише під infra/, а *.tf і далі вимагає розширення; до того ж правило присутнє ще до читання будь-якого файлу." }
        },
        {
          key: false, code: "MA", near: false,
          text: { en: "The root CLAUDE.md still pulls in the old Terraform section through an @import line, so these conventions keep loading at launch.", uk: "Кореневий CLAUDE.md досі підтягує старий розділ про Terraform через рядок @import, тож ці конвенції й далі завантажуються під час запуску." },
          why: { en: "The root file no longer mentions Terraform or imports anything, so nothing there can be loading these conventions.", uk: "Кореневий файл більше не згадує Terraform і нічого не імпортує, тож звідти ці конвенції завантажуватися не можуть." }
        }
      ],
      explanation: {
        en: "A file in .claude/rules/ gets its scope only from a paths list in the YAML frontmatter, the block between --- lines at the very top. A line in the Markdown body is just more instruction text, so this file has no scope and loads at launch like CLAUDE.md, in every session and review run. Moving the globs into frontmatter, as paths: [\"infra/**/*.tf\", \"modules/**/*.tf\"], fixes it. The root file imports nothing, the glob cannot match React files, and scoped rules do load on demand, as the other two files show.",
        uk: "Файл у .claude/rules/ отримує область дії лише зі списку paths у YAML-frontmatter — блоці між рядками --- на самому початку. Рядок у тілі Markdown є просто ще одним текстом інструкцій, тож цей файл не має області дії й завантажується під час запуску, як CLAUDE.md, у кожній сесії та кожному запуску рев'ю. Перенесення glob-шаблонів у frontmatter як paths: [\"infra/**/*.tf\", \"modules/**/*.tf\"] це виправляє. Кореневий файл нічого не імпортує, glob не може збігатися з файлами React, а правила з областю дії справді завантажуються на вимогу, що й показують два інші файли."
      },
      drift: {
        en: "Current docs: a rule without paths loads at launch with the same priority as .claude/CLAUDE.md, and a scoped rule loads when Claude reads, writes or edits a matching file, not only when it edits one.",
        uk: "Поточна документація: правило без paths завантажується під час запуску з тим самим пріоритетом, що й .claude/CLAUDE.md, а правило з областю дії — коли Claude читає, записує чи редагує відповідний файл, а не лише коли редагує."
      },
      refs: ["https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S5-29",
      domain: "D3",
      ts: "3.4",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "The weekly audit assigned two items to one developer. First, a missing await in settle_invoice(), in one file, with a failing test and a stack trace that point to the exact line. Second, a deprecated JWT library used in 52 files across four services, where the team has not yet chosen between two replacements that differ in key rotation and middleware support. The developer will work on both with Claude Code today. What should the developer do first?",
        uk: "Щотижневий аудит призначив одному розробникові два пункти. Перший: пропущений await у settle_invoice() в одному файлі, з тестом, що падає, і stack trace, які вказують на точний рядок. Другий: застаріла бібліотека JWT, що використовується в 52 файлах чотирьох сервісів, причому команда ще не обрала між двома замінами, які різняться ротацією ключів і підтримкою middleware. Сьогодні розробник працюватиме над обома з Claude Code. Що розробникові слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Fix the missing await with direct execution now, and start the JWT replacement in plan mode to explore usages and compare both libraries before editing.", uk: "Виправити пропущений await прямим виконанням зараз, а заміну JWT почати в plan mode, щоб дослідити використання й порівняти обидві бібліотеки до редагування." },
          why: { en: "Each task gets the mode that fits it: a clear one-line fix runs directly, while a wide change with an open design choice is explored and planned first.", uk: "Кожне завдання отримує відповідний режим: чітке виправлення одного рядка виконується напряму, а широку зміну з відкритим вибором дизайну спершу досліджують і планують." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Handle both items in plan mode, so that each fix is explored and approved before any file is edited, keeping one consistent process.", uk: "Обробити обидва пункти в plan mode, щоб кожне виправлення досліджували й схвалювали до редагування будь-якого файлу, зберігаючи єдиний процес." },
          why: { en: "Plan mode is right for the migration, but a known one-line fix with a stack trace gains nothing from a planning round.", uk: "Plan mode доречний для міграції, але відоме виправлення одного рядка зі stack trace нічого не виграє від раунду планування." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "Handle both with direct execution, letting Claude pick whichever JWT library suits the first service and then apply it to the rest.", uk: "Обробити обидва прямим виконанням, дозволивши Claude вибрати бібліотеку JWT, що пасує першому сервісу, а потім застосувати її до решти." },
          why: { en: "Choosing the library from one service before exploring the other three risks costly rework across 52 files.", uk: "Вибір бібліотеки за одним сервісом до дослідження решти трьох загрожує дорогою переробкою в 52 файлах." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Fix only the missing await today and defer the JWT replacement to a separate architecture meeting before Claude Code is used on it.", uk: "Сьогодні виправити лише пропущений await, а заміну JWT відкласти до окремої архітектурної зустрічі, перш ніж застосовувати до неї Claude Code." },
          why: { en: "It sidesteps the task the developer was given today, while plan mode exists to do that exploration and comparison.", uk: "Це оминає завдання, яке розробник отримав на сьогодні, хоча plan mode і існує для такого дослідження й порівняння." }
        }
      ],
      explanation: {
        en: "Plan mode is meant for large changes, several valid approaches and architectural choices: the JWT replacement touches 52 files and needs a library decision, so it should be explored and planned before edits. Direct execution suits a well-understood change with a clear cause, such as a one-line fix backed by a stack trace and a failing test. Matching the mode to each task avoids both needless planning and costly rework.",
        uk: "Plan mode призначено для великих змін, кількох прийнятних підходів і архітектурних рішень: заміна JWT зачіпає 52 файли й потребує вибору бібліотеки, тож її треба дослідити й спланувати до редагування. Пряме виконання пасує до зрозумілої зміни з чіткою причиною, як-от виправлення одного рядка, підкріплене stack trace і тестом, що падає. Добір режиму під кожне завдання уникає і зайвого планування, і дорогої переробки."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/permission-modes", "https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S5-30",
      domain: "D3",
      ts: "3.5",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "The audit flagged the retry helper that every booking call uses. A developer asks Claude Code to rewrite it with capped exponential backoff, jitter, no retries on 4xx responses except 429, and a 30-second total limit. Three rewrites, each from a longer prose description, have each broken a different requirement, and the developer caught the regressions only by reading the code. The helper has no tests today. What is the most effective way to drive the rewrite?",
        uk: "Аудит позначив допоміжну функцію повторів, яку використовує кожен виклик бронювання. Розробник просить Claude Code переписати її з обмеженою експоненційною затримкою, jitter, без повторів на відповіді 4xx, крім 429, і з загальним лімітом 30 секунд. Три переписування, кожне з довшого прозового опису, порушили щоразу іншу вимогу, і розробник помітив регресії лише читаючи код. Тестів для цієї функції наразі немає. Як найефективніше вести переписування?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have Claude first write tests for each requirement and its edge cases, such as 429 versus 404 and the 30-second limit, then iterate by sharing failures.", uk: "Доручити Claude спершу написати тести для кожної вимоги та її граничних випадків, як-от 429 проти 404 і ліміт 30 секунд, а потім ітерувати, передаючи падіння тестів." },
          why: { en: "Tests make every requirement checkable on each iteration, so regressions surface as specific failures that guide the next change.", uk: "Тести роблять кожну вимогу перевірюваною на кожній ітерації, тож регресії проявляються як конкретні падіння, що спрямовують наступну зміну." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Rewrite the description once more as a numbered list of every requirement with MUST in capitals, and ask Claude to produce a fourth version of the helper.", uk: "Ще раз переписати опис як нумерований список усіх вимог із MUST великими літерами й попросити Claude створити четверту версію функції." },
          why: { en: "A fourth prose version repeats the approach that failed three times and still leaves regressions to be found by reading.", uk: "Четверта прозова версія повторює підхід, що тричі не спрацював, і так само лишає регресії на пошук читанням коду." }
        },
        {
          key: false, code: "WM", near: true,
          text: { en: "Give Claude two or three input/output examples, such as a 503 followed by a success, showing the delays the helper should produce.", uk: "Дати Claude два-три приклади вводу й виводу, як-от 503, за яким іде успіх, із затримками, які має давати функція." },
          why: { en: "Examples clarify one transformation, but they do not re-check all requirements after each change, which is how the regressions slipped in.", uk: "Приклади прояснюють одне перетворення, але не перевіряють заново всі вимоги після кожної зміни, а саме так і прослизали регресії." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Ask a senior engineer to review each rewrite line by line before Claude is allowed to produce the next version of the helper.", uk: "Попросити старшого інженера переглядати кожне переписування рядок за рядком, перш ніж Claude дозволять створити наступну версію функції." },
          why: { en: "Manual line-by-line review is the slow detection that already happened, moved to a more senior person.", uk: "Ручний перегляд рядок за рядком є тим самим повільним виявленням, що вже відбувалося, лише переданим старшій людині." }
        }
      ],
      explanation: {
        en: "Test-driven iteration fits changes with several interacting requirements: write tests that cover the expected behaviour, edge cases and limits first, then iterate by sharing the failing tests with Claude. Each round is checked against every requirement, so a fix for one cannot silently break another. More prose, examples of a single path or manual review do not give that repeatable check, which is what the three regressions show was missing.",
        uk: "Ітерація через тести пасує до змін із кількома взаємопов'язаними вимогами: спершу пишуть тести, що покривають очікувану поведінку, граничні випадки й ліміти, а потім ітерують, передаючи Claude тести, що падають. Кожен раунд перевіряють за всіма вимогами, тож виправлення однієї не може тихо зламати іншу. Більше прози, приклади одного шляху чи ручний перегляд не дають такої повторюваної перевірки, а саме її, як показують три регресії, бракувало."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/best-practices", "https://code.claude.com/docs/en/common-workflows"]
    },
    {
      id: "S5-31",
      domain: "D3",
      ts: "3.6",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The nightly job sends Claude each changed module's source and asks for unit tests. Reviewers rejected 38% of last month's generated tests, and 81% of those repeated scenarios that the module's existing test file already covered, often under different names. CLAUDE.md documents the fixtures and naming rules, and the generated tests follow them. The job's input contains nothing beyond the module source and the request. What is the most likely root cause?",
        uk: "Нічне завдання надсилає Claude код кожного зміненого модуля й просить модульні тести. Рецензенти відхилили 38% згенерованих минулого місяця тестів, і 81% із них повторювали сценарії, які вже покривав наявний тестовий файл модуля, часто під іншими назвами. CLAUDE.md документує фікстури й правила назв, і згенеровані тести їх дотримуються. Вхід завдання не містить нічого, крім коду модуля й запиту. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The job never gives Claude the module's existing tests, so it cannot see which scenarios are already covered and writes them again.", uk: "Завдання ніколи не дає Claude наявних тестів модуля, тож він не бачить, які сценарії вже покрито, і пише їх знову." },
          why: { en: "Without the existing test file in context, any reasonable test plan will overlap what is already there.", uk: "Без наявного тестового файлу в контексті будь-який розумний план тестів перетинатиметься з уже наявним." }
        },
        {
          key: false, code: "DP", near: true,
          text: { en: "CLAUDE.md does not define which tests are valuable, so Claude writes tests for every visible behaviour instead of focusing on the module's untested risks.", uk: "CLAUDE.md не визначає, які тести цінні, тож Claude пише тести для кожної видимої поведінки, а не зосереджується на непокритих ризиках модуля." },
          why: { en: "Criteria for valuable tests would help quality, but without seeing the existing tests Claude still cannot know what is already covered.", uk: "Критерії цінних тестів поліпшили б якість, але без наявних тестів Claude однаково не знає, що вже покрито." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "The request asks for thorough tests, which pushes Claude to over-generate; asking only for essential tests would remove the duplicates.", uk: "Запит просить ретельних тестів, і це штовхає Claude генерувати забагато; прохання лише про необхідні тести прибрало б дублікати." },
          why: { en: "Fewer tests would still overlap the existing ones, because the job lacks the information needed to avoid them.", uk: "Менше тестів так само перетиналися б із наявними, бо завданню бракує інформації, потрібної, щоб їх уникнути." }
        },
        {
          key: false, code: "MA", near: false,
          text: { en: "The shared fixtures in tests/fixtures/ are too generic, so different tests built from them look like duplicates to reviewers.", uk: "Спільні фікстури в tests/fixtures/ надто загальні, тож різні тести, побудовані на них, здаються рецензентам дублікатами." },
          why: { en: "Reviewers found repeated scenarios, not merely similar setup, and the fixtures are used as intended.", uk: "Рецензенти знайшли повторені сценарії, а не лише схоже налаштування, і фікстури використовуються як задумано." }
        }
      ],
      explanation: {
        en: "Test generation can only avoid duplicates it can see. When a CI job sends only the module source, Claude has no view of the existing suite, so it proposes scenarios that are already covered, often under new names. Including the module's existing test files in context lets it target untested behaviour. Criteria for valuable tests and fixture documentation in CLAUDE.md improve quality further, but they cannot replace knowing what already exists.",
        uk: "Генерація тестів може уникати лише тих дублікатів, які бачить. Коли CI-завдання надсилає тільки код модуля, Claude не бачить наявного набору й пропонує вже покриті сценарії, часто під новими назвами. Додавання наявних тестових файлів модуля в контекст дає йому зосередитися на непокритій поведінці. Критерії цінних тестів і документація фікстур у CLAUDE.md ще більше поліпшують якість, але не замінюють знання того, що вже існує."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/headless", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-32",
      domain: "D4",
      ts: "4.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "Three months in, developers close most review threads without reading them. A security engineer re-checked 300 dismissed findings: 190 were comment-accuracy remarks, 91% of them wrong, while 27 of the 30 dismissed security findings were real, including an unescaped SQL filter that later reached production. Security precision has held at 92% since launch, and the pattern appears even on pull requests with only two findings. Developers say they stopped reading the bot weeks ago. What best explains why accurate security findings are dismissed?",
        uk: "Через три місяці після запуску розробники закривають більшість тредів рев'ю, не читаючи їх. Інженер з безпеки перевірив 300 відхилених знахідок: 190 були зауваженнями про точність коментарів, і 91% із них хибні, тоді як 27 із 30 відхилених знахідок безпеки виявилися справжніми, зокрема неекранований SQL-фільтр, який згодом потрапив у production. Точність знахідок безпеки тримається на рівні 92% від запуску, а та сама картина спостерігається навіть на pull request лише з двома знахідками. Розробники кажуть, що перестали читати бота кілька тижнів тому. Що найкраще пояснює, чому відхиляють точні знахідки безпеки?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The noisy comment-accuracy category has taught developers to distrust every bot finding, so the accurate security findings are now dismissed along with it.", uk: "Шумна категорія точності коментарів привчила розробників не довіряти жодній знахідці бота, тож точні знахідки безпеки тепер відхиляють разом із нею." },
          why: { en: "People judge the bot as a whole, so one category that is wrong nine times in ten drags down trust in the categories that are right.", uk: "Люди оцінюють бота загалом, тож одна категорія, що помиляється дев'ять разів із десяти, підриває довіру й до категорій, які мають рацію." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "The review posts too many findings on each pull request, so developers run out of attention and dismiss them in bulk whatever their category.", uk: "Рев'ю публікує забагато знахідок на кожен pull request, тож розробникам бракує уваги, і вони відхиляють їх гуртом незалежно від категорії." },
          why: { en: "Volume adds to fatigue, but the same dismissals happen on pull requests with only two findings, so the count alone does not explain them.", uk: "Обсяг додає втоми, але ті самі відхилення трапляються й на pull request лише з двома знахідками, тож сама кількість їх не пояснює." }
        },
        {
          key: false, code: "MA", near: false,
          text: { en: "The security criteria have drifted and now produce weaker findings, so developers are right to dismiss them and the security prompt needs rewriting.", uk: "Критерії безпеки змістилися й тепер дають слабші знахідки, тож розробники слушно їх відхиляють, а промпт для безпеки треба переписати." },
          why: { en: "Security precision has held at 92% and the re-check found 27 of 30 dismissed security findings real, so that category works.", uk: "Точність знахідок безпеки тримається на 92%, а перевірка показала, що 27 із 30 відхилених знахідок безпеки справжні, тож ця категорія працює." }
        },
        {
          key: false, code: "AG", near: false,
          text: { en: "Across all categories the bot is right most of the time, so the dismissals reflect developer carelessness rather than a problem the review could fix.", uk: "У всіх категоріях разом бот здебільшого має рацію, тож відхилення свідчать про неуважність розробників, а не про проблему, яку могло б виправити рев'ю." },
          why: { en: "An overall figure hides that one category is mostly wrong, and that category is what taught developers to stop reading.", uk: "Загальний показник приховує, що одна категорія здебільшого помиляється, і саме вона навчила розробників не читати." }
        }
      ],
      explanation: {
        en: "Developers judge a review bot as a whole, not category by category. When one category, here comment accuracy, is wrong nine times in ten, people learn to skip every bot thread, and accurate security findings are dismissed with the noise. So the fix starts with the noisy category, not with the security prompt, which is performing well. Volume is not the cause, since small pull requests show the same pattern, and an overall accuracy figure would hide the one failing category.",
        uk: "Розробники оцінюють бота рев'ю загалом, а не за окремими категоріями. Коли одна категорія, тут точність коментарів, помиляється дев'ять разів із десяти, люди звикають пропускати кожен тред бота, і точні знахідки безпеки відхиляють разом із шумом. Тож виправлення починається із шумної категорії, а не з промпту безпеки, який працює добре. Причина не в обсязі, бо малі pull request показують ту саму картину, а загальний показник точності приховав би одну категорію, що не працює."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S5-33",
      domain: "D4",
      ts: "4.3",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "The review returns findings through --json-schema: a findings array, each item with a severity, plus a top-level blocking boolean that the merge check reads. Every run parses. Yet in last month's 1,100 runs, 47 set blocking to false while listing a critical finding, and 12 of those pull requests merged with the bug. The schema already makes blocking a required boolean, and its description explains the rule. What is the most effective change?",
        uk: "Рев'ю повертає знахідки через --json-schema: масив findings, де кожен елемент має severity, плюс булеве поле верхнього рівня blocking, яке читає перевірка злиття. Кожен запуск успішно розбирається. Проте з 1100 запусків минулого місяця 47 встановили blocking у false, хоча містили критичну знахідку, і 12 із цих pull request злили разом із багом. Схема вже робить blocking обов'язковим булевим полем, а його опис пояснює правило. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Remove blocking from the schema and compute it in the merge script from the findings' severities, since a schema guarantees structure, not consistency.", uk: "Прибрати blocking зі схеми й обчислювати його в скрипті злиття із severity знахідок, адже схема гарантує структуру, а не узгодженість." },
          why: { en: "A value that follows deterministically from other fields is safest computed in code, which removes the contradiction entirely.", uk: "Значення, що детерміновано випливає з інших полів, найбезпечніше обчислювати в коді, і це повністю прибирає суперечність." }
        },
        {
          key: false, code: "O", near: true,
          text: { en: "Add a validator that detects when blocking contradicts the severities and retries the run with that specific error in the prompt.", uk: "Додати валідатор, що виявляє суперечність між blocking і severity, і повторювати запуск із цією конкретною помилкою в промпті." },
          why: { en: "It would catch the contradictions, but it adds retries and latency to keep the model computing a value code can derive exactly.", uk: "Це вловило б суперечності, але додає повтори й затримку лише для того, щоб модель і далі обчислювала значення, яке код може вивести точно." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Strengthen the field description to say blocking MUST be true whenever any finding is critical, and ask Claude to check this before answering.", uk: "Посилити опис поля: blocking MUST бути true, щойно будь-яка знахідка критична, і попросити Claude перевіряти це перед відповіддю." },
          why: { en: "The description already states the rule; stronger wording lowers the rate but cannot guarantee a gate that lets bugs merge.", uk: "Опис уже містить правило; сильніше формулювання знижує частоту, але не гарантує роботу шлюзу, через який зливаються баги." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Run the review on a larger model, which is less likely to contradict itself between the findings list and the summary field.", uk: "Запускати рев'ю на більшій моделі, яка рідше суперечить сама собі між списком знахідок і підсумковим полем." },
          why: { en: "A larger model may err less often, but any non-zero rate still lets critical bugs through a merge gate.", uk: "Більша модель може помилятися рідше, але будь-яка ненульова частота все одно пропускає критичні баги крізь шлюз злиття." }
        }
      ],
      explanation: {
        en: "JSON schemas, whether through tool use or --json-schema, remove syntax and structure errors but not semantic ones: a valid object can still contradict itself. When a field is a pure function of other fields, as blocking is of the severities, the most reliable fix is to compute it in code rather than ask the model for it. Validation with retries is right for errors code cannot correct, but here it adds cost to a problem code removes outright.",
        uk: "JSON-схеми, через tool use чи --json-schema, прибирають синтаксичні й структурні помилки, але не семантичні: валідний об'єкт усе одно може суперечити сам собі. Коли поле є чистою функцією інших полів, як blocking від severity, найнадійніше обчислювати його в коді, а не просити модель. Валідація з повторами доречна для помилок, яких код не може виправити, а тут вона додає витрат до проблеми, яку код прибирає повністю."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/headless", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"]
    },
    {
      id: "S5-34",
      domain: "D4",
      ts: "4.4",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "Each review finding returned through --json-schema has file, line, severity and message, and a validator already rejects lines outside the diff hunks. Still, developers report comments pinned to the wrong line: in a sample of 400 posted findings, 23 pointed two to ten lines away from the code they described, always inside a hunk, so the validator passed them. The script has the full diff but cannot tell which code a message refers to. What should you do first?",
        uk: "Кожна знахідка рев'ю, повернена через --json-schema, має file, line, severity і message, а валідатор уже відхиляє рядки поза hunk-ами diff. Проте розробники скаржаться на коментарі, прикріплені не до того рядка: у вибірці з 400 опублікованих знахідок 23 вказували на місце за два-десять рядків від описаного коду, завжди всередині hunk-а, тож валідатор їх пропускав. Скрипт має повний diff, але не може визначити, на який код посилається повідомлення. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Add a quoted_code field holding the exact source line each finding refers to, and have the script flag findings whose quote differs from that diff line.", uk: "Додати поле quoted_code з точним рядком коду, до якого належить кожна знахідка, і нехай скрипт позначає знахідки, чия цитата не збігається з цим рядком diff." },
          why: { en: "The quote states the same fact a second way, so code can compare it with the diff and catch every mismatch without another model call.", uk: "Цитата вдруге фіксує той самий факт іншим способом, тож код може звірити її з diff і впіймати кожну розбіжність без додаткового виклику моделі." }
        },
        {
          key: false, code: "O", near: true,
          text: { en: "Run a second Claude pass that reads each finding with the diff and confirms whether its line number points to the code it describes.", uk: "Запускати другий прохід Claude, який читає кожну знахідку разом із diff і підтверджує, чи її номер рядка вказує на описаний код." },
          why: { en: "It could catch the errors, but it adds a model call and minutes to a blocking check for something code can verify exactly.", uk: "Це могло б вловити помилки, але додає виклик моделі й хвилини до блокувальної перевірки заради того, що код може перевірити точно." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add to the prompt: 'Double-check every line number against the diff before you answer, and never guess a line.'", uk: "Додати до промпту: «Перед відповіддю перевір кожен номер рядка за diff і ніколи не вгадуй рядок»." },
          why: { en: "A reminder may lower the error rate, but wrong lines would still pass silently, since nothing checks the result.", uk: "Нагадування може знизити частку помилок, але хибні рядки й далі проходитимуть непомітно, бо результат ніщо не перевіряє." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Drop the line field and post every finding as a general pull request comment, so that no comment can ever be pinned to the wrong line.", uk: "Прибрати поле line й публікувати кожну знахідку як загальний коментар до pull request, щоб жоден коментар ніколи не опинився не на тому рядку." },
          why: { en: "It strips inline context from every finding to fix about 6% of them, which makes all the comments harder to act on.", uk: "Це позбавляє inline-контексту кожну знахідку заради виправлення приблизно 6% із них, і на всі коментарі стає важче реагувати." }
        }
      ],
      explanation: {
        en: "A schema proves that a finding is well formed, not that its line is right. A self-check field gives code something to compare: each finding states the line number and also quotes the code it means, so the script can match the quote against the diff, much as a stated total is checked against a computed one. Mismatches are caught deterministically and can be re-anchored or sent back with a specific error. A prompt reminder still fails silently, a second pass slows a blocking check, and dropping inline comments overreacts.",
        uk: "Схема доводить, що знахідка правильно сформована, але не те, що її рядок правильний. Поле самоперевірки дає коду що порівнювати: кожна знахідка вказує номер рядка й водночас цитує код, який має на увазі, тож скрипт може звірити цитату з diff, так само як заявлену суму звіряють з обчисленою. Розбіжності виявляються детерміновано, і такі знахідки можна переприв'язати або повернути з конкретною помилкою. Нагадування в промпті й далі збоїть непомітно, другий прохід сповільнює блокувальну перевірку, а відмова від inline-коментарів є надмірною реакцією."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://code.claude.com/docs/en/headless"]
    },
    {
      id: "S5-35",
      domain: "D4",
      ts: "4.5",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The platform team plans a one-off audit of all 12,000 source files for uses of a deprecated date library, sent through the Message Batches API. The rubric prompt is new: on 15 trial files, 4 results lacked required fields and 3 flagged wrapper calls the rubric meant to skip. The budget covers one full batch plus about 10% for resubmissions, and results are due in two weeks. Given this constraint, what should the team do?",
        uk: "Платформна команда планує разовий аудит усіх 12 000 файлів коду на використання застарілої бібліотеки дат через Message Batches API. Промпт із рубрикою новий: на 15 пробних файлах 4 результати не мали обов'язкових полів, а 3 позначили виклики обгорток, які рубрика мала пропускати. Бюджет покриває один повний пакет плюс близько 10% на повторні надсилання, а результати потрібні за два тижні. Що команді слід зробити з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Refine the prompt on a few hundred representative files until nearly all results pass, then submit the full batch once, resubmitting only the few failures.", uk: "Доопрацювати промпт на кількох сотнях репрезентативних файлів, доки майже всі результати не проходитимуть перевірку, а потім один раз надіслати повний пакет і повторно надіслати лише нечисленні збої." },
          why: { en: "Fixing the rubric on a cheap sample raises the first-pass success rate, so resubmissions stay within the 10% margin.", uk: "Виправлення рубрики на дешевій вибірці підвищує частку успіху з першого проходу, тож повторні надсилання вкладаються в запас 10%." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Fix the two problems the 15 trial files revealed, then submit all 12,000 files in one batch without a further trial run.", uk: "Виправити дві проблеми, які показали 15 пробних файлів, а потім надіслати всі 12 000 файлів одним пакетом без подальшого пробного запуску." },
          why: { en: "Fixing what the trial showed is right, but 15 files cannot show whether the fixes work or what else fails across 12,000 varied files.", uk: "Виправити показане пробою слушно, але 15 файлів не покажуть, чи спрацювали виправлення і що ще збоїть серед 12 000 різних файлів." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "Submit all 12,000 files now and rewrite the rubric from what the results show, since even a second full batch costs half the synchronous price.", uk: "Надіслати всі 12 000 файлів зараз і переписати рубрику за отриманими результатами, адже навіть другий повний пакет коштує половину синхронної ціни." },
          why: { en: "A second full batch doubles the spend, while the budget leaves only 10% beyond one batch for resubmissions.", uk: "Другий повний пакет подвоює витрати, а бюджет лишає понад один пакет лише 10% на повторні надсилання." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Run the full batch on a larger model, which should follow the new rubric's required fields and skip rules more reliably on the first pass.", uk: "Запустити повний пакет на більшій моделі, яка має надійніше дотримуватися обов'язкових полів і правил пропуску нової рубрики з першого проходу." },
          why: { en: "A larger model costs more per file and still cannot apply skip rules that the rubric itself leaves unclear.", uk: "Більша модель дорожча на кожен файл і однаково не застосує правила пропуску, які сама рубрика лишає нечіткими." }
        }
      ],
      explanation: {
        en: "The Message Batches API halves the price, but every failed request is paid for again when it is resubmitted. A new prompt is cheapest to debug on a sample: iterate on a few hundred representative files until required fields appear and skip rules hold, then send all 12,000 once. A high first-pass success rate keeps resubmissions within the 10% margin. Fixing only what 15 files showed leaves the fixes untested, submitting first and rewriting later pays for the whole run twice, and a larger model does not clarify the rubric.",
        uk: "Message Batches API удвічі знижує ціну, але кожен невдалий запит доводиться оплачувати знову під час повторного надсилання. Новий промпт найдешевше налагоджувати на вибірці: ітерувати на кількох сотнях репрезентативних файлів, доки не з'являтимуться обов'язкові поля й не виконуватимуться правила пропуску, а тоді один раз надіслати всі 12 000. Висока частка успіху з першого проходу тримає повторні надсилання в межах запасу 10%. Виправлення лише того, що показали 15 файлів, лишає виправлення неперевіреними, надсилання спершу й переписування потім оплачує весь запуск двічі, а більша модель не робить рубрику зрозумілішою."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/batch-processing", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-36",
      domain: "D4",
      ts: "4.6",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The review posts every finding inline, and developers dismiss 30% of them. A teammate proposes a verification pass: a separate Claude instance re-checks each finding against the code and reports a confidence score, with thresholds calibrated on 800 past findings that developers labelled accepted or dismissed. Findings above the threshold are posted inline; the rest go into one collapsed summary comment. The budget allows one extra call per run. What is the best assessment of the proposal?",
        uk: "Рев'ю публікує кожну знахідку inline, і розробники відхиляють 30% із них. Колега пропонує прохід перевірки: окремий екземпляр Claude повторно звіряє кожну знахідку з кодом і повідомляє оцінку впевненості, а пороги калібрують на 800 минулих знахідках, які розробники позначили як прийняті чи відхилені. Знахідки понад поріг публікуються inline, решта потрапляє в один згорнутий підсумковий коментар. Бюджет дозволяє один додатковий виклик на запуск. Як найкраще оцінити цю пропозицію?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Adopt it: an independent verification pass with thresholds calibrated on labelled findings routes attention by evidence, while low-confidence findings stay visible.", uk: "Прийняти: незалежний прохід перевірки з порогами, відкаліброваними на позначених знахідках, спрямовує увагу на підставі доказів, а знахідки з низькою впевненістю лишаються видимими." },
          why: { en: "Confidence becomes useful once it is calibrated against labelled outcomes, and the summary comment keeps borderline findings available.", uk: "Впевненість стає корисною, коли її відкалібровано за позначеними результатами, а підсумковий коментар зберігає доступ до межових знахідок." }
        },
        {
          key: false, code: "UC", near: true,
          text: { en: "Adopt it without calibration: the verifier's raw confidence scores can route findings directly, and labelling 800 findings is wasted effort.", uk: "Прийняти без калібрування: сирі оцінки впевненості перевіряльника можуть одразу спрямовувати знахідки, а позначення 800 знахідок є марною працею." },
          why: { en: "The verification pass is sound, but uncalibrated confidence is not a reliable routing signal; the labelled set is what makes the threshold meaningful.", uk: "Прохід перевірки слушний, але невідкалібрована впевненість не є надійним сигналом для маршрутизації; саме позначений набір робить поріг змістовним." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Reject it: model confidence is never reliable, so the team should only tighten the wording of the criteria in the review prompt.", uk: "Відхилити: впевненість моделі ніколи не надійна, тож команді слід лише посилити формулювання критеріїв у промпті рев'ю." },
          why: { en: "Calibration against labelled data is exactly what makes confidence usable, and the proposal already includes it.", uk: "Саме калібрування на позначених даних робить впевненість придатною до використання, і пропозиція вже його містить." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Reject it: findings below the threshold would be hidden from developers, so real bugs would be lost; keep posting everything inline.", uk: "Відхилити: знахідки нижче порогу буде приховано від розробників, тож справжні баги загубляться; і далі публікувати все inline." },
          why: { en: "Lower-confidence findings are not dropped; they move to a summary comment that developers can still read.", uk: "Знахідки з нижчою впевненістю не відкидаються; вони переходять у підсумковий коментар, який розробники все одно можуть прочитати." }
        }
      ],
      explanation: {
        en: "Multi-pass review can include a verification pass in which an independent instance, without the generator's reasoning, re-checks findings and reports confidence alongside each one. Raw confidence is poorly calibrated, but thresholds tuned on a labelled set of past outcomes turn it into a usable routing signal. Posting high-confidence findings inline and grouping the rest in a summary reduces noise without discarding anything, and the plan fits the stated budget.",
        uk: "Багатопрохідне рев'ю може містити прохід перевірки, у якому незалежний екземпляр без міркувань генератора повторно перевіряє знахідки й повідомляє впевненість для кожної. Сира впевненість погано відкалібрована, але пороги, налаштовані на позначеному наборі минулих результатів, перетворюють її на придатний сигнал для маршрутизації. Публікація знахідок із високою впевненістю inline і групування решти в підсумку зменшують шум, нічого не відкидаючи, і план вкладається у вказаний бюджет."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S5-37",
      domain: "D5",
      ts: "5.1",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "On large pull requests, the integration pass receives the per-file summaries concatenated in alphabetical file order, often 25 to 30 summaries and about 40,000 tokens. Against 60 seeded cross-file bugs, it caught 81% of those whose summaries sat among the first or last five files, but only 34% of those in the middle. Each summary is accurate and lists the file's changed interfaces in its final paragraph. What is the most effective change?",
        uk: "На великих pull request інтеграційний прохід отримує пофайлові підсумки, склеєні в абетковому порядку файлів, часто 25–30 підсумків і близько 40 000 токенів. На 60 навмисно внесених міжфайлових багах він виявив 81% тих, чиї підсумки стояли серед перших або останніх п'яти файлів, але лише 34% тих, що були посередині. Кожен підсумок точний і перелічує змінені інтерфейси файлу в останньому абзаці. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Open the input with a key-changes section that lists every changed interface across files, and give each file's summary an explicit header with its path.", uk: "Починати вхід розділом ключових змін, що перелічує всі змінені інтерфейси в усіх файлах, а підсумок кожного файлу позначати явним заголовком із його шляхом." },
          why: { en: "Key facts at the start are reliably processed, and clear headers make the detailed middle sections easy to locate.", uk: "Ключові факти на початку обробляються надійно, а чіткі заголовки роблять детальні середні розділи легкими для пошуку." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Run the integration pass on a model with a larger context window, so that all 30 summaries fit with plenty of room to spare.", uk: "Запускати інтеграційний прохід на моделі з більшим контекстним вікном, щоб усі 30 підсумків уміщалися з великим запасом." },
          why: { en: "The input already fits; the loss comes from position in a long input, which a bigger window does not change.", uk: "Вхід уже вміщається; втрата виникає через позицію в довгому вході, а більше вікно цього не змінює." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Split the integration pass into three passes over about ten summaries each, so that no single input has a long middle section.", uk: "Розділити інтеграційний прохід на три проходи приблизно по десять підсумків, щоб жоден окремий вхід не мав довгої середини." },
          why: { en: "Shorter inputs reduce the middle effect, but bugs that span files in different groups would no longer be visible to any pass.", uk: "Коротші входи зменшують ефект середини, але баги, що охоплюють файли з різних груп, уже не побачить жоден прохід." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Shuffle the summaries into a random order on every run, so that the same files are not always stuck in the middle of the input.", uk: "Щоразу перемішувати підсумки у випадковому порядку, щоб ті самі файли не застрягали постійно посередині входу." },
          why: { en: "Shuffling only changes which bugs are missed on each run; the middle of the input is still processed poorly.", uk: "Перемішування лише змінює, які баги пропускаються в кожному запуску; середина входу так само обробляється погано." }
        }
      ],
      explanation: {
        en: "Models process the beginning and end of a long input reliably but may miss material in the middle. Here the crucial facts, the changed interfaces, are buried at the end of summaries that themselves sit in the middle. Putting a summary of key changes at the start and organising the detail under explicit headers mitigates the position effect while keeping every file in one cross-file view, which splitting the pass would lose.",
        uk: "Моделі надійно обробляють початок і кінець довгого входу, але можуть пропускати матеріал посередині. Тут найважливіші факти, змінені інтерфейси, сховано в кінці підсумків, які самі стоять посередині. Підсумок ключових змін на початку й упорядкування деталей під явними заголовками пом'якшують ефект позиції й зберігають усі файли в одному міжфайловому огляді, який поділ проходу втратив би."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/long-context-tips", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-38",
      domain: "D5",
      ts: "5.2",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "When a generated test fails, the nightly job decides whether to fix the test, fix the code, or stop and flag the module's owner. Last month it changed source code in 7 cases where a docstring and the code disagreed, and 3 of those changes altered intended rounding behaviour; meanwhile it flagged owners for 22 trivial failures such as a missing fixture import. Its prompt says only 'escalate when appropriate'. What is the most maintainable fix?",
        uk: "Коли згенерований тест падає, нічне завдання вирішує, чи виправити тест, чи виправити код, чи зупинитися й позначити проблему для власника модуля. Минулого місяця воно змінило код у 7 випадках, коли docstring і код суперечили одне одному, і 3 з цих змін порушили задуману поведінку округлення; водночас воно позначило власникам 22 тривіальні збої, як-от пропущений імпорт фікстури. Його промпт каже лише «escalate when appropriate». Яке виправлення найпростіше в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Write explicit criteria for when to flag the owner, such as code contradicting its docs or unspecified behaviour, with a few examples of fixing versus flagging.", uk: "Записати явні критерії, коли позначати проблему власникові, як-от код суперечить своїй документації чи поведінку не визначено, з кількома прикладами виправлення й позначення." },
          why: { en: "Clear triggers with examples let the job resolve routine failures itself and escalate when the intended behaviour is ambiguous.", uk: "Чіткі тригери з прикладами дають завданню самому розв'язувати рутинні збої й ескалювати, коли задумана поведінка неоднозначна." }
        },
        {
          key: false, code: "XT", near: true,
          text: { en: "Forbid the job from editing any source file, so that it may change only tests, and flag the owner whenever a test still fails.", uk: "Заборонити завданню редагувати будь-які файли коду, щоб воно могло змінювати лише тести, і позначати проблему власникові щоразу, коли тест і далі падає." },
          why: { en: "It stops the harmful code edits, but every trivial failure now reaches the owners, who already receive too many flags.", uk: "Це зупиняє шкідливі правки коду, але тепер кожен тривіальний збій доходить до власників, які й так отримують забагато позначок." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Have the job rate its confidence in each planned fix and flag the owner whenever that confidence is below 0.7.", uk: "Нехай завдання оцінює свою впевненість у кожному запланованому виправленні й позначає проблему власникові, коли впевненість нижча за 0,7." },
          why: { en: "Self-rated confidence does not track whether the intended behaviour is specified, so ambiguous cases can still be fixed confidently.", uk: "Самооцінка впевненості не відображає, чи визначено задуману поведінку, тож неоднозначні випадки й далі можуть упевнено «виправлятися»." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Train a separate classifier on last month's cases that reads each failure and decides between fixing and flagging before the job acts.", uk: "Навчити окремий класифікатор на випадках минулого місяця, який читає кожен збій і вирішує між виправленням і позначенням, перш ніж завдання діє." },
          why: { en: "A trained classifier is heavy infrastructure to maintain when explicit criteria in the prompt have not yet been tried.", uk: "Навчений класифікатор є важкою інфраструктурою для підтримки, коли явні критерії в промпті ще навіть не випробувано." }
        }
      ],
      explanation: {
        en: "Escalation works when the triggers are explicit. 'Escalate when appropriate' leaves the job to guess, so it guesses wrong in both directions. Criteria that name the real triggers, such as code that contradicts its documentation or behaviour the specification leaves open, plus a few examples contrasting cases to fix with cases to flag, make the boundary clear and are easy to update as new cases appear.",
        uk: "Ескалація працює, коли тригери явні. «Escalate when appropriate» змушує завдання вгадувати, і воно помиляється в обидва боки. Критерії, що називають справжні тригери, як-от код, що суперечить своїй документації, чи поведінку, яку специфікація лишає відкритою, плюс кілька прикладів, що протиставляють випадки для виправлення й для позначення, роблять межу чіткою і їх легко оновлювати, коли з'являються нові випадки."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S5-39",
      domain: "D5",
      ts: "5.3",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "A release-readiness job built on the Agent SDK sends subagents to check dependencies, licences and migrations for nine services, and its report is read at the 10:00 release meeting. This morning the advisory feed timed out for two services even after the dependency subagent's own retries; the coordinator left those two out, and the report states 'No vulnerable dependencies found.' The meeting starts in 40 minutes. What is the best way to recover?",
        uk: "Завдання готовності до релізу на Agent SDK надсилає субагентів перевіряти залежності, ліцензії та міграції дев'яти сервісів, а його звіт читають на релізній зустрічі о 10:00. Сьогодні вранці фід вразливостей завершився тайм-аутом для двох сервісів навіть після власних повторів субагента залежностей; координатор пропустив ці два, і звіт стверджує «No vulnerable dependencies found.» Зустріч починається за 40 хвилин. Як найкраще відновитися?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Publish the report with its verified results, and mark the two services' dependency checks as not performed, with the error, what was tried and when to re-check.", uk: "Опублікувати звіт із перевіреними результатами, а перевірки залежностей двох сервісів позначити як невиконані, з помилкою, тим, що пробували, і часом повторної перевірки." },
          why: { en: "Coverage annotations keep the meeting's information accurate: what is verified stands, and the gap is visible for a decision.", uk: "Анотації покриття зберігають точність інформації для зустрічі: перевірене лишається в силі, а прогалина видима для рішення." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Withdraw the whole report and postpone the release meeting until every check for all nine services has completed successfully.", uk: "Відкликати весь звіт і перенести релізну зустріч, доки кожна перевірка для всіх дев'яти сервісів не завершиться успішно." },
          why: { en: "One feed outage for two services does not invalidate the other checks, so discarding everything overreacts.", uk: "Збій одного фіду для двох сервісів не знецінює решту перевірок, тож відкидання всього є надмірною реакцією." }
        },
        {
          key: false, code: "SC", near: false,
          text: { en: "Keep the report as it is, since all the other checks passed, and quietly re-run the two dependency checks after the meeting.", uk: "Лишити звіт як є, адже всі інші перевірки пройшли, і тихо перезапустити дві перевірки залежностей після зустрічі." },
          why: { en: "The meeting would decide on a claim of no vulnerable dependencies that was never verified for two services.", uk: "Зустріч ухвалювала б рішення на підставі твердження про відсутність вразливих залежностей, яке для двох сервісів ніхто не перевіряв." }
        },
        {
          key: false, code: "TM", near: true,
          text: { en: "Have the coordinator keep retrying the two dependency checks in a loop until they succeed, and publish the report to the meeting only once both have passed.", uk: "Доручити координаторові й далі повторювати дві перевірки залежностей у циклі до успіху й опублікувати звіт для зустрічі лише тоді, коли обидві пройдуть." },
          why: { en: "Another attempt is reasonable, but waiting on a feed that already failed its retries risks having no report at all in 40 minutes.", uk: "Ще одна спроба доречна, але очікування на фід, який уже провалив повтори, ризикує лишити зустріч за 40 хвилин узагалі без звіту." }
        }
      ],
      explanation: {
        en: "Dropping failed checks and reporting the rest as complete turns an access failure into a false 'all clear'. Good error propagation keeps the failure visible: the report carries the verified findings and annotates which areas have gaps, why, and what was attempted, so the release meeting can decide with accurate information. Suppressing the gap and abandoning the whole report are both anti-patterns, and waiting indefinitely ignores the deadline.",
        uk: "Відкидання невдалих перевірок і подання решти як повної перетворює збій доступу на хибне «все гаразд». Добре поширення помилок лишає збій видимим: звіт містить перевірені знахідки й анотує, де є прогалини, чому і що пробували, тож релізна зустріч ухвалює рішення на точних даних. Приховування прогалини й відмова від усього звіту однаково є антипатернами, а безкінечне очікування ігнорує строк."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents", "https://www.anthropic.com/engineering/multi-agent-research-system"]
    },
    {
      id: "S5-40",
      domain: "D5",
      ts: "5.6",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The release-readiness job merges two advisory feeds into one structured list per library. For one library, feed A says version 4.2.1 fixes a remote-code-execution flaw, while feed B lists all 4.2.x versions as affected. The report flagged a contradiction and held the release for a day; later it turned out that feed B's entry was eight months older than feed A's. A teammate proposes dropping feed B and keeping only feed A, which is usually more accurate. What is the best assessment of the proposal?",
        uk: "Завдання готовності до релізу зводить два фіди вразливостей в один структурований список для кожної бібліотеки. Для однієї бібліотеки фід A каже, що версія 4.2.1 виправляє вразливість віддаленого виконання коду, а фід B позначає всі версії 4.2.x як вразливі. Звіт позначив це як суперечність і затримав реліз на день; згодом з'ясувалося, що запис фіду B був на вісім місяців старший за запис фіду A. Колега пропонує відмовитися від фіду B і лишити тільки фід A, який зазвичай точніший. Як найкраще оцінити цю пропозицію?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Reject it: require each feed's publication date in the structured entries, so the synthesis can see that a later fix supersedes an older listing.", uk: "Відхилити: вимагати дату публікації кожного фіду в структурованих записах, щоб зведення бачило, що пізніше виправлення замінює старіший запис." },
          why: { en: "With dates, a temporal difference reads as an update rather than a conflict, and both feeds' coverage is kept.", uk: "З датами часова різниця читається як оновлення, а не як суперечність, і покриття обох фідів зберігається." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Adopt it: a single feed can never contradict itself, and feed A has clearly been the more accurate of the two feeds over the past year.", uk: "Прийняти: один фід ніколи не суперечитиме сам собі, а фід A протягом минулого року явно був точнішим із двох фідів." },
          why: { en: "It removes the false alarm by losing every advisory that only feed B carries, which creates a new blind spot.", uk: "Це прибирає хибну тривогу ціною втрати кожного попередження, яке є лише у фіді B, і створює нову сліпу зону." }
        },
        {
          key: false, code: "SC", near: true,
          text: { en: "Keep both feeds, but always take feed A's value when they disagree and record feed B's entry only in a debug log.", uk: "Лишити обидва фіди, але за розбіжності завжди брати значення фіду A, а запис фіду B фіксувати лише в журналі налагодження." },
          why: { en: "Coverage is kept, but a fixed preference hides real conflicts when feed B is the newer source and feed A is stale.", uk: "Покриття зберігається, але фіксована перевага ховає справжні суперечності, коли новішим джерелом є фід B, а фід A застарів." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Reject it, and hold every release that has conflicting advisory data until a security engineer reconciles the two feeds by hand.", uk: "Відхилити й затримувати кожен реліз із суперечливими даними про вразливості, доки інженер безпеки вручну не узгодить обидва фіди." },
          why: { en: "Manual reconciliation of every disagreement repeats the delay, when dates would resolve most of them automatically.", uk: "Ручне узгодження кожної розбіжності повторює затримку, тоді як дати розв'язали б більшість із них автоматично." }
        }
      ],
      explanation: {
        en: "Findings from different sources may differ simply because they were published at different times. Requiring publication or collection dates in the structured output lets the synthesis read a later fix as superseding an older listing rather than as a contradiction. Real conflicts between sources of the same period should still be annotated with their attribution, not settled by a fixed preference or by dropping one source.",
        uk: "Знахідки з різних джерел можуть різнитися просто тому, що їх опубліковано в різний час. Вимога дат публікації чи збирання в структурованому виводі дає зведенню прочитати пізніше виправлення як таке, що замінює старіший запис, а не як суперечність. Справжні суперечності між джерелами того самого періоду все одно слід анотувати з атрибуцією, а не розв'язувати фіксованою перевагою чи відкиданням одного джерела."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/multi-agent-research-system", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    }
  ]
});
