(window.EXAM_BANK = window.EXAM_BANK || []).push({
  scenario: {
    id: "S5",
    title: { en: "Claude Code for Continuous Integration", uk: "Claude Code для безперервної інтеграції" },
    text: {
      en: "Your team maintains a TypeScript and Python monorepo for a freight-booking platform that merges about 40 pull requests a day. You are adding Claude Code to its CI pipeline. On every pull request, a review job runs Claude Code non-interactively and posts its findings as inline comments; the check blocks merging until it reports, so it must finish within a few minutes. A nightly job generates unit tests for the modules changed that day, and a weekly audit scans the whole repository for risky patterns. Developers stopped trusting an earlier bot that flooded pull requests with style remarks, so the new review must give actionable feedback with few false positives. The repository has a root CLAUDE.md, shared test fixtures under tests/fixtures/, and a platform team that owns the CI configuration and the monthly model budget.",
      uk: "Ваша команда підтримує монорепозиторій на TypeScript і Python для платформи бронювання вантажних перевезень, у який щодня зливають близько 40 pull request. Ви вбудовуєте Claude Code в його CI-конвеєр. На кожен pull request завдання рев'ю запускає Claude Code в неінтерактивному режимі й публікує свої знахідки як inline-коментарі; ця перевірка блокує злиття, доки не відзвітує, тож має завершуватися за кілька хвилин. Нічне завдання генерує модульні тести для модулів, змінених за день, а щотижневий аудит сканує весь репозиторій на ризиковані патерни. Розробники перестали довіряти попередньому боту, який засипав pull request зауваженнями про стиль, тому нове рев'ю має давати практичні зауваження з мінімумом хибних спрацювань. У репозиторії є кореневий CLAUDE.md, спільні тестові фікстури в tests/fixtures/ і платформна команда, яка відповідає за конфігурацію CI та місячний бюджет на модель."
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
    }
  ]
});
