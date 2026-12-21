(window.EXAM_BANK = window.EXAM_BANK || []).push({
  scenario: {
    id: "S3",
    title: { en: "Multi-Agent Research System", uk: "Мультиагентна дослідницька система" },
    text: {
      en: "Your team builds an internal research service on the Claude Agent SDK. Analysts submit open questions, for example how heat-pump subsidies have changed household energy use in the Nordic countries since 2020, and receive a cited briefing. A coordinator agent plans each request and delegates through the Task tool to four regular (non-fork) subagents: web_researcher searches and fetches web pages, doc_analyst reads PDF reports and statistical datasets from an internal library exposed through an MCP server, synthesizer merges findings into a draft, and report_writer produces the final briefing with citations. A typical briefing draws on 25 to 60 sources, and a reviewer spot-checks every published briefing for citation accuracy. For the next quarter, the product owner has set two goals: cut median turnaround from 19 minutes to under 12, and publish no claim that cannot be traced to a source.",
      uk: "Ваша команда будує внутрішній дослідницький сервіс на Claude Agent SDK. Аналітики надсилають відкриті запитання, наприклад, як субсидії на теплові насоси змінили енергоспоживання домогосподарств у країнах Північної Європи з 2020 року, і отримують брифінг із посиланнями на джерела. Агент-координатор планує кожен запит і делегує роботу через інструмент Task чотирьом звичайним (не fork) субагентам: web_researcher шукає та завантажує вебсторінки, doc_analyst читає PDF-звіти й статистичні набори даних із внутрішньої бібліотеки, доступної через MCP-сервер, synthesizer об'єднує знахідки в чернетку, а report_writer готує фінальний брифінг із цитуваннями. Типовий брифінг спирається на 25–60 джерел, і рецензент вибірково перевіряє кожен опублікований брифінг на точність цитувань. На наступний квартал власник продукту поставив дві цілі: скоротити медіанний час виконання з 19 хвилин до менш ніж 12 і не публікувати жодного твердження, яке не можна простежити до джерела."
    }
  },
  items: [
    {
      id: "S3-01",
      domain: "D1",
      ts: "1.2",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Request logs for the last month show that 41% of questions are single-fact lookups, such as \"What was Finland's heat-pump subsidy budget in 2023?\". For every request, the coordinator still runs web_researcher, doc_analyst, synthesizer and report_writer in turn, and these lookups take a median 14 minutes. Reviewers see no quality loss when a lookup is answered from one or two web sources. The other 59% are comparative questions that do need all four stages. What is the most effective way to cut turnaround for the lookups?",
        uk: "Журнали запитів за останній місяць показують, що 41% запитань — це пошук одного факту, наприклад: «Яким був бюджет Фінляндії на субсидії для теплових насосів у 2023 році?». Проте для кожного запиту координатор і далі по черзі запускає web_researcher, doc_analyst, synthesizer і report_writer, і медіанний час виконання таких запитів — 14 хвилин. Рецензенти не бачать втрати якості, коли на такий запит відповідають за одним-двома вебджерелами. Решта 59% — порівняльні запитання, яким справді потрібні всі чотири етапи. Який найефективніший спосіб скоротити час виконання запитів на один факт?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Revise the coordinator's prompt so it assesses what each question needs and invokes only those subagents, such as web_researcher and report_writer for lookups.",
            uk: "Переписати промпт координатора, щоб він оцінював, що потрібно для кожного запитання, і викликав лише ці субагенти, наприклад web_researcher і report_writer для пошуку одного факту."
          },
          why: {
            en: "The coordinator owns the decision of which subagents a query needs, so explicit selection criteria in its prompt remove the wasted stages for lookups and keep the full pipeline for comparative questions.",
            uk: "Рішення, які субагенти потрібні для запиту, належить координатору, тож явні критерії вибору в його промпті прибирають зайві етапи для простих запитів і зберігають повний конвеєр для порівняльних."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Deploy a separate classifier service in front of the coordinator that labels each incoming question and sends it to one of two hard-coded pipelines.",
            uk: "Розгорнути перед координатором окремий сервіс-класифікатор, який позначає кожне вхідне запитання й спрямовує його в один із двох жорстко заданих конвеєрів."
          },
          why: {
            en: "It adds infrastructure before trying the simple fix and takes routing away from the coordinator, which is designed to own it.",
            uk: "Це додає інфраструктуру раніше, ніж випробувано просте рішення, і забирає маршрутизацію в координатора, якому вона й має належати."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Remove synthesizer from the pipeline for all requests and let report_writer merge the findings directly while it writes the briefing.",
            uk: "Прибрати synthesizer із конвеєра для всіх запитів і доручити report_writer об'єднувати знахідки безпосередньо під час написання брифінгу."
          },
          why: {
            en: "It speeds up lookups but strips synthesis from the 59% of comparative questions that the stem says need all four stages.",
            uk: "Це пришвидшує прості запити, але позбавляє синтезу 59% порівняльних запитань, яким, за умовою, потрібні всі чотири етапи."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Run several web_researcher instances in parallel for every request so that the research stage collects its sources faster.",
            uk: "Запускати для кожного запиту кілька паралельних екземплярів web_researcher, щоб етап дослідження швидше збирав джерела."
          },
          why: {
            en: "Adding agents does not remove the unnecessary document analysis and synthesis stages that make lookups slow.",
            uk: "Додаткові агенти не прибирають непотрібних етапів аналізу документів і синтезу, через які прості запити й виконуються повільно."
          }
        }
      ],
      explanation: {
        en: "The coordinator is responsible for task decomposition and for deciding which subagents a query needs. The logs show a predictable class of lookups that gain nothing from document analysis or synthesis, so the root cause is a coordinator that always routes through the full pipeline. Explicit criteria in its prompt let it select subagents per request, which removes the wasted stages without new infrastructure and keeps the full pipeline for comparative questions.",
        uk: "Координатор відповідає за декомпозицію завдання і за рішення, які субагенти потрібні для запиту. Журнали показують передбачуваний клас простих запитів, яким аналіз документів і синтез нічого не дають, тож першопричина — координатор, що завжди проганяє запит через увесь конвеєр. Явні критерії в його промпті дають змогу обирати субагентів для кожного запиту: зайві етапи зникають без нової інфраструктури, а порівняльні запитання й далі проходять повний конвеєр."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      id: "S3-02",
      domain: "D1",
      ts: "1.3",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "An analyst asks for a briefing limited to EU member states and to data from 2021 onward, and the coordinator confirms both limits with the analyst. It asks web_researcher and doc_analyst for wider Nordic background too, then spawns synthesizer with the Task prompt \"Combine the findings below into a draft briefing\", followed by 44 findings tagged with source URL, country and date. The draft presents Norwegian figures and 2018 data as main results. What is the most likely root cause?",
        uk: "Аналітик просить брифінг, обмежений країнами-членами ЄС і даними з 2021 року, і координатор підтверджує з аналітиком обидва обмеження. Він просить web_researcher і doc_analyst зібрати також ширший контекст по країнах Північної Європи, а потім запускає synthesizer із промптом виклику Task \"Combine the findings below into a draft briefing\", після якого йдуть 44 знахідки з URL джерела, країною та датою. Чернетка подає норвезькі показники й дані за 2018 рік як основні результати. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The coordinator never wrote the limits into synthesizer's Task prompt, and a regular subagent does not inherit the coordinator's conversation with the analyst.",
            uk: "Координатор так і не вписав обмеження в промпт виклику Task для synthesizer, а звичайний субагент не успадковує розмову координатора з аналітиком."
          },
          why: {
            en: "A regular subagent sees only its own system prompt and the Task prompt, so limits that live only in the coordinator's conversation never reach it.",
            uk: "Звичайний субагент бачить лише власний системний промпт і промпт виклику Task, тож обмеження, які існують лише в розмові координатора, до нього не доходять."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Synthesizer's AgentDefinition prompt has no standing rule telling it to respect the analyst's limits, so it treats every finding it receives as in scope.",
            uk: "Промпт в AgentDefinition для synthesizer не містить постійного правила дотримуватися обмежень аналітика, тож він вважає кожну отриману знахідку такою, що входить у межі запиту."
          },
          why: {
            en: "A static agent definition cannot hold limits that change with each request; even with such a rule, synthesizer would not know these limits.",
            uk: "Статичне визначення агента не може містити обмежень, що змінюються з кожним запитом; навіть із таким правилом synthesizer не знав би цих обмежень."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "web_researcher and doc_analyst returned out-of-scope findings, so their searches need stricter filters by country and date.",
            uk: "web_researcher і doc_analyst повернули знахідки поза межами запиту, тож їхній пошук потребує суворіших фільтрів за країною й датою."
          },
          why: {
            en: "Both researchers did what the coordinator asked, including the wider background, so this blames components that work.",
            uk: "Обидва дослідники зробили те, що просив координатор, разом із ширшим контекстом, тож це звинувачення справних компонентів."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "The 44 findings pushed the analyst's limits out of the context that synthesizer shares with the coordinator, so the limits were lost.",
            uk: "44 знахідки витіснили обмеження аналітика з контексту, який synthesizer поділяє з координатором, і через це обмеження загубилися."
          },
          why: {
            en: "Synthesizer shares no context with the coordinator; the limits were never there to be pushed out.",
            uk: "Спільного контексту з координатором у synthesizer немає: обмежень там ніколи й не було, тож витіснити їх не могло."
          }
        }
      ],
      explanation: {
        en: "Regular (non-fork) subagents start with only their own system prompt and the prompt string of their Task call; they do not see the coordinator's conversation or share memory with it. The limits existed only in the coordinator's exchange with the analyst, so synthesizer could not apply them. The fix is to pass request-specific constraints explicitly, together with the findings, in every Task prompt that depends on them.",
        uk: "Звичайні (не fork) субагенти починають роботу лише з власним системним промптом і рядком промпту з виклику Task; розмови координатора вони не бачать і спільної пам'яті з ним не мають. Обмеження існували тільки в розмові координатора з аналітиком, тож synthesizer не міг їх застосувати. Виправлення — явно передавати обмеження конкретного запиту разом зі знахідками в кожному промпті виклику Task, який від них залежить."
      },
      drift: {
        en: "Current Claude Code and the Agent SDK name the tool Agent (renamed from Task in 2.1.63; Task still works as an alias). A fork subagent type now copies the parent conversation, which is why the scenario specifies regular (non-fork) subagents.",
        uk: "У поточних Claude Code та Agent SDK інструмент називається Agent (перейменовано з Task у 2.1.63; Task досі працює як аліас). Тип субагента fork тепер копіює розмову батьківського агента, тому в сценарії йдеться саме про звичайні (не fork) субагенти."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents"]
    },
    {
      id: "S3-03",
      domain: "D1",
      ts: "1.3",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "For comparative questions, the coordinator splits the work into three independent subtopics, delegates each to web_researcher, then has synthesizer compare them. The trace shows one Task call per coordinator turn: it waits about 4 minutes for each result before issuing the next call. These briefings take a median 18 minutes, and reviewers rate their coverage and comparison as good. Given the constraint that turnaround must fall without changing what each subagent researches or lowering quality, which approach is best?",
        uk: "Для порівняльних запитань координатор ділить роботу на три незалежні підтеми, делегує кожну web_researcher, а потім доручає synthesizer їх порівняти. Трасування показує один виклик Task на кожен крок координатора: перш ніж зробити наступний виклик, він близько 4 хвилин чекає на кожен результат. Медіанний час виконання таких брифінгів — 18 хвилин, а рецензенти оцінюють їхнє охоплення й порівняння як добрі. З огляду на обмеження, що час виконання має скоротитися без зміни того, що досліджує кожен субагент, і без втрати якості, який підхід найкращий?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Have the coordinator emit all three Task calls in one response so the web_researcher subagents run in parallel, then send their combined results to synthesizer.",
            uk: "Зробити так, щоб координатор видавав усі три виклики Task в одній відповіді: субагенти web_researcher працюватимуть паралельно, а потім їхні об'єднані результати підуть до synthesizer."
          },
          why: {
            en: "Independent subtasks have no ordering dependency, so starting them together cuts research time to roughly the slowest subtopic while every prompt and scope stays the same.",
            uk: "Незалежні підзадачі не залежать одна від одної за порядком, тож одночасний запуск скорочує час дослідження приблизно до найповільнішої підтеми, а кожен промпт і обсяг роботи лишаються тими самими."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Run three separate coordinator sessions from application code, one per subtopic, and merge the three resulting briefings afterwards.",
            uk: "Запускати з коду застосунку три окремі сесії координатора, по одній на підтему, а потім об'єднувати три отримані брифінги."
          },
          why: {
            en: "It gains parallelism but loses the single synthesis that compares the subtopics, which breaks the stated quality requirement.",
            uk: "Паралельність з'являється, але зникає єдиний синтез, який порівнює підтеми, а це порушує вказану вимогу до якості."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Move web_researcher to a larger model with a bigger context window so that each subtopic finishes in fewer turns and the coordinator waits less between calls.",
            uk: "Перевести web_researcher на більшу модель із більшим контекстним вікном, щоб кожна підтема завершувалася за менше кроків, а координатор менше чекав між викликами."
          },
          why: {
            en: "Scaling the model does not remove the serial waiting between Task calls, which is where the time goes.",
            uk: "Масштабування моделі не прибирає послідовного очікування між викликами Task, на яке й іде час."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Cache web search results across requests so that subtopics repeated in later briefings return almost immediately.",
            uk: "Кешувати результати вебпошуку між запитами, щоб підтеми, які повторюються в наступних брифінгах, поверталися майже миттєво."
          },
          why: {
            en: "It targets repeated work across requests, a different problem from three independent subtopics being delegated one after another.",
            uk: "Це розв'язує проблему повторної роботи між запитами, а не те, що три незалежні підтеми делегуються одна за одною."
          }
        }
      ],
      explanation: {
        en: "Spawning parallel subagents means emitting several Task calls in one coordinator response instead of one per turn. The three subtopics are independent, so the serial trace wastes wall-clock time: research takes about as long as the slowest subtopic instead of the sum. Each subagent keeps the same prompt and scope, and the coordinator still aggregates the results for one synthesis, so coverage and comparison quality are unchanged.",
        uk: "Паралельний запуск субагентів означає, що координатор видає кілька викликів Task в одній відповіді, а не по одному за крок. Три підтеми незалежні, тож послідовне виконання марнує реальний час: дослідження триває приблизно стільки, скільки найповільніша підтема, а не суму всіх трьох. Кожен субагент зберігає той самий промпт і обсяг роботи, а координатор і далі збирає результати для одного синтезу, тож охоплення та якість порівняння не змінюються."
      },
      drift: {
        en: "Current Claude Code names the tool Agent (Task remains an alias). Subagents spawned through the current SDK also run in the background by default, but issuing independent calls together is still how a coordinator starts them at the same time.",
        uk: "У поточному Claude Code інструмент називається Agent (Task лишився аліасом). Субагенти, запущені через поточний SDK, також за замовчуванням працюють у фоні, але щоб координатор запустив незалежні виклики одночасно, їх і далі видають разом."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents"]
    },
    {
      id: "S3-04",
      domain: "D1",
      ts: "1.3",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "You move the coordinator from a prototype into the service's SDK configuration. The four AgentDefinitions are registered with descriptions, prompts and tool lists, and the coordinator's allowedTools is [\"Read\", \"WebSearch\"]. In the first test run, the coordinator plans three subtopics and calls Task for each, but the permission check rejects every call, so it searches the web itself. Where should you make the change so that the coordinator can delegate?",
        uk: "Ви переносите координатора з прототипу в SDK-конфігурацію сервісу. Чотири AgentDefinition зареєстровано з описами, промптами та списками інструментів, а allowedTools координатора — [\"Read\", \"WebSearch\"]. Під час першого тестового запуску координатор планує три підтеми й викликає Task для кожної, але перевірка дозволів відхиляє кожен виклик, тож він шукає у вебі сам. Де слід внести зміну, щоб координатор міг делегувати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add \"Task\" to the coordinator's allowedTools, because the coordinator is the agent that spawns subagents through the Task tool.",
            uk: "Додати \"Task\" до allowedTools координатора, бо саме координатор запускає субагентів через інструмент Task."
          },
          why: {
            en: "The rejected calls are the coordinator's own Task calls, and the guide requires the coordinator's allowedTools to include Task for it to invoke subagents.",
            uk: "Відхилено власні виклики Task координатора, а за посібником allowedTools координатора має містити Task, щоб він міг викликати субагентів."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Add \"Task\" to the tool list in each of the four AgentDefinitions so that every subagent is permitted to use it.",
            uk: "Додати \"Task\" до списку інструментів у кожному з чотирьох AgentDefinition, щоб кожен субагент мав право ним користуватися."
          },
          why: {
            en: "It changes the subagents, which do not need to spawn anything, while the rejected calls come from the coordinator.",
            uk: "Це змінює субагентів, яким нічого не треба запускати, тоді як відхилені виклики робить координатор."
          }
        },
        {
          key: false, code: "NX", near: false,
          text: {
            en: "Set enableSubagents: true in the coordinator's options so that the registered AgentDefinitions become callable.",
            uk: "Задати enableSubagents: true в опціях координатора, щоб зареєстровані AgentDefinition стали доступними для виклику."
          },
          why: {
            en: "The SDK has no enableSubagents option; registered AgentDefinitions are invoked through the Task tool.",
            uk: "Опції enableSubagents у SDK немає; зареєстровані AgentDefinition викликають через інструмент Task."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "List the four subagents and their roles in the coordinator's system prompt so that it knows they exist and can call them.",
            uk: "Перелічити чотирьох субагентів і їхні ролі в системному промпті координатора, щоб він знав про них і міг їх викликати."
          },
          why: {
            en: "The coordinator already knows the subagents, since it planned subtopics and called Task; the calls fail on permissions, not awareness.",
            uk: "Координатор уже знає про субагентів, адже спланував підтеми й викликав Task; виклики падають через дозволи, а не через необізнаність."
          }
        }
      ],
      explanation: {
        en: "In the guide's model, the Task tool is the mechanism for spawning subagents, and a coordinator can use it only if its allowedTools includes \"Task\". AgentDefinitions describe each subagent's role, prompt and tools; they do not grant the coordinator the right to spawn. The log shows the coordinator's own Task calls being rejected by the permission check, so the change belongs in the coordinator's tool configuration.",
        uk: "За моделлю посібника інструмент Task — це механізм запуску субагентів, і координатор може ним користуватися, лише якщо його allowedTools містить \"Task\". AgentDefinition описують роль, промпт та інструменти кожного субагента, але не дають координатору права запускати субагентів. Журнал показує, що перевірка дозволів відхиляє власні виклики Task координатора, тож змінювати треба конфігурацію інструментів самого координатора."
      },
      drift: {
        en: "In current Claude Code (2.1.63 and later) the tool is named Agent, and \"Task\" still works as an alias. The current SDK treats allowedTools as an auto-approve list rather than a strict allowlist; adding the tool there still clears the permission rejection described in the stem.",
        uk: "У поточному Claude Code (2.1.63 і новіших) інструмент називається Agent, а \"Task\" досі працює як аліас. Поточний SDK вважає allowedTools списком автосхвалення, а не жорстким списком дозволених інструментів; додавання інструмента туди все одно усуває відмову перевірки дозволів, описану в умові."
      },
      refs: [
        "https://code.claude.com/docs/en/agent-sdk/subagents",
        "https://code.claude.com/docs/en/agent-sdk/agent-loop"
      ]
    },
    {
      id: "S3-05",
      domain: "D1",
      ts: "1.6",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The coordinator decomposes every request with one fixed plan: market size, regulation, key players, outlook. This suits the monthly market summaries, which subscribers compare month to month and which must keep an identical structure. For an investigative question on why European battery-recycling start-ups failed in 2022-2025, doc_analyst flagged a feedstock shortage as a likely cause mid-run, but no step followed it up, and the outlook section filled with generic forecasts. Given the requirement to keep monthly summaries comparable, which approach is best?",
        uk: "Координатор декомпозує кожен запит за одним фіксованим планом: обсяг ринку, регулювання, ключові гравці, прогноз. Це підходить для щомісячних оглядів ринку, які передплатники порівнюють місяць до місяця і які мають зберігати ідентичну структуру. Для дослідницького запитання про те, чому європейські стартапи з переробки батарей зазнали краху у 2022–2025 роках, doc_analyst посеред виконання позначив дефіцит сировини як імовірну причину, але жоден крок цього не опрацював, а розділ прогнозу заповнився загальними передбаченнями. З огляду на вимогу зберегти порівнюваність щомісячних оглядів, який підхід найкращий?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Keep the fixed plan for monthly summaries and use adaptive decomposition for investigative questions, creating follow-up subtasks from what each step discovers.",
            uk: "Залишити фіксований план для щомісячних оглядів, а для дослідницьких запитань застосовувати адаптивну декомпозицію, створюючи нові підзадачі на основі того, що виявив кожен крок."
          },
          why: {
            en: "It matches each workflow to its pattern: a fixed chain for predictable summaries and an adaptive plan that can follow leads found mid-run.",
            uk: "Кожен процес отримує свій шаблон: фіксований ланцюжок для передбачуваних оглядів і адаптивний план, який може йти за слідами, знайденими під час виконання."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Replace the fixed plan with adaptive decomposition for every request, so the coordinator always creates follow-up subtasks from intermediate findings.",
            uk: "Замінити фіксований план адаптивною декомпозицією для всіх запитів, щоб координатор завжди створював нові підзадачі з проміжних знахідок."
          },
          why: {
            en: "It fixes investigations but lets the structure of monthly summaries vary, which breaks the stated comparability requirement.",
            uk: "Це виправляє дослідницькі запити, але структура щомісячних оглядів почне змінюватися, а це порушує вказану вимогу порівнюваності."
          }
        },
        {
          key: false, code: "SY", near: false,
          text: {
            en: "Add a fifth fixed step, supply chain, to the plan so that feedstock problems and similar causes are always researched.",
            uk: "Додати до плану п'ятий фіксований крок «ланцюг постачання», щоб проблеми із сировиною та подібні причини досліджувалися завжди."
          },
          why: {
            en: "It patches this one lead, while other investigations will surface causes that no fixed list anticipates.",
            uk: "Це латає лише цей один слід, а інші розслідування виявлять причини, яких жоден фіксований список не передбачить."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Give every step of the fixed plan twice as many search turns and sources so that more leads, including unexpected ones, are captured inside it.",
            uk: "Дати кожному кроку фіксованого плану вдвічі більше пошукових кроків і джерел, щоб у ньому вловлювалося більше слідів, зокрема несподіваних."
          },
          why: {
            en: "More searching inside fixed steps still leaves no step whose job is to follow a lead the plan did not foresee.",
            uk: "Більше пошуку всередині фіксованих кроків не створює кроку, завданням якого було б іти за слідом, якого план не передбачив."
          }
        }
      ],
      explanation: {
        en: "Fixed sequential pipelines suit predictable, repeatable work; open-ended investigations need a plan that generates subtasks from what is discovered at each step. The failure here was a lead found mid-run with no step to pursue it, which only adaptive decomposition fixes. Applying it to investigative questions alone keeps the identical structure that makes monthly summaries comparable.",
        uk: "Фіксовані послідовні конвеєри підходять для передбачуваної повторюваної роботи, а відкриті розслідування потребують плану, який породжує підзадачі з того, що виявлено на кожному кроці. Збій тут у тому, що слід, знайдений посеред виконання, не мав кроку, який би його опрацював, і це виправляє лише адаптивна декомпозиція. Якщо застосовувати її лише до дослідницьких запитань, щомісячні огляди зберігають ідентичну структуру, завдяки якій їх можна порівнювати."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S3-06",
      domain: "D1",
      ts: "1.2",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Traces show that about 70 seconds of each briefing are spent in coordinator turns between stages. Last month, two doc_analyst runs that returned truncated results were caught only because the coordinator checked every subagent result before synthesis, and the team traces each hand-off through the coordinator's logs. A teammate now proposes giving web_researcher and doc_analyst the Task tool so that each spawns synthesizer directly when it finishes, skipping the coordinator. What is the best assessment of the proposal?",
        uk: "Трасування показують, що близько 70 секунд кожного брифінгу витрачається на кроки координатора між етапами. Минулого місяця два запуски doc_analyst, що повернули обрізані результати, вдалося виявити лише тому, що координатор перевіряв кожен результат субагента перед синтезом, а команда відстежує кожну передачу через журнали координатора. Колега пропонує дати web_researcher і doc_analyst інструмент Task, щоб кожен після завершення сам запускав synthesizer, оминаючи координатора. Яка найкраща оцінка цієї пропозиції?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Reject it: direct hand-offs bypass the coordinator's checks, routing and logs, so failures would reach synthesis unseen; keep hub-and-spoke and save time elsewhere.",
            uk: "Відхилити: прямі передачі оминають перевірки, маршрутизацію та журнали координатора, тож збої непомітно потраплятимуть у синтез; зберегти hub-and-spoke і заощадити час інакше."
          },
          why: {
            en: "Routing all subagent communication through the coordinator is what made every hand-off visible and checked, which is how last month's failures were caught.",
            uk: "Саме маршрутизація всього обміну субагентів через координатора робила кожну передачу видимою й перевіреною, і саме так минулого місяця вдалося виявити збої."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Accept it for the doc_analyst path only, because that hand-off carries the largest payloads and would save the most time.",
            uk: "Прийняти лише для doc_analyst, бо ця передача несе найбільші обсяги даних і заощадить найбільше часу."
          },
          why: {
            en: "Partial adoption saves time on exactly the path whose failures the coordinator's checks caught last month.",
            uk: "Часткове прийняття заощаджує час саме на тому шляху, збої якого минулого місяця виявили перевірки координатора."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Accept it, because subagents share memory with one another, so a direct hand-off needs no extra context to be passed.",
            uk: "Прийняти, бо субагенти мають спільну пам'ять, тож пряма передача не потребує явної передачі контексту."
          },
          why: {
            en: "Subagents do not share memory; each starts only with what its own prompt contains.",
            uk: "Спільної пам'яті в субагентів немає: кожен починає лише з того, що є в його власному промпті."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Accept it and add a shared message queue that every subagent reads from and writes to, with the coordinator reviewing the whole queue at the end.",
            uk: "Прийняти й додати спільну чергу повідомлень, з якої читають і в яку пишуть усі субагенти, а координатор переглядає всю чергу наприкінці."
          },
          why: {
            en: "It builds new infrastructure to restore part of what the coordinator already provides, and still checks results only after synthesis.",
            uk: "Це будує нову інфраструктуру, щоб частково відтворити те, що координатор уже дає, і все одно перевіряє результати лише після синтезу."
          }
        }
      ],
      explanation: {
        en: "In a hub-and-spoke design the coordinator manages all communication between subagents, so there is one place to observe every hand-off, handle errors the same way and control what information goes where. The stem shows that value directly: the coordinator's checks caught truncated results that would otherwise have reached synthesis. A 70-second saving does not justify losing that; latency is better reduced in ways that keep the coordinator in the loop, such as parallel delegation.",
        uk: "У схемі hub-and-spoke координатор керує всім обміном між субагентами, тож є одне місце, де видно кожну передачу, помилки обробляються однаково, а потік інформації контрольований. Умова прямо показує цю цінність: перевірки координатора виявили обрізані результати, які інакше потрапили б у синтез. Економія 70 секунд не виправдовує такої втрати; затримку краще скорочувати способами, які залишають координатора в циклі, наприклад паралельним делегуванням."
      },
      drift: {
        en: "Current Claude Code lets a subagent spawn its own subagents, so the proposal is technically possible today; the guide's principle of routing communication through the coordinator still decides the assessment. The tool itself is now named Agent (Task remains an alias).",
        uk: "Поточний Claude Code дозволяє субагенту запускати власних субагентів, тож технічно пропозиція сьогодні здійсненна; оцінку все одно визначає принцип посібника — маршрутизувати обмін через координатора. Сам інструмент тепер називається Agent (Task лишився аліасом)."
      },
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      id: "S3-07",
      domain: "D1",
      ts: "1.2",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "To speed up policy briefings, the coordinator now spawns three web_researcher instances in parallel and gives each the same Task prompt: the analyst's full question. Turnaround fell by 5 minutes, but 58% of returned sources are duplicates across the instances, synthesizer spends extra turns removing them, and 9 of the last 20 briefings contain no official statistics, because every instance searched news and industry sites first. What is the most effective change?",
        uk: "Щоб пришвидшити брифінги з політики, координатор тепер запускає паралельно три екземпляри web_researcher і дає кожному той самий промпт виклику Task: повне запитання аналітика. Час виконання скоротився на 5 хвилин, але 58% повернутих джерел дублюються між екземплярами, synthesizer витрачає додаткові кроки на їх вилучення, а 9 з останніх 20 брифінгів не містять офіційної статистики, бо кожен екземпляр спершу шукав на новинних і галузевих сайтах. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Have the coordinator give each instance a distinct slice of scope in its Task prompt, such as separate subtopics or source types, including official statistics.",
            uk: "Зробити так, щоб координатор давав кожному екземпляру в промпті виклику Task окрему частину обсягу, наприклад окремі підтеми чи типи джерел, зокрема офіційну статистику."
          },
          why: {
            en: "Partitioning the scope at delegation time removes the overlap and the coverage gap at their source while keeping the parallel speed-up.",
            uk: "Розподіл обсягу під час делегування прибирає і дублювання, і прогалину в охопленні там, де вони виникають, і зберігає виграш від паралельності."
          }
        },
        {
          key: false, code: "SY", near: false,
          text: {
            en: "Add a de-duplication step that compares returned sources by URL before synthesis, and keep the identical prompts for all three instances.",
            uk: "Додати перед синтезом крок дедуплікації, який порівнює повернуті джерела за URL, і залишити однакові промпти для всіх трьох екземплярів."
          },
          why: {
            en: "It cleans up duplicates after the wasted searches and does nothing about the missing official statistics.",
            uk: "Це прибирає дублікати вже після марних пошуків і ніяк не розв'язує проблему відсутньої офіційної статистики."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Add a fourth subagent that audits the coverage of each briefing after synthesis and re-runs searches for any source types the other three parallel instances missed.",
            uk: "Додати четвертого субагента, який після синтезу перевіряє охоплення кожного брифінгу й повторює пошук для типів джерел, які пропустили інші три паралельні екземпляри."
          },
          why: {
            en: "An extra agent repairs gaps after the fact, adding time and cost instead of fixing the overlapping assignments.",
            uk: "Додатковий агент латає прогалини постфактум, додаючи час і вартість, замість того щоб виправити перекриття в завданнях."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Return to a single web_researcher instance whose prompt lists every source type, including official statistics, so that no source is ever fetched twice.",
            uk: "Повернутися до одного екземпляра web_researcher, у промпті якого перелічено всі типи джерел, зокрема офіційну статистику, щоб жодне джерело не завантажувалося двічі."
          },
          why: {
            en: "It removes duplication and can cover official statistics, but gives back the 5-minute gain against the turnaround goal.",
            uk: "Це прибирає дублювання й може охопити офіційну статистику, але втрачає виграш у 5 хвилин, що суперечить цілі щодо часу виконання."
          }
        }
      ],
      explanation: {
        en: "When parallel subagents receive the same broad prompt, they converge on the same easy-to-find sources, which duplicates work and leaves some source types uncovered. The coordinator owns decomposition, so partitioning the scope in each Task prompt by subtopic or source type fixes both problems where they arise and keeps the parallel speed-up. A clean-up step or an extra agent only repairs the overlap afterwards.",
        uk: "Коли паралельні субагенти отримують той самий широкий промпт, вони сходяться на тих самих легкодоступних джерелах: робота дублюється, а деякі типи джерел лишаються неохопленими. Декомпозиція належить координатору, тож розподіл обсягу в кожному промпті виклику Task за підтемами чи типами джерел виправляє обидві проблеми там, де вони виникають, і зберігає виграш від паралельності. Крок очищення чи додатковий агент лише латають перекриття постфактум."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S3-08",
      domain: "D2",
      ts: "2.1",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "doc_analyst has two MCP tools: search_reports finds published PDF reports, and query_statistics returns time-series values from datasets. Two weeks ago you rewrote both descriptions with input formats, example queries and when not to use each, and misrouted numeric questions fell from 31% to 12%. Every remaining misrouted request contains the word \"report\", as in \"Report the yearly installation counts for 2019 to 2024\". doc_analyst's system prompt was copied unchanged from the prototype. What should you do first?",
        uk: "doc_analyst має два MCP-інструменти: search_reports шукає опубліковані PDF-звіти, а query_statistics повертає значення часових рядів із наборів даних. Два тижні тому ви переписали обидва описи, додавши формати вхідних даних, приклади запитів і випадки, коли кожен із них не слід використовувати, і частка хибно спрямованих числових запитань упала з 31% до 12%. Кожен запит, що й досі спрямовується хибно, містить слово \"report\", як-от \"Report the yearly installation counts for 2019 to 2024\". Системний промпт doc_analyst скопійовано з прототипу без змін. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Review doc_analyst's system prompt for keyword-triggered instructions, such as one tying \"report\" to search_reports, and reword or remove them.",
            uk: "Переглянути системний промпт doc_analyst на предмет інструкцій, що спрацьовують на ключові слова, наприклад такої, що пов'язує \"report\" із search_reports, і переписати або прибрати їх."
          },
          why: {
            en: "The errors share one keyword and the system prompt was never revised, which points to wording that overrides the improved descriptions.",
            uk: "Усі помилки мають спільне ключове слово, а системний промпт ніколи не переглядали, тож це вказує на формулювання, яке переважує покращені описи."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Rename search_reports to search_published_pdf_reports and add one more sentence to its description stating that it never answers numeric or time-series questions.",
            uk: "Перейменувати search_reports на search_published_pdf_reports і додати до його опису ще одне речення про те, що він ніколи не відповідає на числові запитання чи запитання про часові ряди."
          },
          why: {
            en: "Renaming and sharpening descriptions is a valid technique, but the descriptions were already rewritten and the remaining errors point elsewhere.",
            uk: "Перейменування й уточнення описів — правильна техніка, але описи вже переписали, а решта помилок вказує на іншу причину."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Place a keyword-based router in front of doc_analyst that sends any request mentioning years or counts to query_statistics.",
            uk: "Поставити перед doc_analyst маршрутизатор на ключових словах, який надсилає до query_statistics будь-який запит, де згадано роки чи кількості."
          },
          why: {
            en: "It adds infrastructure that repeats the keyword problem instead of finding the instruction that causes it.",
            uk: "Це додає інфраструктуру, яка повторює ту саму проблему з ключовими словами, замість того щоб знайти інструкцію, що її спричиняє."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Move doc_analyst to a larger model so that it looks past surface keywords and weighs the tool descriptions more carefully.",
            uk: "Перевести doc_analyst на більшу модель, щоб вона не чіплялася за поверхневі ключові слова й уважніше враховувала описи інструментів."
          },
          why: {
            en: "A larger model may still follow an explicit instruction in its own system prompt, so scaling does not remove the cause.",
            uk: "Більша модель так само може виконувати явну інструкцію зі свого системного промпту, тож масштабування причини не усуває."
          }
        }
      ],
      explanation: {
        en: "Tool descriptions are the main signal for tool selection, but system-prompt wording can override them: an instruction tied to a keyword creates an association that good descriptions cannot undo. The rewrite already fixed most errors, and every remaining one shares a keyword, which points to an instruction outside the descriptions. Checking the prompt that was never revised is the cheapest first step aimed at that cause.",
        uk: "Описи інструментів — головний сигнал для вибору інструмента, але формулювання системного промпту можуть їх переважити: інструкція, прив'язана до ключового слова, створює асоціацію, яку не скасують навіть добрі описи. Переписування вже усунуло більшість помилок, а всі решта мають спільне ключове слово, тож причина — інструкція поза описами. Перевірити промпт, який ніколи не переглядали, — найдешевший перший крок, спрямований саме на цю причину."
      },
      drift: null,
      refs: [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-09",
      domain: "D2",
      ts: "2.2",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "The library's MCP server wraps query_statistics in a handler that catches every exception and returns {\"rows\": []} without isError. In six weeks, 7 briefings stated that a country has no official data; each time, the statistics service had actually been down. The team wants doc_analyst to retry outages, report datasets it may not read, and treat a genuine no-match as a valid finding. Which change best lets doc_analyst choose the right recovery?",
        uk: "MCP-сервер бібліотеки обгортає query_statistics обробником, який перехоплює будь-який виняток і повертає {\"rows\": []} без isError. За шість тижнів 7 брифінгів стверджували, що офіційних даних по країні немає; щоразу статистичний сервіс насправді не працював. Команда хоче, щоб doc_analyst повторював запити під час збоїв сервісу, повідомляв про набори даних, які йому не дозволено читати, і вважав справжню відсутність збігів коректною знахідкою. Яка зміна найкраще дає doc_analyst змогу обрати правильний спосіб відновлення?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Return isError: true for failures with an errorCategory such as transient or permission, an isRetryable flag and a description; keep empty rows for real no-matches.",
            uk: "Для збоїв повертати isError: true з errorCategory (наприклад, transient чи permission), прапорцем isRetryable та описом; порожні rows залишити для справжньої відсутності збігів."
          },
          why: {
            en: "It separates access failures from valid empty results and gives the agent the category it needs to retry outages and report permission problems.",
            uk: "Це відокремлює збої доступу від коректних порожніх результатів і дає агенту категорію, потрібну, щоб повторювати запити під час збоїв сервісу та повідомляти про проблеми з дозволами."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Return isError: true with the message \"Query failed\" for every exception, and keep empty rows for successful queries with no matches.",
            uk: "Для кожного винятку повертати isError: true з повідомленням \"Query failed\", а порожні rows залишити для успішних запитів без збігів."
          },
          why: {
            en: "It separates failures from empty results but hides whether a failure is retryable, so doc_analyst cannot tell an outage from a permission problem.",
            uk: "Це відокремлює збої від порожніх результатів, але приховує, чи можна повторити запит, тож doc_analyst не відрізнить збій сервісу від проблеми з дозволами."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Have doc_analyst retry every empty result up to five times, with a growing delay between attempts, before it accepts that a dataset has no matching rows.",
            uk: "Доручити doc_analyst повторювати кожен запит із порожнім результатом до п'яти разів зі зростаючою затримкою між спробами, перш ніж визнати, що в наборі даних немає відповідних рядків."
          },
          why: {
            en: "Blind retries waste calls on genuine no-match results and never surface permission problems.",
            uk: "Сліпі повтори марнують виклики на справжні порожні результати й ніколи не виявляють проблем із дозволами."
          }
        },
        {
          key: false, code: "FB", near: false,
          text: {
            en: "Instruct doc_analyst to estimate the missing figures from neighboring countries' datasets whenever query_statistics returns no rows.",
            uk: "Доручити doc_analyst оцінювати відсутні показники за наборами даних сусідніх країн щоразу, коли query_statistics не повертає рядків."
          },
          why: {
            en: "It fabricates values in place of an unknown result, which breaks the rule that every claim must trace to a source.",
            uk: "Це вигадує значення замість невідомого результату й порушує правило, що кожне твердження має простежуватися до джерела."
          }
        }
      ],
      explanation: {
        en: "An access failure and a successful query with no matches call for different decisions, so the tool must report them differently. isError: true with structured metadata lets the agent retry transient outages, stop retrying permission problems and explain them, while an empty result without an error remains a valid no-data finding. Catching every exception as an empty success is what produced the false no-data claims.",
        uk: "Збій доступу й успішний запит без збігів вимагають різних рішень, тож інструмент має повідомляти про них по-різному. isError: true зі структурованими метаданими дає агенту змогу повторювати запит при тимчасових збоях, не повторювати його при проблемах із дозволами й пояснювати їх, а порожній результат без помилки лишається коректним висновком «даних немає». Саме перехоплення кожного винятку як порожнього успіху й породило хибні твердження про відсутність даних."
      },
      drift: {
        en: "isError is defined by the MCP specification; errorCategory and isRetryable are not protocol fields but an application convention placed in the tool result content. The latest MCP specification also treats input validation errors as tool execution errors reported with isError.",
        uk: "isError визначено специфікацією MCP; errorCategory та isRetryable — не поля протоколу, а домовленість застосунку, яку розміщують у вмісті результату інструмента. Остання специфікація MCP також вважає помилки валідації вхідних даних помилками виконання інструмента, про які повідомляють через isError."
      },
      refs: ["https://modelcontextprotocol.io/specification/latest/server/tools"]
    },
    {
      id: "S3-10",
      domain: "D2",
      ts: "2.3",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "All four subagents were registered with the same 17 tools, so that nothing would ever be missing. Across 200 runs, synthesizer started its own web searches in 34% of them, adding sources no researcher had vetted, and report_writer called query_statistics in 11%, sometimes replacing figures from the draft. Similar off-role calls appear in every subagent, and the 17 tool definitions take about 9,000 tokens of each subagent's context. Which change is most maintainable?",
        uk: "Усіх чотирьох субагентів зареєстрували з тими самими 17 інструментами, щоб нічого ніколи не бракувало. У 200 запусках synthesizer у 34% випадків сам запускав вебпошук, додаючи джерела, яких не перевіряв жоден дослідник, а report_writer у 11% викликав query_statistics, іноді замінюючи показники з чернетки. Подібні виклики поза роллю трапляються в кожному субагенті, а 17 визначень інструментів займають близько 9 000 токенів контексту кожного субагента. Яка зміна найзручніша в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Give each AgentDefinition only the tools its role needs, such as search and fetch for web_researcher and the citation formatter for report_writer.",
            uk: "Дати кожному AgentDefinition лише ті інструменти, які потрібні для його ролі, наприклад пошук і завантаження сторінок для web_researcher і форматувальник цитат для report_writer."
          },
          why: {
            en: "Scoping each agent's tool list removes off-role options at the source, in one place per agent, and also frees the context the unused definitions consume.",
            uk: "Обмеження списку інструментів кожного агента прибирає нерелевантні для ролі варіанти в самому джерелі, в одному місці для кожного агента, і ще звільняє контекст, який займають непотрібні визначення."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Keep the shared set of 17 tools and add a PreToolUse hook that blocks any web search call made by synthesizer and returns a denial reason.",
            uk: "Залишити спільний набір із 17 інструментів і додати PreToolUse hook, який блокує будь-який виклик вебпошуку від synthesizer і повертає причину відмови."
          },
          why: {
            en: "The hook reliably stops one misuse, but off-role calls appear in every subagent, so each would need its own rule while all 17 definitions keep loading.",
            uk: "Hook надійно зупиняє одне зловживання, але виклики поза роллю трапляються в кожному субагенті, тож кожен потребуватиме власного правила, а всі 17 визначень і далі завантажуватимуться."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Add a sentence to each subagent's prompt telling it to use only the tools that match its role and to avoid the rest.",
            uk: "Додати до промпту кожного субагента речення з вимогою користуватися лише інструментами, що відповідають його ролі, і не чіпати решту."
          },
          why: {
            en: "A prompt request leaves all 17 tools in place and only lowers the misuse rate, while the source-tracing goal needs the misuse gone.",
            uk: "Прохання в промпті залишає всі 17 інструментів на місці й лише знижує частоту зловживань, тоді як мета простежуваності джерел вимагає їх усунути."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Move all four subagents to the largest available model so that they choose among the 17 tools more reliably.",
            uk: "Перевести всіх чотирьох субагентів на найбільшу доступну модель, щоб вони надійніше обирали з-поміж 17 інструментів."
          },
          why: {
            en: "A larger model does not remove the decision complexity or the cross-role access that cause the misuse.",
            uk: "Більша модель не прибирає складності вибору й доступу до інструментів інших ролей, які й спричиняють зловживання."
          }
        }
      ],
      explanation: {
        en: "Giving an agent more tools than its role needs increases decision complexity and invites cross-role misuse, and every tool definition also consumes context on each turn. Scoping each AgentDefinition's tool list to its role removes the off-role options at the source, in one place per agent, and frees context. Hooks or prompt lines would have to chase each misuse separately and leave the 17 definitions loaded.",
        uk: "Коли агент має більше інструментів, ніж потребує його роль, вибір ускладнюється і з'являються зловживання інструментами інших ролей, а кожне визначення інструмента ще й займає контекст на кожному кроці. Обмеження списку інструментів у кожному AgentDefinition прибирає зайві варіанти в самому джерелі, в одному місці для кожного агента, і звільняє контекст. Hooks чи рядки в промпті довелося б додавати під кожне зловживання окремо, а 17 визначень так і лишилися б завантаженими."
      },
      drift: {
        en: "In the current SDK, the tools field of an AgentDefinition (or disallowedTools) restricts a subagent's tools, and omitting it inherits all of them. allowedTools only auto-approves tools and does not remove them.",
        uk: "У поточному SDK інструменти субагента обмежує поле tools в AgentDefinition (або disallowedTools), а якщо його не задати, субагент успадковує всі інструменти. allowedTools лише автоматично схвалює інструменти й не прибирає їх."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents"]
    },
    {
      id: "S3-11",
      domain: "D4",
      ts: "4.3",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "web_researcher now returns each finding through a record_finding tool whose JSON schema marks claim, excerpt, source_url and published_date as required strings. Schema errors dropped to zero, but reviewers found that 11% of findings carry a publication date that appears nowhere on the source page. Every one of those pages shows no date at all, and the recorded dates look plausible, often matching a year mentioned in the claim. What is the most likely root cause?",
        uk: "web_researcher тепер повертає кожну знахідку через інструмент record_finding, JSON-схема якого позначає claim, excerpt, source_url і published_date як обов'язкові рядки. Помилок схеми не стало зовсім, але рецензенти виявили, що 11% знахідок мають дату публікації, якої немає ніде на сторінці-джерелі. На жодній із цих сторінок дати немає взагалі, а записані дати виглядають правдоподібно й часто збігаються з роком, згаданим у твердженні. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The schema requires published_date even for undated pages, so the model invents a plausible value to satisfy the field instead of returning null.",
            uk: "Схема вимагає published_date навіть для сторінок без дати, тож модель вигадує правдоподібне значення, щоб заповнити поле, замість повернути null."
          },
          why: {
            en: "A required field with no nullable option forces a value even when the source has none, which is exactly where every bad date appears.",
            uk: "Обов'язкове поле без можливості null змушує дати значення навіть тоді, коли в джерелі його немає, і саме там з'являються всі хибні дати."
          }
        },
        {
          key: false, code: "P", near: true,
          text: {
            en: "The prompt lacks an explicit instruction forbidding invented dates, so the model has no rule that stops it from filling the field with a guess.",
            uk: "У промпті немає явної інструкції, що забороняє вигадувати дати, тож модель не має правила, яке не дало б їй заповнити поле здогадкою."
          },
          why: {
            en: "Such an instruction would conflict with a schema that still demands a date for every finding, so the required field remains the cause.",
            uk: "Така інструкція суперечила б схемі, яка все одно вимагає дату для кожної знахідки, тож причиною лишається обов'язкове поле."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "The page fetch tool strips date metadata before web_researcher sees the page, so real publication dates are lost in transit.",
            uk: "Інструмент завантаження сторінок вирізає метадані з датою ще до того, як web_researcher бачить сторінку, тож справжні дати губляться дорогою."
          },
          why: {
            en: "The affected pages show no date at all, so there is nothing for the fetch tool to strip; it blames a component that works.",
            uk: "На цих сторінках дати немає взагалі, тож інструменту завантаження нічого вирізати; це звинувачення справного компонента."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Strict tool schemas guarantee semantically correct values, so the wrong dates must come from errors on the source pages themselves.",
            uk: "Строгі схеми інструментів гарантують семантично правильні значення, тож хибні дати мають походити з помилок на самих сторінках-джерелах."
          },
          why: {
            en: "Schemas guarantee structure, not meaning; a schema-valid date can still be fabricated.",
            uk: "Схеми гарантують структуру, а не зміст: дата, валідна за схемою, однаково може бути вигаданою."
          }
        }
      ],
      explanation: {
        en: "Tool use with a JSON schema eliminates syntax errors but not semantic ones, and a required field pushes the model to produce some value even when the source has none. Every fabricated date came from an undated page, which points at the required field. Making published_date nullable lets the model return null for undated pages, and downstream agents can treat it as unknown instead of as a real date.",
        uk: "Tool use із JSON-схемою усуває синтаксичні помилки, але не семантичні, а обов'язкове поле штовхає модель видати якесь значення навіть тоді, коли в джерелі його немає. Кожна вигадана дата походить зі сторінки без дати, тож причина — обов'язкове поле. Якщо зробити published_date nullable, модель повертатиме null для сторінок без дати, а наступні агенти трактуватимуть його як невідоме значення, а не як справжню дату."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/structured-outputs"]
    },
    {
      id: "S3-12",
      domain: "D5",
      ts: "5.1",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "Some analysts keep one coordinator session open for a full day of follow-up questions. By turn 40, a breakdown of the coordinator's context shows raw search and dataset results from earlier questions at 71%, conversation turns at 17%, tool definitions at 6% and the system prompt at 6%. From that point the coordinator re-runs searches it has already run and ignores the region limits the analyst set in the morning. What should you do first?",
        uk: "Деякі аналітики тримають одну сесію координатора відкритою цілий день, ставлячи уточнювальні запитання. На 40-му кроці розподіл контексту координатора показує: сирі результати пошуку й наборів даних із попередніх запитань займають 71%, кроки розмови — 17%, визначення інструментів — 6%, системний промпт — 6%. Відтоді координатор повторно запускає пошуки, які вже виконував, і ігнорує обмеження за регіонами, які аналітик задав уранці. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Keep a sliding window over recent turns and retrieved results, and hold the analyst's limits and key findings in a persistent block outside it.",
            uk: "Тримати ковзне вікно над останніми кроками розмови й отриманими результатами, а обмеження аналітика та ключові знахідки зберігати в постійному блоці поза ним."
          },
          why: {
            en: "It targets the 71% taken by stale retrieved results while protecting the facts that must survive, such as the morning's limits.",
            uk: "Це б'є по 71%, які займають застарілі отримані результати, і водночас захищає факти, що мають зберегтися, як-от ранкові обмеження."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Detach the two MCP servers whose tools the coordinator never calls, so that their tool definitions stop taking space in its context on every turn.",
            uk: "Від'єднати два MCP-сервери, інструментів яких координатор ніколи не викликає, щоб визначення цих інструментів перестали займати місце в його контексті на кожному кроці."
          },
          why: {
            en: "Tool definitions do consume context on every turn, but here they account for only 6%, so this is too small to be the first fix.",
            uk: "Визначення інструментів справді займають контекст на кожному кроці, але тут це лише 6%, тож як перше виправлення цього замало."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Move the coordinator to a model with a larger context window so that a full day of results fits without trimming.",
            uk: "Перевести координатора на модель із більшим контекстним вікном, щоб результати за цілий день уміщалися без обрізання."
          },
          why: {
            en: "A bigger window postpones the problem and keeps stale results competing with the limits for attention.",
            uk: "Більше вікно лише відкладає проблему, а застарілі результати й далі конкурують з обмеженнями за увагу моделі."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Clear the coordinator's session after every question and start the next one with an empty context and the system prompt only.",
            uk: "Очищати сесію координатора після кожного запитання й починати наступне з порожнім контекстом і лише системним промптом."
          },
          why: {
            en: "It frees context but discards the limits and findings that the analyst's follow-up questions depend on.",
            uk: "Це звільняє контекст, але викидає обмеження та знахідки, від яких залежать наступні запитання аналітика."
          }
        }
      ],
      explanation: {
        en: "Retrieved results accumulate in context and consume space out of proportion to their ongoing relevance; here they take 71% of the window, so they come first. A sliding window keeps only recent turns and results in full, and a persistent block outside it preserves what must survive, such as the morning's region limits and key findings. Trimming tool definitions is valid but would recover only 6%.",
        uk: "Отримані результати накопичуються в контексті й займають місце, непропорційне їхній подальшій релевантності; тут це 71% вікна, тож починати слід із них. Ковзне вікно зберігає повністю лише останні кроки й результати, а постійний блок поза ним утримує те, що має зберегтися, наприклад ранкові обмеження за регіонами та ключові знахідки. Скорочення визначень інструментів — слушний крок, але воно звільнило б лише 6%."
      },
      drift: null,
      refs: [
        "https://code.claude.com/docs/en/agent-sdk/agent-loop",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-13",
      domain: "D5",
      ts: "5.3",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "doc_analyst must extract installation figures from 12 library PDFs. Nine succeed. Two time out on every attempt, including two local retries, and one returns a permission error from the MCP server. Today doc_analyst returns the nine results labeled complete; an earlier version raised an exception that ended the whole research run. The coordinator could look for alternative copies through web_researcher or note a coverage gap. What is the best recovery strategy?",
        uk: "doc_analyst має витягти показники встановлень із 12 PDF-файлів бібліотеки. Дев'ять обробляються успішно. Два щоразу завершуються тайм-аутом, включно з двома локальними повторами, а один повертає помилку дозволу від MCP-сервера. Зараз doc_analyst повертає дев'ять результатів із позначкою complete; попередня версія викидала виняток, який завершував усе дослідження. Координатор міг би шукати альтернативні копії через web_researcher або позначити прогалину в охопленні. Яка стратегія відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Return the nine results plus a structured error for the other three: the failure type of each, what was attempted, any partial data and possible alternatives.",
            uk: "Повертати дев'ять результатів разом зі структурованою помилкою для решти трьох: тип збою для кожного, що вже пробували, будь-які часткові дані й можливі альтернативи."
          },
          why: {
            en: "doc_analyst has already recovered locally where it could, so propagating the unresolved failures with context lets the coordinator choose between alternatives and a gap note.",
            uk: "doc_analyst уже зробив локальне відновлення, де міг, тож передача невирішених збоїв із контекстом дає координатору змогу обрати між альтернативами та позначкою про прогалину."
          }
        },
        {
          key: false, code: "SC", near: true,
          text: {
            en: "Return the nine results with a single status line, \"partial: 3 documents unavailable\", for the coordinator to act on.",
            uk: "Повертати дев'ять результатів з одним рядком статусу \"partial: 3 documents unavailable\", щоб координатор далі діяв сам."
          },
          why: {
            en: "It admits the gap but hides which documents failed and why, so the coordinator cannot tell a retryable timeout from a permission problem.",
            uk: "Це визнає прогалину, але приховує, які документи не вдалося обробити й чому, тож координатор не відрізнить тайм-аут, який можна повторити, від проблеми з дозволами."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Keep labeling the nine results complete and let reviewers flag any missing documents when they spot-check the published briefing.",
            uk: "І далі позначати дев'ять результатів як complete і покластися на рецензентів, які помітять відсутні документи під час вибіркової перевірки опублікованого брифінгу."
          },
          why: {
            en: "It hides the failure from the coordinator and shifts detection to humans after publication.",
            uk: "Це приховує збій від координатора й перекладає виявлення на людей уже після публікації."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Restore the earlier behavior, so that any failed document raises an exception and the research run stops before synthesis.",
            uk: "Повернути попередню поведінку, щоб будь-який необроблений документ викликав виняток і дослідження зупинялося до синтезу."
          },
          why: {
            en: "Ending the whole run over three documents throws away nine good results and every other subagent's work.",
            uk: "Зупинка всього дослідження через три документи викидає дев'ять добрих результатів і роботу всіх інших субагентів."
          }
        }
      ],
      explanation: {
        en: "A subagent should recover locally where it can, as doc_analyst did with retries, and propagate only what it cannot resolve, with enough context for the coordinator to choose a recovery: find another copy, retry later or annotate a gap. Labeling partial work complete hides the failure, a generic status hides why it failed, and aborting the run discards nine good results.",
        uk: "Субагент має відновлюватися локально там, де може, як doc_analyst зробив повторними спробами, і передавати далі лише те, чого не може розв'язати, з достатнім контекстом, щоб координатор обрав спосіб відновлення: знайти іншу копію, повторити пізніше чи позначити прогалину. Позначка complete для часткової роботи приховує збій, загальний статус приховує його причину, а зупинка всього дослідження викидає дев'ять добрих результатів."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S3-14",
      domain: "D5",
      ts: "5.6",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Reviewers cannot trace 23% of published claims to a specific source: the briefing cites \"industry reports\" or lists sources only in a closing bibliography. web_researcher's raw outputs have a URL next to each fact, but synthesizer receives the coordinator's prose summary of them. A teammate proposes that every subagent return structured records (claim, excerpt, source URL or document name, publication date) and that synthesizer and report_writer carry those mappings through to each sentence. What is the best assessment?",
        uk: "Рецензенти не можуть простежити до конкретного джерела 23% опублікованих тверджень: брифінг посилається на «галузеві звіти» або перелічує джерела лише в кінцевій бібліографії. Сирі результати web_researcher мають URL біля кожного факту, але synthesizer отримує прозовий підсумок цих результатів від координатора. Колега пропонує, щоб кожен субагент повертав структуровані записи (твердження, уривок, URL джерела або назва документа, дата публікації), а synthesizer і report_writer переносили ці зв'язки до кожного речення. Яка найкраща оцінка?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Adopt it: findings compressed into prose lose their attribution, and structured claim-source records that every later stage must preserve keep each claim traceable.",
            uk: "Прийняти: знахідки, стиснуті в прозу, втрачають атрибуцію, а структуровані записи «твердження–джерело», які кожен наступний етап мусить зберегти, роблять кожне твердження простежуваним."
          },
          why: {
            en: "It restores the claim-source mapping at the step where it was dropped and keeps it through synthesis and writing.",
            uk: "Це повертає зв'язок «твердження–джерело» на тому кроці, де він губився, і зберігає його через синтез і написання."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Reject it and instead have report_writer search the web for a supporting source for each unsourced claim just before the final briefing is published.",
            uk: "Відхилити й натомість доручити report_writer шукати у вебі джерело для кожного твердження без посилання безпосередньо перед публікацією фінального брифінгу."
          },
          why: {
            en: "Attaching sources at the end comes too late: it finds a source that agrees, not the source the claim actually came from.",
            uk: "Додавати джерела наприкінці запізно: так знаходять джерело, яке погоджується з твердженням, а не те, з якого воно насправді походить."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Reject it and instead move synthesizer to a larger model that is better at remembering where each fact came from.",
            uk: "Відхилити й натомість перевести synthesizer на більшу модель, яка краще пам'ятає, звідки взявся кожен факт."
          },
          why: {
            en: "Synthesizer never receives the URLs, so no model can remember a mapping that was removed before it arrived.",
            uk: "URL до synthesizer не доходять, тож жодна модель не запам'ятає зв'язку, який прибрали ще до неї."
          }
        },
        {
          key: false, code: "UC", near: false,
          text: {
            en: "Reject it and instead have synthesizer rate its confidence in each claim, publishing only the claims it rates above 0.8.",
            uk: "Відхилити й натомість доручити synthesizer оцінювати свою впевненість у кожному твердженні й публікувати лише ті, що отримали понад 0.8."
          },
          why: {
            en: "Self-rated confidence does not show where a claim came from, so it cannot make claims traceable.",
            uk: "Самооцінка впевненості не показує, звідки взялося твердження, тож простежуваним його не зробить."
          }
        }
      ],
      explanation: {
        en: "Source attribution is lost when findings are summarized without their claim-source mappings, and here the coordinator's prose summary is exactly where the URLs were dropped. Structured records that separate content from metadata, which every later stage must preserve and merge, keep each claim traceable through synthesis and into the briefing. The teammate's proposal applies that principle at the right point, so it should be adopted.",
        uk: "Атрибуція джерел губиться, коли знахідки підсумовують без зв'язків «твердження–джерело», і тут URL зникають саме в прозовому підсумку координатора. Структуровані записи, що відокремлюють зміст від метаданих і які кожен наступний етап мусить зберегти та об'єднати, тримають кожне твердження простежуваним через синтез аж до брифінгу. Пропозиція колеги застосовує цей принцип у правильному місці, тож її варто прийняти."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S3-15",
      domain: "D5",
      ts: "5.6",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "While analyzing documents for a briefing, doc_analyst finds two credible figures for 2023 heat-pump installations in Sweden: 186,000 units from the national statistics office and 214,000 from an industry association. The association counts household and commercial units; the office counts households only. The analyst's budget memo covers both household and commercial programs. Today doc_analyst keeps the first figure it finds and discards the other. What is the most effective way for doc_analyst to handle such conflicts?",
        uk: "Аналізуючи документи для брифінгу, doc_analyst знаходить два надійні показники встановлень теплових насосів у Швеції за 2023 рік: 186 000 одиниць від національного статистичного офісу і 214 000 від галузевої асоціації. Асоціація рахує побутові та комерційні установки, офіс — лише побутові. Бюджетна записка аналітика охоплює і побутові, і комерційні програми. Зараз doc_analyst залишає перший знайдений показник і відкидає інший. Який найефективніший спосіб для doc_analyst обробляти такі суперечності?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Complete the analysis with both figures, each annotated with its source, date and counting scope, and let the coordinator reconcile them before synthesis.",
            uk: "Завершити аналіз з обома показниками, позначивши для кожного джерело, дату й межі підрахунку, і дати координатору узгодити їх до синтезу."
          },
          why: {
            en: "Keeping both values with attribution and scope exposes why they differ and leaves reconciliation to the coordinator, which sees the whole request.",
            uk: "Збереження обох значень з атрибуцією та межами підрахунку показує, чому вони різняться, і залишає узгодження координатору, який бачить увесь запит."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Keep only the national statistics office figure as the more authoritative source, and cite it with its publication date.",
            uk: "Залишити лише показник національного статистичного офісу як авторитетнішого джерела й послатися на нього з датою публікації."
          },
          why: {
            en: "It is well sourced, but it covers households only and drops the commercial units the analyst's memo needs.",
            uk: "Цей показник добре підкріплений, але охоплює лише побутові установки й відкидає комерційні, потрібні для записки аналітика."
          }
        },
        {
          key: false, code: "FB", near: false,
          text: {
            en: "Report the average of the two figures, 200,000 units, and cite both sources so that the number stays traceable.",
            uk: "Подати середнє двох показників, 200 000 одиниць, і послатися на обидва джерела, щоб число лишалося простежуваним."
          },
          why: {
            en: "No source reports 200,000, so the average is a fabricated figure dressed up with real citations.",
            uk: "Жодне джерело не наводить 200 000, тож середнє — вигаданий показник, прикритий справжніми посиланнями."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Stop the analysis and return an error to the coordinator, holding the briefing until a reviewer resolves the conflict.",
            uk: "Зупинити аналіз і повернути координатору помилку, притримавши брифінг, доки рецензент не розв'яже суперечність."
          },
          why: {
            en: "A conflict between credible sources is a finding to report, not a failure that justifies halting the run.",
            uk: "Суперечність між надійними джерелами — це знахідка, про яку треба повідомити, а не збій, через який варто зупиняти виконання."
          }
        }
      ],
      explanation: {
        en: "Conflicting values from credible sources should be kept and annotated, not resolved by picking one. Here the difference comes from counting scope, which only becomes visible when both figures travel with their source, date and definition. Annotated conflicts let the coordinator reconcile them with the request in view, and let the briefing present the figures as explained or contested instead of silently choosing one.",
        uk: "Суперечливі значення з надійних джерел треба зберігати й позначати, а не розв'язувати вибором одного з них. Тут різниця пояснюється межами підрахунку, і це видно лише тоді, коли обидва показники передаються разом із джерелом, датою та визначенням. Позначені суперечності дають координатору змогу узгодити їх з огляду на запит, а брифінгу — подати показники як пояснені чи спірні, замість мовчки обрати один."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    }
  ]
});
