(window.EXAM_BANK = window.EXAM_BANK || []).push({
  scenario: {
    id: "S1",
    title: { en: "Customer Support Resolution Agent", uk: "Агент вирішення звернень служби підтримки" },
    text: {
      en: "You are building the customer support resolution agent for an online outdoor-gear retailer that handles about 2,400 contacts a day: returns, billing disputes, delivery problems and account changes. The chat channel runs on the Claude Agent SDK, while the email channel still uses a hand-written loop over the Messages API. The agent reaches backend systems only through custom MCP tools, including get_customer, verify_identity, lookup_order, cancel_order, process_refund, issue_store_credit, update_account and escalate_to_human. Policy caps agent-issued refunds at $500, requires identity verification before any account change, and sends policy exceptions to a human team that works from a queue tool without access to chat transcripts. Order, returns and billing data come from three MCP servers owned by different teams, each with its own date and status formats. The target is at least 80% first-contact resolution while escalating the cases that truly need a person.",
      uk: "Ви створюєте агента вирішення звернень для інтернет-магазину туристичного спорядження, який обробляє близько 2 400 звернень на день: повернення товарів, суперечки щодо оплати, проблеми з доставкою та зміни в акаунтах. Чат-канал працює на Claude Agent SDK, а email-канал досі використовує власноруч написаний цикл поверх Messages API. Агент звертається до бекенд-систем лише через власні MCP-інструменти, серед яких get_customer, verify_identity, lookup_order, cancel_order, process_refund, issue_store_credit, update_account та escalate_to_human. Політика обмежує повернення коштів, які видає агент, сумою $500, вимагає перевірки особи перед будь-якою зміною акаунта і передає винятки з політики команді людей, яка працює в інструменті черги без доступу до стенограм чатів. Дані замовлень, повернень і оплат надходять із трьох MCP-серверів, якими володіють різні команди, і кожен має власні формати дат і статусів. Мета — щонайменше 80% вирішення з першого звернення, водночас ескалюючи випадки, яким справді потрібна людина."
    }
  },
  items: [
    {
      id: "S1-01",
      domain: "D1",
      ts: "1.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The email channel's loop sends each request, then checks the response: if it contains any text block, the loop sends that text to the customer and stops; otherwise it runs the requested tools. In 9% of order-status emails, customers received only \"Let me look up your order.\" Logs for those responses show stop_reason \"tool_use\", a text block followed by a complete lookup_order tool_use block, and no tool execution. What is the most likely root cause?",
        uk: "Цикл email-каналу надсилає кожен запит і перевіряє відповідь: якщо в ній є хоч один текстовий блок, цикл надсилає цей текст клієнтові й зупиняється; інакше він виконує запитані інструменти. У 9% листів про статус замовлення клієнти отримали лише «Let me look up your order.» Логи цих відповідей показують stop_reason \"tool_use\", текстовий блок, за яким іде повний блок tool_use для lookup_order, і жодного виконання інструмента. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The loop stops on any text block, but a response can hold text and a tool call; it should continue on stop_reason \"tool_use\" and stop on \"end_turn\".", uk: "Цикл зупиняється на будь-якому текстовому блоці, але відповідь може містити і текст, і виклик інструмента; цикл має продовжуватися при stop_reason \"tool_use\" і зупинятися при \"end_turn\"." },
          why: { en: "Checking for text content is a known anti-pattern; only stop_reason tells the loop whether tools must run, and the logs show \"tool_use\" every time.", uk: "Перевірка наявності тексту — відомий антипатерн; лише stop_reason каже циклу, чи треба виконати інструменти, а логи щоразу показують \"tool_use\"." }
        },
        {
          key: false, code: "MA", near: true,
          text: { en: "The max_tokens limit is set too low for these replies, so Claude's tool calls are cut off before they are complete and the loop cannot run them.", uk: "Ліміт max_tokens для таких відповідей занизький, тож виклики інструментів обриваються до завершення, і цикл не може їх виконати." },
          why: { en: "Truncation is a real failure, but it shows stop_reason \"max_tokens\" with an incomplete block, while these logs show \"tool_use\" and a complete call.", uk: "Обрізання справді трапляється, але тоді stop_reason дорівнює \"max_tokens\", а блок неповний; у цих логах — \"tool_use\" і повний виклик." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Claude cannot return text and a tool call in one response, so the MCP client must be merging two separate responses into one.", uk: "Claude не може повернути текст і виклик інструмента в одній відповіді, тож MCP-клієнт, мабуть, зливає дві окремі відповіді в одну." },
          why: { en: "A single response can legitimately contain text followed by tool_use blocks; nothing is being merged.", uk: "Одна відповідь цілком може містити текст, а за ним блоки tool_use; нічого не зливається." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "The system prompt does not forbid narrating before tool calls, so an instruction never to write text before calling a tool would fix it.", uk: "Системний промпт не забороняє коментувати дії перед викликом інструментів, тож інструкція ніколи не писати текст перед викликом це виправить." },
          why: { en: "Prompt wording would only make the bug rarer; text before a tool call is legitimate output, and the defect is in the loop's control logic.", uk: "Формулювання в промпті лише зробить помилку рідшою; текст перед викликом інструмента — нормальний вивід, а дефект у логіці керування циклом." }
        }
      ],
      explanation: {
        en: "Loop control must branch on stop_reason, not on the shape of the content. One response can hold both text and tool_use blocks: \"tool_use\" means the requested tools must run and their results go back for another iteration, and \"end_turn\" means the agent has finished. Treating text as a completion signal is a listed anti-pattern, and the logs match it exactly: complete tool calls with stop_reason \"tool_use\" were dropped because a text block came first.",
        uk: "Керування циклом має спиратися на stop_reason, а не на вигляд вмісту. Одна відповідь може містити і текст, і блоки tool_use: \"tool_use\" означає, що запитані інструменти треба виконати й повернути їхні результати на наступну ітерацію, а \"end_turn\" — що агент закінчив. Вважати текст сигналом завершення — описаний антипатерн, і логи точно йому відповідають: повні виклики з stop_reason \"tool_use\" відкинуто, бо перед ними стояв текстовий блок."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"]
    },
    {
      id: "S1-02",
      domain: "D1",
      ts: "1.1",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The email loop runs at most 6 iterations and then sends whatever text it has. In 14% of multi-order billing disputes the run ends at iteration 6 with stop_reason \"tool_use\" and a half-finished investigation; those cases need 7 to 11 tool calls. The platform team requires a hard limit on every run to contain runaway sessions. A teammate proposes raising the limit to 15 iterations. What is the best assessment?",
        uk: "Email-цикл виконує не більше 6 ітерацій, а потім надсилає той текст, який має. У 14% суперечок щодо оплати з кількома замовленнями запуск завершується на 6-й ітерації з stop_reason \"tool_use\" і незавершеним розслідуванням; таким випадкам потрібно від 7 до 11 викликів інструментів. Команда платформи вимагає жорсткого ліміту на кожен запуск, щоб стримувати сесії, що вийшли з-під контролю. Колега пропонує підняти ліміт до 15 ітерацій. Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Flawed: the cap stays the primary stop. Loop while stop_reason is \"tool_use\", finish on \"end_turn\", and keep a high cap only as an escalating safety limit.", uk: "Хибна: ліміт лишається основним механізмом зупинки. Повторюйте цикл, поки stop_reason дорівнює \"tool_use\", завершуйте на \"end_turn\", а високий ліміт тримайте лише як запобіжник, що ескалює випадок." },
          why: { en: "stop_reason should end normal runs, while a high cap still satisfies the hard-limit requirement as a safety net with a defined fallback.", uk: "Звичайні запуски має завершувати stop_reason, а високий ліміт усе одно виконує вимогу жорсткого обмеження як запобіжник із визначеним запасним шляхом." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Sound: 15 iterations covers the longest observed dispute of 11 tool calls with margin, so the cutoff problem goes away without changing the loop.", uk: "Слушна: 15 ітерацій із запасом покривають найдовшу зафіксовану суперечку з 11 викликами, тож проблема обрізання зникає без змін у циклі." },
          why: { en: "Raising the number moves the cutoff instead of removing it; the next longer case is again cut off mid-investigation.", uk: "Більше число переносить межу обрізання, а не прибирає її; наступний довший випадок знову обірветься посеред розслідування." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Flawed: any limit is an anti-pattern. Remove the iteration cap entirely and keep looping until stop_reason is \"end_turn\", however many tool calls a single dispute ends up needing.", uk: "Хибна: будь-який ліміт — антипатерн. Повністю приберіть обмеження ітерацій і повторюйте цикл, доки stop_reason не стане \"end_turn\", скільки б викликів не знадобилося одній суперечці." },
          why: { en: "Driving the loop by stop_reason is right, but removing every limit breaks the platform team's stated requirement for a hard limit on each run.", uk: "Керувати циклом через stop_reason правильно, але повне зняття лімітів порушує вимогу команди платформи мати жорсткий ліміт на кожен запуск." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Flawed: instead of counting iterations, end the loop when Claude's reply contains a closing phrase such as \"Is there anything else I can help with?\"", uk: "Хибна: замість рахувати ітерації, завершуйте цикл, коли відповідь Claude містить завершальну фразу на кшталт «Is there anything else I can help with?»" },
          why: { en: "Parsing natural-language phrases is an unreliable termination signal; the model can phrase endings many ways or use the phrase mid-task.", uk: "Розбір фраз природною мовою — ненадійний сигнал завершення: модель може сформулювати кінець по-різному або вжити цю фразу посеред роботи." }
        }
      ],
      explanation: {
        en: "stop_reason drives the agentic loop; an arbitrary iteration cap as the primary stopping mechanism is an anti-pattern. Raising the number only moves the cutoff, so the next longer dispute is again answered half-finished. The hard-limit requirement is still met by a cap set well above normal runs that acts only as a safety net and escalates, while normal runs end when stop_reason is \"end_turn\".",
        uk: "Агентним циклом керує stop_reason; довільний ліміт ітерацій як основний механізм зупинки — антипатерн. Більше число лише переносить межу, тож наступна довша суперечка знову отримає незавершену відповідь. Вимогу жорсткого ліміту все одно виконує обмеження, встановлене значно вище за звичайні запуски, яке діє лише як запобіжник і ескалює випадок, а звичайні запуски завершуються, коли stop_reason дорівнює \"end_turn\"."
      },
      drift: {
        en: "The Messages API now documents seven stop_reason values, including max_tokens, pause_turn and refusal, which a production loop also handles; the rule tested here is unchanged. The Agent SDK runs this loop for you and offers maxTurns and maxBudgetUsd as safety limits, both unlimited by default.",
        uk: "Messages API тепер документує сім значень stop_reason, зокрема max_tokens, pause_turn і refusal, які продакшн-цикл також обробляє; правило, яке тут перевіряється, не змінилося. Agent SDK виконує цей цикл за вас і пропонує maxTurns та maxBudgetUsd як запобіжні ліміти; за замовчуванням обидва необмежені."
      },
      refs: ["https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons", "https://code.claude.com/docs/en/agent-sdk/agent-loop"]
    },
    {
      id: "S1-03",
      domain: "D1",
      ts: "1.4",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "update_account changes a customer's email or shipping address. The system prompt says the agent must first call verify_identity, which sends a one-time code, and receive \"verified\": true. An audit of 52,000 chats found 9 account changes without a verified result; in most, the customer claimed to have verified by phone. Compliance now requires zero unverified account changes and proof that the control cannot be skipped. Given this constraint, which approach should you take?",
        uk: "update_account змінює email клієнта або адресу доставки. Системний промпт вимагає, щоб агент спершу викликав verify_identity, який надсилає одноразовий код, і отримав \"verified\": true. Аудит 52 000 чатів виявив 9 змін акаунтів без підтвердженого результату; здебільшого клієнт стверджував, що вже пройшов перевірку телефоном. Тепер комплаєнс вимагає нуля непідтверджених змін акаунтів і доказу, що контроль неможливо обійти. З огляду на це обмеження, який підхід слід обрати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Add a PreToolUse hook that denies update_account until verify_identity has returned \"verified\": true for that customer ID, with a reason telling the agent to verify first.", uk: "Додати PreToolUse hook, який відхиляє update_account, доки verify_identity не поверне \"verified\": true для цього ID клієнта, і в причині підказує агентові спершу пройти перевірку." },
          why: { en: "Code that runs before every update_account call enforces the order deterministically and gives auditors a control that the model cannot talk its way around.", uk: "Код, що виконується перед кожним викликом update_account, детерміновано забезпечує порядок і дає аудиторам контроль, який модель не може обійти вмовляннями." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Rewrite the instruction in capital letters and add few-shot examples in which the agent refuses customers who claim they already verified by phone.", uk: "Переписати інструкцію великими літерами й додати few-shot приклади, де агент відмовляє клієнтам, які кажуть, що вже пройшли перевірку телефоном." },
          why: { en: "Stronger wording and examples lower the failure rate but cannot bring it to zero, which the compliance requirement demands.", uk: "Жорсткіші формулювання й приклади знижують частку збоїв, але не доводять її до нуля, якого вимагає комплаєнс." }
        },
        {
          key: false, code: "TM", near: true,
          text: { en: "Run a nightly reconciliation job that finds every account change without a matching verification record, reverts it, and notifies the affected customer by email the next morning.", uk: "Запускати нічну задачу звірки, яка знаходить кожну зміну акаунта без відповідного запису про перевірку, скасовує її і наступного ранку сповіщає клієнта email-листом." },
          why: { en: "A detective control is useful, but it acts after the change has already taken effect, so it cannot deliver zero unverified changes.", uk: "Детективний контроль корисний, але спрацьовує вже після того, як зміна набула чинності, тож нуля непідтверджених змін він не дає." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Have the agent rate from 1 to 10 how likely the customer is genuine and call update_account only when the score is at least 8.", uk: "Попросити агента оцінити від 1 до 10, наскільки ймовірно, що клієнт справжній, і викликати update_account лише за оцінки від 8." },
          why: { en: "Self-rated confidence is poorly calibrated and is exactly what a persuasive customer influences; it is not identity verification.", uk: "Самооцінка впевненості погано відкалібрована, і саме на неї впливає переконливий клієнт; це не перевірка особи." }
        }
      ],
      explanation: {
        en: "When compliance requires that one step always precedes another, prompt instructions keep a non-zero failure rate, as the 9 audited changes show. A PreToolUse hook runs in application code before every update_account call, checks the verification state recorded from verify_identity, and returns a deny decision with a reason, so the agent asks for the code instead. The guarantee is deterministic and can be demonstrated to auditors.",
        uk: "Коли комплаєнс вимагає, щоб один крок завжди передував іншому, інструкції в промпті зберігають ненульову частку збоїв, що й показують 9 змін з аудиту. PreToolUse hook виконується в коді застосунку перед кожним викликом update_account, перевіряє стан перевірки, зафіксований з результату verify_identity, і повертає відмову з причиною, тож агент натомість просить код. Гарантія детермінована, і її можна продемонструвати аудиторам."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S1-04",
      domain: "D1",
      ts: "1.4",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "escalate_to_human takes one free-text field, reason, which the agent fills with lines like \"Customer needs help with a refund.\" Human agents work in a third-party queue tool that shows only the escalation payload, and the vendor contract rules out customizing it this year. Handle time after escalation averages 9 minutes, and in 61% of tickets the human's first message asks for an order number or amount the customer already gave. What is the most effective change?",
        uk: "escalate_to_human приймає одне текстове поле reason, яке агент заповнює рядками на кшталт «Customer needs help with a refund.» Люди-агенти працюють у сторонньому інструменті черги, який показує лише вміст ескалації, а контракт із вендором цього року виключає його доопрацювання. Час обробки після ескалації в середньому 9 хвилин, а в 61% тікетів перше повідомлення людини просить номер замовлення чи суму, які клієнт уже назвав. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Replace reason with a required structured handoff: customer ID, order IDs, disputed amount, what the agent checked and tried, the root cause found, and the recommended action.", uk: "Замінити reason обов'язковою структурованою передачею: ID клієнта, ID замовлень, спірна сума, що агент перевірив і спробував, знайдена першопричина та рекомендована дія." },
          why: { en: "The payload is the only thing the human sees, so making it carry the case facts and findings removes the re-asking at its source.", uk: "Вміст ескалації — єдине, що бачить людина, тож коли він несе факти й висновки щодо випадку, повторні запитання зникають у самому джерелі." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Integrate the queue tool with the chat platform so that human agents can see the full conversation transcript next to each escalated ticket they open.", uk: "Інтегрувати інструмент черги з чат-платформою, щоб люди-агенти бачили повну стенограму розмови поруч із кожним ескальованим тікетом, який відкривають." },
          why: { en: "Transcript access would help, but it requires customizing the queue tool, which the vendor contract rules out this year.", uk: "Доступ до стенограми допоміг би, але потребує доопрацювання інструмента черги, яке контракт із вендором цього року виключає." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Have the agent tell customers to keep their order number and disputed amount ready, because the human agent will ask for them again.", uk: "Доручити агентові попереджати клієнтів, щоб тримали напоготові номер замовлення і спірну суму, бо людина-агент запитає їх знову." },
          why: { en: "This shifts the burden to customers and accepts the repeated questions instead of removing them.", uk: "Це перекладає тягар на клієнтів і змиряється з повторними запитаннями замість того, щоб їх прибрати." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Make the agent escalate earlier, after its first unsuccessful tool call, so that cases reach human agents before customers become frustrated.", uk: "Змусити агента ескалювати раніше, після першого невдалого виклику інструмента, щоб випадки потрапляли до людей, поки клієнти ще не роздратовані." },
          why: { en: "Earlier escalation changes timing, not the content of the handoff, and it would lower first-contact resolution.", uk: "Раніша ескалація змінює момент, а не зміст передачі, і до того ж знизить частку вирішення з першого звернення." }
        }
      ],
      explanation: {
        en: "Human agents without the transcript need the case handed over, not rediscovered. A structured handoff schema on escalate_to_human makes the agent compile the customer ID, orders, amount, root cause, what was tried and the recommended action into the only payload the queue displays. That removes the repeated questions behind the 9-minute handle time without touching the vendor tool.",
        uk: "Людям-агентам без стенограми потрібно передати випадок, а не змушувати їх розбиратися в ньому заново. Структурована схема передачі в escalate_to_human змушує агента зібрати ID клієнта, замовлення, суму, першопричину, зроблені спроби й рекомендовану дію в єдиний вміст, який показує черга. Це прибирає повторні запитання, через які обробка триває 9 хвилин, і не зачіпає інструмент вендора."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S1-05",
      domain: "D1",
      ts: "1.5",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "The orders server returns delivered_at as Unix seconds, the returns server uses ISO 8601, and the billing server returns numeric statuses such as 4 for \"chargeback pending\". In 5% of return requests the agent miscalculates the 30-day window, and it sometimes reads status 4 as paid. The orders and billing servers also feed finance dashboards that depend on their current formats. Where should you normalize these values before the agent reasons about them?",
        uk: "Сервер замовлень повертає delivered_at у секундах Unix, сервер повернень використовує ISO 8601, а сервер оплат повертає числові статуси, наприклад 4 для «chargeback pending». У 5% запитів на повернення агент неправильно рахує 30-денне вікно, а часом сприймає статус 4 як «оплачено». Сервери замовлень і оплат також живлять фінансові дашборди, які залежать від їхніх поточних форматів. Де слід нормалізувати ці значення, перш ніж агент міркуватиме над ними?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "In a PostToolUse hook in the agent that converts timestamps to ISO 8601 and status codes to labels before Claude sees each result.", uk: "У PostToolUse hook в агенті, який перетворює мітки часу на ISO 8601, а коди статусів на назви, перш ніж Claude побачить кожен результат." },
          why: { en: "PostToolUse runs after the tool returns and before the model processes the result; in the current SDK the callback returns the rewritten result as updatedToolOutput.", uk: "PostToolUse виконується після повернення результату інструмента і до того, як модель його обробить; у поточному SDK callback повертає переписаний результат як updatedToolOutput." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "In a PreToolUse hook that converts the timestamps and status codes in each tool result before the agent receives it.", uk: "У PreToolUse hook, який перетворює мітки часу й коди статусів у кожному результаті інструмента, перш ніж агент його отримає." },
          why: { en: "PreToolUse fires before the tool runs, when no result exists yet, so it can only inspect or change the call's input.", uk: "PreToolUse спрацьовує до запуску інструмента, коли результату ще немає, тож може лише перевірити чи змінити вхідні дані виклику." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "In the orders and billing MCP servers themselves, by changing their responses to ISO 8601 dates and status labels for every client that calls them.", uk: "У самих MCP-серверах замовлень і оплат, змінивши їхні відповіді на дати ISO 8601 та назви статусів для кожного клієнта, що їх викликає." },
          why: { en: "Fixing formats at the source can be valid, but it breaks the finance dashboards that depend on the current formats.", uk: "Виправлення форматів у джерелі буває доречним, але зламає фінансові дашборди, що залежать від поточних форматів." }
        },
        {
          key: false, code: "NX", near: false,
          text: { en: "In the normalizeToolResults option of the Agent SDK, which converts timestamps and status codes for every connected MCP server.", uk: "В опції normalizeToolResults в Agent SDK, яка перетворює мітки часу й коди статусів для кожного підключеного MCP-сервера." },
          why: { en: "The Agent SDK has no such option; normalization is your own code, typically in a PostToolUse hook.", uk: "Такої опції в Agent SDK немає; нормалізація — це ваш власний код, зазвичай у PostToolUse hook." }
        }
      ],
      explanation: {
        en: "PostToolUse hooks intercept tool results after execution and before the model processes them, so one piece of deterministic code turns heterogeneous formats (Unix seconds, ISO 8601, numeric codes) into a single convention. Doing it in the agent leaves the shared servers' contracts unchanged for the dashboards, and the model no longer has to convert epochs or remember code tables, which is where the errors came from.",
        uk: "PostToolUse hooks перехоплюють результати інструментів після виконання і до того, як модель їх обробить, тож один фрагмент детермінованого коду зводить різнорідні формати (секунди Unix, ISO 8601, числові коди) до єдиної конвенції. Якщо робити це в агенті, контракти спільних серверів для дашбордів не змінюються, а моделі більше не треба переводити epoch-час чи пам'ятати таблиці кодів, звідки й бралися помилки."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S1-06",
      domain: "D1",
      ts: "1.5",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "A PreToolUse hook enforces the $500 refund cap: for any larger process_refund call it returns continue: false, which ends the agent's turn. The chat widget then shows a generic error, and over three weeks 212 customers with valid claims above $500 left without a reply and without a ticket. Policy says a human decides the full amount of any refund above $500. What is the best recovery strategy?",
        uk: "PreToolUse hook забезпечує ліміт повернення коштів у $500: для будь-якого більшого виклику process_refund він повертає continue: false, що завершує хід агента. Чат-віджет тоді показує загальну помилку, і за три тижні 212 клієнтів з обґрунтованими вимогами понад $500 пішли без відповіді й без тікета. Політика каже, що повну суму будь-якого повернення понад $500 визначає людина. Яка стратегія відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Return a deny decision whose reason states the $500 cap and tells the agent to call escalate_to_human with the case details, so the chat continues.", uk: "Повертати відмову, причина якої називає ліміт $500 і каже агентові викликати escalate_to_human з деталями випадку, щоб чат тривав." },
          why: { en: "permissionDecision \"deny\" blocks the refund deterministically, and permissionDecisionReason reaches the model, which can then hand the case to a human.", uk: "permissionDecision \"deny\" детерміновано блокує повернення коштів, а permissionDecisionReason доходить до моделі, яка може передати випадок людині." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Have the hook return updatedInput that lowers the amount to $500 and approve the call, so the customer still gets a refund right away without any escalation.", uk: "Нехай hook повертає updatedInput, що знижує суму до $500, і схвалює виклик, щоб клієнт одразу отримав повернення без жодної ескалації." },
          why: { en: "Rewriting tool input is a real hook capability, but it violates the policy that a human decides the full amount above $500.", uk: "Переписування вхідних даних — реальна можливість hooks, але це порушує правило, що повну суму понад $500 визначає людина." }
        },
        {
          key: false, code: "SC", near: false,
          text: { en: "Have the hook skip the call but return a success result to the agent, and queue the refund for a human to review later.", uk: "Нехай hook пропускає виклик, але повертає агентові успішний результат, а повернення коштів ставить у чергу на пізніший перегляд людиною." },
          why: { en: "A fake success hides the block from the agent, which then tells the customer that the refund has been issued.", uk: "Вдаваний успіх приховує блокування від агента, і той каже клієнтові, що кошти вже повернено." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Keep ending the turn, and have the chat app close the session with an email promising that a specialist will follow up.", uk: "І далі завершувати хід, а чат-застосунок нехай закриває сесію і надсилає лист з обіцянкою, що фахівець зв'яжеться пізніше." },
          why: { en: "Ending the whole conversation over one blocked call is an overreaction, and nothing guarantees a ticket with the case details.", uk: "Завершувати всю розмову через один заблокований виклик — надмірна реакція, і ніщо не гарантує тікета з деталями випадку." }
        }
      ],
      explanation: {
        en: "An enforcement hook should block the violating action and redirect the workflow, not end it. A deny decision stops the refund deterministically, and its reason tells the model why, so the agent can escalate through escalate_to_human with the amount and context. The cap stays guaranteed, a human still decides the full amount as policy requires, and customers with valid claims get a ticket instead of a dead end.",
        uk: "Hook, що забезпечує правило, має блокувати порушну дію й перенаправляти процес, а не обривати його. Відмова детерміновано зупиняє повернення коштів, а її причина пояснює моделі чому, тож агент може ескалювати через escalate_to_human із сумою та контекстом. Ліміт і далі гарантовано, повну суму, як вимагає політика, визначає людина, а клієнти з обґрунтованими вимогами отримують тікет замість глухого кута."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S1-07",
      domain: "D2",
      ts: "2.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "process_refund returns money to the original payment method, and issue_store_credit adds balance to the customer's account. Both have four-sentence descriptions that say when to use each and name the other tool, unchanged since March. On November 3 the system prompt gained the line \"When a customer wants money back, credit them quickly.\" Since then, card refund requests resolved with store credit rose from 2% to 17%, with correct amounts. What is the most likely root cause?",
        uk: "process_refund повертає кошти на початковий спосіб оплати, а issue_store_credit поповнює баланс в акаунті клієнта. Обидва мають описи з чотирьох речень, які пояснюють, коли застосовувати кожен, і згадують інший інструмент; з березня вони не змінювалися. 3 листопада в системному промпті з'явився рядок «When a customer wants money back, credit them quickly.» Відтоді частка запитів на повернення коштів на картку, вирішених кредитом магазину, зросла з 2% до 17%, причому суми правильні. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The new system prompt line uses the word \"credit\", which associates refund requests with issue_store_credit and overrides the otherwise clear tool descriptions.", uk: "Новий рядок системного промпту вживає слово \"credit\", яке пов'язує запити на повернення коштів з issue_store_credit і переважує в іншому чіткі описи інструментів." },
          why: { en: "Keyword-sensitive prompt wording can create tool associations, and the shift began the day the line was added while the descriptions stayed the same.", uk: "Чутливі до ключових слів формулювання промпту можуть створювати асоціації з інструментами, а зсув почався в день появи рядка, тоді як описи лишилися ті самі." }
        },
        {
          key: false, code: "MA", near: true,
          text: { en: "The two tool descriptions overlap too much for Claude to tell a refund from store credit, so it picks between them inconsistently.", uk: "Описи двох інструментів надто перетинаються, щоб Claude відрізнив повернення коштів від кредиту магазину, тож він обирає між ними непослідовно." },
          why: { en: "Overlapping descriptions often cause misrouting, but these are detailed, name each other and were unchanged when the error rate jumped.", uk: "Описи, що перетинаються, часто спричиняють хибний вибір, але ці детальні, згадують один одного і не змінювалися, коли частка помилок підскочила." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "issue_store_credit is listed before process_refund in the tools array, and Claude prefers the first matching tool it sees.", uk: "issue_store_credit стоїть перед process_refund у масиві tools, а Claude віддає перевагу першому відповідному інструменту." },
          why: { en: "Tool selection is driven by descriptions and context, not list position, and the order did not change on November 3.", uk: "Вибір інструмента визначають описи й контекст, а не позиція у списку, і порядок 3 листопада не змінювався." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "The longer system prompt exceeds what the current model can follow, so a larger model is needed to respect both the prompt and the descriptions.", uk: "Довший системний промпт перевищує те, що поточна модель здатна виконувати, тож потрібна більша модель, щоб дотримуватися і промпту, і описів." },
          why: { en: "One added line does not exceed the model's capacity; the model is following the new instruction, which is the problem.", uk: "Один доданий рядок не перевищує можливостей моделі; модель якраз виконує нову інструкцію, і в цьому проблема." }
        }
      ],
      explanation: {
        en: "Keyword-sensitive instructions in a system prompt can create unintended tool associations that override well-written descriptions. Here the descriptions were already clear and unchanged, the shift began the day the line was added, and amounts stayed correct, so only the tool choice moved. Rewording the line, for example \"resolve refund requests quickly with the tool that matches what the customer asked for\", removes the association.",
        uk: "Чутливі до ключових слів інструкції в системному промпті можуть створювати непередбачені асоціації з інструментами, які переважують добре написані описи. Тут описи вже були чіткі й не змінювалися, зсув почався в день появи рядка, а суми лишилися правильними, тобто змінився лише вибір інструмента. Переформулювання рядка, наприклад «resolve refund requests quickly with the tool that matches what the customer asked for», прибирає цю асоціацію."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S1-08",
      domain: "D2",
      ts: "2.1",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "In 3,100 chats where the customer wanted money back for an order that had not shipped, the agent called process_refund in 29% of cases. That call fails with a validation error because nothing was delivered, and the agent then escalates. lookup_order had already returned status \"not_shipped\" in every one of these chats. The two descriptions read \"Cancels an order.\" and \"Refunds an order.\", and both tools take an order_id. What should you do first?",
        uk: "У 3 100 чатах, де клієнт хотів повернути гроші за замовлення, яке ще не відправлено, агент у 29% випадків викликав process_refund. Цей виклик завершується помилкою валідації, бо нічого не доставлено, і тоді агент ескалює. lookup_order у кожному з цих чатів уже повернув статус \"not_shipped\". Два описи звучать так: «Cancels an order.» і «Refunds an order.», і обидва інструменти приймають order_id. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Rewrite both descriptions with each tool's purpose, preconditions (cancel_order before shipment, process_refund after delivery), inputs, edge cases and when to use the other.", uk: "Переписати обидва описи, вказавши призначення кожного інструмента, передумови (cancel_order до відправлення, process_refund після доставки), вхідні дані, граничні випадки і коли брати інший." },
          why: { en: "One-line descriptions are the root cause; stating purpose and boundaries is the cheapest fix that lets Claude match the order status it already has.", uk: "Однорядкові описи — першопричина; вказати призначення й межі — найдешевше виправлення, яке дає Claude змогу зіставити вже наявний статус замовлення." }
        },
        {
          key: false, code: "O", near: true,
          text: { en: "Add a PreToolUse hook that denies process_refund for unshipped orders and names cancel_order in its denial reason, so the agent can switch tools.", uk: "Додати PreToolUse hook, який відхиляє process_refund для невідправлених замовлень і називає cancel_order у причині відмови, щоб агент перемкнувся." },
          why: { en: "A hook would work, but it adds code for a guidance problem; the wrong call is already rejected harmlessly, so it is too heavy for a first step.", uk: "Hook спрацював би, але додає код для проблеми нечітких вказівок; хибний виклик і так безпечно відхиляється, тож для першого кроку це забагато." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Add a get_shipping_status tool so the agent can check whether an order has shipped before it chooses between cancellation and refund.", uk: "Додати інструмент get_shipping_status, щоб агент перевіряв, чи відправлено замовлення, перш ніж обирати між скасуванням і поверненням коштів." },
          why: { en: "The agent already has the status from lookup_order; another tool adds a choice without explaining which tool fits.", uk: "Агент уже має статус від lookup_order; ще один інструмент додає вибору, але не пояснює, який інструмент доречний." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Move the agent to a larger model, which is better at inferring which of two similar tools a customer request needs.", uk: "Перевести агента на більшу модель, яка краще здогадується, котрий із двох схожих інструментів потрібен для запиту клієнта." },
          why: { en: "A larger model still has to guess from one-line descriptions; scaling up does not supply the missing boundary information.", uk: "Більша модель так само мусить вгадувати за однорядковими описами; масштабування не додає відсутньої інформації про межі." }
        }
      ],
      explanation: {
        en: "Tool descriptions are the main input Claude uses to choose between similar tools. \"Cancels an order\" and \"Refunds an order\" give no hint that cancellation is the path for unshipped orders, even with the status already in context. Stating purpose, preconditions, inputs and the boundary with the sibling tool fixes the root cause at the lowest cost; deterministic guards are for rules that must always hold, and this wrong call already fails safely.",
        uk: "Описи інструментів — головне, на що спирається Claude, обираючи між схожими інструментами. «Cancels an order» і «Refunds an order» не підказують, що для невідправлених замовлень шлях — скасування, навіть коли статус уже в контексті. Призначення, передумови, вхідні дані й межа з сусіднім інструментом усувають першопричину з найменшими витратами; детерміновані запобіжники потрібні для правил, які мусять виконуватися завжди, а цей хибний виклик і так безпечно завершується помилкою."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S1-09",
      domain: "D2",
      ts: "2.2",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "process_refund returns isError: true with the text \"Operation failed\" for every failure. Over two weeks, 41% of failures were gateway timeouts that succeed on retry, 33% were closed refund windows, and 26% were amounts above the order total. The agent retries closed-window refunds up to four times, gives up on timeouts, and tells every customer \"a technical issue occurred\". Customers must hear a plain-language reason when a refund is declined. What is the best recovery strategy?",
        uk: "process_refund для кожного збою повертає isError: true з текстом «Operation failed». За два тижні 41% збоїв були тайм-аутами шлюзу, які минають при повторній спробі, 33% — закритими вікнами повернення, а 26% — сумами, більшими за суму замовлення. Агент до чотирьох разів повторює повернення із закритим вікном, здається на тайм-аутах і кожному клієнтові каже, що «a technical issue occurred». Клієнти мають чути зрозуміле пояснення, коли в поверненні коштів відмовлено. Яка стратегія відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Keep isError: true and add, as an application convention in the result payload, an errorCategory, an isRetryable flag and a customer-safe explanation of each failure.", uk: "Залишити isError: true і додати у вміст результату, як конвенцію застосунку, errorCategory, прапорець isRetryable і безпечне для клієнта пояснення кожного збою." },
          why: { en: "Category and retryability let the agent retry only timeouts and fix amounts, and the explanation lets it tell customers why a closed window was declined.", uk: "Категорія й ознака повторюваності дають агентові повторювати лише тайм-аути й виправляти суми, а пояснення — сказати клієнтові, чому через закрите вікно відмовлено." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Have the MCP server retry gateway timeouts internally up to three times and return \"Operation failed\" only when all of the retries fail.", uk: "Нехай MCP-сервер сам повторює тайм-аути шлюзу до трьох разів і повертає «Operation failed», лише коли всі спроби невдалі." },
          why: { en: "Local retries are good for transient errors, but closed windows and bad amounts still look identical, so customers still get no real reason.", uk: "Локальні повтори добрі для тимчасових помилок, але закриті вікна й хибні суми досі виглядають однаково, тож клієнти так і не чують справжньої причини." }
        },
        {
          key: false, code: "SC", near: false,
          text: { en: "Return isError: false with an empty result for closed refund windows, so the agent treats them as finished and stops retrying them.", uk: "Повертати isError: false з порожнім результатом для закритих вікон повернення, щоб агент вважав їх завершеними й перестав повторювати." },
          why: { en: "Disguising a business-rule failure as a successful empty result hides it from the agent, which can then tell the customer nothing true.", uk: "Маскування порушення бізнес-правила під успішний порожній результат приховує його від агента, і той не може сказати клієнтові нічого правдивого." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Raise the agent's retry limit for process_refund from four to eight attempts so that more of the failed refunds eventually go through.", uk: "Підняти для агента ліміт повторів process_refund з чотирьох до восьми спроб, щоб більше невдалих повернень зрештою пройшло." },
          why: { en: "More retries waste calls on failures that can never succeed and do nothing for the explanation customers must receive.", uk: "Більше повторів марнує виклики на збої, які ніколи не вдадуться, і ніяк не допомагає з поясненням, яке клієнти мають отримати." }
        }
      ],
      explanation: {
        en: "A uniform error hides the information the agent needs for recovery. MCP's isError: true marks a tool execution failure; inside the result, a category (transient, validation, business), a retryable flag and a plain explanation let the agent retry only timeouts, correct an amount, and explain a closed window instead of retrying it. errorCategory and isRetryable are fields your server defines, not MCP protocol fields.",
        uk: "Однакова помилка приховує інформацію, потрібну агентові для відновлення. isError: true в MCP позначає збій виконання інструмента; усередині результату категорія (тимчасова, валідаційна, бізнесова), ознака повторюваності й зрозуміле пояснення дають агентові повторювати лише тайм-аути, виправляти суму і пояснювати закрите вікно замість повторних спроб. errorCategory та isRetryable — поля, які визначає ваш сервер, а не поля протоколу MCP."
      },
      drift: {
        en: "The current MCP specification (2026-07-28) also returns input validation errors as tool execution errors with isError: true, while the 2025-06-18 version listed invalid arguments under protocol errors. errorCategory and isRetryable remain an application convention.",
        uk: "Поточна специфікація MCP (2026-07-28) також повертає помилки валідації вхідних даних як помилки виконання інструмента з isError: true, тоді як версія 2025-06-18 відносила недійсні аргументи до помилок протоколу. errorCategory та isRetryable лишаються конвенцією застосунку."
      },
      refs: ["https://modelcontextprotocol.io/specification/latest/server/tools"]
    },
    {
      id: "S1-10",
      domain: "D2",
      ts: "2.3",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "To launch faster, the support agent was connected to the company's backoffice MCP server, which exposes 26 tools for orders, refunds, inventory, ledger adjustments, marketing campaigns and user administration. The support role uses 5 of them. In the first month, 12% of turns called a tool outside support work, such as search_inventory instead of lookup_order, and twice the agent called adjust_ledger_entry to \"fix\" a disputed charge. What should you do first?",
        uk: "Щоб запуститися швидше, агента підтримки підключили до MCP-сервера backoffice компанії, який надає 26 інструментів для замовлень, повернень коштів, складу, коригувань у бухгалтерській книзі, маркетингових кампаній і адміністрування користувачів. Роль підтримки використовує 5 із них. За перший місяць 12% ходів викликали інструмент поза роботою підтримки, наприклад search_inventory замість lookup_order, а двічі агент викликав adjust_ledger_entry, щоб «виправити» спірне списання. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Give the agent only the five tools its support role needs, and route the rare cases that need other systems through escalate_to_human.", uk: "Дати агентові лише п'ять інструментів, потрібних його ролі підтримки, а рідкісні випадки, що потребують інших систем, спрямовувати через escalate_to_human." },
          why: { en: "Scoping tools to the role removes both the misrouting and the risky ledger calls, because the distracting tools are no longer there.", uk: "Обмеження інструментів роллю прибирає і хибний вибір, і ризиковані виклики бухгалтерських інструментів, бо відволікальних інструментів більше немає." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Keep all 26 tools but add deny rules for adjust_ledger_entry and the user administration tools, so the risky calls are blocked.", uk: "Залишити всі 26 інструментів, але додати правила заборони для adjust_ledger_entry та інструментів адміністрування, щоб ризиковані виклики блокувалися." },
          why: { en: "Blocking the dangerous tools is valid, but about twenty unneeded tools remain, so misrouting such as search_inventory continues.", uk: "Блокувати небезпечні інструменти доречно, але лишається близько двадцяти непотрібних, тож хибний вибір на кшталт search_inventory триває." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add a section to the system prompt that lists the 21 tools the agent must never call and explains why each one is off-limits.", uk: "Додати до системного промпту розділ зі списком 21 інструмента, які агент ніколи не має викликати, і поясненням, чому кожен заборонений." },
          why: { en: "Prompt prohibitions are probabilistic, and the unused tools still add decision complexity on every turn.", uk: "Заборони в промпті ймовірнісні, а непотрібні інструменти й далі ускладнюють вибір на кожному ході." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Add a router model that reads each customer message and selects a subset of the 26 tools for the agent before every turn.", uk: "Додати модель-маршрутизатор, яка читає кожне повідомлення клієнта й перед кожним ходом обирає для агента підмножину з 26 інструментів." },
          why: { en: "A router is extra infrastructure for a set that never needs to change; the support role always uses the same five tools.", uk: "Маршрутизатор — зайва інфраструктура для набору, який ніколи не має змінюватися: роль підтримки завжди використовує ті самі п'ять інструментів." }
        }
      ],
      explanation: {
        en: "Tool selection becomes less reliable as the tool count grows, and agents tend to misuse tools outside their role. The support agent needs five tools, so giving it only those removes the misrouting and the ledger risk in one change. Blocking just the dangerous tools leaves about twenty distractors in place, and prompt prohibitions or a router add guidance or machinery where a smaller tool set is enough.",
        uk: "Надійність вибору інструментів падає зі зростанням їхньої кількості, а агенти схильні зловживати інструментами поза своєю роллю. Агентові підтримки потрібно п'ять інструментів, тож якщо дати лише їх, одна зміна прибирає і хибний вибір, і ризик для бухгалтерської книги. Блокування лише небезпечних інструментів лишає близько двадцяти відволікальних, а заборони в промпті чи маршрутизатор додають вказівки або механізми там, де досить меншого набору інструментів."
      },
      drift: {
        en: "In the current Agent SDK, allowedTools only pre-approves tools and does not hide the others; to restrict the set, use disallowedTools or connect a dedicated MCP server that exposes only the support tools.",
        uk: "У поточному Agent SDK allowedTools лише попередньо схвалює інструменти й не приховує інших; щоб обмежити набір, використовуйте disallowedTools або підключіть окремий MCP-сервер лише з інструментами підтримки."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/agent-loop"]
    },
    {
      id: "S1-11",
      domain: "D4",
      ts: "4.2",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "For \"delivered but not received\" claims, about 8% of contacts, the system prompt states an accurate policy: refund if the carrier has no delivery photo and the customer filed fewer than two claims in 12 months; open a carrier claim if a photo exists; escalate if the address changed after purchase. In 400 QA-reviewed chats, cases with the same facts got different actions about one time in four, mostly when two rules pointed different ways. What is the most effective improvement?",
        uk: "Для скарг «доставлено, але не отримано», а це близько 8% звернень, системний промпт містить точну політику: повернути кошти, якщо в перевізника немає фото доставки, а клієнт подав менше двох скарг за 12 місяців; відкрити претензію до перевізника, якщо фото є; ескалювати, якщо адресу змінено після покупки. У 400 чатах, переглянутих QA, випадки з однаковими фактами приблизно в одному з чотирьох отримували різні дії, переважно коли два правила вказували в різні боки. Яке покращення найефективніше?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Add three or four few-shot examples of borderline claims that show the facts, the action chosen and why the other plausible actions were rejected.", uk: "Додати три-чотири few-shot приклади межових скарг, які показують факти, обрану дію і чому інші правдоподібні дії відкинуто." },
          why: { en: "Examples with reasoning show how to weigh conflicting rules, which the written rules alone did not achieve, and the model can generalize them to new combinations.", uk: "Приклади з міркуваннями показують, як зважувати правила, що суперечать одне одному, чого самі письмові правила не досягли, і модель може узагальнити їх на нові поєднання." }
        },
        {
          key: false, code: "WM", near: true,
          text: { en: "Rewrite the policy paragraph as a numbered checklist with the same three rules, so that each condition is easier for the agent to find.", uk: "Переписати абзац політики як нумерований чек-лист із тими самими трьома правилами, щоб агентові було легше знайти кожну умову." },
          why: { en: "Clearer structure helps when rules are vague, but these rules are already accurate; the inconsistency comes from cases where they conflict.", uk: "Чіткіша структура допомагає, коли правила розмиті, але ці правила вже точні; непослідовність виникає у випадках, де вони суперечать одне одному." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Add a PreToolUse hook that blocks process_refund on any claim where the carrier has a delivery photo, so that rule can never be broken.", uk: "Додати PreToolUse hook, який блокує process_refund для кожної скарги, де в перевізника є фото доставки, щоб це правило ніколи не порушувалося." },
          why: { en: "A hook guarantees one rule, but the inconsistency spans all three actions and comes from weighing rules, which a refund gate does not address.", uk: "Hook гарантує одне правило, але непослідовність стосується всіх трьох дій і походить зі зважування правил, чого запобіжник на поверненні коштів не вирішує." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Route every delivered-but-not-received claim to human agents until QA confirms that the agent handles these claims consistently.", uk: "Передавати людям-агентам кожну скаргу «доставлено, але не отримано», доки QA не підтвердить, що агент обробляє такі скарги послідовно." },
          why: { en: "This shifts 8% of contacts to people and lowers first-contact resolution without improving the agent's judgment.", uk: "Це перекладає 8% звернень на людей і знижує вирішення з першого звернення, не покращуючи судження агента." }
        }
      ],
      explanation: {
        en: "When accurate written rules still produce inconsistent actions, the gap is in applying them to ambiguous cases. A few targeted examples of borderline claims, each showing why one action beat the plausible alternatives, demonstrate how to weigh conflicting rules and let the model generalize that judgment to new combinations. Restating the rules adds no judgment, a refund gate covers only one rule, and routing every claim to people gives up on resolution.",
        uk: "Коли точні письмові правила все одно дають непослідовні дії, прогалина — у застосуванні їх до неоднозначних випадків. Кілька цільових прикладів межових скарг, кожен з поясненням, чому одна дія краща за правдоподібні альтернативи, показують, як зважувати правила, що суперечать одне одному, і дають моделі узагальнити це судження на нові поєднання. Повторення правил не додає судження, запобіжник на поверненні коштів покриває лише одне правило, а передача всіх скарг людям означає відмову від вирішення."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S1-12",
      domain: "D4",
      ts: "4.1",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The agent sets abuse_flag on refund cases, following the instruction \"Flag requests that seem suspicious. Be conservative and flag only when highly confident.\" It flags 21% of refund cases, the fraud team confirms 6% of those flags, and reviewers now skim the queue; two confirmed abuse rings went unnoticed last month. The team can review about 40 cases a day and needs the queue running through the holiday peak. Given these constraints, which approach should you take?",
        uk: "Агент встановлює abuse_flag для випадків повернення коштів за інструкцією «Flag requests that seem suspicious. Be conservative and flag only when highly confident.» Він позначає 21% випадків, команда з протидії шахрайству підтверджує 6% цих позначок, і рецензенти тепер лише побіжно переглядають чергу; минулого місяця дві підтверджені схеми зловживань пройшли непоміченими. Команда може переглянути близько 40 випадків на день і потребує, щоб черга працювала весь святковий пік. З огляду на ці обмеження, який підхід слід обрати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Replace the instruction with explicit criteria, such as three refunds in 60 days or a non-delivery claim on a signed delivery, each with an example.", uk: "Замінити інструкцію явними критеріями, як-от три повернення коштів за 60 днів чи скарга на недоставку при доставці з підписом, кожен із прикладом." },
          why: { en: "Specific categorical criteria, plus a note on what not to flag, raise precision where \"be conservative\" did not, so the queue shrinks toward capacity and stays on.", uk: "Конкретні категоріальні критерії разом із переліком того, чого не позначати, підвищують точність там, де «be conservative» не допомогло, тож черга зменшується до посильного обсягу й лишається ввімкненою." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Keep the instruction, have the agent output a confidence score with each flag, and send only the 40 highest-scoring cases to the fraud team each day.", uk: "Залишити інструкцію, просити агента виводити оцінку впевненості з кожною позначкою і щодня передавати команді лише 40 випадків із найвищою оцінкою." },
          why: { en: "Ranking by self-reported confidence repeats the \"highly confident\" approach that already failed to separate real abuse from noise.", uk: "Ранжування за самооцінкою впевненості повторює підхід «highly confident», який уже не відділив справжні зловживання від шуму." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Turn the abuse flag off until the prompt has been reworked and tested, so that reviewers stop learning to ignore the queue.", uk: "Вимкнути abuse_flag, доки промпт не переробять і не протестують, щоб рецензенти перестали звикати ігнорувати чергу." },
          why: { en: "Pausing a noisy category can restore trust, but it breaks the stated need to keep the queue running through the holiday peak.", uk: "Пауза для шумної категорії може повернути довіру, але порушує заявлену потребу тримати чергу ввімкненою весь святковий пік." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Add a second model instance that reviews every flagged case, and keep a flag only when both instances agree that it is suspicious.", uk: "Додати другий екземпляр моделі, який переглядає кожен позначений випадок, і залишати позначку, лише коли обидва екземпляри погоджуються, що він підозрілий." },
          why: { en: "A second reviewer with the same vague criterion adds cost without defining what suspicious means, and agreement can suppress real abuse.", uk: "Другий рецензент із тим самим розмитим критерієм додає витрат, не визначаючи, що таке «підозріло», а вимога згоди може приглушити справжні зловживання." }
        }
      ],
      explanation: {
        en: "General instructions such as \"be conservative\" or \"only when highly confident\" do not improve precision; specific categorical criteria do. Defining which patterns to flag, with a concrete example of each, and which to skip (first refunds, an angry tone) cuts false positives at the source, so the queue fits the team's capacity and regains its trust. Switching the flag off would also restore trust, but it breaks the requirement to keep the queue running.",
        uk: "Загальні інструкції на кшталт «be conservative» чи «only when highly confident» не підвищують точності; її підвищують конкретні категоріальні критерії. Визначення, які патерни позначати, з конкретним прикладом кожного, і які пропускати (перше повернення коштів, роздратований тон), зменшує хибнопозитивні спрацювання в самому джерелі, тож черга вміщується в можливості команди й повертає її довіру. Вимкнення позначки теж повернуло б довіру, але порушує вимогу тримати чергу ввімкненою."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S1-13",
      domain: "D5",
      ts: "5.1",
      cognitive: "tradeoff",
      criterion: "where_to_configure",
      stem: {
        en: "To keep requests small, the email loop sends only the last 14 messages of each thread. In longer threads, about 22% of billing disputes, one reply in nine asks again for an order number or quotes a wrong amount, although the customer gave the order IDs and the exact disputed amount, $243.18, in the first email. An earlier fix replaced dropped messages with a model-written summary, and QA found summaries such as \"disputes a charge of about $240\". Where should these details be kept?",
        uk: "Щоб запити були невеликими, email-цикл надсилає лише останні 14 повідомлень кожного треду. У довших тредах, а це близько 22% суперечок щодо оплати, кожна дев'ята відповідь знову просить номер замовлення або наводить хибну суму, хоча клієнт назвав ID замовлень і точну спірну суму, $243.18, у першому листі. Попереднє виправлення замінювало відкинуті повідомлення підсумком, написаним моделлю, і QA знайшов підсумки на кшталт «disputes a charge of about $240». Де слід зберігати ці дані?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "In a case facts block with customer ID, order IDs, exact amounts, dates and the requested outcome, sent with every request outside the window.", uk: "У блоці фактів випадку з ID клієнта, ID замовлень, точними сумами, датами та бажаним результатом, який надсилається з кожним запитом поза вікном." },
          why: { en: "Facts held outside the window and outside any summary stay exact however long the thread grows, while the window still bounds request size.", uk: "Факти, що зберігаються поза вікном і поза будь-яким підсумком, лишаються точними, хоч би як довшав тред, а вікно й далі обмежує розмір запиту." }
        },
        {
          key: false, code: "P", near: true,
          text: { en: "In the running summary of the dropped messages, with an added instruction telling the summarizer to copy every amount, date and order ID exactly as written.", uk: "У поточному підсумку відкинутих повідомлень із доданою інструкцією, яка велить копіювати кожну суму, дату й ID замовлення дослівно, як написано." },
          why: { en: "A summary is a reasonable way to compress history, but an instruction to be exact is still probabilistic, and QA already saw amounts rounded away.", uk: "Підсумок — слушний спосіб стиснути історію, але інструкція бути точним усе одно ймовірнісна, а QA вже бачив, як суми округлюються." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "In a wider window of the last 60 messages, which covers almost every thread and keeps the customer's first email in context.", uk: "У ширшому вікні з останніх 60 повідомлень, яке охоплює майже кожен тред і тримає перший лист клієнта в контексті." },
          why: { en: "A bigger window delays the loss rather than preventing it, grows every request, and leaves early facts in the middle of a long input.", uk: "Більше вікно відкладає втрату, а не запобігає їй, збільшує кожен запит і лишає ранні факти посередині довгого вводу." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "In the customers' own emails, by asking customers to repeat the order number and disputed amount at the top of every reply.", uk: "У листах самих клієнтів: просити клієнтів повторювати номер замовлення і спірну суму на початку кожної відповіді." },
          why: { en: "This shifts the agent's memory problem onto customers, which is the frustration the fix is meant to remove.", uk: "Це перекладає проблему пам'яті агента на клієнтів, а саме це роздратування виправлення й має прибрати." }
        }
      ],
      explanation: {
        en: "Sliding windows and progressive summaries both lose transactional facts: the window drops the first email, and summaries turn $243.18 into \"about $240\". Extracting IDs, amounts, dates and the customer's expected outcome into a persistent case facts block, sent with every request outside the windowed or summarized history, keeps them exact however long the thread grows, while the window still keeps requests small.",
        uk: "І ковзні вікна, і поступові підсумки втрачають транзакційні факти: вікно відкидає перший лист, а підсумки перетворюють $243.18 на «about $240». Винесення ID, сум, дат і очікуваного клієнтом результату в постійний блок фактів випадку, що надсилається з кожним запитом поза вікном чи підсумованою історією, зберігає їх точними, хоч би як довшав тред, а вікно й далі тримає запити невеликими."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/context-windows"]
    },
    {
      id: "S1-14",
      domain: "D5",
      ts: "5.1",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "In multi-order dispute chats, the request at turn 25 contains: system prompt 1.6k tokens, five tool definitions 2.4k, conversation text 5k, and accumulated lookup_order results 41k. Each result has 48 fields, of which return decisions use 7. Compaction starts early and has summarized away order statuses, and disputes often compare up to six orders at once. A teammate proposes trimming lookup_order results to those 7 fields in a PostToolUse hook, leaving tool descriptions unchanged. What is the best assessment?",
        uk: "У чатах щодо суперечок із кількома замовленнями запит на 25-му ході містить: системний промпт 1,6k токенів, п'ять визначень інструментів 2,4k, текст розмови 5k і накопичені результати lookup_order 41k. Кожен результат має 48 полів, з яких рішення щодо повернення використовують 7. Ущільнення контексту починається рано, і під час підсумовування статуси замовлень уже загубилися, а суперечки часто порівнюють до шести замовлень одночасно. Колега пропонує обрізати результати lookup_order до цих 7 полів у PostToolUse hook, не змінюючи описів інструментів. Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Sound: accumulated tool results, not tool definitions, fill the context, and trimming them before they enter history keeps each order's needed fields.", uk: "Слушна: контекст заповнюють накопичені результати інструментів, а не їхні визначення, і обрізання результатів до потрапляння в історію зберігає потрібні поля кожного замовлення." },
          why: { en: "The 41k of order data is what grows, and cutting it to the 7 used fields shrinks context without losing information the dispute needs.", uk: "Зростають саме 41k даних про замовлення, і скорочення їх до 7 потрібних полів зменшує контекст без втрати інформації, потрібної для суперечки." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Flawed: tool definitions are sent with every request, so shortening the five descriptions to one line each should come first.", uk: "Хибна: визначення інструментів надсилаються з кожним запитом, тож спершу слід скоротити п'ять описів до одного рядка кожен." },
          why: { en: "Definitions cost 2.4k here, and cutting them would degrade tool selection, creating a new problem for little gain.", uk: "Визначення тут займають 2,4k, а їх скорочення погіршить вибір інструментів, створивши нову проблему заради малого виграшу." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Flawed: keep the full results, but retain only the three most recent lookup_order results in a sliding window over the retrieved order data.", uk: "Хибна: залишити повні результати, але зберігати лише три останні результати lookup_order у ковзному вікні над отриманими даними замовлень." },
          why: { en: "A window over retrieved results does bound context, but disputes compare up to six orders, so it would drop orders still in use.", uk: "Вікно над отриманими результатами справді обмежує контекст, але суперечки порівнюють до шести замовлень, тож воно відкине ті, що ще потрібні." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Flawed: switch to a model with a larger context window so that compaction no longer triggers during long dispute sessions.", uk: "Хибна: перейти на модель із більшим контекстним вікном, щоб ущільнення більше не спрацьовувало в довгих сесіях суперечок." },
          why: { en: "A larger window postpones compaction but keeps 41 irrelevant fields per order competing for attention.", uk: "Більше вікно відкладає ущільнення, але лишає по 41 нерелевантному полю на кожне замовлення, які конкурують за увагу." }
        }
      ],
      explanation: {
        en: "Measure before cutting. Tool definitions are a small fixed cost per request (2.4k here) and carry the descriptions that drive tool selection; the 41k of order data is what accumulates. Trimming verbose tool results to the fields the task uses, before they enter history, shrinks context without losing information. A window over retrieved results would also shrink it, but it would drop orders the dispute still compares.",
        uk: "Спершу виміряйте, потім скорочуйте. Визначення інструментів — невелика фіксована вартість кожного запиту (тут 2,4k), і вони несуть описи, що керують вибором інструментів; накопичуються ж 41k даних про замовлення. Обрізання багатослівних результатів інструментів до полів, які використовує задача, ще до потрапляння в історію зменшує контекст без втрати інформації. Вікно над отриманими результатами теж зменшило б його, але відкинуло б замовлення, які суперечка ще порівнює."
      },
      drift: {
        en: "In the current Agent SDK, tool search defers MCP tool schemas by default and loads them on demand, so MCP tool definitions may cost even less than shown; the guide treats definition size as a per-request cost to weigh against the value of clear descriptions.",
        uk: "У поточному Agent SDK tool search за замовчуванням відкладає схеми MCP-інструментів і завантажує їх на вимогу, тож визначення MCP-інструментів можуть коштувати ще менше, ніж тут показано; посібник розглядає розмір визначень як вартість кожного запиту, яку треба зважувати проти користі чітких описів."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/agent-loop", "https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S1-15",
      domain: "D5",
      ts: "5.2",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "get_customer searches by name and postcode, and in 6% of chats it returns two or more accounts, often family members at one address. The system prompt is silent on this, so the agent continues with the account that has the most recent order; last month 14 refunds went to the wrong account. First-contact resolution is 79% against an 80% target, and most of these chats are routine once the right account is found. What is the most effective change?",
        uk: "get_customer шукає за ім'ям і поштовим індексом і в 6% чатів повертає два чи більше акаунтів, часто членів однієї родини за однією адресою. Системний промпт про це мовчить, тож агент продовжує з акаунтом, що має найновіше замовлення; минулого місяця 14 повернень коштів пішли не на той акаунт. Вирішення з першого звернення становить 79% за цілі 80%, і більшість цих чатів рутинні, щойно знайдено правильний акаунт. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Instruct the agent, with an example, to ask for another identifier such as the account email or an order number whenever get_customer returns more than one match.", uk: "Інструктувати агента, з прикладом, просити ще один ідентифікатор, наприклад email акаунта чи номер замовлення, щоразу, коли get_customer повертає більше одного збігу." },
          why: { en: "Multiple matches call for clarification, and one extra question resolves the ambiguity while the agent still finishes the case itself.", uk: "Кілька збігів вимагають уточнення, і одне додаткове запитання знімає неоднозначність, а агент усе одно сам завершує випадок." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Escalate every chat in which get_customer returns more than one account to a human agent, who can confirm the customer's identity and then finish the case.", uk: "Ескалювати людині-агентові кожен чат, у якому get_customer повертає більше одного акаунта, щоб вона підтвердила особу клієнта й завершила випадок." },
          why: { en: "Escalation would be safe, but sending 6% of routine contacts to humans pushes first-contact resolution further below the 80% target.", uk: "Ескалація була б безпечною, але передача людям 6% рутинних звернень ще далі відсуне вирішення з першого звернення від цілі 80%." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Have get_customer return a similarity score for each match and let the agent continue with the top match when its score exceeds 0.9.", uk: "Нехай get_customer повертає оцінку схожості для кожного збігу, а агент продовжує з найкращим збігом, коли його оцінка перевищує 0,9." },
          why: { en: "Family members at one address can score alike; a similarity threshold is still heuristic selection, not identification.", uk: "Члени однієї родини за однією адресою можуть мати схожі оцінки; поріг схожості — це все одно евристичний вибір, а не ідентифікація." }
        },
        {
          key: false, code: "FB", near: false,
          text: { en: "Have the agent infer the right account from the order details the customer mentions and continue without asking any further questions.", uk: "Нехай агент сам виводить правильний акаунт з деталей замовлення, які згадує клієнт, і продовжує без додаткових запитань." },
          why: { en: "Inferring the account fills a missing fact with a guess, which is how refunds reach the wrong person.", uk: "Виведення акаунта заповнює відсутній факт здогадкою, і саме так повернення коштів потрапляють не тій людині." }
        }
      ],
      explanation: {
        en: "When a lookup returns several matches, the agent should ask for an additional identifier rather than choose by heuristics. The most recent order, a similarity score or inferred details are all guesses, and the 14 misdirected refunds show the cost. One clarifying question resolves the ambiguity, so the agent still completes these routine cases itself; escalating them all would be safe but moves resolution away from the 80% target.",
        uk: "Коли пошук повертає кілька збігів, агент має попросити додатковий ідентифікатор, а не обирати евристично. Найновіше замовлення, оцінка схожості чи виведені деталі — усе це здогадки, і 14 помилково спрямованих повернень коштів показують їхню ціну. Одне уточнювальне запитання знімає неоднозначність, тож агент і далі сам завершує ці рутинні випадки; ескалація їх усіх була б безпечною, але віддаляє вирішення від цілі 80%."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    }
  ]
});
