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
    },
    {
      id: "S3-16",
      domain: "D1",
      ts: "1.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "doc_analyst's first version ran a hand-coded sequence: search_reports, then query_statistics on the dataset ID linked from the top report, then return. When the top report links no dataset, as in 31% of requests, doc_analyst returns no figures, although a second search with other terms or a direct dataset query usually finds them. The code chooses every next call itself; the model only writes the query text for each step. What is the most likely root cause of the missing figures?",
        uk: "Перша версія doc_analyst виконувала жорстко закодовану послідовність: search_reports, потім query_statistics для ідентифікатора набору даних, на який посилається перший звіт, і повернення результату. Коли перший звіт не посилається на жоден набір даних, як у 31% запитів, doc_analyst не повертає жодних показників, хоча другий пошук з іншими словами чи прямий запит до набору даних зазвичай їх знаходить. Кожен наступний виклик обирає сам код; модель лише пише текст запиту для кожного кроку. Яка найімовірніша першопричина відсутніх показників?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The code fixes the tool order, so Claude cannot react to an empty result by choosing another call, such as a new search.",
            uk: "Код фіксує порядок інструментів, тож Claude не може відреагувати на порожній результат, обравши інший виклик, наприклад новий пошук."
          },
          why: {
            en: "In an agentic loop the model reasons over each tool result and decides the next action; a fixed sequence has no way to react when a step comes back empty.",
            uk: "В агентному циклі модель міркує над кожним результатом інструмента й вирішує, що робити далі; фіксована послідовність не може відреагувати, коли крок повертає порожній результат."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "The sequence lacks a fallback branch: when the top report links no dataset, the code should call query_statistics with the country and year instead.",
            uk: "У послідовності бракує запасної гілки: коли перший звіт не посилається на набір даних, код має натомість викликати query_statistics із країною та роком."
          },
          why: {
            en: "It would recover this one case, but it extends a decision tree that will fail on the next unexpected result instead of letting the model choose.",
            uk: "Це врятує один випадок, але лише розширює дерево рішень, яке зламається на наступному несподіваному результаті, замість дати моделі змогу вибирати."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "search_reports ranks results poorly, so the top report often lacks a dataset link, and a better ranking would return the missing figures.",
            uk: "search_reports погано ранжує результати, тож перший звіт часто не має посилання на набір даних, і краще ранжування повернуло б відсутні показники."
          },
          why: {
            en: "The search works: the figures exist and are found by other queries; the problem is that nothing can issue those queries.",
            uk: "Пошук працює: показники існують і знаходяться іншими запитами; проблема в тому, що ніщо не може ці запити надіслати."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "doc_analyst's prompt never tells it to keep looking when a report has no dataset, so it accepts an empty answer too readily.",
            uk: "Промпт doc_analyst ніде не велить шукати далі, коли звіт не має набору даних, тож він надто легко погоджується на порожню відповідь."
          },
          why: {
            en: "The model only writes query text and never chooses the next call, so no prompt wording can make it search again.",
            uk: "Модель лише пише текст запиту й ніколи не обирає наступного виклику, тож жодне формулювання промпту не змусить її шукати знову."
          }
        }
      ],
      explanation: {
        en: "The strength of an agentic loop is that Claude reads each tool result in its conversation history and decides what to call next. Here the code fixes the order of calls, so the model cannot respond to an empty step with another search or a direct dataset query, even though those calls usually succeed. Adding one fallback branch patches a single path of a decision tree, the search tool is not at fault, and prompt wording cannot change calls the model never chooses.",
        uk: "Сила агентного циклу в тому, що Claude читає кожен результат інструмента в історії розмови й вирішує, що викликати далі. Тут код фіксує порядок викликів, тож модель не може відповісти на порожній крок іншим пошуком чи прямим запитом до набору даних, хоча такі виклики зазвичай успішні. Одна запасна гілка латає лише один шлях дерева рішень, інструмент пошуку не винен, а формулювання промпту не змінить викликів, яких модель не обирає."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://code.claude.com/docs/en/agent-sdk/agent-loop"
      ]
    },
    {
      id: "S3-17",
      domain: "D1",
      ts: "1.2",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Last month the team added a refinement loop: after each synthesis, the coordinator judges whether coverage is good enough and, if not, re-delegates follow-up queries. Its prompt says only \"repeat until the briefing is thorough\". Briefings now take a median 4.2 rounds and 23 minutes, and 60% of follow-up queries target subtopics that already have three or more independent sources. Reviewers rate round-2 and round-4 drafts as equally complete. What is the most effective way to bring turnaround down?",
        uk: "Минулого місяця команда додала цикл доопрацювання: після кожного синтезу координатор оцінює, чи достатнє охоплення, і якщо ні, повторно делегує додаткові запити. Його промпт каже лише \"repeat until the briefing is thorough\". Тепер брифінги проходять у медіані 4,2 раунду і 23 хвилини, а 60% додаткових запитів стосуються підтем, які вже мають три чи більше незалежних джерел. Рецензенти оцінюють чернетки другого й четвертого раундів як однаково повні. Який найефективніший спосіб скоротити час виконання?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Give the coordinator explicit sufficiency criteria, such as two independent sources per named subtopic, and re-delegate only the subtopics below that bar.",
            uk: "Дати координатору явні критерії достатності, наприклад два незалежні джерела на кожну названу підтему, і повторно делегувати лише підтеми, що не досягають цієї планки."
          },
          why: {
            en: "A concrete bar tells the coordinator when coverage is enough, so it stops sending queries for subtopics that are already well supported.",
            uk: "Конкретна планка показує координатору, коли охоплення досить, тож він перестає надсилати запити щодо підтем, які вже добре підкріплені."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Cap the loop at two rounds for every briefing, since reviewers found the round-2 drafts just as complete as the round-4 drafts.",
            uk: "Обмежити цикл двома раундами для кожного брифінгу, адже рецензенти вважають чернетки другого раунду такими ж повними, як і четвертого."
          },
          why: {
            en: "It cuts time on average, but an arbitrary cap stops hard cases too early and still wastes round 2 on subtopics that were already covered.",
            uk: "У середньому це скорочує час, але довільний ліміт зупиняє складні випадки зарано й однаково витрачає другий раунд на вже покриті підтеми."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Remove the refinement loop and return to a single synthesis pass, accepting the coverage gaps that the loop was added to close.",
            uk: "Прибрати цикл доопрацювання й повернутися до одного проходу синтезу, змирившись із прогалинами в охопленні, для закриття яких цикл і додали."
          },
          why: {
            en: "It gives up a working mechanism because it lacks a stopping rule, bringing back the gaps it fixed.",
            uk: "Це відмовляється від робочого механізму лише через брак правила зупинки й повертає прогалини, які він усунув."
          }
        },
        {
          key: false, code: "UC", near: false,
          text: {
            en: "Ask synthesizer to rate its draft's completeness from 1 to 10 and stop the loop as soon as it reports a score of 8 or higher.",
            uk: "Просити synthesizer оцінювати повноту своєї чернетки від 1 до 10 і зупиняти цикл, щойно він повідомить оцінку 8 або вище."
          },
          why: {
            en: "A self-reported score is not tied to any coverage fact, so it cannot reliably tell a complete draft from one with gaps.",
            uk: "Самооцінка не прив'язана до жодного факту про охоплення, тож вона не може надійно відрізнити повну чернетку від чернетки з прогалинами."
          }
        }
      ],
      explanation: {
        en: "A refinement loop needs a clear definition of \"enough\". With only \"repeat until thorough\", the coordinator keeps asking for sources on subtopics that are already well covered, which explains the extra rounds and the 23-minute turnaround. Explicit criteria, such as a minimum number of independent sources per named subtopic, let it target only real gaps and stop when none remain. A fixed round cap is an arbitrary stop, removing the loop brings the gaps back, and a self-rated score is an unreliable signal.",
        uk: "Циклу доопрацювання потрібне чітке визначення «досить». Маючи лише «повторюй, доки не буде ретельно», координатор і далі просить джерела для підтем, які вже добре покриті, звідси й зайві раунди та 23 хвилини. Явні критерії, як-от мінімальна кількість незалежних джерел на кожну названу підтему, дають йому змогу цілити лише в справжні прогалини й зупинятися, коли їх не лишилося. Фіксований ліміт раундів — довільна зупинка, прибирання циклу повертає прогалини, а самооцінка — ненадійний сигнал."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      id: "S3-18",
      domain: "D1",
      ts: "1.2",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "For broad questions, such as how the EU's 2024 building-energy rules will affect Nordic housing, reviewers mark 35% of briefings as missing whole areas. In one trace, the coordinator split such a question into three subtopics, all about heat-pump installation, and each subagent covered its subtopic thoroughly; insulation, district heating and rental-market effects were never assigned. A teammate proposes that the coordinator first list the question's main dimensions and check its subtopics against that list before delegating. What is the best assessment of the proposal?",
        uk: "Для широких запитань, наприклад як правила ЄС 2024 року щодо енергоефективності будівель вплинуть на житло в країнах Північної Європи, рецензенти позначають 35% брифінгів як такі, де бракує цілих напрямів. В одній трасі координатор розбив таке запитання на три підтеми, усі про встановлення теплових насосів, і кожен субагент ретельно опрацював свою; утеплення, централізоване теплопостачання й вплив на ринок оренди так ніхто й не отримав. Колега пропонує, щоб координатор спершу перелічував основні виміри запитання і звіряв із цим переліком свої підтеми перед делегуванням. Яка найкраща оцінка цієї пропозиції?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Adopt it: the gaps start in a decomposition that is too narrow, and checking the plan for coverage fixes them before any research begins.",
            uk: "Прийняти: прогалини виникають через надто вузьку декомпозицію, а перевірка плану на повноту охоплення усуває їх ще до початку дослідження."
          },
          why: {
            en: "The trace shows that subagents did their assigned work well and the missing areas were never assigned, so the fix belongs in the coordinator's plan.",
            uk: "Траса показує, що субагенти добре виконали доручене, а відсутні напрями просто ніхто не отримав, тож виправлення належить до плану координатора."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Adopt it, but make the list of dimensions one fixed template that the coordinator applies to every question, including single-fact lookups.",
            uk: "Прийняти, але зробити перелік вимірів одним фіксованим шаблоном, який координатор застосовує до кожного запитання, зокрема до пошуку одного факту."
          },
          why: {
            en: "A coverage check helps broad questions, but one fixed template ignores what each question needs and adds needless subtopics to simple lookups.",
            uk: "Перевірка охоплення допомагає широким запитанням, але один фіксований шаблон ігнорує потреби кожного запитання й додає зайві підтеми простим запитам."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "Reject it: each subagent covered its subtopic well, so the missing areas show that synthesizer dropped material while merging the findings.",
            uk: "Відхилити: кожен субагент добре опрацював свою підтему, тож відсутні напрями свідчать, що synthesizer загубив матеріал під час об'єднання знахідок."
          },
          why: {
            en: "Synthesizer cannot drop findings that no one produced; the areas were absent from the plan before synthesis started.",
            uk: "Synthesizer не може загубити знахідок, яких ніхто не створив; цих напрямів не було в плані ще до початку синтезу."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Reject it: assign more web_researcher instances to each subtopic, so that their wider searches pick up the neighboring areas on their own.",
            uk: "Відхилити: призначити на кожну підтему більше екземплярів web_researcher, щоб ширші пошуки самі захопили суміжні напрями."
          },
          why: {
            en: "More agents on the same narrow subtopics mostly add duplicates; they do not assign the areas the plan left out.",
            uk: "Більше агентів на тих самих вузьких підтемах здебільшого додають дублікати; вони не призначають напрямів, які план пропустив."
          }
        }
      ],
      explanation: {
        en: "The coordinator decides how a research question is broken down, and a decomposition that is too narrow leaves whole areas of a broad topic uncovered even when every subagent performs well. The trace proves this: the subtopics were all about one aspect and the missing areas were never delegated. Listing the question's dimensions and checking the plan against them addresses that cause directly. A fixed template for every question goes too far, blaming synthesizer misreads the trace, and more instances only duplicate work.",
        uk: "Координатор вирішує, як розбити дослідницьке запитання, і надто вузька декомпозиція залишає цілі напрями широкої теми непокритими, навіть коли кожен субагент працює добре. Траса це підтверджує: усі підтеми стосувалися одного аспекту, а відсутні напрями ніколи не делегувалися. Перелік вимірів запитання і звіряння плану з ним усувають саме цю причину. Фіксований шаблон для кожного запитання — це перебір, звинувачення synthesizer хибно читає трасу, а додаткові екземпляри лише дублюють роботу."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      id: "S3-19",
      domain: "D1",
      ts: "1.3",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "Traces of 300 requests show the coordinator sent 22% of library-PDF tasks to web_researcher, which then searched the open web for reports already held in the internal library. Both AgentDefinitions carry the same description, \"Researches sources for a briefing\"; their prompts and tool lists are correct, and web_researcher has no library tools. Next quarter the team plans to add two more subagents, a news monitor and a patent searcher. Which change is most maintainable?",
        uk: "Траси 300 запитів показують, що координатор надіслав web_researcher 22% завдань щодо PDF із бібліотеки, і той шукав у відкритому вебі звіти, які вже є у внутрішній бібліотеці. Обидва AgentDefinition мають однаковий опис \"Researches sources for a briefing\"; їхні промпти й списки інструментів правильні, а web_researcher не має інструментів бібліотеки. Наступного кварталу команда планує додати ще два субагенти: монітор новин і пошуковик патентів. Яка зміна найпростіша в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Rewrite each AgentDefinition description to state what that subagent handles, which sources it reads and when to choose it over the others.",
            uk: "Переписати опис кожного AgentDefinition так, щоб він казав, що робить цей субагент, які джерела читає і коли обирати саме його."
          },
          why: {
            en: "The coordinator chooses subagents by their descriptions, so distinct descriptions fix the routing, and each new subagent brings its own.",
            uk: "Координатор обирає субагентів за їхніми описами, тож чіткі описи виправляють маршрутизацію, а кожен новий субагент приносить власний."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Add routing rules to the coordinator's prompt, such as sending every task that mentions a PDF, report or dataset to doc_analyst.",
            uk: "Додати до промпту координатора правила маршрутизації, наприклад надсилати doc_analyst кожне завдання, де згадано PDF, звіт чи набір даних."
          },
          why: {
            en: "It may fix today's split, but keyword rules misfire on phrasing and must be rewritten for every subagent the team adds.",
            uk: "Це може виправити сьогоднішній розподіл, але правила за ключовими словами хибно спрацьовують на формулюваннях і їх треба переписувати для кожного нового субагента."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Put a classifier in front of the coordinator that labels each subtask by source type and invokes the matching subagent directly.",
            uk: "Поставити перед координатором класифікатор, який позначає кожне підзавдання за типом джерела й напряму викликає відповідного субагента."
          },
          why: {
            en: "It adds a component to train and maintain, and takes routing away from the coordinator, before the cheap fix has been tried.",
            uk: "Це додає компонент, який треба навчати й підтримувати, і забирає маршрутизацію в координатора ще до того, як випробувано дешеве рішення."
          }
        },
        {
          key: false, code: "OP", near: false,
          text: {
            en: "Give web_researcher the library MCP tools as well, so that it can read library reports itself whenever it receives one of those tasks.",
            uk: "Дати web_researcher також інструменти бібліотечного MCP, щоб він сам читав звіти з бібліотеки щоразу, коли отримує таке завдання."
          },
          why: {
            en: "It hides the misrouting by blurring the two roles, and both subagents would then overlap in tools as well as descriptions.",
            uk: "Це приховує хибну маршрутизацію, розмиваючи дві ролі, і тоді субагенти перетиналися б не лише описами, а й інструментами."
          }
        }
      ],
      explanation: {
        en: "Each AgentDefinition has a description, a prompt and a tool list, and the coordinator relies on the descriptions to decide which subagent to invoke. Two identical descriptions give it nothing to choose by, which explains the misrouted PDF tasks while prompts and tools are fine. Distinct descriptions fix the cause and scale: each new subagent adds its own description. Keyword rules in the coordinator's prompt need editing for each addition, a classifier adds infrastructure, and extra tools blur the roles.",
        uk: "Кожен AgentDefinition має опис, промпт і список інструментів, і координатор спирається на описи, вирішуючи, якого субагента викликати. Два однакові описи не дають йому підстав для вибору, що й пояснює хибно спрямовані завдання з PDF, хоча промпти й інструменти правильні. Чіткі описи усувають причину й масштабуються: кожен новий субагент додає власний опис. Правила за ключовими словами в промпті координатора треба правити з кожним додаванням, класифікатор додає інфраструктуру, а зайві інструменти розмивають ролі."
      },
      drift: null,
      refs: [
        "https://code.claude.com/docs/en/agent-sdk/subagents",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-20",
      domain: "D1",
      ts: "1.4",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "One analyst request bundled three questions: how Danish subsidy rules changed in 2023, how installation rates responded, and whether rural households benefited less, all limited to 2021-2024 data. The coordinator delegated it as one task to web_researcher, which returned 31 findings on subsidy rules, 6 on installation rates and 2 on rural households. Analysts want one integrated briefing per request, not separate reports. Given that requirement, which approach is best?",
        uk: "Один запит аналітика поєднував три запитання: як змінилися правила субсидій у Данії 2023 року, як на це відреагували темпи встановлення і чи менше виграли сільські домогосподарства, і все це з обмеженням даними за 2021–2024 роки. Координатор делегував його web_researcher як одне завдання, і той повернув 31 знахідку про правила субсидій, 6 про темпи встановлення і 2 про сільські домогосподарства. Аналітики хочуть один цілісний брифінг на запит, а не окремі звіти. З огляду на цю вимогу, який підхід найкращий?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Split the request into its three questions, research each with the shared 2021-2024 limit in every prompt, then synthesize one integrated briefing.",
            uk: "Розбити запит на три запитання, дослідити кожне зі спільним обмеженням 2021–2024 у кожному промпті, а потім синтезувати один цілісний брифінг."
          },
          why: {
            en: "Each concern gets its own investigation and the shared context keeps them consistent, while the final synthesis still yields one briefing.",
            uk: "Кожне питання отримує власне дослідження, спільний контекст зберігає узгодженість, а фінальний синтез однаково дає один брифінг."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Turn the request into three separate requests, each producing its own briefing, and send the analyst all three briefings together.",
            uk: "Перетворити запит на три окремі запити, кожен зі своїм брифінгом, і надіслати аналітику всі три брифінги разом."
          },
          why: {
            en: "It fixes the uneven coverage but delivers three reports, which breaks the requirement of one integrated briefing per request.",
            uk: "Це виправляє нерівномірне охоплення, але дає три звіти, що порушує вимогу одного цілісного брифінгу на запит."
          }
        },
        {
          key: false, code: "SY", near: false,
          text: {
            en: "Tell web_researcher in its Task prompt to give each of the three questions roughly equal attention while it researches the whole request.",
            uk: "Сказати web_researcher у промпті виклику Task приділяти кожному з трьох запитань приблизно однакову увагу, досліджуючи весь запит."
          },
          why: {
            en: "A request for balance inside one task leaves the three concerns tangled, and the dominant topic still crowds out the others.",
            uk: "Прохання про баланс у межах одного завдання залишає три питання переплетеними, і домінантна тема все одно витісняє інші."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Return the request to the analyst with a note asking them to submit each of the three questions separately from now on.",
            uk: "Повернути запит аналітику з приміткою, що відтепер кожне з трьох запитань треба надсилати окремо."
          },
          why: {
            en: "It pushes the decomposition onto analysts, and separate submissions would still not produce one integrated briefing.",
            uk: "Це перекладає декомпозицію на аналітиків, а окремі запити однаково не дадуть одного цілісного брифінгу."
          }
        }
      ],
      explanation: {
        en: "A request that holds several distinct concerns should be broken into separate items, each investigated on its own with the shared context, such as the date range, and then brought together in one synthesis. Delegated as a single task, the dominant topic absorbed most of the effort, so two concerns were barely covered. Separate briefings break the analysts' requirement, a request for balance inside one task does not separate the concerns, and asking analysts to split requests shifts the work onto them.",
        uk: "Запит із кількома окремими питаннями варто розбити на окремі пункти, кожен дослідити самостійно зі спільним контекстом, як-от діапазоном дат, а потім звести все в одному синтезі. Коли запит делегують як одне завдання, домінантна тема забирає більшість зусиль, тож два питання майже не покриті. Окремі брифінги порушують вимогу аналітиків, прохання про баланс в одному завданні не розділяє питань, а вимога до аналітиків розбивати запити перекладає роботу на них."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      id: "S3-21",
      domain: "D1",
      ts: "1.5",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "Legal says briefings may not quote three paywalled news publishers whose articles the company does not license; the same articles are in the internal library under a licence. web_researcher's prompt tells it to skip those domains, yet 4% of its fetch calls last month still went to them, and two briefings quoted them. The rule must hold on every call, and web_researcher should learn why a call was refused so it can report the library copy instead. Where should you enforce this rule?",
        uk: "Юридичний відділ каже, що брифінги не можуть цитувати трьох новинних видавців із платним доступом, на статті яких компанія не має ліцензії; ті самі статті є у внутрішній бібліотеці за ліцензією. Промпт web_researcher велить оминати ці домени, проте минулого місяця 4% його викликів завантаження все одно йшли до них, і два брифінги їх цитували. Правило має виконуватися для кожного виклику, а web_researcher має дізнаватися, чому виклик відхилено, щоб натомість повідомити про бібліотечну копію. Де слід забезпечити виконання цього правила?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "In a PreToolUse hook on web_researcher's fetch tool that denies those domains with a reason pointing it to the licensed library copy.",
            uk: "У хуку PreToolUse на інструменті завантаження web_researcher, який відхиляє ці домени з поясненням, що вказує на ліцензовану бібліотечну копію."
          },
          why: {
            en: "A PreToolUse deny stops every matching call before it runs, and its reason reaches the agent so it can switch to the library copy.",
            uk: "Відмова в PreToolUse зупиняє кожен відповідний виклик ще до виконання, а її пояснення доходить до агента, тож він може перейти на бібліотечну копію."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "In a PostToolUse hook on the fetch tool that strips text from those domains out of each result before web_researcher reads it.",
            uk: "У хуку PostToolUse на інструменті завантаження, який вирізає текст із цих доменів із кожного результату, перш ніж web_researcher його прочитає."
          },
          why: {
            en: "It is deterministic too, but it acts after the paywalled page has already been fetched and gives the agent no reason to look elsewhere.",
            uk: "Це теж детерміновано, але спрацьовує вже після того, як сторінку з платним доступом завантажено, і не дає агенту причини шукати деінде."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "In web_researcher's system prompt, as a rule in capitals that lists the three domains, with two examples of fetches it must refuse.",
            uk: "У системному промпті web_researcher, як правило великими літерами з переліком трьох доменів і двома прикладами завантажень, від яких він має відмовитися."
          },
          why: {
            en: "The prompt already carries this rule and failed on 4% of calls; stronger wording stays probabilistic.",
            uk: "Промпт уже містить це правило й підвів у 4% викликів; сильніше формулювання лишається ймовірнісним."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "In the reviewer's checklist, so that every briefing is checked for quotes from those publishers before it is published.",
            uk: "У чек-листі рецензента, щоб кожен брифінг перевірявся на цитати з цих видавців перед публікацією."
          },
          why: {
            en: "It moves a rule that code can enforce onto people, and the reviewer only spot-checks, so some quotes would still slip through.",
            uk: "Це перекладає на людей правило, яке може забезпечити код, а рецензент перевіряє лише вибірково, тож частина цитат однаково проскочить."
          }
        }
      ],
      explanation: {
        en: "Hooks that intercept outgoing tool calls enforce business rules deterministically, which prompt instructions cannot do. A PreToolUse hook on the fetch tool can deny any call to the three domains and return a reason that Claude sees, so web_researcher can report that a licensed library copy exists. A PostToolUse hook runs only after the page was fetched, the prompt has already failed at this rule, and a spot-checking reviewer cannot guarantee that every call complies.",
        uk: "Хуки, що перехоплюють вихідні виклики інструментів, детерміновано забезпечують бізнес-правила, чого не можуть інструкції в промпті. Хук PreToolUse на інструменті завантаження може відхилити будь-який виклик до трьох доменів і повернути пояснення, яке бачить Claude, тож web_researcher зможе повідомити, що є ліцензована бібліотечна копія. Хук PostToolUse спрацьовує лише після завантаження сторінки, промпт уже не впорався з цим правилом, а рецензент, що перевіряє вибірково, не гарантує дотримання для кожного виклику."
      },
      drift: null,
      refs: [
        "https://code.claude.com/docs/en/agent-sdk/hooks",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-22",
      domain: "D1",
      ts: "1.6",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "The monthly market summary comes from one prompt that asks synthesizer to cover six fixed aspects at once: prices, installations, subsidies, regulation, suppliers and outlook. Over the last 8 months, reviewers found the regulation and supplier sections shallow in 5 issues, and twice a fix to one aspect's instructions broke another section's format. The six aspects and their order never change, and subscribers compare issues month to month. Which design is most maintainable?",
        uk: "Щомісячний ринковий огляд створюється одним промптом, який просить synthesizer охопити одразу шість фіксованих аспектів: ціни, встановлення, субсидії, регулювання, постачальників і прогноз. За останні 8 місяців рецензенти визнали розділи про регулювання й постачальників поверховими в 5 випусках, а двічі виправлення інструкцій для одного аспекту зламало формат іншого розділу. Шість аспектів і їхній порядок ніколи не змінюються, а підписники порівнюють випуски з місяця в місяць. Яка архітектура найпростіша в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Chain fixed steps, one focused prompt for each aspect, followed by a final step that combines the six sections into the summary.",
            uk: "Побудувати ланцюжок фіксованих кроків, по одному сфокусованому промпту на кожен аспект, і завершальний крок, що об'єднує шість розділів в огляд."
          },
          why: {
            en: "Each aspect gets full attention and can be tuned in its own prompt without side effects, while the fixed order keeps issues comparable.",
            uk: "Кожен аспект отримує повну увагу й налаштовується у власному промпті без побічних ефектів, а фіксований порядок зберігає порівнюваність випусків."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Switch to adaptive decomposition, letting the coordinator choose each month's subtopics from what the research turns up.",
            uk: "Перейти на адаптивну декомпозицію, за якої координатор щомісяця обирає підтеми залежно від того, що виявить дослідження."
          },
          why: {
            en: "Focused subtasks would fix the depth, but changing subtopics each month breaks the comparability that subscribers rely on.",
            uk: "Сфокусовані підзавдання виправили б глибину, але зміна підтем щомісяця руйнує порівнюваність, на яку покладаються підписники."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Keep the single prompt but run it on a larger model with a bigger context window, so that all six aspects get full attention.",
            uk: "Залишити один промпт, але запускати його на більшій моделі з більшим контекстним вікном, щоб усі шість аспектів отримали повну увагу."
          },
          why: {
            en: "The problem is diluted attention across many aspects in one pass, not context size, and fixes would still interfere with each other.",
            uk: "Проблема в розпорошенні уваги між багатьма аспектами за один прохід, а не в розмірі контексту, і виправлення й далі заважатимуть одне одному."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Keep the single prompt and add a full example summary that shows the depth expected for each aspect, especially regulation and suppliers.",
            uk: "Залишити один промпт і додати повний приклад огляду, що показує очікувану глибину для кожного аспекту, особливо регулювання й постачальників."
          },
          why: {
            en: "An example may lift depth somewhat, but a growing single prompt keeps the coupling that made each fix break another section.",
            uk: "Приклад може дещо поглибити розділи, але один дедалі більший промпт зберігає зв'язаність, через яку кожне виправлення ламало інший розділ."
          }
        }
      ],
      explanation: {
        en: "When the aspects of a task are known in advance and never change, prompt chaining is the right decomposition: each step handles one aspect in a focused prompt, and a final step combines the results. That gives every section full attention and lets the team change one step without disturbing the others, while the fixed sequence preserves month-to-month comparability. Adaptive decomposition suits open-ended investigation, not a fixed report; a larger model and a longer single prompt keep the coupling.",
        uk: "Коли аспекти завдання відомі заздалегідь і не змінюються, правильна декомпозиція — ланцюжок промптів: кожен крок опрацьовує один аспект у сфокусованому промпті, а завершальний крок об'єднує результати. Так кожен розділ отримує повну увагу, а команда може змінити один крок, не зачіпаючи інших, тоді як фіксована послідовність зберігає порівнюваність між місяцями. Адаптивна декомпозиція пасує до відкритих досліджень, а не до фіксованого звіту; більша модель і довший єдиний промпт зберігають зв'язаність."
      },
      drift: null,
      refs: [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-23",
      domain: "D1",
      ts: "1.7",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "An analyst spent Tuesday in a session named nordic-heat-2024, where the coordinator analyzed 31 sources and drafted conclusions the analyst agreed with. On Wednesday morning, the statistics offices of Denmark and Finland revised their 2023 installation figures; the other 29 sources are unchanged. The analyst wants to carry on with the same line of work today, using the revised data. What should you do first?",
        uk: "Аналітик провів вівторок у сесії з назвою nordic-heat-2024, де координатор проаналізував 31 джерело й підготував висновки, з якими аналітик погодився. У середу вранці статистичні служби Данії та Фінляндії переглянули свої показники встановлень за 2023 рік; решта 29 джерел не змінилися. Аналітик хоче сьогодні продовжити ту саму роботу з урахуванням переглянутих даних. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Resume nordic-heat-2024 and tell the coordinator that the Danish and Finnish 2023 figures were revised, so it re-queries only those two datasets.",
            uk: "Відновити nordic-heat-2024 і повідомити координатору, що данські й фінські показники за 2023 рік переглянуто, щоб він повторно запитав лише ці два набори даних."
          },
          why: {
            en: "Most of Tuesday's context is still valid, so resuming keeps it, and naming the two changed sources targets the re-analysis.",
            uk: "Більша частина вівторкового контексту досі актуальна, тож відновлення її зберігає, а названі два змінені джерела роблять повторний аналіз цільовим."
          }
        },
        {
          key: false, code: "XT", near: true,
          text: {
            en: "Start a new session seeded with a structured summary of Tuesday's conclusions, and have the coordinator collect all 31 sources again.",
            uk: "Почати нову сесію із структурованим підсумком вівторкових висновків і доручити координатору знову зібрати всі 31 джерело."
          },
          why: {
            en: "Starting fresh suits sessions whose results are mostly stale; here 29 of 31 sources are unchanged, so it repeats work that still holds.",
            uk: "Нова сесія доречна, коли результати здебільшого застаріли; тут 29 з 31 джерела не змінилися, тож це повторює роботу, яка досі чинна."
          }
        },
        {
          key: false, code: "SC", near: false,
          text: {
            en: "Resume nordic-heat-2024 and simply continue, since the coordinator's earlier tool results already contain the 2023 figures it needs.",
            uk: "Відновити nordic-heat-2024 і просто продовжити, адже попередні результати інструментів координатора вже містять потрібні показники за 2023 рік."
          },
          why: {
            en: "The stored results hold the old figures, and nothing tells the coordinator they changed, so it would build on stale data.",
            uk: "Збережені результати містять старі показники, і ніщо не повідомляє координатору про зміни, тож він спиратиметься на застарілі дані."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "Fork nordic-heat-2024 with fork_session, so that the revised figures can be explored in a branch without touching Tuesday's analysis.",
            uk: "Розгалузити nordic-heat-2024 через fork_session, щоб переглянуті показники досліджувати в окремій гілці, не чіпаючи вівторкового аналізу."
          },
          why: {
            en: "Forking is for comparing divergent approaches from one baseline; the fork would still hold the stale figures unless told what changed.",
            uk: "Розгалуження призначене для порівняння різних підходів від спільної бази; гілка однаково міститиме застарілі показники, якщо їй не сказати, що змінилося."
          }
        }
      ],
      explanation: {
        en: "Choose resumption when most of the prior context is still valid, and tell the resumed agent exactly what changed so that it re-analyzes only those parts. Here 29 of 31 sources are unchanged, so resuming the named session and pointing the coordinator at the two revised datasets is the efficient first step. A fresh session with a summary fits mostly stale context, resuming silently leaves the old figures in place, and a fork answers a different need: comparing alternative approaches.",
        uk: "Відновлення сесії варто обирати, коли більша частина попереднього контексту досі чинна, і повідомити відновленому агенту, що саме змінилося, щоб він повторно проаналізував лише ці частини. Тут 29 з 31 джерела не змінилися, тож відновити названу сесію й указати координатору на два переглянуті набори даних — ефективний перший крок. Нова сесія з підсумком пасує до здебільшого застарілого контексту, мовчазне відновлення залишає старі показники, а розгалуження відповідає на іншу потребу: порівняння альтернативних підходів."
      },
      drift: null,
      refs: [
        "https://code.claude.com/docs/en/agent-sdk/sessions",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-24",
      domain: "D2",
      ts: "2.1",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "The library's MCP server exposes one tool, analyze_document, with a mode parameter (\"figures\", \"summary\" or \"check\") and a single free-text output. In 200 traces, doc_analyst chose the wrong mode 18% of the time, and synthesizer had to pick figures out of prose. Detailed mode descriptions added last month cut the error rate only to 15%. The library team plans two more modes this year. Which change is most maintainable?",
        uk: "MCP-сервер бібліотеки надає один інструмент, analyze_document, із параметром mode (\"figures\", \"summary\" або \"check\") і єдиним виходом у вигляді вільного тексту. У 200 трасах doc_analyst обирав хибний режим у 18% випадків, а synthesizer мусив вибирати показники з прози. Детальні описи режимів, додані минулого місяця, знизили частку помилок лише до 15%. Цього року команда бібліотеки планує ще два режими. Яка зміна найпростіша в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Split it into purpose-specific tools, such as extract_figures, summarize_report and check_claim, each with its own description and input/output contract.",
            uk: "Розділити його на інструменти з чітким призначенням, як-от extract_figures, summarize_report і check_claim, кожен із власним описом і контрактом входу й виходу."
          },
          why: {
            en: "Separate tools make the choice explicit and give each a structured output, and new capabilities become new tools instead of new modes.",
            uk: "Окремі інструменти роблять вибір явним і дають кожному структурований вихід, а нові можливості стають новими інструментами, а не новими режимами."
          }
        },
        {
          key: false, code: "P", near: true,
          text: {
            en: "Keep analyze_document and expand the mode parameter's description with examples of when each mode applies, adding entries for new modes.",
            uk: "Залишити analyze_document і розширити опис параметра mode прикладами, коли застосовується кожен режим, додаючи записи для нових режимів."
          },
          why: {
            en: "Better descriptions help, but they already plateaued at 15%, and the shared free-text output remains a problem for synthesizer.",
            uk: "Кращі описи допомагають, але вже вперлися в 15%, а спільний вихід вільним текстом і далі створює проблему для synthesizer."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Add a small routing model in front of the MCP server that reads each request and fills in the correct mode before analyze_document runs.",
            uk: "Додати перед MCP-сервером невелику модель-маршрутизатор, яка читає кожен запит і підставляє правильний режим перед запуском analyze_document."
          },
          why: {
            en: "It adds another model to maintain and still returns free text, while the overloaded tool interface stays in place.",
            uk: "Це додає ще одну модель для підтримки й однаково повертає вільний текст, а перевантажений інтерфейс інструмента лишається."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Make analyze_document always run all three modes and return their combined output, so that doc_analyst never needs to choose a mode.",
            uk: "Змусити analyze_document завжди виконувати всі три режими й повертати спільний результат, щоб doc_analyst ніколи не мусив обирати режим."
          },
          why: {
            en: "It removes the choice but triples the work and output for every call, and synthesizer still has to dig figures out of prose.",
            uk: "Це прибирає вибір, але потроює роботу й обсяг виходу кожного виклику, а synthesizer однаково мусить видобувати показники з прози."
          }
        }
      ],
      explanation: {
        en: "A generic tool with a mode switch hides several different jobs behind one name and one loose output. Splitting it into purpose-specific tools, each with a clear description and a defined input and output contract, makes selection reliable and gives downstream agents structured results. It also scales: each planned capability becomes its own tool. Richer mode descriptions have already reached their limit, a routing model adds infrastructure, and running every mode on each call wastes work without fixing the output.",
        uk: "Універсальний інструмент із перемикачем режимів ховає кілька різних задач за однією назвою та одним нечітким виходом. Поділ на інструменти з конкретним призначенням, кожен із чітким описом і визначеним контрактом входу й виходу, робить вибір надійним і дає наступним агентам структуровані результати. Це ще й масштабується: кожна запланована можливість стає окремим інструментом. Детальніші описи режимів уже вичерпали себе, модель-маршрутизатор додає інфраструктуру, а виконання всіх режимів у кожному виклику марнує роботу, не виправляючи виходу."
      },
      drift: null,
      refs: [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
        "https://www.anthropic.com/engineering/writing-tools-for-agents"
      ]
    },
    {
      id: "S3-25",
      domain: "D2",
      ts: "2.2",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "query_statistics returns {\"isError\": true, \"content\": \"Operation failed\"} for every failure. Logs for March show 212 failures: 171 were requests for years before a dataset begins, such as Danish data for 2012 when the series starts in 2015, and doc_analyst retried each of them unchanged three times. The other 41 were brief outages that succeeded on retry. Which change to the error responses best lets doc_analyst recover from these failures?",
        uk: "query_statistics повертає {\"isError\": true, \"content\": \"Operation failed\"} для кожного збою. Журнали за березень показують 212 збоїв: 171 із них — запити за роки до початку набору даних, наприклад данські дані за 2012 рік, коли ряд починається з 2015-го, і doc_analyst тричі без змін повторював кожен із них. Решта 41 — короткі збої сервісу, що минали після повторної спроби. Яка зміна у відповідях про помилки найкраще дає doc_analyst змогу відновлюватися після цих збоїв?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Return a validation category marked not retryable, with a description that states the dataset's valid year range, so doc_analyst can correct the request.",
            uk: "Повертати категорію validation з позначкою, що повтор не має сенсу, та описом допустимого діапазону років набору даних, щоб doc_analyst міг виправити запит."
          },
          why: {
            en: "It separates bad input from outages and tells the agent how to fix the input, while transient failures can still be retried.",
            uk: "Це відокремлює хибний ввід від збоїв сервісу й підказує агенту, як виправити ввід, а тимчасові збої й далі можна повторювати."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Limit doc_analyst to one retry per failed query, so that requests for invalid years waste fewer calls before it gives up and moves on.",
            uk: "Обмежити doc_analyst однією повторною спробою на кожен невдалий запит, щоб запити за недопустимі роки марнували менше викликів, перш ніж він здасться."
          },
          why: {
            en: "It trims the waste, but the agent still cannot tell bad input from an outage, so it neither fixes the years nor retries outages properly.",
            uk: "Це зменшує марнування, але агент і далі не відрізняє хибного вводу від збою, тож не виправляє років і не повторює належно після збоїв."
          }
        },
        {
          key: false, code: "SC", near: false,
          text: {
            en: "Return an empty result set for requests outside a dataset's range, so that doc_analyst treats them as queries with no matching data.",
            uk: "Повертати порожній набір результатів для запитів поза діапазоном набору даних, щоб doc_analyst вважав їх запитами без відповідних даних."
          },
          why: {
            en: "It disguises a correctable input error as a real no-match, so briefings would report that data does not exist when it does.",
            uk: "Це маскує виправну помилку вводу під справжню відсутність збігів, тож брифінги повідомлятимуть, що даних немає, хоча вони є."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Have the MCP server end the whole research run with an error whenever a request falls outside a dataset's valid year range.",
            uk: "Змусити MCP-сервер завершувати весь дослідницький запуск із помилкою щоразу, коли запит виходить за допустимий діапазон років набору даних."
          },
          why: {
            en: "One correctable request would sink the entire briefing instead of letting the agent adjust the years and continue.",
            uk: "Один виправний запит топив би весь брифінг замість того, щоб агент скоригував роки й продовжив роботу."
          }
        }
      ],
      explanation: {
        en: "A uniform \"Operation failed\" message hides what went wrong, so the agent cannot choose between correcting its input, retrying or moving on. Structured error metadata, such as an errorCategory of validation, an isRetryable flag set to false and a description naming the valid range, lets doc_analyst fix the 171 bad requests at once, while outages can still be marked transient and retried. A retry cap only reduces waste, an empty result hides the error, and ending the run is an overreaction.",
        uk: "Однакове повідомлення \"Operation failed\" приховує, що сталося, тож агент не може вибрати між виправленням вводу, повтором і переходом далі. Структуровані метадані помилки, як-от errorCategory зі значенням validation, прапорець isRetryable зі значенням false та опис допустимого діапазону, дають doc_analyst змогу одразу виправити 171 хибний запит, а збої сервісу й далі можна позначати як тимчасові та повторювати. Ліміт повторів лише зменшує марнування, порожній результат ховає помилку, а завершення запуску — надмірна реакція."
      },
      drift: {
        en: "isError: true is part of the MCP specification, while errorCategory and isRetryable are an application convention carried in the result payload. Current MCP specifications also report input validation errors as tool execution errors with isError rather than as protocol errors, which supports the same key.",
        uk: "isError: true — частина специфікації MCP, а errorCategory та isRetryable — конвенція застосунку, яку передають у вмісті результату. Поточні специфікації MCP також повертають помилки валідації вводу як помилки виконання інструмента з isError, а не як помилки протоколу, що підтримує той самий ключ."
      },
      refs: [
        "https://modelcontextprotocol.io/specification/latest/server/tools",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-26",
      domain: "D2",
      ts: "2.2",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "Turnaround rose by about 3 minutes after the fetch tool moved behind a slower proxy. Traces show web_researcher hits a timeout on about 3 pages per briefing; each time it stops and returns \"fetch failed\" to the coordinator, which spawns a new web_researcher that repeats the whole search. One retry after a short wait succeeds for 94% of those pages. What is the most likely root cause of the added time?",
        uk: "Після того як інструмент завантаження перевели за повільніший проксі, час виконання зріс приблизно на 3 хвилини. Траси показують, що web_researcher отримує тайм-аут приблизно на 3 сторінках за брифінг; щоразу він зупиняється й повертає координатору \"fetch failed\", а той запускає новий web_researcher, який повторює весь пошук. Одна повторна спроба після короткої паузи вдається для 94% цих сторінок. Яка найімовірніша першопричина доданого часу?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "web_researcher passes every transient timeout up to the coordinator instead of retrying locally and escalating only failures it cannot resolve.",
            uk: "web_researcher передає координатору кожен тимчасовий тайм-аут замість того, щоб повторити спробу локально й передавати вище лише збої, яких не може усунути."
          },
          why: {
            en: "A short local retry would fix 94% of these timeouts inside the subagent, so the costly re-spawn and repeated search would not happen.",
            uk: "Коротка локальна повторна спроба усунула б 94% цих тайм-аутів усередині субагента, тож дорогого перезапуску й повторного пошуку не було б."
          }
        },
        {
          key: false, code: "MA", near: true,
          text: {
            en: "The coordinator re-spawns web_researcher for the whole search instead of asking a new instance to fetch only the page that failed.",
            uk: "Координатор перезапускає web_researcher для всього пошуку замість того, щоб попросити новий екземпляр завантажити лише сторінку, що не відкрилася."
          },
          why: {
            en: "A narrower re-delegation would save some time, but the coordinator only receives \"fetch failed\", and a timeout that one retry fixes should never reach it.",
            uk: "Вужче повторне делегування зекономило б трохи часу, але координатор отримує лише \"fetch failed\", а тайм-аут, який усуває одна повторна спроба, взагалі не мав би до нього доходити."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "The proxy lacks capacity for the number of pages fetched, and adding parallel fetch workers behind it would bring the time back down.",
            uk: "Проксі бракує пропускної здатності для такої кількості сторінок, і додаткові паралельні обробники завантаження за ним повернули б колишній час."
          },
          why: {
            en: "Throughput is not the issue: the failures are brief and a single retry clears them, while the time goes to repeated searches.",
            uk: "Справа не в пропускній здатності: збої короткі, одна повторна спроба їх усуває, а час іде на повторні пошуки."
          }
        },
        {
          key: false, code: "SY", near: false,
          text: {
            en: "The fetch tool's timeout is too short for the new proxy, and doubling it would let slow pages load on the first attempt.",
            uk: "Тайм-аут інструмента завантаження закороткий для нового проксі, і його подвоєння дало б повільним сторінкам завантажитися з першої спроби."
          },
          why: {
            en: "It might lower the timeout count, but any transient failure would still trigger a full re-spawn, which is where the minutes go.",
            uk: "Це може зменшити кількість тайм-аутів, але будь-який тимчасовий збій і далі запускатиме повний перезапуск, на який і йдуть хвилини."
          }
        }
      ],
      explanation: {
        en: "Subagents should recover locally from transient failures, such as a timeout that a short retry fixes, and propagate to the coordinator only the errors they cannot resolve, together with what they attempted and any partial results. Here every timeout escalates, and each escalation costs a new subagent and a repeated search, which accounts for the extra minutes. A narrower re-delegation by the coordinator treats the escalation rather than its cause, proxy capacity is not the bottleneck, and a longer timeout leaves the escalation pattern in place.",
        uk: "Субагенти мають локально відновлюватися після тимчасових збоїв, як-от тайм-ауту, що минає після короткої повторної спроби, і передавати координатору лише помилки, яких не можуть усунути, разом з описом спроб і частковими результатами. Тут кожен тайм-аут іде вгору, а кожна така передача коштує нового субагента й повторного пошуку, звідси й зайві хвилини. Вужче повторне делегування з боку координатора лікує передачу, а не її причину, пропускна здатність проксі не є вузьким місцем, а довший тайм-аут не змінює шаблону передачі помилок."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://modelcontextprotocol.io/specification/latest/server/tools"
      ]
    },
    {
      id: "S3-27",
      domain: "D2",
      ts: "2.3",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "synthesizer has had no search tools since it once added unvetted sources. When it doubts a detail, such as whether a subsidy took effect in January or March, it returns to the coordinator, which spawns web_researcher. Traces show 12 such round trips per briefing at about 40 seconds each, and 85% of them are single-fact checks against sources already collected; the rest need new research. What is the most effective way to cut this delay?",
        uk: "synthesizer не має інструментів пошуку відтоді, як одного разу додав неперевірені джерела. Коли він сумнівається в деталі, наприклад чи субсидія набула чинності в січні чи в березні, він повертається до координатора, а той запускає web_researcher. Траси показують 12 таких обмінів на брифінг приблизно по 40 секунд кожен, і 85% із них — перевірки одного факту за вже зібраними джерелами; решта потребує нового дослідження. Який найефективніший спосіб скоротити цю затримку?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Give synthesizer a narrow verify_fact tool that checks a claim against the collected sources, and keep sending new research through the coordinator.",
            uk: "Дати synthesizer вузький інструмент verify_fact, що перевіряє твердження за вже зібраними джерелами, а нові дослідження й далі спрямовувати через координатора."
          },
          why: {
            en: "A scoped cross-role tool covers the frequent simple case without reopening the web, while complex cases keep the coordinator's oversight.",
            uk: "Вузький міжрольовий інструмент покриває частий простий випадок, не відкриваючи доступу до вебу, а складні випадки залишаються під наглядом координатора."
          }
        },
        {
          key: false, code: "OP", near: true,
          text: {
            en: "Give synthesizer back the web search and fetch tools, so that it can resolve any doubtful detail itself without a round trip.",
            uk: "Повернути synthesizer інструменти вебпошуку й завантаження, щоб він сам розв'язував будь-яку сумнівну деталь без обміну з координатором."
          },
          why: {
            en: "It removes the delay, but it restores the open-web access that let synthesizer add unvetted sources in the first place.",
            uk: "Це прибирає затримку, але повертає відкритий доступ до вебу, через який synthesizer і додавав неперевірені джерела."
          }
        },
        {
          key: false, code: "CV", near: false,
          text: {
            en: "Tell synthesizer to skip checking details it doubts and mark them as unverified, so that drafts no longer wait on round trips.",
            uk: "Сказати synthesizer не перевіряти сумнівних деталей, а позначати їх як неперевірені, щоб чернетки більше не чекали на обміни."
          },
          why: {
            en: "It saves time by letting doubtful claims through, which works against the goal of publishing only traceable claims.",
            uk: "Це економить час, пропускаючи сумнівні твердження, що суперечить цілі публікувати лише простежувані твердження."
          }
        },
        {
          key: false, code: "WS", near: false,
          text: {
            en: "Have web_researcher pre-verify every fact in every source before synthesis starts, so that synthesizer never has a reason to ask.",
            uk: "Доручити web_researcher заздалегідь перевіряти кожен факт у кожному джерелі до початку синтезу, щоб synthesizer ніколи не мав причини питати."
          },
          why: {
            en: "Checking everything up front costs far more than the 12 targeted checks it replaces, and doubts found during synthesis can still arise.",
            uk: "Перевірка всього наперед коштує набагато більше, ніж 12 цільових перевірок, які вона замінює, а сумніви під час синтезу однаково можуть виникати."
          }
        }
      ],
      explanation: {
        en: "Tools should match each agent's role, with a limited cross-role tool where a need is frequent. Most of synthesizer's round trips are simple checks against sources already collected, so a scoped verify_fact tool removes them without giving it open web access, while new research still goes through the coordinator. Restoring full search brings back the original problem, skipping checks undermines traceability, and verifying every fact in advance does far more work than the checks it saves.",
        uk: "Інструменти мають відповідати ролі кожного агента, а для частої потреби можна дати обмежений міжрольовий інструмент. Більшість обмінів synthesizer — прості перевірки за вже зібраними джерелами, тож вузький інструмент verify_fact прибирає їх, не відкриваючи доступу до вебу, а нові дослідження й далі йдуть через координатора. Повернення повного пошуку повертає початкову проблему, пропуск перевірок підриває простежуваність, а перевірка всіх фактів наперед потребує набагато більше роботи, ніж заощаджують перевірки."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://code.claude.com/docs/en/agent-sdk/subagents"
      ]
    },
    {
      id: "S3-28",
      domain: "D2",
      ts: "2.4",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "The library team added search_fulltext to its MCP server. It searches the text of all 6,200 reports, including OCR of scanned tables, and returns matching passages with page numbers and a citation ID. Its description reads \"Searches documents.\" In 150 traces since, doc_analyst called it only 11 times; for other report searches it downloaded PDFs with Bash, extracted the text and ran Grep, and 23 briefings missed figures held in scanned tables. What is the most effective fix?",
        uk: "Команда бібліотеки додала до свого MCP-сервера інструмент search_fulltext. Він шукає в тексті всіх 6 200 звітів, зокрема в OCR-розпізнаних сканованих таблицях, і повертає знайдені уривки з номерами сторінок та ідентифікатором цитування. Його опис звучить так: «Searches documents.» У 150 трасах відтоді doc_analyst викликав його лише 11 разів; для інших пошуків у звітах він завантажував PDF через Bash, витягав текст і запускав Grep, і в 23 брифінгах бракувало показників зі сканованих таблиць. Яке виправлення найефективніше?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Expand the search_fulltext description to explain what it searches, including OCR of scanned tables, and what it returns: passages with page numbers and citation IDs.",
            uk: "Розширити опис search_fulltext, пояснивши, де він шукає, зокрема в OCR-розпізнаних сканованих таблицях, і що повертає: уривки з номерами сторінок та ідентифікаторами цитування."
          },
          why: {
            en: "doc_analyst picks tools by their descriptions, and two words give it no reason to prefer search_fulltext over the familiar Bash and Grep route.",
            uk: "doc_analyst обирає інструменти за їхніми описами, а два слова не дають йому жодної причини віддати перевагу search_fulltext перед звичним шляхом через Bash і Grep."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Add a rule to doc_analyst's system prompt telling it to call search_fulltext first for every question about the library's reports.",
            uk: "Додати до системного промпту doc_analyst правило спершу викликати search_fulltext для кожного запитання щодо звітів бібліотеки."
          },
          why: {
            en: "It may raise usage, but the description still hides what the tool covers and returns, so doc_analyst cannot tell when it is the better choice.",
            uk: "Це може збільшити кількість викликів, але опис і далі приховує, що інструмент охоплює і що повертає, тож doc_analyst не може зрозуміти, коли він кращий вибір."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Move search_fulltext to a separate MCP server of its own, so that it stands apart from the library's other tools in doc_analyst's tool list.",
            uk: "Перенести search_fulltext на окремий власний MCP-сервер, щоб він вирізнявся серед інших інструментів бібліотеки в списку інструментів doc_analyst."
          },
          why: {
            en: "Which server hosts the tool changes nothing doc_analyst can see about it; the same two-word description still hides why it is better.",
            uk: "Те, який сервер надає інструмент, нічого не змінює в тому, що doc_analyst про нього бачить; той самий опис із двох слів і далі приховує, чим він кращий."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Ask the library team to add OCR text layers to all 6,200 PDFs, so that Grep over the downloaded files also finds figures in scanned tables.",
            uk: "Попросити команду бібліотеки додати текстовий шар OCR до всіх 6 200 PDF, щоб Grep по завантажених файлах теж знаходив показники в сканованих таблицях."
          },
          why: {
            en: "It is a large project that patches the weaker route, and citations from grepped text would still lack the page numbers and IDs the tool returns.",
            uk: "Це великий проєкт, що латає слабший шлях, а цитування з тексту, знайденого через Grep, і далі не матимуть номерів сторінок та ідентифікаторів, які повертає інструмент."
          }
        }
      ],
      explanation: {
        en: "An agent chooses among its tools from their descriptions. When a more capable MCP tool is described in two words, the agent falls back on built-in tools it understands, here Bash and Grep, which cannot see scanned tables. Describing the tool's coverage and its outputs in detail lets doc_analyst see why it is the better choice. A system-prompt rule forces calls without explaining the tool, moving it to another server changes nothing the agent sees, and adding OCR layers improves the weaker route at great cost.",
        uk: "Агент обирає між своїми інструментами за їхніми описами. Коли потужніший MCP-інструмент описано двома словами, агент повертається до зрозумілих йому вбудованих інструментів, тут Bash і Grep, які не бачать сканованих таблиць. Детальний опис того, що охоплює інструмент і що він повертає, дає doc_analyst змогу побачити, чому це кращий вибір. Правило в системному промпті змушує викликати інструмент, не пояснюючи його, перенесення на інший сервер нічого не змінює в тому, що бачить агент, а додавання шарів OCR покращує слабший шлях дуже дорогою ціною."
      },
      drift: null,
      refs: [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
        "https://code.claude.com/docs/en/mcp",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-29",
      domain: "D2",
      ts: "2.5",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "For quick lookups, doc_analyst also has built-in tools over a local mirror of the library, where 3,400 files are stored as reports/<country>/<year>/<publisher>-<title>.pdf. To find every 2023 Danish report, it ran Grep for \"Denmark\" across the mirror, got 1,100 matching files, many of them foreign reports that merely mention Denmark, and began reading them one by one. What should it have done first instead?",
        uk: "Для швидких довідок doc_analyst має також вбудовані інструменти для локальної копії бібліотеки, де 3 400 файлів зберігаються як reports/<country>/<year>/<publisher>-<title>.pdf. Щоб знайти всі данські звіти за 2023 рік, він запустив Grep за словом \"Denmark\" по всій копії, отримав 1 100 файлів, серед них багато іноземних звітів, які лише згадують Данію, і почав читати їх по одному. Що йому слід було зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Use Glob with a path pattern such as reports/denmark/2023/*.pdf to list the files by location, then Read only the ones it needs.",
            uk: "Використати Glob із шаблоном шляху на кшталт reports/denmark/2023/*.pdf, щоб отримати файли за розташуванням, а потім читати через Read лише потрібні."
          },
          why: {
            en: "Country and year are encoded in the path, so matching file paths finds exactly the right reports without searching their contents.",
            uk: "Країна й рік закодовані в шляху, тож зіставлення шляхів файлів знаходить саме потрібні звіти без пошуку в їхньому вмісті."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Run Grep for \"Denmark\" and \"2023\" together, so that the content search returns fewer files before it starts reading them.",
            uk: "Запустити Grep одночасно за \"Denmark\" і \"2023\", щоб пошук за вмістом повернув менше файлів, перш ніж почнеться читання."
          },
          why: {
            en: "It narrows the list, but a content search still matches foreign reports that mention Denmark and 2023, while the path already holds both facts.",
            uk: "Це звужує перелік, але пошук за вмістом і далі знаходить іноземні звіти, що згадують Данію й 2023 рік, хоча шлях уже містить обидва факти."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Read all 3,400 files once at the start of each session, so that later lookups can be answered from what is already in context.",
            uk: "Прочитати всі 3 400 файлів один раз на початку кожної сесії, щоб наступні довідки відповідати з того, що вже є в контексті."
          },
          why: {
            en: "Loading the whole mirror upfront would flood the context, the opposite of finding the few files a lookup needs.",
            uk: "Завантаження всієї копії наперед переповнило б контекст, і це протилежність пошуку кількох файлів, потрібних для довідки."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Build a search index over the mirror with country and year fields, and give doc_analyst a new tool that queries it.",
            uk: "Побудувати пошуковий індекс над копією з полями країни та року й дати doc_analyst новий інструмент для запитів до нього."
          },
          why: {
            en: "It builds infrastructure for information the folder structure already provides to a built-in tool.",
            uk: "Це будує інфраструктуру для інформації, яку структура папок уже надає вбудованому інструменту."
          }
        }
      ],
      explanation: {
        en: "Glob matches file paths by pattern, and Grep searches file contents. When the attributes you need, here country and year, are part of the path, Glob finds exactly the right files at once, and Read then loads only those. Grep, even with two terms, matches every report that mentions Denmark and 2023 anywhere. Reading the whole mirror upfront floods the context, and a new index duplicates what the folder layout already provides.",
        uk: "Glob зіставляє шляхи файлів із шаблоном, а Grep шукає у вмісті файлів. Коли потрібні ознаки, тут країна й рік, є частиною шляху, Glob одразу знаходить саме потрібні файли, а Read потім завантажує лише їх. Grep, навіть із двома словами, знаходить кожен звіт, де десь згадано Данію і 2023 рік. Читання всієї копії наперед переповнює контекст, а новий індекс дублює те, що вже дає структура папок."
      },
      drift: null,
      refs: [
        "https://code.claude.com/docs/en/tools-reference",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-30",
      domain: "D3",
      ts: "3.2",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "The team developing the research system with Claude Code keeps a project skill, /add-source, in .claude/skills/add-source/SKILL.md; it scaffolds an MCP tool wrapper and tests for a new data source. Developers often type /add-source with no arguments, and in 9 of the last 20 such runs Claude guessed a source name from the open files and scaffolded the wrong one. Every developer should see which arguments the skill expects. Where should you configure this?",
        uk: "Команда, що розробляє дослідницьку систему за допомогою Claude Code, має проєктний skill /add-source у .claude/skills/add-source/SKILL.md; він створює заготовку обгортки MCP-інструмента й тести для нового джерела даних. Розробники часто вводять /add-source без аргументів, і в 9 з останніх 20 таких запусків Claude вгадував назву джерела з відкритих файлів і створював заготовку не для того джерела. Кожен розробник має бачити, яких аргументів очікує skill. Де це слід налаштувати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "In the skill's SKILL.md frontmatter, as argument-hint: [source-name] [source-type], so the hint shows whenever developers invoke /add-source.",
            uk: "У frontmatter файлу SKILL.md цього skill, як argument-hint: [source-name] [source-type], щоб підказка з'являлася щоразу, коли розробники викликають /add-source."
          },
          why: {
            en: "argument-hint is the frontmatter field that tells users what to pass, and the committed project skill gives every developer the same hint.",
            uk: "argument-hint — поле frontmatter, яке підказує користувачам, що передати, а закомічений проєктний skill дає всім розробникам однакову підказку."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "In the project CLAUDE.md, as a line telling Claude to ask for the source name whenever /add-source is run without one.",
            uk: "У проєктному CLAUDE.md, як рядок, що велить Claude питати назву джерела щоразу, коли /add-source запускають без неї."
          },
          why: {
            en: "It may stop the guessing, but it loads into every session for one skill's need and shows developers nothing before they invoke it.",
            uk: "Це може припинити вгадування, але завантажується в кожну сесію заради потреби одного skill і нічого не показує розробникам до виклику."
          }
        },
        {
          key: false, code: "WS", near: false,
          text: {
            en: "In each developer's ~/.claude/skills/add-source/SKILL.md, as a personal copy of the skill that lists its expected arguments.",
            uk: "У файлі ~/.claude/skills/add-source/SKILL.md кожного розробника, як особисту копію skill із переліком очікуваних аргументів."
          },
          why: {
            en: "Personal copies drift apart and are not shared through version control, so the team loses its single definition of the skill.",
            uk: "Особисті копії розходяться між собою й не поширюються через систему контролю версій, тож команда втрачає єдине визначення skill."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "In a UserPromptSubmit hook in .claude/settings.json that rejects any /add-source prompt typed without arguments.",
            uk: "У хуку UserPromptSubmit у .claude/settings.json, який відхиляє будь-який промпт /add-source, введений без аргументів."
          },
          why: {
            en: "A blocking hook is heavier than needed and still does not tell developers which arguments the skill expects.",
            uk: "Блокувальний хук важчий, ніж потрібно, і однаково не каже розробникам, яких аргументів очікує skill."
          }
        }
      ],
      explanation: {
        en: "Skills support frontmatter fields that shape how they are invoked, and argument-hint tells developers which parameters a skill expects when they call it without arguments. Because the skill lives in the project's .claude/skills directory under version control, the hint reaches the whole team. A CLAUDE.md line is always loaded and works only after invocation, personal copies split the team's definition, and a blocking hook adds machinery without showing the expected arguments.",
        uk: "Skills підтримують поля frontmatter, які визначають, як їх викликають, і argument-hint показує розробникам, яких параметрів очікує skill, коли його викликають без аргументів. Оскільки skill лежить у проєктному каталозі .claude/skills під контролем версій, підказка доходить до всієї команди. Рядок у CLAUDE.md завантажується завжди й діє лише після виклику, особисті копії розщеплюють спільне визначення, а блокувальний хук додає механізм, не показуючи очікуваних аргументів."
      },
      drift: {
        en: "Current Claude Code merges custom commands into skills; files in .claude/commands/ still work, and argument-hint is set in the same frontmatter in either place.",
        uk: "Поточний Claude Code об'єднав власні команди зі skills; файли в .claude/commands/ і далі працюють, а argument-hint задається в тому самому frontmatter в обох місцях."
      },
      refs: [
        "https://code.claude.com/docs/en/skills",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-31",
      domain: "D3",
      ts: "3.5",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "A developer on the team is using Claude Code to fix the research system's dedupe_sources function. Three problems remain: some URLs differ only by tracking parameters, one report can appear as both a library PDF and a web copy, and the merged record keeps the wrong publication date. Fixing them one message at a time has twice broken an earlier fix, because the date choice depends on which copy the merge keeps. What should the developer do first?",
        uk: "Розробник із команди за допомогою Claude Code виправляє функцію dedupe_sources дослідницької системи. Лишилися три проблеми: деякі URL відрізняються лише параметрами відстеження, один звіт може з'являтися і як PDF із бібліотеки, і як вебкопія, а об'єднаний запис зберігає хибну дату публікації. Виправлення їх по одній у кожному повідомленні вже двічі зламало попереднє виправлення, бо вибір дати залежить від того, яку копію зберігає об'єднання. Що розробнику слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Describe all three problems in one detailed message, including how the date depends on the kept copy, so Claude designs one consistent fix.",
            uk: "Описати всі три проблеми в одному детальному повідомленні, зокрема залежність дати від збереженої копії, щоб Claude спроєктував одне узгоджене виправлення."
          },
          why: {
            en: "The problems interact, so Claude needs to see them together to choose a merge rule and a date rule that work with each other.",
            uk: "Проблеми взаємопов'язані, тож Claude має бачити їх разом, щоб обрати правило об'єднання й правило дати, які узгоджуються між собою."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Keep fixing the problems one per message, but run the full test suite after each change so that regressions are caught sooner.",
            uk: "І далі виправляти по одній проблемі в повідомленні, але запускати весь набір тестів після кожної зміни, щоб раніше ловити регресії."
          },
          why: {
            en: "Tests would catch the breakage, but fixing interacting problems in sequence keeps producing fixes that conflict with each other.",
            uk: "Тести виявлять поломки, але послідовне виправлення взаємопов'язаних проблем і далі даватиме виправлення, що суперечать одне одному."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "Switch to plan mode and ask Claude to explore the whole citation pipeline before it changes dedupe_sources again.",
            uk: "Перейти в режим планування й попросити Claude дослідити весь конвеєр цитувань, перш ніж знову змінювати dedupe_sources."
          },
          why: {
            en: "The code is already understood; what Claude lacks is the full set of problems and how they depend on each other.",
            uk: "Код уже зрозумілий; Claude бракує повного переліку проблем і того, як вони залежать одна від одної."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Ask a teammate who knows the pipeline well to review each of Claude's fixes before the next problem is raised.",
            uk: "Попросити колегу, який добре знає конвеєр, переглядати кожне виправлення Claude, перш ніж переходити до наступної проблеми."
          },
          why: {
            en: "It adds a person to every step without giving Claude the information that would prevent the conflicting fixes.",
            uk: "Це додає людину до кожного кроку, але не дає Claude інформації, яка запобігла б суперечливим виправленням."
          }
        }
      ],
      explanation: {
        en: "Sequential, one-problem-per-message iteration works well for independent issues. When fixes interact, as here where the date rule depends on which copy the merge keeps, all the problems should go into one detailed message so that Claude can design a single solution that satisfies them together. Running tests after each sequential fix only detects the conflicts, plan mode explores code that is already understood, and a human review step adds effort without supplying the missing context.",
        uk: "Послідовна ітерація, по одній проблемі в повідомленні, добре працює для незалежних проблем. Коли виправлення взаємодіють, як тут, де правило дати залежить від того, яку копію зберігає об'єднання, усі проблеми варто подати в одному детальному повідомленні, щоб Claude спроєктував одне рішення, яке задовольняє їх разом. Тести після кожного послідовного виправлення лише виявляють конфлікти, режим планування досліджує вже зрозумілий код, а перегляд людиною додає зусиль, не даючи бракованого контексту."
      },
      drift: null,
      refs: [
        "https://code.claude.com/docs/en/best-practices",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-32",
      domain: "D4",
      ts: "4.1",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "report_writer labels the evidence for each claim as strong, moderate or weak, and its prompt says only \"rate how well the sources support the claim\". When the team re-ran 50 briefings, 38% of claims received a different label, and reviewers found two claims, each backed by a single industry press release, rated strong in one briefing and weak in another. Analysts have started to ignore the labels. What is the most effective way to make the labels consistent?",
        uk: "report_writer позначає докази для кожного твердження як strong, moderate або weak, а його промпт каже лише \"rate how well the sources support the claim\". Коли команда повторно запустила 50 брифінгів, 38% тверджень отримали іншу позначку, а рецензенти знайшли два твердження, кожне з яких спиралося на один галузевий прес-реліз, і в одному брифінгу їх оцінено як strong, а в іншому як weak. Аналітики почали ігнорувати ці позначки. Який найефективніший спосіб зробити позначки узгодженими?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Define each level with explicit criteria, such as strong meaning two independent official sources, and give one example claim for each level.",
            uk: "Визначити кожен рівень явними критеріями, наприклад strong означає два незалежні офіційні джерела, і навести по одному прикладу твердження для кожного рівня."
          },
          why: {
            en: "Concrete criteria with examples give every run the same rule to apply, so the same evidence gets the same label.",
            uk: "Конкретні критерії з прикладами дають кожному запуску одне й те саме правило, тож однакові докази отримують однакову позначку."
          }
        },
        {
          key: false, code: "UC", near: true,
          text: {
            en: "Have report_writer output a numeric confidence from 0 to 1 for each claim, then map it to the three labels with fixed thresholds.",
            uk: "Доручити report_writer видавати для кожного твердження числову впевненість від 0 до 1, а потім переводити її в три позначки за фіксованими порогами."
          },
          why: {
            en: "Fixed thresholds look precise, but the number comes from the same undefined judgment, so it varies between runs just as the labels do.",
            uk: "Фіксовані пороги виглядають точно, але число походить із того самого невизначеного судження, тож воно коливається між запусками так само, як і позначки."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Add \"be consistent and conservative when rating evidence\" to the prompt, and tell report_writer to choose moderate when unsure.",
            uk: "Додати до промпту \"be consistent and conservative when rating evidence\" і веліти report_writer обирати moderate, коли немає певності."
          },
          why: {
            en: "General calls for caution do not define the levels, so they shift labels toward the middle without making them consistent.",
            uk: "Загальні заклики до обережності не визначають рівнів, тож вони зсувають позначки до середини, не роблячи їх узгодженими."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Remove the evidence labels from briefings until analysts trust them again, and rely on the reviewer's spot-checks instead.",
            uk: "Прибрати позначки доказів із брифінгів, доки аналітики знову їм не довірятимуть, і натомість покладатися на вибіркові перевірки рецензента."
          },
          why: {
            en: "It drops a useful signal without fixing it, and spot-checks cannot tell analysts how well each claim is supported.",
            uk: "Це відкидає корисний сигнал, не виправивши його, а вибіркові перевірки не можуть сказати аналітикам, наскільки підкріплене кожне твердження."
          }
        }
      ],
      explanation: {
        en: "Inconsistent classification comes from vague criteria. Defining each evidence level in concrete terms, such as the number and type of independent sources, and illustrating each with an example claim gives the model a stable rule, so repeated runs label the same evidence the same way and analysts can trust the labels again. A numeric score inherits the same vagueness, general instructions to be cautious do not define the levels, and removing the labels discards the signal instead of fixing it.",
        uk: "Непослідовна класифікація виникає через розмиті критерії. Якщо визначити кожен рівень доказів конкретно, наприклад кількістю й типом незалежних джерел, і проілюструвати кожен прикладом твердження, модель отримує стабільне правило, тож повторні запуски однаково позначають однакові докази, і аналітики знову можуть їм довіряти. Числова оцінка успадковує ту саму розмитість, загальні заклики до обережності не визначають рівнів, а прибирання позначок відкидає сигнал замість виправити його."
      },
      drift: null,
      refs: [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-33",
      domain: "D4",
      ts: "4.2",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "doc_analyst records each figure with the source's author, year and page. Its prompt explains every field in detail and includes one worked example: a report with inline citations such as \"(Statistics Denmark, 2023, p. 14)\". For reports with inline citations, 97% of records are complete. For reports that use numbered endnotes and a closing bibliography, 41% of records have a null author or page, although the information is in the document. What is the most likely root cause?",
        uk: "doc_analyst записує кожен показник з автором, роком і сторінкою джерела. Його промпт детально пояснює кожне поле й містить один розібраний приклад: звіт із внутрішньотекстовими посиланнями на кшталт \"(Statistics Denmark, 2023, p. 14)\". Для звітів із внутрішньотекстовими посиланнями повні 97% записів. Для звітів із нумерованими кінцевими примітками та бібліографією наприкінці 41% записів мають порожнього автора або сторінку, хоча ця інформація в документі є. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The only example shows inline citations, so doc_analyst has no demonstration of tracing an endnote number to its bibliography entry.",
            uk: "Єдиний приклад показує внутрішньотекстові посилання, тож doc_analyst не має зразка, як простежити номер кінцевої примітки до запису в бібліографії."
          },
          why: {
            en: "The failures follow the document layout that no example covers, while detailed field instructions already work for the layout that is shown.",
            uk: "Збої збігаються з макетом документа, якого не покриває жоден приклад, тоді як детальні інструкції до полів уже працюють для показаного макета."
          }
        },
        {
          key: false, code: "FB", near: true,
          text: {
            en: "Author and page are optional in the schema, so doc_analyst leaves them null whenever finding them takes more than one step.",
            uk: "Автор і сторінка в схемі необов'язкові, тож doc_analyst залишає їх порожніми щоразу, коли їх пошук потребує більше ніж одного кроку."
          },
          why: {
            en: "Optional fields are correct for sources that truly lack the data; making them required would invite fabricated values, not teach the endnote layout.",
            uk: "Необов'язкові поля правильні для джерел, де даних справді немає; обов'язкові поля заохотили б вигадані значення, а не навчили б макету з примітками."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Endnote reports are longer, so their bibliography falls outside what doc_analyst can attend to, and a larger context window would fix it.",
            uk: "Звіти з кінцевими примітками довші, тож їхня бібліографія виходить за межі уваги doc_analyst, і більше контекстне вікно це виправило б."
          },
          why: {
            en: "Nothing ties the failures to length; they track the citation layout, which more context would not teach.",
            uk: "Ніщо не пов'язує збої з довжиною; вони йдуть за макетом посилань, якого більший контекст не навчить."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "The field descriptions are too brief, and longer descriptions of author and page would let doc_analyst find them in any layout.",
            uk: "Описи полів надто короткі, і довші описи автора та сторінки дали б doc_analyst змогу знаходити їх у будь-якому макеті."
          },
          why: {
            en: "The stem says every field is already explained in detail, and the same descriptions work well for inline-citation reports.",
            uk: "В умові сказано, що кожне поле вже детально пояснено, і ті самі описи добре працюють для звітів із внутрішньотекстовими посиланнями."
          }
        }
      ],
      explanation: {
        en: "Few-shot examples are the most effective way to show how to handle varied document structures, such as inline citations versus numbered endnotes with a bibliography. Here the instructions are detailed and work for the one layout the example covers, while failures cluster in the layout that has no example. Adding an example that traces an endnote to its bibliography entry addresses the cause. Required fields would push the model to invent values, context size is unrelated, and the descriptions are already detailed.",
        uk: "Few-shot приклади — найефективніший спосіб показати, як працювати з різними структурами документів, як-от внутрішньотекстові посилання проти нумерованих кінцевих приміток із бібліографією. Тут інструкції детальні й працюють для єдиного макета, який покриває приклад, а збої зосереджені в макеті без прикладу. Приклад, що простежує кінцеву примітку до запису в бібліографії, усуває причину. Обов'язкові поля підштовхнули б модель вигадувати значення, розмір контексту тут ні до чого, а описи вже детальні."
      },
      drift: null,
      refs: [
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-34",
      domain: "D4",
      ts: "4.3",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "The library ingestion step calls the Messages API directly, with doc_analyst's prompt on Claude Sonnet 5. For each new PDF it must first call extract_report_metadata, which records publisher, date and licence, before any enrichment tool runs. With tool_choice \"auto\", 14% of runs began with an enrichment tool and stored records with no licence data. After that first call, the model should choose freely among the enrichment tools. How should you configure the requests?",
        uk: "Крок прийому документів до бібліотеки напряму викликає Messages API з промптом doc_analyst на Claude Sonnet 5. Для кожного нового PDF він має спершу викликати extract_report_metadata, який записує видавця, дату й ліцензію, і лише потім будь-який інструмент збагачення. З tool_choice \"auto\" 14% запусків починалися з інструмента збагачення й зберігали записи без даних про ліцензію. Після цього першого виклику модель має вільно обирати серед інструментів збагачення. Як слід налаштувати запити?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Set tool_choice to {\"type\": \"tool\", \"name\": \"extract_report_metadata\"} on the first request for each PDF, then use \"auto\" on later turns.",
            uk: "Задати tool_choice {\"type\": \"tool\", \"name\": \"extract_report_metadata\"} у першому запиті для кожного PDF, а в наступних ходах використовувати \"auto\"."
          },
          why: {
            en: "Forcing the named tool guarantees it runs first, and switching back to auto leaves the enrichment choices to the model.",
            uk: "Примусовий виклик названого інструмента гарантує, що він виконається першим, а повернення до auto залишає вибір інструментів збагачення моделі."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Set tool_choice to \"any\" on every request, so that each turn must call one of the tools instead of replying with text.",
            uk: "Задати tool_choice \"any\" у кожному запиті, щоб кожен хід мусив викликати якийсь інструмент замість текстової відповіді."
          },
          why: {
            en: "\"any\" guarantees some tool call but lets the model pick which, so an enrichment tool can still run before the metadata step.",
            uk: "\"any\" гарантує виклик якогось інструмента, але дає моделі вибрати який, тож інструмент збагачення все одно може виконатися перед кроком метаданих."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Put an instruction in capitals in doc_analyst's system prompt to always call extract_report_metadata before any other tool.",
            uk: "Додати в системний промпт doc_analyst інструкцію великими літерами завжди викликати extract_report_metadata перед будь-яким іншим інструментом."
          },
          why: {
            en: "It may lower the 14%, but prompt wording remains probabilistic, while the API offers a setting that guarantees the first call.",
            uk: "Це може зменшити 14%, але формулювання промпту лишається ймовірнісним, тоді як API має налаштування, що гарантує перший виклик."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Force extract_report_metadata with tool_choice on every request of the run, so that metadata is recorded before and after each enrichment step.",
            uk: "Примусово викликати extract_report_metadata через tool_choice у кожному запиті запуску, щоб метадані записувалися до й після кожного кроку збагачення."
          },
          why: {
            en: "Forcing the same tool on every turn would block the enrichment tools entirely, so the later steps could never run.",
            uk: "Примусовий виклик того самого інструмента в кожному ході повністю заблокував би інструменти збагачення, тож наступні кроки ніколи б не виконалися."
          }
        }
      ],
      explanation: {
        en: "tool_choice has three settings in the guide: \"auto\" lets the model decide, \"any\" requires some tool call, and {\"type\": \"tool\", \"name\": ...} requires one specific tool. To make sure a particular extraction runs before enrichment, force that tool on the first request and handle the following steps in later turns with \"auto\". \"any\" does not control which tool runs, a prompt instruction stays probabilistic, and forcing the metadata tool on every turn locks out the enrichment steps.",
        uk: "У посібнику tool_choice має три значення: \"auto\" дає моделі вирішувати, \"any\" вимагає виклику якогось інструмента, а {\"type\": \"tool\", \"name\": ...} вимагає одного конкретного інструмента. Щоб певне видобування гарантовано відбулося до збагачення, цей інструмент треба примусово викликати в першому запиті, а наступні кроки обробити в подальших ходах з \"auto\". \"any\" не контролює, який інструмент виконається, інструкція в промпті лишається ймовірнісною, а примусовий інструмент метаданих у кожному ході блокує кроки збагачення."
      },
      drift: {
        en: "Forced tool use (\"any\" and \"tool\") still works on older models such as Claude Sonnet 5, but returns HTTP 400 on Claude Fable 5.1/5.2, Mythos 5.1/5.2, Opus 5.5 and Sonnet 5.5. There, the documented replacement is \"auto\" with an explicit instruction and a check for the tool_use block, optionally with strict tool use.",
        uk: "Примусовий виклик інструментів (\"any\" і \"tool\") досі працює на старіших моделях, як-от Claude Sonnet 5, але повертає HTTP 400 на Claude Fable 5.1/5.2, Mythos 5.1/5.2, Opus 5.5 і Sonnet 5.5. Для них документована заміна — \"auto\" з явною інструкцією і перевіркою наявності блоку tool_use, за потреби разом зі strict tool use."
      },
      refs: [
        "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-35",
      domain: "D4",
      ts: "4.4",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "doc_analyst extracts each report's national total and its regional breakdown. A validator flags 7% of records where the regions do not add up to the total, and the team retries each one with the validation error appended. Retries fix about half. In the rest, the source itself is inconsistent, such as a report stating 41,200 installations while its regional table sums to 40,950, and doc_analyst either loops or alters a value to make them match. What is the best recovery strategy?",
        uk: "doc_analyst видобуває з кожного звіту загальнонаціональний підсумок і його розподіл за регіонами. Валідатор позначає 7% записів, у яких сума регіонів не дорівнює підсумку, і команда повторює кожен такий запит, додаючи помилку валідації. Повтори виправляють приблизно половину. В решті суперечливе саме джерело, наприклад звіт указує 41 200 встановлень, а його регіональна таблиця дає в сумі 40 950, і doc_analyst або зациклюється, або змінює значення, щоб вони збіглися. Яка найкраща стратегія відновлення?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Extract stated_total and calculated_total with a conflict_detected flag, retry only real extraction errors, and pass on source conflicts with both values.",
            uk: "Видобувати stated_total і calculated_total із прапорцем conflict_detected, повторювати лише справжні помилки видобування, а суперечності джерела передавати далі з обома значеннями."
          },
          why: {
            en: "Recording both numbers separates the model's mistakes, which retries fix, from the source's own inconsistency, which retries cannot fix.",
            uk: "Запис обох чисел відокремлює помилки моделі, які виправляють повтори, від суперечності самого джерела, якої повтори не виправлять."
          }
        },
        {
          key: false, code: "SC", near: true,
          text: {
            en: "Keep retrying with the validation error appended, but stop after three attempts and accept whatever the last attempt produced.",
            uk: "І далі повторювати з доданою помилкою валідації, але зупинятися після трьох спроб і приймати те, що дала остання спроба."
          },
          why: {
            en: "It ends the loops, but the last attempt may hold an altered value, and the source conflict is never recorded.",
            uk: "Це припиняє зациклення, але остання спроба може містити змінене значення, а суперечність джерела так ніде й не фіксується."
          }
        },
        {
          key: false, code: "FB", near: false,
          text: {
            en: "Tell doc_analyst to adjust the largest regional value so that the breakdown matches the stated total whenever the two disagree.",
            uk: "Веліти doc_analyst коригувати найбільше регіональне значення так, щоб розподіл збігався з указаним підсумком щоразу, коли вони розходяться."
          },
          why: {
            en: "It invents a figure that no source reports, which breaks the rule that every published claim must trace to a source.",
            uk: "Це вигадує показник, якого не наводить жодне джерело, і порушує правило, що кожне опубліковане твердження має простежуватися до джерела."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Discard every report whose regional table does not match its stated total, and leave it out of all briefings.",
            uk: "Відкидати кожен звіт, регіональна таблиця якого не збігається з указаним підсумком, і не використовувати його в жодному брифінгу."
          },
          why: {
            en: "It throws away sources that are otherwise credible because of one internal mismatch that could simply be annotated.",
            uk: "Це викидає загалом надійні джерела через одну внутрішню розбіжність, яку можна було б просто позначити."
          }
        }
      ],
      explanation: {
        en: "Retry with error feedback works when the model made a format or extraction mistake, but not when the source itself is inconsistent. A self-correcting design extracts the stated total and a calculated total side by side with a conflict flag: true extraction errors are retried, and genuine source conflicts are passed on with both values for the coordinator and reviewer. Capping retries hides altered values, forcing the numbers to match fabricates data, and discarding the reports loses credible sources.",
        uk: "Повтор із відгуком про помилку працює, коли модель помилилася у форматі чи видобуванні, але не тоді, коли суперечливе саме джерело. Самокоригувальна схема видобуває вказаний і обчислений підсумки поруч із прапорцем суперечності: справжні помилки видобування повторюються, а реальні суперечності джерела передаються далі з обома значеннями для координатора й рецензента. Ліміт повторів ховає змінені значення, підгонка чисел вигадує дані, а відкидання звітів втрачає надійні джерела."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"
      ]
    },
    {
      id: "S3-36",
      domain: "D4",
      ts: "4.5",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The library adds about 300 reports a day, and each needs a summary in the library catalog within 30 hours of arrival. Summaries are now made through synchronous calls as reports arrive, and finance wants the 50% saving of the Message Batches API, which can take up to 24 hours to process a batch. Analysts' live briefings are not part of this workload. Given the 30-hour requirement, which submission schedule is best?",
        uk: "Бібліотека щодня додає близько 300 звітів, і для кожного в каталозі бібліотеки має з'явитися підсумок протягом 30 годин після надходження. Зараз підсумки створюються синхронними викликами в міру надходження звітів, а фінансовий відділ хоче 50% економії, яку дає Message Batches API, хоча обробка пакета може тривати до 24 годин. Живі брифінги аналітиків до цього навантаження не належать. З огляду на вимогу 30 годин, який розклад надсилання найкращий?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Submit newly arrived reports as a batch every 4 hours, so that waiting plus up to 24 hours of processing stays under 30.",
            uk: "Надсилати нові звіти пакетом кожні 4 години, щоб очікування разом із обробкою до 24 годин не перевищувало 30."
          },
          why: {
            en: "A report waits at most 4 hours before submission, so the worst case is 28 hours, inside the 30-hour limit, at half the cost.",
            uk: "Звіт чекає на надсилання щонайбільше 4 години, тож найгірший випадок — 28 годин, у межах 30, і за половину вартості."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Submit one batch each night at midnight with the whole day's arrivals, and match each summary to its report by custom_id.",
            uk: "Надсилати один пакет щоночі опівночі з усіма звітами за день і зіставляти кожен підсумок зі звітом через custom_id."
          },
          why: {
            en: "custom_id matching is right, but a report arriving just after midnight waits 24 hours and may take 24 more, well past 30.",
            uk: "Зіставлення через custom_id правильне, але звіт, що надійшов одразу після півночі, чекає 24 години й може оброблятися ще 24, тобто значно довше за 30."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Submit a batch whenever 1,000 new reports have accumulated, so that each batch is large enough to be worth sending.",
            uk: "Надсилати пакет щоразу, коли накопичиться 1 000 нових звітів, щоб кожен пакет був достатньо великим і вартим надсилання."
          },
          why: {
            en: "At 300 reports a day, the first report in a batch would wait more than three days before it is even submitted.",
            uk: "За 300 звітів на день перший звіт у пакеті чекав би понад три доби ще до надсилання."
          }
        },
        {
          key: false, code: "BU", near: false,
          text: {
            en: "Move every workload to the Message Batches API, including the analysts' live briefings, so that the whole service gets the 50% saving.",
            uk: "Перевести все навантаження на Message Batches API, включно з живими брифінгами аналітиків, щоб увесь сервіс отримав 50% економії."
          },
          why: {
            en: "Live briefings are blocking work with a 12-minute target, and a batch has no latency guarantee within its 24-hour window.",
            uk: "Живі брифінги — блокувальна робота з ціллю 12 хвилин, а пакет не гарантує затримки в межах свого 24-годинного вікна."
          }
        }
      ],
      explanation: {
        en: "The Message Batches API halves the cost but may take up to 24 hours, with no latency guarantee, so it suits deadline-tolerant work such as catalog summaries. The submission interval must leave room for that window: with a 30-hour requirement, a report can wait at most 6 hours before submission, and a 4-hour cycle keeps the worst case at 28 hours. A nightly batch can reach 48 hours, a size-based trigger waits for days, and moving live briefings to batches breaks their 12-minute target.",
        uk: "Message Batches API удвічі знижує вартість, але обробка може тривати до 24 годин без гарантії затримки, тож він пасує до роботи з гнучким терміном, як-от підсумки для каталогу. Інтервал надсилання має залишати місце для цього вікна: за вимоги 30 годин звіт може чекати на надсилання щонайбільше 6 годин, а 4-годинний цикл тримає найгірший випадок на рівні 28 годин. Нічний пакет може сягнути 48 годин, запуск за розміром чекає днями, а переведення живих брифінгів на пакети руйнує їхню ціль 12 хвилин."
      },
      drift: null,
      refs: [
        "https://platform.claude.com/docs/en/build-with-claude/batch-processing",
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    },
    {
      id: "S3-37",
      domain: "D4",
      ts: "4.6",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Before publication, a citation_checker instance reviews each briefing in one pass, about 40 pages and 60 sources. In a test with 30 seeded errors, it caught 9 of the 12 in the first five pages but only 6 of the 18 further on, and it missed all 4 cases where two sections gave different figures for the same statistic. A teammate proposes one pass per section that checks claims against their sources, plus a separate pass that compares figures across sections. What is the best assessment?",
        uk: "Перед публікацією екземпляр citation_checker перевіряє кожен брифінг за один прохід: близько 40 сторінок і 60 джерел. У тесті з 30 підкинутими помилками він знайшов 9 із 12 на перших п'яти сторінках, але лише 6 із 18 далі, і пропустив усі 4 випадки, де два розділи наводили різні показники для тієї самої статистики. Колега пропонує окремий прохід для кожного розділу, що звіряє твердження з їхніми джерелами, плюс окремий прохід, що порівнює показники між розділами. Яка найкраща оцінка?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Adopt it: section passes counter the diluted attention behind the later misses, and the cross-section pass catches the inconsistencies between sections.",
            uk: "Прийняти: проходи за розділами протидіють розпорошенню уваги, через яке пропущено помилки далі в тексті, а прохід між розділами ловить невідповідності між ними."
          },
          why: {
            en: "Both failure patterns in the test map onto one of the proposed passes, so the design addresses each cause directly.",
            uk: "Обидва шаблони збоїв із тесту відповідають одному із запропонованих проходів, тож така схема прямо усуває кожну причину."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Adopt only the section passes, and have each one also compare its figures with the rest of the briefing, so no separate pass is needed.",
            uk: "Прийняти лише проходи за розділами, і нехай кожен також порівнює свої показники з рештою брифінгу, тож окремий прохід не потрібен."
          },
          why: {
            en: "Asking each section pass to read the whole briefing brings back the dilution, so the cross-section checks would stay weak.",
            uk: "Якщо кожен прохід за розділом читатиме весь брифінг, розпорошення уваги повернеться, і перевірки між розділами лишаться слабкими."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Reject it: run the single pass on a model with a larger context window, so that the later pages get the same attention.",
            uk: "Відхилити: запускати єдиний прохід на моделі з більшим контекстним вікном, щоб пізніші сторінки отримували таку саму увагу."
          },
          why: {
            en: "The briefing already fits in context; the misses come from spreading attention over too much material in one pass.",
            uk: "Брифінг і так уміщується в контекст; пропуски виникають через розпорошення уваги на завеликий обсяг за один прохід."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Reject it: tell the single pass to work slowly and give every page equal care, which fixes the gap at no extra cost.",
            uk: "Відхилити: веліти єдиному проходу працювати повільно й приділяти кожній сторінці однакову увагу, що закриває прогалину без додаткових витрат."
          },
          why: {
            en: "An instruction to be careful does not change how attention spreads across a long input, and it does nothing for cross-section checks.",
            uk: "Інструкція бути уважним не змінює того, як увага розподіляється по довгому вхідному тексту, і нічого не дає для перевірок між розділами."
          }
        }
      ],
      explanation: {
        en: "A single review pass over a long, multi-part input dilutes attention, which shows up as more misses in later sections, and it rarely compares distant parts with each other. Splitting the review into focused per-section passes plus a separate integration pass for cross-section consistency addresses both patterns in the test. Folding the cross-section check into every section pass recreates the dilution, a larger context window does not change how attention spreads, and an instruction to be careful leaves the structure unchanged.",
        uk: "Один прохід перевірки по довгому багаточастинному тексту розпорошує увагу, що виявляється в більшій кількості пропусків у пізніших розділах, і рідко порівнює віддалені частини між собою. Поділ перевірки на сфокусовані проходи за розділами плюс окремий інтеграційний прохід для узгодженості між розділами усуває обидва шаблони з тесту. Перевірка між розділами в кожному проході за розділом відтворює розпорошення, більше контекстне вікно не змінює розподілу уваги, а інструкція бути уважним залишає структуру незмінною."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"
      ]
    },
    {
      id: "S3-38",
      domain: "D5",
      ts: "5.2",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "After planning, the coordinator rates its confidence from 1 to 10 and checks in with the analyst whenever the rating is below 6. Over 400 requests it checked in 58 times, and 39 of those were single-figure lookups it could have answered alone. Of 22 requests naming a country the library has no data for, it rated 19 at 8 or higher and filled the gaps with its own estimates. A teammate proposes raising the threshold to 7. What is the best assessment?",
        uk: "Після планування координатор оцінює свою впевненість балом від 1 до 10 і звертається до аналітика щоразу, коли бал нижчий за 6. З 400 запитів він звертався 58 разів, і 39 із цих звернень стосувалися пошуку одного показника, на який він міг відповісти сам. Із 22 запитів, що називали країну, для якої в бібліотеці немає даних, 19 він оцінив на 8 балів або вище й заповнив прогалини власними приблизними підрахунками. Колега пропонує підняти поріг до 7. Яка найкраща оцінка?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Reject it: the self-rating does not track how hard a request really is, so a higher threshold adds easy check-ins and still misses the gaps.",
            uk: "Відхилити: самооцінка не відображає, наскільки складний запит насправді, тож вищий поріг додасть звернень щодо простих запитів і все одно пропустить прогалини."
          },
          why: {
            en: "Most gap requests scored 8 or more, so a threshold of 7 still lets them through, while even more easy lookups would reach the analyst.",
            uk: "Більшість запитів із прогалинами отримала 8 балів або більше, тож поріг 7 і далі їх пропускає, а до аналітика потраплятиме ще більше простих запитів."
          }
        },
        {
          key: false, code: "UC", near: true,
          text: {
            en: "Reject it and lower the threshold to 5 instead, since most of the check-ins were easy lookups that the coordinator could have answered on its own.",
            uk: "Відхилити й натомість знизити поріг до 5, бо більшість звернень стосувалася простих запитів, на які координатор міг відповісти сам."
          },
          why: {
            en: "It cuts needless check-ins, but it keeps the same unreliable signal, so the gap requests rated 8 or higher would still go through unchecked.",
            uk: "Це скорочує зайві звернення, але зберігає той самий ненадійний сигнал, тож запити з прогалинами, оцінені на 8 балів або вище, і далі проходитимуть без перевірки."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Accept it, and add a second instance that rates each plan on its own, checking in only when both ratings fall below the threshold.",
            uk: "Прийняти й додати другий екземпляр, який окремо оцінює кожен план, і звертатися до аналітика лише тоді, коли обидві оцінки нижчі за поріг."
          },
          why: {
            en: "A second self-rating shares the same blind spot, and requiring both ratings to be low would let even more of the data gaps through.",
            uk: "Друга самооцінка має ту саму сліпу зону, а вимога, щоб обидві оцінки були низькими, пропустить ще більше прогалин у даних."
          }
        },
        {
          key: false, code: "TM", near: false,
          text: {
            en: "Accept it, and also have report_writer list uncertain areas at the top of each briefing, so that analysts can review them afterwards.",
            uk: "Прийняти, а ще доручити report_writer перелічувати непевні місця на початку кожного брифінгу, щоб аналітики могли переглянути їх згодом."
          },
          why: {
            en: "The new threshold still misses the gap requests, and a note added once the briefing is written comes too late to keep the estimates out.",
            uk: "Новий поріг і далі пропускає запити з прогалинами, а примітка, додана після написання брифінгу, надходить надто пізно, щоб не допустити туди приблизних підрахунків."
          }
        }
      ],
      explanation: {
        en: "A model's rating of its own confidence is a poor proxy for how hard or risky a request is. Here the coordinator was unsure about simple lookups and sure of itself on requests the library could not answer, so moving the threshold either way only trades one error for another. Escalation should rest on observable triggers, such as a named country with no data, shown with examples. A second self-rating repeats the blind spot, and a note in the finished briefing arrives too late.",
        uk: "Оцінка моделлю власної впевненості погано відображає, наскільки складний чи ризикований запит. Тут координатор сумнівався щодо простих запитів і був упевнений у собі в запитах, на які бібліотека не могла відповісти, тож зсув порогу в будь-який бік лише міняє одну помилку на іншу. Ескалація має спиратися на спостережувані тригери, як-от названа країна без даних, показані на прикладах. Друга самооцінка повторює ту саму сліпу зону, а примітка в готовому брифінгу з'являється надто пізно."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
      ]
    },
    {
      id: "S3-39",
      domain: "D5",
      ts: "5.3",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "For a five-country briefing, doc_analyst returned structured errors for Norway and Iceland: the library denied access to both national datasets, and no alternative sources were found. synthesizer then wrote a smooth comparison of all five countries, in which the Norwegian and Icelandic conclusions rest on two news articles. Analysts could not tell which conclusions were thin, and one of them was quoted in a ministry memo. What is the best way to handle such gaps in the briefing?",
        uk: "Для брифінгу про п'ять країн doc_analyst повернув структуровані помилки щодо Норвегії та Ісландії: бібліотека відмовила в доступі до обох національних наборів даних, а альтернативних джерел не знайшлося. Потім synthesizer написав гладке порівняння всіх п'яти країн, у якому висновки щодо Норвегії та Ісландії спираються на дві новинні статті. Аналітики не могли зрозуміти, які висновки слабкі, і один із них процитували в службовій записці міністерства. Який найкращий спосіб працювати з такими прогалинами в брифінгу?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Have synthesizer mark which findings are well supported and which areas have gaps from unavailable sources, and keep those notes in the briefing.",
            uk: "Доручити synthesizer позначати, які знахідки добре підкріплені, а які напрями мають прогалини через недоступні джерела, і зберігати ці позначки в брифінгу."
          },
          why: {
            en: "Coverage notes carry the error information through to the reader, so analysts see exactly which conclusions rest on thin evidence.",
            uk: "Позначки охоплення доносять інформацію про помилки до читача, тож аналітики бачать, які саме висновки спираються на слабкі докази."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Add a general note at the end of every briefing saying that some sources may have been unavailable during the research.",
            uk: "Додавати наприкінці кожного брифінгу загальну примітку про те, що під час дослідження деякі джерела могли бути недоступні."
          },
          why: {
            en: "It admits gaps exist but not where they are, so analysts still cannot tell which conclusions are weak.",
            uk: "Це визнає наявність прогалин, але не каже, де вони, тож аналітики й далі не можуть визначити, які висновки слабкі."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Hold the briefing until the library grants access to both datasets, however long that takes, so that every country is fully covered.",
            uk: "Затримувати брифінг, доки бібліотека не надасть доступу до обох наборів даних, скільки б це не тривало, щоб кожну країну було повністю охоплено."
          },
          why: {
            en: "Blocking the whole briefing on two permission failures discards three well-covered countries and the turnaround goal.",
            uk: "Блокування всього брифінгу через дві відмови в доступі жертвує трьома добре покритими країнами й ціллю щодо часу виконання."
          }
        },
        {
          key: false, code: "SC", near: false,
          text: {
            en: "Drop Norway and Iceland from the comparison and publish the briefing for the three countries that have full data.",
            uk: "Прибрати Норвегію та Ісландію з порівняння й опублікувати брифінг для трьох країн із повними даними."
          },
          why: {
            en: "It silently narrows the analyst's question and hides that two requested countries could not be covered.",
            uk: "Це мовчки звужує запитання аналітика й приховує, що дві запитані країни не вдалося охопити."
          }
        }
      ],
      explanation: {
        en: "Error propagation does not end at the coordinator: when sources are unavailable, the synthesis should carry coverage annotations that show which findings are well supported and which areas have gaps. Here the structured errors reached synthesizer, but its smooth prose erased them, so a thin conclusion was quoted as solid. Section-level coverage notes keep that information visible. A generic disclaimer does not say where the gaps are, holding the briefing is an overreaction, and silently dropping countries hides the failure.",
        uk: "Поширення помилок не закінчується на координаторі: коли джерела недоступні, синтез має містити позначки охоплення, що показують, які знахідки добре підкріплені, а які напрями мають прогалини. Тут структуровані помилки дійшли до synthesizer, але його гладкий текст їх стер, тож слабкий висновок процитували як надійний. Позначки охоплення на рівні розділів зберігають цю інформацію видимою. Загальне застереження не каже, де прогалини, затримка брифінгу — надмірна реакція, а мовчазне прибирання країн приховує збій."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf",
        "https://www.anthropic.com/engineering/multi-agent-research-system"
      ]
    },
    {
      id: "S3-40",
      domain: "D5",
      ts: "5.5",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "To save reviewer time, claims that report_writer rates above 0.9 confidence now skip review, and reviewers check only the rest, about 30% of claims. Overall citation accuracy still measures 97%. Five weeks in, an analyst found high-confidence claims that used 2022 figures labelled as 2023, a new error type that had reached 14 briefings unseen. Reviewer capacity cannot grow. Given that constraint, which change is best?",
        uk: "Щоб заощадити час рецензентів, твердження, яким report_writer дає впевненість понад 0,9, тепер оминають перевірку, а рецензенти перевіряють лише решту, близько 30% тверджень. Загальна точність цитувань досі становить 97%. Через п'ять тижнів аналітик знайшов твердження з високою впевненістю, що використовували показники 2022 року з позначкою 2023, — новий тип помилок, який непомітно потрапив у 14 брифінгів. Можливості рецензентів збільшити не можна. З огляду на це обмеження, яка зміна найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Spend part of review time on a stratified random sample of high-confidence claims, and recalibrate the 0.9 threshold on a labeled set.",
            uk: "Витрачати частину часу рецензентів на стратифіковану випадкову вибірку тверджень із високою впевненістю й перекалібрувати поріг 0,9 на розміченому наборі."
          },
          why: {
            en: "A small sample measures the real error rate of skipped claims and surfaces new error types, within the existing reviewer capacity.",
            uk: "Невелика вибірка вимірює справжню частку помилок серед пропущених тверджень і виявляє нові типи помилок у межах наявних можливостей рецензентів."
          }
        },
        {
          key: false, code: "UC", near: true,
          text: {
            en: "Raise the skip threshold from 0.9 to 0.95, so that more claims go to review and more errors of this new kind are caught.",
            uk: "Підняти поріг пропуску з 0,9 до 0,95, щоб більше тверджень ішло на перевірку й ловилося більше помилок цього нового типу."
          },
          why: {
            en: "It adds review load the team cannot absorb and still trusts an uncalibrated score, which rated these wrong claims highly.",
            uk: "Це додає навантаження, якого команда не витягне, і далі довіряє некаліброваній оцінці, яка високо оцінила саме ці хибні твердження."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Ask analysts to report any suspicious figures they notice in published briefings, and add those to the reviewers' queue.",
            uk: "Попросити аналітиків повідомляти про будь-які підозрілі показники, які вони помітять в опублікованих брифінгах, і додавати їх до черги рецензентів."
          },
          why: {
            en: "It relies on readers to catch errors after publication, which is how this error type went unseen for five weeks.",
            uk: "Це покладає виявлення помилок на читачів уже після публікації, і саме так цей тип помилок п'ять тижнів лишався непоміченим."
          }
        },
        {
          key: false, code: "AG", near: false,
          text: {
            en: "Track overall citation accuracy each month, and restore full review only if it falls below the current 97%.",
            uk: "Щомісяця відстежувати загальну точність цитувань і повертати повну перевірку, лише якщо вона впаде нижче теперішніх 97%."
          },
          why: {
            en: "The aggregate stayed at 97% while this error spread, so watching it alone would not have revealed the problem.",
            uk: "Загальний показник тримався на 97%, поки ця помилка поширювалася, тож стеження лише за ним не виявило б проблеми."
          }
        }
      ],
      explanation: {
        en: "Self-reported confidence can route review, but only if it is calibrated and if the skipped segment is still measured. A stratified random sample of high-confidence claims gives an ongoing error rate for that segment and catches new error patterns, such as mislabelled years, and a labeled set shows whether 0.9 is the right threshold. Raising the threshold exceeds reviewer capacity and keeps trusting an uncalibrated score, reader reports come after publication, and the 97% aggregate hid this problem.",
        uk: "Самооцінена впевненість може спрямовувати перевірку, але лише якщо вона відкалібрована і якщо пропущений сегмент і далі вимірюють. Стратифікована випадкова вибірка тверджень із високою впевненістю дає поточну частку помилок у цьому сегменті й виявляє нові шаблони помилок, як-от неправильно позначені роки, а розмічений набір показує, чи правильний поріг 0,9. Підвищення порога перевищує можливості рецензентів і далі довіряє некаліброваній оцінці, повідомлення читачів надходять після публікації, а загальні 97% приховали цю проблему."
      },
      drift: null,
      refs: [
        "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"
      ]
    }
  ]
});
