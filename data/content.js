window.PREP_CONTENT = {
  version: 2,
  exam: {
    name: { en: "Claude Certified Architect – Foundations", uk: "Claude Certified Architect – Foundations" },
    facts: [
      { en: "60 scenario-based multiple-choice questions, one correct answer each (v1.2 dropped multiple-response)", uk: "60 сценарних питань з вибором однієї правильної відповіді (у v1.2 прибрали multiple-response)" },
      { en: "120 minutes for the questions; with the NDA, instructions and survey, about 135 minutes in the chair", uk: "120 хвилин на питання; разом з NDA, інструкціями й опитуванням близько 135 хвилин у кріслі" },
      { en: "4 of the 6 production scenarios are picked at random for each sitting", uk: "На кожен іспит випадково обирають 4 з 6 продакшн-сценаріїв" },
      { en: "Scaled score 100-1000, pass at 720; the report shows pass/fail plus percent correct per domain", uk: "Масштабований бал 100–1000, прохідний 720; у звіті pass/fail і відсоток правильних відповідей за кожним доменом" },
      { en: "Delivered by Pearson VUE, online (OnVUE) or at a test centre; closed book: no Claude, no docs, no notes", uk: "Проводить Pearson VUE, онлайн через OnVUE або в тестовому центрі; закрита книга: без Claude, документації й нотаток" },
      { en: "In English or Japanese; fee 125 USD (partner discounts may apply)", uk: "Англійською або японською; ціна 125 USD (для партнерів можливі знижки)" },
      { en: "Open to Claude Partner Network members only, booked through the Partner Academy with a company email", uk: "Лише для учасників Claude Partner Network, запис через Partner Academy з корпоративною поштою" },
      { en: "Valid 12 months; on-time renewal is a free, non-proctored assessment", uk: "Діє 12 місяців; вчасне продовження: безкоштовна оцінка без проктора" },
      { en: "Retakes after 14, 30, then 90 days; at most 4 attempts in 12 months, each one paid", uk: "Перескладання через 14, 30, а потім 90 днів; не більше 4 спроб за 12 місяців, кожна платна" },
      { en: "Not tested: fine-tuning, MCP server hosting, rate limits and pricing, tokenization, vision, computer use, streaming, cloud provider setup; prompt caching only by name", uk: "Не перевіряють: fine-tuning, хостинг MCP-серверів, rate limits і ціни, токенізацію, vision, computer use, streaming, налаштування хмарних провайдерів; про prompt caching досить знати, що він є" }
    ],
    note: {
      en: "Facts come from the official exam guide v1.2 (December 2026) and the partner certification FAQ. The guide can change without notice: check it again before you book.",
      uk: "Факти взято з офіційного exam guide v1.2 (грудень 2026) і FAQ партнерських сертифікацій. Гайд може змінитися без попередження: перевір його ще раз перед записом."
    }
  },

  plan: [
    {
      id: "w0",
      title: { en: "Week 0 · Access and the official guide", uk: "Тиждень 0 · Доступ і офіційний гайд" },
      items: [
        { id: "w0-1", text: { en: "Check that your company is in the Claude Partner Network (the exam is partner-only)", uk: "Перевірити, чи компанія є в Claude Partner Network (іспит лише для партнерів)" } },
        { id: "w0-2", text: { en: "Sign in to the Partner Academy with your company email", uk: "Зайти в Partner Academy з корпоративною поштою" } },
        { id: "w0-3", text: { en: "Read exam guide v1.2 end to end, including the in-scope and out-of-scope lists", uk: "Прочитати exam guide v1.2 від початку до кінця, разом зі списками тем, які входять і не входять в іспит" } },
        { id: "w0-4", text: { en: "Solve the guide's 12 sample questions, then write down why each wrong option is wrong", uk: "Розв'язати 12 зразкових питань з гайду й записати, чому кожен хибний варіант хибний" } },
        { id: "w0-5", text: { en: "Skim the 30 task statements in Topics and note in each one what you cannot explain yet", uk: "Переглянути 30 task statements у вкладці «Теми» і в нотатці до кожного записати, чого поки не можеш пояснити" } }
      ]
    },
    {
      id: "w1",
      title: { en: "Week 1 · D1 Agentic architecture (27%, the heaviest domain)", uk: "Тиждень 1 · D1 Агентна архітектура (27%, найбільша вага)" },
      items: [
        { id: "w1-1", text: { en: "Course: Building with the Claude API (tool use and the agentic loop)", uk: "Курс: Building with the Claude API (tool use і агентний цикл)" } },
        { id: "w1-2", text: { en: "Read the Agent SDK docs on the agent loop, subagents, hooks and sessions, plus Building effective agents", uk: "Прочитати документацію Agent SDK про агентний цикл, субагентів, hooks і сесії, а також Building effective agents" } },
        { id: "w1-3", text: { en: "Study task statements 1.1-1.7; for each, note when the pattern fits and which tempting alternative is wrong", uk: "Розібрати task statements 1.1–1.7; до кожного записати, коли патерн доречний і яка спокуслива альтернатива хибна" } },
        { id: "w1-4", text: { en: "Guide exercise 1: a support agent with 3-4 MCP tools (two of them deliberately similar), a stop_reason loop, typed errors with a retryable flag and a hook that blocks over-limit actions and escalates; test it with multi-issue messages", uk: "Вправа 1 з гайду: агент підтримки з 3–4 MCP tools (два навмисно схожі), цикл на stop_reason, типізовані помилки з прапорцем retryable і hook, що блокує дії понад ліміт та ескалює; перевірити на повідомленнях із кількома проблемами" } }
      ]
    },
    {
      id: "w2",
      title: { en: "Week 2 · D3 Claude Code (20%, where most points are lost)", uk: "Тиждень 2 · D3 Claude Code (20%, тут гублять найбільше балів)" },
      items: [
        { id: "w2-1", text: { en: "Courses: Claude Code in Action and Introduction to Agent Skills", uk: "Курси: Claude Code in Action та Introduction to Agent Skills" } },
        { id: "w2-2", text: { en: "Study task statements 3.1-3.6 with the v1.2 additions: CLAUDE.md vs permission rules vs hooks, --max-turns, --max-budget-usd, --system-prompt / --append-system-prompt, REVIEW.md", uk: "Розібрати task statements 3.1–3.6 разом із доповненнями v1.2: CLAUDE.md, permission rules чи hooks, --max-turns, --max-budget-usd, --system-prompt / --append-system-prompt, REVIEW.md" } },
        { id: "w2-3", text: { en: "Drill: write 10 team requirements and assign each to CLAUDE.md (preference), a settings permission rule (prohibition) or a hook (must run every time)", uk: "Тренування: записати 10 командних вимог і для кожної обрати CLAUDE.md (побажання), permission rule у settings (заборона) чи hook (дія, що має виконуватися щоразу)" } },
        { id: "w2-4", text: { en: "Guide exercise 2: set up a team repo with a project CLAUDE.md, path-scoped .claude/rules/, a skill with context: fork and allowed-tools, a shared .mcp.json using env vars and a personal server in ~/.claude.json; compare plan mode and direct execution on a small, a large and an open-ended task", uk: "Вправа 2 з гайду: налаштувати репозиторій для команди: project CLAUDE.md, .claude/rules/ з paths, skill з context: fork і allowed-tools, спільний .mcp.json зі змінними середовища та особистий сервер у ~/.claude.json; порівняти plan mode і пряме виконання на малій, великій і відкритій задачі" } },
        { id: "w2-5", text: { en: "CI build: run claude -p with --output-format json and --json-schema, cap it with --max-turns and --max-budget-usd, add a REVIEW.md, and review with a separate instance from the one that wrote the code", uk: "Збірка для CI: запустити claude -p з --output-format json і --json-schema, обмежити через --max-turns і --max-budget-usd, додати REVIEW.md і робити рев'ю окремим інстансом, а не тим, що писав код" } }
      ]
    },
    {
      id: "w3",
      title: { en: "Week 3 · D2 Tools and MCP (18%) + D4 Prompts and structured output (20%)", uk: "Тиждень 3 · D2 Tools і MCP (18%) + D4 Промпти і structured output (20%)" },
      items: [
        { id: "w3-1", text: { en: "Course: Introduction to Model Context Protocol (focus on tools, resources and errors; skip server hosting and transport details)", uk: "Курс: Introduction to Model Context Protocol (фокус на tools, resources і помилках; хостинг серверів і деталі транспортів пропустити)" } },
        { id: "w3-2", text: { en: "Study task statements 2.1-2.5 and read Writing effective tools for agents", uk: "Розібрати task statements 2.1–2.5 і прочитати Writing effective tools for agents" } },
        { id: "w3-3", text: { en: "Tool drill: give an agent two look-alike tools, send ambiguous requests, and rewrite names and descriptions until it picks the right one reliably", uk: "Тренування з tools: дати агенту два схожі tools, надсилати неоднозначні запити й переписувати назви та описи, доки він не почне надійно обирати правильний" } },
        { id: "w3-4", text: { en: "Study task statements 4.1-4.6", uk: "Розібрати task statements 4.1–4.6" } },
        { id: "w3-5", text: { en: "Guide exercise 3: an extraction pipeline whose schema has required, optional, nullable and \"other\" + detail fields, a retry loop that feeds validation errors back, few-shot examples for varied layouts, a 100-document batch with resubmission by custom_id, and confidence-based human review", uk: "Вправа 3 з гайду: extraction-пайплайн зі схемою, де є required, optional і nullable поля та \"other\" + деталі, retry-цикл, що повертає моделі помилки валідації, few-shot приклади для різних форматів, batch на 100 документів з повторною відправкою за custom_id і людське рев'ю за рівнем впевненості" } }
      ]
    },
    {
      id: "w4",
      title: { en: "Week 4 · D5 Context and reliability (15%) + scenarios + first mock", uk: "Тиждень 4 · D5 Контекст і надійність (15%) + сценарії + перший макет" },
      items: [
        { id: "w4-1", text: { en: "Study task statements 5.1-5.6 with the v1.2 additions in 5.1 (sliding windows, context used by tool definitions); D5 is often underrated, so give it full time", uk: "Розібрати task statements 5.1–5.6 разом із доповненнями v1.2 у 5.1 (sliding windows, контекст, який займають визначення tools); D5 часто недооцінюють, тож дай йому повний час" } },
        { id: "w4-2", text: { en: "Read Effective context engineering for AI agents and How we built our multi-agent research system", uk: "Прочитати Effective context engineering for AI agents і How we built our multi-agent research system" } },
        { id: "w4-3", text: { en: "Guide exercise 4: a research coordinator with at least two subagents: Task in allowedTools, findings passed in prompts, parallel Task calls in one response, claim + source + date output, a simulated subagent timeout with partial results and coverage gaps, and two conflicting statistics kept with attribution", uk: "Вправа 4 з гайду: дослідницький координатор щонайменше з двома субагентами: Task в allowedTools, знахідки передаються в промптах, паралельні виклики Task в одній відповіді, вивід у вигляді твердження + джерело + дата, імітований timeout субагента з частковими результатами й позначеними прогалинами, дві суперечливі статистики, збережені з атрибуцією" } },
        { id: "w4-4", text: { en: "Sketch all 6 exam scenarios, one page each: agents, tools, gates and hooks, escalation points, places where context can get lost", uk: "Накреслити всі 6 сценаріїв іспиту, по сторінці на кожен: агенти, tools, gates і hooks, точки ескалації, місця, де може загубитися контекст" } },
        { id: "w4-5", text: { en: "First timed mock in this app (60 questions, 120 minutes, no notes); log each miss with its domain and why the wrong option looked right", uk: "Перший макет на час у цьому застосунку (60 питань, 120 хвилин, без нотаток); кожну помилку записати з доменом і з тим, чому хибний варіант здавався правильним" } }
      ]
    },
    {
      id: "w5",
      title: { en: "Week 5 · Mocks to target, weak domains, exam day", uk: "Тиждень 5 · Макети до цілі, слабкі домени, день іспиту" },
      items: [
        { id: "w5-1", text: { en: "Timed mocks in this app until you score 852+ (about 51/60) on two consecutive fresh mock forms; third-party mock scores do not predict the real scaled score", uk: "Макети на час у цьому застосунку, доки не набереш 852+ (близько 51/60) на двох нових формах поспіль; бали сторонніх макетів не передбачають реального масштабованого балу" } },
        { id: "w5-2", text: { en: "Review every option of every mock question, including the ones you got right, and keep an error log by mistake type", uk: "Розібрати кожен варіант кожного питання макета, навіть там, де відповів правильно, і вести журнал помилок за їхнім типом" } },
        { id: "w5-3", text: { en: "Revisit your two weakest domains from the mocks (often D3 and D5): reread their task statements and redo the matching exercise steps", uk: "Повернутися до двох найслабших доменів за макетами (часто D3 і D5): перечитати їхні task statements і повторити відповідні кроки вправ" } },
        { id: "w5-4", text: { en: "Exam profile in the Partner Academy: name in Latin script, exactly as on your photo ID; you can change it yourself only once", uk: "Профіль іспиту в Partner Academy: ім'я латиницею, точно як у документі з фото; самостійно змінити його можна лише раз" } },
        { id: "w5-5", text: { en: "Book through the Partner Academy and Pearson VUE: OnVUE or a test centre, English or Japanese; OnVUE can be moved up to 1 hour before, a test centre up to 48 hours before", uk: "Записатися через Partner Academy і Pearson VUE: OnVUE чи тестовий центр, англійська чи японська; OnVUE можна перенести не пізніше ніж за 1 годину, тестовий центр не пізніше ніж за 48 годин" } },
        { id: "w5-6", text: { en: "OnVUE: run the Pearson system test on the same computer and network; prepare a quiet, well-lit room and a clear desk with no second monitor", uk: "OnVUE: пройти system test Pearson на тому самому комп'ютері й у тій самій мережі; підготувати тиху, добре освітлену кімнату і чистий стіл без другого монітора" } },
        { id: "w5-7", text: { en: "Stable power and internet: charger plugged in, router within reach; on macOS silence notifications first, because system banners can cover the timer", uk: "Стабільне живлення й інтернет: зарядка підключена, роутер поруч; на macOS заздалегідь вимкнути сповіщення, бо системні банери можуть перекрити таймер" } },
        { id: "w5-8", text: { en: "Exam day: start check-in 30 minutes early with a valid government photo ID; about 2 minutes per question, flag hard ones and move on, keep 10-20 minutes for flagged items", uk: "День іспиту: почати check-in за 30 хвилин, мати чинний державний документ з фото; близько 2 хвилин на питання, складні позначати й іти далі, лишити 10–20 хвилин на позначені" } }
      ]
    }
  ],

  domains: [
    {
      id: "d1",
      weight: 27,
      title: { en: "Agentic Architecture & Orchestration", uk: "Агентна архітектура й оркестрація" },
      topics: [
        {
          id: "ts-1.1",
          text: { en: "1.1 Agentic loops and stop_reason", uk: "1.1 Агентний цикл і stop_reason" },
          desc: {
            en: "Drive the loop by stop_reason: while it is \"tool_use\", run the requested tools and append their results to the history; stop on \"end_turn\". Let the model choose the next tool instead of a hard-coded sequence, and never end the loop on text cues, on the presence of assistant text or on an iteration cap used as the main stop.",
            uk: "Циклом керує stop_reason: поки він \"tool_use\", виконуй запитані tools і додавай їхні результати в історію; на \"end_turn\" зупиняйся. Наступний tool обирає модель, а не жорстко заданий порядок; не завершуй цикл за фразами в тексті, за наявністю тексту відповіді чи за лімітом ітерацій як основним механізмом."
          }
        },
        {
          id: "ts-1.2",
          text: { en: "1.2 Coordinator and subagents (hub and spoke)", uk: "1.2 Координатор і субагенти (hub-and-spoke)" },
          desc: {
            en: "All subagent traffic, error handling and routing go through the coordinator, and each subagent starts with its own isolated context. The coordinator breaks the query down, calls only the subagents it needs, splits scope so work neither overlaps nor gets too narrow, and loops back to fill gaps it finds in the synthesis.",
            uk: "Уся комунікація субагентів, обробка помилок і маршрутизація йдуть через координатора, а кожен субагент стартує з власним ізольованим контекстом. Координатор розкладає запит, викликає лише потрібних субагентів, ділить обсяг без дублювання і без надто вузького покриття та повертається, щоб закрити прогалини, знайдені в синтезі."
          }
        },
        {
          id: "ts-1.3",
          text: { en: "1.3 Spawning subagents and passing context", uk: "1.3 Запуск субагентів і передача контексту" },
          desc: {
            en: "Subagents are spawned through the Task tool, so the coordinator's allowedTools must include \"Task\"; an AgentDefinition sets each one's description, system prompt and tool limits. Put everything a subagent needs into its prompt, keep content apart from metadata such as source and page, issue parallel Task calls in one response, and give goals and quality bars rather than step lists.",
            uk: "Субагентів запускають через Task tool, тому allowedTools координатора має містити \"Task\"; AgentDefinition задає кожному опис, system prompt і обмеження tools. Усе потрібне субагенту передавай прямо в його промпт, відокремлюй зміст від метаданих (джерело, сторінка), паралельні виклики Task роби в одній відповіді, а замість покрокових інструкцій давай цілі й критерії якості."
          }
        },
        {
          id: "ts-1.4",
          text: { en: "1.4 Enforced workflow steps and human handoff", uk: "1.4 Примусовий порядок кроків і передача людині" },
          desc: {
            en: "When an order of steps must always hold, such as verifying identity before a refund, enforce it in code with prerequisite gates, because prompt instructions alone still fail sometimes. Split multi-issue requests into separate items, and when escalating, give the human a structured summary (customer ID, root cause, amount, recommended action), since they cannot see the transcript.",
            uk: "Якщо порядок кроків має дотримуватися завжди, наприклад верифікація перед refund, забезпечуй його кодом через prerequisite gates: інструкції в промпті іноді не спрацьовують. Запит із кількома проблемами розбивай на окремі пункти, а при ескалації давай людині структуроване резюме (customer ID, першопричина, сума, рекомендована дія), бо транскрипту вона не бачить."
          }
        },
        {
          id: "ts-1.5",
          text: { en: "1.5 Agent SDK hooks: intercept and normalize", uk: "1.5 Hooks в Agent SDK: перехоплення і нормалізація" },
          desc: {
            en: "PostToolUse hooks reshape tool results (timestamps, status codes) before the model sees them, and hooks on outgoing tool calls block policy violations, such as a refund over the limit, and reroute to escalation. Pick a hook over a prompt instruction whenever a business rule needs a guarantee.",
            uk: "PostToolUse hooks нормалізують результати tools (timestamps, коди статусів) до того, як їх побачить модель, а hooks на вихідних викликах блокують порушення політик, наприклад refund понад ліміт, і перенаправляють на ескалацію. Коли бізнес-правило потребує гарантії, обирай hook, а не інструкцію в промпті."
          }
        },
        {
          id: "ts-1.6",
          text: { en: "1.6 Task decomposition: fixed chains or adaptive plans", uk: "1.6 Декомпозиція: фіксований ланцюжок чи адаптивний план" },
          desc: {
            en: "Use prompt chaining for predictable multi-aspect work, such as reviewing each file and then running a cross-file pass, and dynamic decomposition for open-ended investigations that spawn subtasks as they learn. For large jobs, map the structure first, find the high-impact areas, then follow a prioritized plan that adapts.",
            uk: "Prompt chaining підходить для передбачуваної багатоаспектної роботи, як-от рев'ю кожного файлу, а потім прохід по зв'язках між файлами; динамічна декомпозиція підходить для відкритих розслідувань, де підзадачі з'являються по ходу. Для великих задач спершу складай карту структури й шукай зони найбільшого впливу, а далі йди за пріоритетним планом, що підлаштовується."
          }
        },
        {
          id: "ts-1.7",
          text: { en: "1.7 Sessions: resume, fork or start fresh", uk: "1.7 Сесії: resume, fork чи нова сесія" },
          desc: {
            en: "Continue named work with --resume <name>, branch from a shared baseline with fork_session to compare approaches, and tell a resumed session exactly which files changed. When old tool results are stale, start a new session seeded with a structured summary instead of resuming.",
            uk: "Іменовану роботу продовжуй через --resume <name>, від спільної бази відгалужуйся через fork_session, щоб порівняти підходи, а відновленій сесії кажи, які саме файли змінилися. Якщо старі результати tools застаріли, краще почати нову сесію зі структурованим резюме, ніж робити resume."
          }
        }
      ]
    },
    {
      id: "d2",
      weight: 18,
      title: { en: "Tool Design & MCP Integration", uk: "Дизайн tools та інтеграція MCP" },
      topics: [
        {
          id: "ts-2.1",
          text: { en: "2.1 Tool descriptions and boundaries", uk: "2.1 Описи tools і межі між ними" },
          desc: {
            en: "The model picks tools mainly from their descriptions, so state the purpose, inputs, outputs, example queries, edge cases and when to use a sibling tool instead. Remove overlap by renaming tools or splitting a generic tool into specific ones, and check the system prompt for keywords that pull the model toward the wrong tool.",
            uk: "Модель обирає tool передусім за описом, тож пиши призначення, вхід, вихід, приклади запитів, граничні випадки і коли краще взяти сусідній tool. Перекриття усувай перейменуванням або розбиттям загального tool на вузькі, а system prompt перевіряй на ключові слова, що тягнуть модель не до того tool."
          }
        },
        {
          id: "ts-2.2",
          text: { en: "2.2 Structured error responses from MCP tools", uk: "2.2 Структуровані помилки MCP tools" },
          desc: {
            en: "Report failures with isError plus a category (transient, validation, business, permission), a retryable flag and a readable message, never a bare \"operation failed\". Retry transient errors locally, pass up only unresolved ones with partial results, and never confuse an access failure with a valid empty result.",
            uk: "Помилку повертай з isError, категорією (transient, validation, business, permission), прапорцем retryable і зрозумілим описом, а не голим \"operation failed\". Тимчасові збої повторюй локально, нагору передавай лише невирішені разом із частковими результатами і не плутай збій доступу з валідним порожнім результатом."
          }
        },
        {
          id: "ts-2.3",
          text: { en: "2.3 Tool sets per agent and tool_choice", uk: "2.3 Набори tools для агентів і tool_choice" },
          desc: {
            en: "Give each agent only the few tools its role needs: big or off-role tool sets hurt selection and invite misuse. Add a narrow cross-role tool for frequent needs, swap generic tools for constrained ones, and know the three tool_choice modes: \"auto\", \"any\" (must call some tool) and a forced named tool (must call that one).",
            uk: "Кожному агенту давай лише кілька tools під його роль: великий чи чужий набір погіршує вибір і провокує зловживання. Для частих потреб додай вузький cross-role tool, загальні tools заміни обмеженими і знай три режими tool_choice: \"auto\", \"any\" (обов'язково якийсь tool) і примусовий конкретний tool."
          }
        },
        {
          id: "ts-2.4",
          text: { en: "2.4 MCP servers in Claude Code and agents", uk: "2.4 MCP-сервери в Claude Code і агентах" },
          desc: {
            en: "Shared team servers go in the project .mcp.json with ${ENV_VAR} expansion for secrets, personal or experimental ones go in ~/.claude.json, and tools from all servers are available at once. Prefer a community server for standard systems, write rich descriptions so the agent does not fall back to Grep, and expose catalogs as MCP resources.",
            uk: "Спільні сервери команди лежать у project .mcp.json з розгортанням ${ENV_VAR} для секретів, особисті й експериментальні лежать у ~/.claude.json, а tools усіх серверів доступні одночасно. Для стандартних систем бери community-сервер, пиши детальні описи, щоб агент не скочувався до Grep, а каталоги даних віддавай як MCP resources."
          }
        },
        {
          id: "ts-2.5",
          text: { en: "2.5 Built-in tools: Read, Write, Edit, Bash, Grep, Glob", uk: "2.5 Вбудовані tools: Read, Write, Edit, Bash, Grep, Glob" },
          desc: {
            en: "Grep searches file contents, Glob finds files by path pattern, Edit changes text with a unique match, and Read plus Write is the fallback when Edit has no unique anchor. Explore step by step: Grep for entry points, then Read along the imports, instead of reading everything up front.",
            uk: "Grep шукає у вмісті файлів, Glob шукає файли за шаблоном шляху, Edit змінює текст з унікальним збігом, а Read разом із Write стають запасним шляхом, коли унікального якоря немає. Кодову базу вивчай поступово: Grep для точок входу, далі Read за імпортами, а не читання всього наперед."
          }
        }
      ]
    },
    {
      id: "d3",
      weight: 20,
      title: { en: "Claude Code Configuration & Workflows", uk: "Налаштування і воркфлоу Claude Code" },
      topics: [
        {
          id: "ts-3.1",
          newIn: "1.2",
          text: { en: "3.1 CLAUDE.md hierarchy, rules, permissions and hooks · new in v1.2", uk: "3.1 Ієрархія CLAUDE.md, rules, дозволи і hooks · нове у v1.2" },
          desc: {
            en: "Know the user, project and directory levels (the user level is not shared through git), @import, .claude/rules/ and /memory for diagnosis. New in v1.2: choose the mechanism by the kind of requirement: CLAUDE.md for a preference, a permission rule in settings for a prohibition, a hook for an action that must run every time.",
            uk: "Знай рівні user, project і directory (user-рівень не потрапляє в git), @import, .claude/rules/ і /memory для діагностики. Нове у v1.2: механізм обирай за типом вимоги: CLAUDE.md для побажання, permission rule у settings для заборони, hook для дії, яка має виконуватися щоразу."
          }
        },
        {
          id: "ts-3.2",
          text: { en: "3.2 Slash commands and skills", uk: "3.2 Slash commands і skills" },
          desc: {
            en: "Team commands and skills live in .claude/commands/ and .claude/skills/ and are shared through git; personal ones live under ~/.claude/. Know the SKILL.md frontmatter (context: fork to run in isolation, allowed-tools to limit tools, argument-hint to ask for inputs), and use skills for on-demand tasks but CLAUDE.md for standards that always apply.",
            uk: "Командні commands і skills лежать у .claude/commands/ і .claude/skills/ і поширюються через git, особисті лежать у ~/.claude/. Знай frontmatter SKILL.md (context: fork для ізольованого запуску, allowed-tools для обмеження tools, argument-hint для підказки аргументів); skills потрібні для задач на вимогу, а CLAUDE.md для стандартів, що діють завжди."
          }
        },
        {
          id: "ts-3.3",
          text: { en: "3.3 Path-scoped rules with globs", uk: "3.3 Правила за шляхами з glob" },
          desc: {
            en: "Files in .claude/rules/ with a paths: frontmatter of glob patterns load only when Claude works on matching files, which saves context. Prefer them over subdirectory CLAUDE.md files when a convention spans many folders, such as **/*.test.tsx.",
            uk: "Файли в .claude/rules/ з frontmatter paths: і glob-шаблонами завантажуються лише тоді, коли Claude працює з відповідними файлами, і так економлять контекст. Обирай їх замість CLAUDE.md у підпапках, коли конвенція розкидана по багатьох папках, наприклад **/*.test.tsx."
          }
        },
        {
          id: "ts-3.4",
          text: { en: "3.4 Plan mode or direct execution", uk: "3.4 Plan mode чи пряме виконання" },
          desc: {
            en: "Plan mode suits large, multi-file or architectural changes with several valid approaches; direct execution suits small, clearly scoped fixes. Combine them (plan first, then execute), and use the Explore subagent to keep verbose discovery out of the main context.",
            uk: "Plan mode підходить для великих, багатофайлових чи архітектурних змін з кількома можливими підходами, а пряме виконання для малих і чітко окреслених правок. Їх поєднують (спершу план, потім виконання), а Explore subagent тримає багатослівне дослідження поза основним контекстом."
          }
        },
        {
          id: "ts-3.5",
          text: { en: "3.5 Iterative refinement with Claude Code", uk: "3.5 Ітеративне покращення з Claude Code" },
          desc: {
            en: "When a prose spec is read inconsistently, give 2-3 concrete input/output examples; write tests first and iterate on their failures; use the interview pattern so Claude asks about design concerns before coding. Send interacting problems together in one message and independent ones one at a time.",
            uk: "Коли текстовий опис трактується по-різному, дай 2–3 конкретні приклади вхід/вихід; спершу пиши тести й ітеруй за їхніми падіннями; використовуй interview pattern, щоб Claude розпитав про дизайн до написання коду. Пов'язані між собою проблеми давай одним повідомленням, незалежні по черзі."
          }
        },
        {
          id: "ts-3.6",
          newIn: "1.2",
          text: { en: "3.6 Claude Code in CI/CD · new in v1.2", uk: "3.6 Claude Code у CI/CD · нове у v1.2" },
          desc: {
            en: "Run non-interactively with -p, get machine-readable findings with --output-format json and --json-schema, supply project context through CLAUDE.md, and review with a separate instance from the one that wrote the code. New in v1.2: cap runs with --max-turns and --max-budget-usd, replace or extend the system prompt with --system-prompt / --append-system-prompt, and steer automated review with REVIEW.md.",
            uk: "Неінтерактивний запуск робиться через -p, машиночитні результати через --output-format json і --json-schema, контекст проєкту через CLAUDE.md, а рев'ю робить окремий інстанс, не той, що писав код. Нове у v1.2: обмеження запуску через --max-turns і --max-budget-usd, заміна або доповнення system prompt через --system-prompt / --append-system-prompt і REVIEW.md як інструкції лише для code review."
          }
        }
      ]
    },
    {
      id: "d4",
      weight: 20,
      title: { en: "Prompt Engineering & Structured Output", uk: "Промпт-інженерія і structured output" },
      topics: [
        {
          id: "ts-4.1",
          text: { en: "4.1 Explicit review criteria against false positives", uk: "4.1 Явні критерії рев'ю проти false positives" },
          desc: {
            en: "Spell out which issues to report and which to skip, with concrete code examples for each severity level; vague advice like \"be conservative\" or a confidence threshold does not raise precision. Noisy categories erode trust in the accurate ones, so switch them off while you fix their prompts.",
            uk: "Чітко пропиши, що репортити, а що пропускати, з конкретними прикладами коду для кожного рівня severity; розмите \"будь обережним\" чи поріг впевненості точності не додають. Галасливі категорії підривають довіру й до точних, тож тимчасово вимикай їх, поки виправляєш їхні промпти."
          }
        },
        {
          id: "ts-4.2",
          text: { en: "4.2 Few-shot examples for consistent output", uk: "4.2 Few-shot приклади для стабільного результату" },
          desc: {
            en: "When instructions alone give uneven output, add 2-4 targeted examples that fix the format, show how and why to handle ambiguous cases, and separate acceptable patterns from real issues. Good examples help the model generalize to new cases and reduce empty or invented fields when extracting from varied documents.",
            uk: "Коли самі інструкції дають нестабільний результат, додай 2–4 цільові приклади: вони фіксують формат, показують, як і чому діяти в неоднозначних випадках, і відділяють прийнятні патерни від справжніх проблем. Добрі приклади допомагають моделі узагальнювати на нові випадки й зменшують порожні чи вигадані поля при extraction з різнорідних документів."
          }
        },
        {
          id: "ts-4.3",
          text: { en: "4.3 Structured output via tool_use and JSON schema", uk: "4.3 Structured output через tool_use і JSON schema" },
          desc: {
            en: "An extraction tool with a JSON schema is the most reliable way to get valid JSON, but it does not stop semantic errors such as totals that do not add up. Use tool_choice \"any\" when the document type is unknown and a forced tool when one step must run first; make fields nullable when data may be missing, and add \"unclear\" or \"other\" + detail enum values.",
            uk: "Extraction tool з JSON schema дає валідний JSON найнадійніше, але семантичних помилок, як-от сум, що не сходяться, не прибирає. tool_choice \"any\" став, коли тип документа невідомий, а примусовий tool, коли певний крок має йти першим; поля роби nullable, якщо даних може не бути, і додавай enum-значення \"unclear\" чи \"other\" з полем для деталей."
          }
        },
        {
          id: "ts-4.4",
          text: { en: "4.4 Validation, retry and feedback loops", uk: "4.4 Валідація, retry і цикли зворотного зв'язку" },
          desc: {
            en: "When a check fails, retry with the original document, the failed output and the exact validation errors; retries fix format and structure but cannot recover data that is absent from the source. Add self-check fields (calculated vs stated total, conflict_detected) and a detected_pattern field to see which findings developers dismiss.",
            uk: "Якщо перевірка не пройшла, повтори запит з оригінальним документом, невдалою відповіддю і конкретними помилками валідації; retry виправляє формат і структуру, але не відновить дані, яких у джерелі немає. Додай поля самоперевірки (calculated vs stated total, conflict_detected) і поле detected_pattern, щоб бачити, які знахідки розробники відхиляють."
          }
        },
        {
          id: "ts-4.5",
          text: { en: "4.5 Batch processing with the Message Batches API", uk: "4.5 Пакетна обробка через Message Batches API" },
          desc: {
            en: "Batches cost 50% less but can take up to 24 hours, with no latency guarantee and no tool calls inside a request, so they fit overnight or weekly jobs and never blocking pre-merge checks. Match results by custom_id, resubmit only the failures (chunking oversized ones), time submissions against the SLA, and tune the prompt on a sample before the full run.",
            uk: "Batches дешевші на 50%, але обробка може тривати до 24 годин, без гарантії затримки і без викликів tools усередині запиту, тож вони для нічних і тижневих задач, а не для блокувальних перевірок перед merge. Результати зіставляй за custom_id, повторно надсилай лише невдалі (завеликі частинами), час відправки рахуй від SLA, а промпт спершу відлагодь на вибірці."
          }
        },
        {
          id: "ts-4.6",
          text: { en: "4.6 Independent and multi-pass review", uk: "4.6 Незалежне і багатопрохідне рев'ю" },
          desc: {
            en: "A model that reviews its own output in the same session tends to keep its earlier choices, so use a second instance without the generator's reasoning. Split big reviews into per-file passes plus a cross-file integration pass, and attach a confidence value to each finding for routing.",
            uk: "Модель, що перевіряє власний результат у тій самій сесії, схильна триматися своїх рішень, тож рев'ю роби окремим інстансом без контексту генерації. Велике рев'ю розбивай на проходи по окремих файлах плюс інтеграційний прохід між файлами, а до кожної знахідки додавай оцінку впевненості для маршрутизації."
          }
        }
      ]
    },
    {
      id: "d5",
      weight: 15,
      title: { en: "Context Management & Reliability", uk: "Керування контекстом і надійність" },
      topics: [
        {
          id: "ts-5.1",
          newIn: "1.2",
          text: { en: "5.1 Keeping key facts in long conversations · new in v1.2", uk: "5.1 Збереження ключових фактів у довгих розмовах · нове у v1.2" },
          desc: {
            en: "Summaries blur numbers, dates and promises, and the middle of long inputs gets lost, so keep a persistent case-facts block, trim tool output to the fields you need, put key findings first under clear headers, and send the full history with every request. New in v1.2: sliding windows over history and retrieved results, and the context that tool definitions take up.",
            uk: "Підсумки розмивають числа, дати й обіцянки, а середина довгого вводу губиться, тож тримай окремий блок case facts, обрізай вивід tools до потрібних полів, ключові висновки став на початок під чіткими заголовками й передавай повну історію в кожному запиті. Нове у v1.2: sliding windows по історії й отриманих результатах і місце в контексті, яке займають визначення tools."
          }
        },
        {
          id: "ts-5.2",
          text: { en: "5.2 Escalation and ambiguity", uk: "5.2 Ескалація і неоднозначність" },
          desc: {
            en: "Escalate right away when the customer asks for a human, and also when policy is silent or needs an exception, or when no progress is possible; sentiment and the model's own confidence are poor triggers. Offer to solve simple issues first, and when a lookup returns several matches, ask for another identifier instead of guessing.",
            uk: "Ескалюй одразу, коли клієнт просить людину, а також коли політика мовчить чи потрібен виняток або коли прогресу немає; сентимент і самооцінка впевненості моделі погані тригери. Прості питання спершу пропонуй вирішити самому, а коли пошук повертає кілька збігів, проси додатковий ідентифікатор замість вгадування."
          }
        },
        {
          id: "ts-5.3",
          text: { en: "5.3 Error propagation across agents", uk: "5.3 Передача помилок між агентами" },
          desc: {
            en: "Subagents retry transient failures themselves and pass up only what they cannot fix, with the failure type, what was tried, partial results and alternatives. Never return an error as an empty success or stop the whole workflow over one failure, and mark coverage gaps in the final synthesis.",
            uk: "Субагенти самі повторюють тимчасові збої й передають нагору лише те, що не змогли виправити: тип збою, що пробували, часткові результати й альтернативи. Не видавай помилку за порожній успіх і не зупиняй увесь workflow через один збій, а прогалини в покритті познач у фінальному синтезі."
          }
        },
        {
          id: "ts-5.4",
          text: { en: "5.4 Context in large codebase exploration", uk: "5.4 Контекст при дослідженні великої кодової бази" },
          desc: {
            en: "Long sessions drift into vague answers about \"typical patterns\", so keep findings in scratchpad files, hand focused questions to subagents, and carry a summary into each new phase. Use /compact when discovery output fills the context, and save agent state to a manifest the coordinator reloads after a crash.",
            uk: "Довгі сесії скочуються до розмитих відповідей про \"типові патерни\", тож тримай знахідки у scratchpad-файлах, вузькі питання делегуй субагентам і переноси резюме в кожну нову фазу. /compact використовуй, коли контекст забивається виводом дослідження, а стан агентів зберігай у manifest, який координатор підвантажує після збою."
          }
        },
        {
          id: "ts-5.5",
          text: { en: "5.5 Human review and confidence calibration", uk: "5.5 Людське рев'ю і калібрування впевненості" },
          desc: {
            en: "A high overall accuracy can hide weak document types or fields, so check accuracy per segment before cutting human review, and keep stratified random samples even of high-confidence output. Calibrate field-level confidence on a labeled set and route low-confidence or contradictory cases to people.",
            uk: "Висока загальна точність може ховати слабкі типи документів чи поля, тож перевіряй точність по сегментах, перш ніж зменшувати людське рев'ю, і бери стратифіковані випадкові вибірки навіть з високовпевнених результатів. Впевненість на рівні полів калібруй на розміченому наборі, а випадки з низькою впевненістю чи суперечливими джерелами передавай людям."
          }
        },
        {
          id: "ts-5.6",
          text: { en: "5.6 Provenance and conflicting sources", uk: "5.6 Походження даних і суперечливі джерела" },
          desc: {
            en: "Keep claim-to-source mappings (URL, document, excerpt, date) intact through every summary and synthesis step. When credible sources disagree, report both values with attribution, separate settled from contested findings, use dates to tell change over time from contradiction, and present each content type in a fitting format.",
            uk: "Зв'язки твердження з джерелом (URL, документ, цитата, дата) мають пережити кожен крок підсумовування й синтезу. Коли надійні джерела розходяться, наводь обидва значення з атрибуцією, відокремлюй усталені висновки від спірних, за датами відрізняй зміну в часі від суперечності й подавай кожен тип вмісту у відповідному форматі."
          }
        }
      ]
    }
  ],

  materials: [
    { id: "m-guide-v12", kind: "official", title: { en: "Official exam guide v1.2 (PDF, December 2026)", uk: "Офіційний exam guide v1.2 (PDF, грудень 2026)" }, url: "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf" },
    { id: "m-cert-page", kind: "official", title: { en: "CCAR-F certification page in the Partner Academy", uk: "Сторінка сертифікації CCAR-F у Partner Academy" }, url: "https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification" },
    { id: "m-faq", kind: "official", title: { en: "Partner certification FAQ: booking, Pearson VUE, retakes", uk: "FAQ партнерських сертифікацій: запис, Pearson VUE, перескладання" }, url: "https://anthropic-partners.skilljar.com/page/faq-certifications" },
    { id: "m-cert-blog", kind: "official", title: { en: "Four role-based Claude certifications (blog)", uk: "Чотири рольові сертифікації Claude (блог)" }, url: "https://www.claude.com/blog/four-role-based-claude-certifications" },
    { id: "m-cert-changelog", kind: "official", title: { en: "Claude certifications (changelog)", uk: "Сертифікації Claude (changelog)" }, url: "https://claude.com/changelog/claude-certifications" },
    { id: "m-partners", kind: "official", title: { en: "Claude Partner Network", uk: "Claude Partner Network" }, url: "https://claude.com/partners" },
    { id: "m-academy", kind: "course", title: { en: "Anthropic Academy (free courses)", uk: "Anthropic Academy (безкоштовні курси)" }, url: "https://anthropic.skilljar.com/" },
    { id: "m-docs", kind: "docs", title: { en: "Claude documentation", uk: "Документація Claude" }, url: "https://docs.claude.com/" },
    { id: "m-api-tools", kind: "docs", title: { en: "Claude API: defining tools and tool_choice", uk: "Claude API: визначення tools і tool_choice" }, url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools" },
    { id: "m-api-stop", kind: "docs", title: { en: "Claude API: handling stop reasons", uk: "Claude API: обробка stop_reason" }, url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
    { id: "m-api-batches", kind: "docs", title: { en: "Claude API: Message Batches", uk: "Claude API: Message Batches (пакетна обробка)" }, url: "https://platform.claude.com/docs/en/build-with-claude/batch-processing" },
    { id: "m-sdk-loop", kind: "docs", title: { en: "Agent SDK: the agent loop", uk: "Agent SDK: агентний цикл" }, url: "https://code.claude.com/docs/en/agent-sdk/agent-loop" },
    { id: "m-sdk-subagents", kind: "docs", title: { en: "Agent SDK: subagents", uk: "Agent SDK: субагенти" }, url: "https://code.claude.com/docs/en/agent-sdk/subagents" },
    { id: "m-sdk-hooks", kind: "docs", title: { en: "Agent SDK: hooks", uk: "Agent SDK: hooks" }, url: "https://code.claude.com/docs/en/agent-sdk/hooks" },
    { id: "m-sdk-sessions", kind: "docs", title: { en: "Agent SDK: sessions (resume and fork)", uk: "Agent SDK: сесії (resume і fork)" }, url: "https://code.claude.com/docs/en/agent-sdk/sessions" },
    { id: "m-cc-memory", kind: "docs", title: { en: "Claude Code: memory, CLAUDE.md, imports and .claude/rules/", uk: "Claude Code: пам'ять, CLAUDE.md, імпорти і .claude/rules/" }, url: "https://code.claude.com/docs/en/memory" },
    { id: "m-cc-permissions", kind: "docs", title: { en: "Claude Code: permission rules", uk: "Claude Code: правила дозволів" }, url: "https://code.claude.com/docs/en/permissions" },
    { id: "m-cc-hooks", kind: "docs", title: { en: "Claude Code: hooks", uk: "Claude Code: hooks" }, url: "https://code.claude.com/docs/en/hooks" },
    { id: "m-cc-skills", kind: "docs", title: { en: "Claude Code: skills and SKILL.md frontmatter", uk: "Claude Code: skills і frontmatter SKILL.md" }, url: "https://code.claude.com/docs/en/skills" },
    { id: "m-cc-mcp", kind: "docs", title: { en: "Claude Code: MCP servers and their scopes", uk: "Claude Code: MCP-сервери та їхні scopes" }, url: "https://code.claude.com/docs/en/mcp" },
    { id: "m-cc-headless", kind: "docs", title: { en: "Claude Code: headless mode (-p) for CI", uk: "Claude Code: headless-режим (-p) для CI" }, url: "https://code.claude.com/docs/en/headless" },
    { id: "m-cc-cli", kind: "docs", title: { en: "Claude Code: CLI reference (--max-turns, --max-budget-usd, --append-system-prompt)", uk: "Claude Code: довідник CLI (--max-turns, --max-budget-usd, --append-system-prompt)" }, url: "https://code.claude.com/docs/en/cli-reference" },
    { id: "m-cc-review", kind: "docs", title: { en: "Claude Code: code review and REVIEW.md", uk: "Claude Code: code review і REVIEW.md" }, url: "https://code.claude.com/docs/en/code-review" },
    { id: "m-mcp", kind: "docs", title: { en: "Model Context Protocol (tools, resources, errors; server hosting is not tested)", uk: "Model Context Protocol (tools, resources, помилки; хостинг серверів на іспиті не перевіряють)" }, url: "https://modelcontextprotocol.io/" },
    { id: "m-agents", kind: "article", title: { en: "Building effective agents", uk: "Building effective agents" }, url: "https://www.anthropic.com/engineering/building-effective-agents" },
    { id: "m-multiagent", kind: "article", title: { en: "How we built our multi-agent research system", uk: "Як Anthropic побудували мультиагентну дослідницьку систему" }, url: "https://www.anthropic.com/engineering/multi-agent-research-system" },
    { id: "m-tools", kind: "article", title: { en: "Writing effective tools for agents", uk: "Як писати ефективні tools для агентів" }, url: "https://www.anthropic.com/engineering/writing-tools-for-agents" },
    { id: "m-context", kind: "article", title: { en: "Effective context engineering for AI agents", uk: "Контекст-інженерія для AI-агентів" }, url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
    { id: "m-cc-best", kind: "article", title: { en: "Claude Code best practices", uk: "Найкращі практики Claude Code" }, url: "https://www.anthropic.com/engineering/claude-code-best-practices" },
    { id: "m-aicertguides", kind: "practice", title: { en: "aicertguides.com: 30 lessons, one per task statement (free), timed mocks (paid); written for guide v1.0", uk: "aicertguides.com: 30 уроків, по одному на task statement (безкоштовно), макети на час (платно); написано під гайд v1.0" }, url: "https://aicertguides.com/ccar-f" },
    { id: "m-certsafari", kind: "practice", title: { en: "CertSafari: question bank and 60/120 simulation, partly free; cites v1.2 but still mentions multiple-response", uk: "CertSafari: банк питань і симуляція 60/120, частково безкоштовно; посилається на v1.2, але досі пише про multiple-response" }, url: "https://www.certsafari.com/anthropic/claude-certified-architect-foundations" },
    { id: "m-gh-study", kind: "practice", title: { en: "claude-certified-architect on GitHub: free study guide, practice questions, Anki decks", uk: "claude-certified-architect на GitHub: безкоштовний посібник, практичні питання, колоди Anki" }, url: "https://github.com/paullarionov/claude-certified-architect" },
    { id: "m-claudearchitects", kind: "practice", title: { en: "claudearchitects.org: free 60/120 mock with a scaled score; written for v1.1, uneven domain balance (heavy on D1)", uk: "claudearchitects.org: безкоштовний макет 60/120 з масштабованим балом; написано під v1.1, домени розподілено нерівно (найбільше D1)" }, url: "https://claudearchitects.org/mockexams/CCAR-F" },
    { id: "m-timolabs", kind: "practice", title: { en: "timolabs.dev: free 60/120 mock; written for v1.1, includes choose-two items that v1.2 removed", uk: "timolabs.dev: безкоштовний макет 60/120; написано під v1.1, є питання «обери два», яких у v1.2 вже немає" }, url: "https://www.timolabs.dev/mock-exams/ccar-f" },
    { id: "m-tutorialsdojo", kind: "practice", title: { en: "Tutorials Dojo: free 20-question CCAR-F sampler; guide version not stated, content not reviewed", uk: "Tutorials Dojo: безкоштовна добірка з 20 питань CCAR-F; версія гайду не вказана, зміст не перевірено" }, url: "https://portal.tutorialsdojo.com/courses/free-claude-certified-architect-foundations-ccar-f-practice-exams-sampler/" }
  ]
};
