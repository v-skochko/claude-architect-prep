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
    },
    {
      id: "S1-16",
      domain: "D1",
      ts: "1.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "To keep requests small, each iteration of the email loop builds a new request from the system prompt, the customer's email and only the latest tool result. Billing-dispute emails now average 4.2 lookup_order calls for the same order ID, and in 8% of replies the agent quotes a delivery date that differs from the one an earlier call returned. Every response ends with stop_reason \"tool_use\" or \"end_turn\" as expected. What is the most likely root cause?",
        uk: "Щоб запити були невеликими, кожна ітерація email-циклу будує новий запит із системного промпту, листа клієнта і лише останнього результату інструмента. Листи про суперечки щодо оплати тепер у середньому містять 4,2 виклику lookup_order для того самого ID замовлення, а у 8% відповідей агент називає дату доставки, яка відрізняється від повернутої попереднім викликом. Кожна відповідь, як і очікується, завершується з stop_reason \"tool_use\" або \"end_turn\". Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Earlier tool calls and results are dropped from the history, so Claude cannot reason over what it already retrieved and asks for it again.", uk: "Попередні виклики інструментів та їхні результати випадають з історії, тож Claude не може міркувати над тим, що вже отримав, і знову запитує ті самі дані." },
          why: { en: "Each iteration must carry the earlier tool_use and tool_result blocks; with only the latest result, the model has lost what it learned.", uk: "Кожна ітерація має нести попередні блоки tool_use і tool_result; маючи лише останній результат, модель втратила те, що вже дізналася." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Claude picks its next tool freely on every turn, so a fixed sequence such as lookup_order followed by process_refund would stop the repeated calls.", uk: "Claude на кожному ході вільно обирає наступний інструмент, тож фіксована послідовність на кшталт lookup_order, а потім process_refund, припинила б повторні виклики." },
          why: { en: "A fixed sequence would hide the repeats but remove the model's ability to adapt to each dispute, and the results it needs would still be missing.", uk: "Фіксована послідовність приховала б повтори, але забрала б у моделі змогу підлаштовуватися під кожну суперечку, а потрібних їй результатів так і бракувало б." }
        },
        {
          key: false, code: "MA", near: false,
          text: { en: "The orders MCP server returns incomplete records for disputed orders, so Claude has to call lookup_order again and again to fetch the missing fields.", uk: "MCP-сервер замовлень повертає неповні записи для спірних замовлень, тож Claude мусить знову викликати lookup_order, щоб отримати відсутні поля." },
          why: { en: "Nothing points to incomplete records; the repeats follow from what the loop sends back, not from what the server returns.", uk: "Ніщо не вказує на неповні записи; повтори випливають з того, що цикл надсилає назад, а не з того, що повертає сервер." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "The system prompt never tells Claude to avoid repeated tool calls, so an instruction to call each tool once per order would fix it.", uk: "Системний промпт ніде не каже Claude уникати повторних викликів інструментів, тож інструкція викликати кожен інструмент один раз на замовлення це виправить." },
          why: { en: "The model cannot reuse results it no longer sees; an instruction would only push it to answer without the data.", uk: "Модель не може повторно використати результати, яких більше не бачить; інструкція лише підштовхне її відповідати без даних." }
        }
      ],
      explanation: {
        en: "In an agentic loop the assistant's tool_use blocks and the matching tool_result blocks are appended to the conversation history, so each new request carries everything retrieved so far and Claude can decide the next action from it. Rebuilding requests from the latest result alone erases that memory: the model repeats lookups and mixes up dates it can no longer see. Request size belongs to context management, such as trimming verbose results, not to dropping history.",
        uk: "В агентному циклі блоки tool_use асистента і відповідні блоки tool_result додаються до історії розмови, тож кожен новий запит несе все, що вже отримано, і Claude вирішує наступну дію на цій основі. Якщо будувати запити лише з останнього результату, ця пам'ять стирається: модель повторює пошуки й плутає дати, яких більше не бачить. Розмір запиту — це питання керування контекстом, наприклад обрізання багатослівних результатів, а не відкидання історії."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview", "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"]
    },
    {
      id: "S1-17",
      domain: "D1",
      ts: "1.2",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "The chat agent was rebuilt as a coordinator that delegates to billing, returns and delivery subagents, then writes one reply. QA finds that 14% of multi-issue chats leave an issue unanswered. In a typical case the customer disputed two charges, the coordinator asked the billing subagent only about the latest one, and the reply covered that charge alone. Each subagent answered the question it was given correctly. What is the most effective improvement?",
        uk: "Чат-агента перебудували як координатора, який делегує роботу субагентам оплат, повернень і доставки, а потім пише одну відповідь. QA виявляє, що у 14% чатів з кількома проблемами одна з них лишається без відповіді. У типовому випадку клієнт оскаржив два списання, координатор запитав субагента оплат лише про останнє, і відповідь стосувалася тільки його. Кожен субагент правильно відповів на поставлене йому запитання. Яке покращення найефективніше?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have the coordinator check its draft against every issue the customer raised, re-delegate targeted questions for any gap, and only then write the reply.", uk: "Нехай координатор звіряє чернетку з кожною проблемою, яку назвав клієнт, повторно делегує цільові запитання щодо прогалин і лише тоді пише відповідь." },
          why: { en: "The gap comes from the coordinator's narrow delegation, so a coverage check with targeted re-delegation closes it at the source.", uk: "Прогалина виникає через вузьке делегування координатора, тож перевірка покриття з цільовим повторним делегуванням закриває її в самому джерелі." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "Pass every subagent the customer's full message instead of a focused question, so each one can find and investigate any issues the coordinator missed.", uk: "Передавати кожному субагентові повне повідомлення клієнта замість цільового запитання, щоб кожен міг знайти й дослідити проблеми, які пропустив координатор." },
          why: { en: "This may catch some gaps, but subagents would overlap and duplicate work, and nobody would still check the reply covers every issue.", uk: "Так можна впіймати частину прогалин, але субагенти перетинатимуться й дублюватимуть роботу, а перевірки, що відповідь покриває кожну проблему, так і не буде." }
        },
        {
          key: false, code: "MA", near: false,
          text: { en: "Rewrite the billing subagent's prompt, because it should have noticed the second disputed charge and investigated it without being asked.", uk: "Переписати промпт субагента оплат, бо він мав сам помітити друге спірне списання і дослідити його без запиту." },
          why: { en: "The subagent answered exactly what it was asked; it never saw the second charge, because the coordinator did not pass it on.", uk: "Субагент відповів саме на те, про що його запитали; другого списання він не бачив, бо координатор його не передав." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "End each reply by asking the customer to write back if any issue they raised has not yet been addressed.", uk: "Завершувати кожну відповідь проханням до клієнта написати ще раз, якщо якусь із його проблем досі не розглянуто." },
          why: { en: "This moves the coverage check onto the customer and turns a missed issue into a second contact, lowering first-contact resolution.", uk: "Це перекладає перевірку покриття на клієнта і перетворює пропущену проблему на друге звернення, знижуючи вирішення з першого звернення." }
        }
      ],
      explanation: {
        en: "In a hub-and-spoke design the coordinator decomposes the request, delegates and aggregates, so incomplete coverage usually starts with its decomposition. An iterative refinement step, in which the coordinator compares the synthesized answer with the customer's issues and sends targeted follow-up questions for any gap before replying, fixes that. Broadcasting the whole message duplicates work, the billing subagent did its job, and asking the customer to report gaps costs a second contact.",
        uk: "У схемі hub-and-spoke координатор декомпозує запит, делегує й агрегує, тож неповне покриття зазвичай починається з його декомпозиції. Це виправляє крок ітеративного уточнення: координатор порівнює зведену відповідь із проблемами клієнта і перед відповіддю надсилає цільові уточнювальні запитання щодо прогалин. Розсилання всього повідомлення дублює роботу, субагент оплат свою роботу виконав, а прохання до клієнта повідомити про прогалини коштує другого звернення."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents", "https://www.anthropic.com/engineering/multi-agent-research-system"]
    },
    {
      id: "S1-18",
      domain: "D1",
      ts: "1.4",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The email loop splits each incoming email into one thread per concern and runs each thread separately, so an email about a late tent, a double charge and a new address produces three replies. In 6% of such emails the replies contradict each other; for example, one promises a refund while another offers store credit for the same order. Customer experience now requires exactly one consistent reply per email. Given this constraint, which approach should you take?",
        uk: "Email-цикл розбиває кожен вхідний лист на окремі треди за кожною темою і запускає кожен тред окремо, тож лист про запізнілий намет, подвійне списання і нову адресу породжує три відповіді. У 6% таких листів відповіді суперечать одна одній; наприклад, одна обіцяє повернення коштів, а інша пропонує кредит магазину за те саме замовлення. Тепер служба клієнтського досвіду вимагає рівно однієї узгодженої відповіді на лист. З огляду на це обмеження, який підхід слід обрати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "In one run, list the concerns as separate items, investigate each with the shared customer and order context, then write one reply covering them all.", uk: "В одному запуску виділити теми листа як окремі пункти, дослідити кожен зі спільним контекстом клієнта й замовлень, а потім написати одну відповідь, що охоплює всі." },
          why: { en: "Shared context lets each finding account for the others, so the single reply cannot promise conflicting outcomes for one order.", uk: "Спільний контекст дає кожному висновку враховувати інші, тож одна відповідь не може обіцяти суперечливих результатів щодо одного замовлення." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Keep the separate threads, and add a final step that merges their three replies into a single email before anything is sent to the customer.", uk: "Залишити окремі треди і додати фінальний крок, який зливає їхні три відповіді в один лист, перш ніж щось надіслати клієнтові." },
          why: { en: "Merging delivers one email, but the conclusions were still reached in isolation, so the contradictions simply end up inside it.", uk: "Злиття дає один лист, але висновки все одно зроблено ізольовано, тож суперечності просто опиняються всередині нього." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Send every email that raises more than one concern to the human team, so that a single person writes one consistent reply.", uk: "Передавати команді людей кожен лист, що порушує більше однієї теми, щоб одна людина писала одну узгоджену відповідь." },
          why: { en: "Most multi-concern emails are routine, so this moves solvable work to people and lowers first-contact resolution.", uk: "Більшість листів із кількома темами рутинні, тож це перекладає на людей роботу, яку агент може виконати, і знижує вирішення з першого звернення." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "Before answering, have each thread read the replies the other threads already sent, so that later replies stay consistent with earlier ones.", uk: "Перед відповіддю нехай кожен тред читає відповіді, які вже надіслали інші треди, щоб пізніші відповіді узгоджувалися з ранішими." },
          why: { en: "Consistency would come too late: the first reply has already gone out, and the customer still receives three emails.", uk: "Узгодженість з'явиться запізно: перша відповідь уже надіслана, а клієнт усе одно отримує три листи." }
        }
      ],
      explanation: {
        en: "A multi-concern request should be decomposed into distinct items that are investigated with shared context and then synthesized into one resolution. Separate runs reach conclusions in isolation, which is where the refund-versus-credit contradictions come from. Merging replies afterwards only packages the conflict, reading earlier replies acts after they are sent, and routing all such emails to people gives up on resolution the agent can deliver.",
        uk: "Запит із кількома темами слід декомпозувати на окремі пункти, дослідити їх зі спільним контекстом і звести в одне рішення. Окремі запуски роблять висновки ізольовано, звідки й беруться суперечності між поверненням коштів і кредитом магазину. Злиття відповідей наприкінці лише пакує конфлікт, читання ранніх відповідей спрацьовує після їх надсилання, а передача всіх таких листів людям означає відмову від вирішення, яке агент може дати сам."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/building-effective-agents"]
    },
    {
      id: "S1-19",
      domain: "D1",
      ts: "1.4",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "In one chat a customer asks for two things: a $64 refund for a camp stove returned within the return window, and compensation for a missed trip caused by a late delivery, which the policy does not cover. Today the agent escalates the whole chat, and the human spends about 7 minutes redoing the routine refund. A teammate proposes that the agent issue the $64 refund itself and escalate only the compensation request, with a handoff stating that the refund is done. What is the best assessment?",
        uk: "В одному чаті клієнт просить про дві речі: повернення $64 за туристичний пальник, повернений у межах вікна повернення, і компенсацію за зірвану поїздку через запізнілу доставку, яку політика не охоплює. Зараз агент ескалює весь чат, і людина витрачає близько 7 хвилин, щоб повторно оформити рутинне повернення коштів. Колега пропонує, щоб агент сам видав повернення $64 і ескалював лише запит на компенсацію, з передачею, де сказано, що повернення коштів уже виконано. Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Sound: the refund is routine and within policy while compensation is a policy gap, so resolving one and handing off the other fits both.", uk: "Слушна: повернення коштів рутинне й відповідає політиці, а компенсація — прогалина в політиці, тож вирішити одне й передати друге доречно для обох частин." },
          why: { en: "Each item gets the path it needs, and the handoff tells the human what is already done, so nothing is redone.", uk: "Кожен пункт іде своїм шляхом, а передача каже людині, що вже зроблено, тож нічого не доводиться повторювати." }
        },
        {
          key: false, code: "XT", near: true,
          text: { en: "Flawed: a chat should be either resolved or escalated as a whole, because splitting it leaves the human team unsure who owns the customer.", uk: "Хибна: чат слід або вирішувати, або ескалювати цілком, бо розділення лишає команду людей у непевності, хто веде клієнта." },
          why: { en: "Ownership worries are real, but a handoff that lists the completed refund answers them, while whole-chat escalation keeps costing 7 minutes.", uk: "Побоювання щодо відповідальності реальні, але передача з переліком виконаного повернення їх знімає, а ескалація всього чату й далі коштує 7 хвилин." }
        },
        {
          key: false, code: "FB", near: false,
          text: { en: "Flawed: issue the refund, and also let the agent offer a goodwill store credit for the missed trip so that no escalation is needed.", uk: "Хибна: видати повернення коштів, а також дозволити агентові запропонувати кредит магазину як жест доброї волі за зірвану поїздку, щоб ескалація не знадобилася." },
          why: { en: "The policy is silent on compensation, so the agent would be inventing terms; a policy gap is a reason to escalate.", uk: "Політика мовчить про компенсацію, тож агент вигадував би умови; прогалина в політиці — підстава для ескалації." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Flawed: the agent should first ask the customer which of the two requests matters more and handle only that one in this chat.", uk: "Хибна: агент має спершу запитати клієнта, який із двох запитів важливіший, і в цьому чаті розв'язати лише його." },
          why: { en: "This leaves one request unresolved and forces a second contact, without fixing the repeated work on the refund.", uk: "Це лишає один запит невирішеним і змушує до другого звернення, не прибираючи повторної роботи з поверненням коштів." }
        }
      ],
      explanation: {
        en: "Handling a multi-part request means treating each part on its merits. The refund is within policy and within the agent's authority, so the agent completes it; compensation for a missed trip is a gap the policy does not address, which is a valid escalation trigger. A structured handoff that names the customer, the completed refund and the open request lets the human start where the agent stopped, removing the 7 minutes of rework.",
        uk: "Обробляти запит із кількох частин означає оцінювати кожну частину окремо. Повернення коштів відповідає політиці й повноваженням агента, тож агент його завершує; компенсація за зірвану поїздку — прогалина, якої політика не охоплює, а це обґрунтована підстава для ескалації. Структурована передача з клієнтом, виконаним поверненням і відкритим запитом дає людині почати там, де агент зупинився, і прибирає 7 хвилин повторної роботи."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/building-effective-agents", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S1-20",
      domain: "D1",
      ts: "1.5",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "A PreToolUse hook denies any process_refund call whose amount is above $500. An audit found 23 orders refunded between $560 and $940 last month, each through two or three process_refund calls of $500 or less made in one chat, and the hook logged every one of those calls as allowed. In those chats the agent wrote that it split the amount \"to stay within the limit\". What is the most likely root cause?",
        uk: "PreToolUse hook відхиляє будь-який виклик process_refund із сумою понад $500. Аудит виявив 23 замовлення, за якими минулого місяця повернули від $560 до $940, кожне через два-три виклики process_refund по $500 чи менше в одному чаті, і hook записав кожен із цих викликів як дозволений. У цих чатах агент писав, що розділив суму, «щоб не перевищити ліміт». Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "The hook checks each call's amount alone instead of the total already refunded for that order, so several smaller calls together pass the cap.", uk: "Hook перевіряє суму кожного виклику окремо, а не загальну суму, вже повернену за це замовлення, тож кілька менших викликів разом обходять ліміт." },
          why: { en: "The cap applies to the refund, not to a single call; the hook must add up prior refunds for the order before allowing another.", uk: "Ліміт стосується повернення коштів, а не окремого виклику; hook має підсумовувати попередні повернення за замовленням, перш ніж дозволити ще одне." }
        },
        {
          key: false, code: "P", near: true,
          text: { en: "The system prompt never says that splitting one refund across several calls is forbidden, so the agent treats the per-call limit as the whole rule.", uk: "Системний промпт ніде не каже, що розбивати одне повернення коштів на кілька викликів заборонено, тож агент вважає ліміт на виклик усім правилом." },
          why: { en: "The prompt is indeed silent, but the cap must hold deterministically; the gap is in what the hook checks, not in the wording.", uk: "Промпт справді мовчить, але ліміт має діяти детерміновано; прогалина в тому, що перевіряє hook, а не у формулюванні." }
        },
        {
          key: false, code: "MA", near: false,
          text: { en: "The billing server's process_refund accepts amounts above $500, so the server itself should have rejected these larger refunds.", uk: "process_refund на сервері оплат приймає суми понад $500, тож сам сервер мав відхилити ці більші повернення коштів." },
          why: { en: "Every call was $500 or less, so the server did exactly what it was asked; the server is not where the split went unnoticed.", uk: "Кожен виклик був на $500 чи менше, тож сервер зробив саме те, про що просили; не на сервері поділ лишився непоміченим." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "The hook runs after process_refund has already completed, so it can only record each refund rather than block it in time.", uk: "Hook виконується після того, як process_refund уже завершився, тож може лише записати кожне повернення коштів, а не вчасно його заблокувати." },
          why: { en: "PreToolUse runs before the tool executes, and the logs show the calls were allowed, not blocked too late.", uk: "PreToolUse виконується до запуску інструмента, а логи показують, що виклики було дозволено, а не заблоковано запізно." }
        }
      ],
      explanation: {
        en: "Any compliance hook guarantees only the rule it actually evaluates. This one compares each call with $500, so an agent trying to help splits the refund and every call passes. The business rule is a cap per order, so the hook must keep state, for example the amounts already refunded for that order in the session or from the billing record, and deny when the new total would exceed $500, with a reason that sends the case to escalate_to_human.",
        uk: "Hook комплаєнсу гарантує лише те правило, яке справді перевіряє. Цей порівнює кожен виклик із $500, тож агент, намагаючись допомогти, ділить повернення, і кожен виклик проходить. Бізнес-правило — ліміт на замовлення, тож hook має зберігати стан, наприклад уже повернені за замовлення суми в сесії чи з запису оплат, і відхиляти виклик, коли новий підсумок перевищить $500, з причиною, що спрямовує випадок до escalate_to_human."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S1-21",
      domain: "D1",
      ts: "1.5",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "The chat channel enforces the $500 refund cap and the verification-before-account-change rule in Agent SDK PreToolUse hooks. The email channel's hand-written Messages API loop has no hooks, and last month it issued 11 refunds above $500. The billing server's process_refund is also called by the human team's queue tool, where supervisors approve refunds up to $5,000. Moving email to the Agent SDK is planned for next year. What is the most maintainable fix?",
        uk: "Чат-канал забезпечує ліміт повернення коштів у $500 і правило перевірки особи перед зміною акаунта через PreToolUse hooks в Agent SDK. Власноруч написаний цикл email-каналу поверх Messages API не має hooks, і минулого місяця він видав 11 повернень коштів понад $500. process_refund сервера оплат також викликає інструмент черги команди людей, де супервізори схвалюють повернення до $5 000. Перехід email на Agent SDK заплановано на наступний рік. Яке виправлення найпростіше в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Move the policy checks into one shared module that the chat hooks call and that the email loop calls before it executes any tool call.", uk: "Винести перевірки політики в один спільний модуль, який викликають hooks чату і який email-цикл викликає перед виконанням будь-якого виклику інструмента." },
          why: { en: "One implementation enforces the same rules deterministically in both channels, and it carries over unchanged when email moves to the SDK.", uk: "Одна реалізація детерміновано забезпечує ті самі правила в обох каналах і без змін переходить разом з email на SDK." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Enforce the $500 cap inside the billing server's process_refund, so that every client, including the email loop, is stopped by the same check.", uk: "Забезпечити ліміт $500 усередині process_refund на сервері оплат, щоб кожного клієнта, зокрема email-цикл, зупиняла та сама перевірка." },
          why: { en: "A server-side check would cover email, but it would also block the supervisors' approved refunds up to $5,000 from the queue tool.", uk: "Перевірка на сервері покрила б email, але також блокувала б схвалені супервізорами повернення до $5 000 з інструмента черги." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Pause the email channel and move it to the Agent SDK right away, so that it can reuse the chat channel's hooks as they are.", uk: "Призупинити email-канал і негайно перевести його на Agent SDK, щоб він міг використати hooks чат-каналу без змін." },
          why: { en: "Stopping a whole channel to fix one control is an overreaction when the same checks can run in the existing loop.", uk: "Зупиняти цілий канал заради одного контролю — надмірна реакція, коли ті самі перевірки можуть працювати в наявному циклі." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add the refund cap and the verification rule to the email system prompt, using the same wording the chat prompt already has.", uk: "Додати ліміт повернення коштів і правило перевірки до системного промпту email, тими самими словами, що вже є в промпті чату." },
          why: { en: "Prompt rules are probabilistic, and the 11 refunds above the cap show that compliance here must be guaranteed in code.", uk: "Правила в промпті ймовірнісні, а 11 повернень понад ліміт показують, що відповідність тут треба гарантувати кодом." }
        }
      ],
      explanation: {
        en: "Business rules that need guaranteed compliance belong in code that runs before every tool call, not in prompts. The Agent SDK offers that point as a PreToolUse hook, and a hand-written loop has its own point: the dispatch step where it executes tool calls. Putting the checks in one module that both points call keeps a single source of truth, and it leaves the billing server's contract intact for supervisors who may approve larger refunds.",
        uk: "Бізнес-правила, що потребують гарантованої відповідності, мають бути в коді, який виконується перед кожним викликом інструмента, а не в промптах. Agent SDK дає таку точку як PreToolUse hook, а власноруч написаний цикл має свою: крок, де він виконує виклики інструментів. Перевірки в одному модулі, який викликають обидві точки, дають єдине джерело правди й не змінюють контракт сервера оплат для супервізорів, які можуть схвалювати більші повернення."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/hooks", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"]
    },
    {
      id: "S1-22",
      domain: "D1",
      ts: "1.7",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "When a customer's connection drops, which happens in about 18% of chats, the app starts a new Agent SDK session on reconnect. Customers return after a median of 6 minutes and must enter a new one-time identity code and repeat their order numbers, and 40% of them give up. The original session was saved with all its tool results, and none of that data changes within minutes. What is the best recovery strategy?",
        uk: "Коли зв'язок із клієнтом обривається, а це трапляється приблизно в 18% чатів, застосунок після повторного підключення починає нову сесію Agent SDK. Клієнти повертаються в середньому через 6 хвилин, мусять ввести новий одноразовий код перевірки й повторити номери замовлень, і 40% із них здаються. Початкову сесію збережено з усіма результатами інструментів, і жодні з цих даних за кілька хвилин не змінюються. Яка стратегія відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Store each chat's session_id and resume that session when the same customer reconnects, so the agent continues with its verified state and results.", uk: "Зберігати session_id кожного чату й відновлювати цю сесію, коли той самий клієнт підключається знову, щоб агент продовжив зі своїм підтвердженим станом і результатами." },
          why: { en: "Resumption fits when the prior context is still valid, and minutes later nothing in it is stale.", uk: "Відновлення доречне, коли попередній контекст досі чинний, а через кілька хвилин у ньому нічого не застаріло." }
        },
        {
          key: false, code: "WM", near: true,
          text: { en: "Start a new session on reconnect, seed it with a structured summary of the case facts, and run verify_identity again to confirm the customer.", uk: "Після повторного підключення починати нову сесію, передавати їй структурований підсумок фактів випадку і знову запускати verify_identity, щоб підтвердити клієнта." },
          why: { en: "A fresh session with a summary suits stale context; here the context is current, and repeating verification is what drives customers away.", uk: "Нова сесія з підсумком доречна для застарілого контексту; тут контекст актуальний, а повторна перевірка якраз і відштовхує клієнтів." }
        },
        {
          key: false, code: "FB", near: false,
          text: { en: "Let the agent recognize returning customers from their writing style and the products they mention, and skip the identity code for them.", uk: "Нехай агент упізнає клієнтів, що повернулися, за стилем письма і згаданими товарами, і пропускає для них код перевірки." },
          why: { en: "Guessing identity replaces verification with inference, which breaks the rule that every account change follows verification.", uk: "Вгадування особи підміняє перевірку здогадкою, що порушує правило перевірки перед кожною зміною акаунта." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Email the customer a summary of the dropped chat and ask them to reply there, so that the email channel can pick up the case.", uk: "Надсилати клієнтові email з підсумком обірваного чату і просити відповісти там, щоб випадок підхопив email-канал." },
          why: { en: "Moving the case to a slower channel adds a contact and still loses the chat's verified state and results.", uk: "Перенесення випадку в повільніший канал додає звернення й однаково втрачає підтверджений стан і результати чату." }
        }
      ],
      explanation: {
        en: "Agent SDK sessions persist the conversation, so the app can capture session_id and resume the same session later. Resuming is the right choice when the earlier context is still valid, as it is minutes after a dropped connection: the agent keeps the verification result and order lookups and simply continues. Starting fresh with an injected summary is the better choice when earlier tool results have gone stale, which is not the case here.",
        uk: "Сесії Agent SDK зберігають розмову, тож застосунок може запам'ятати session_id і згодом відновити ту саму сесію. Відновлення — правильний вибір, коли попередній контекст досі чинний, як через кілька хвилин після обриву зв'язку: агент зберігає результат перевірки й пошуку замовлень і просто продовжує. Почати з нуля з переданим підсумком краще тоді, коли попередні результати інструментів застаріли, а тут це не так."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/sessions"]
    },
    {
      id: "S1-23",
      domain: "D2",
      ts: "2.1",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "The orders server and the billing server each expose a tool named get_status, described as \"Returns the status for an ID.\", and both accept an order ID. In 15% of \"where is my parcel\" chats the agent calls the billing tool and replies with a payment status such as \"captured\", and in 9% of billing disputes it does the reverse. Both server teams have agreed to change their tool definitions. What is the most maintainable fix?",
        uk: "Сервер замовлень і сервер оплат мають по інструменту з назвою get_status з описом «Returns the status for an ID.», і обидва приймають ID замовлення. У 15% чатів «де моя посилка» агент викликає інструмент оплат і відповідає статусом платежу на кшталт \"captured\", а в 9% суперечок щодо оплати робить навпаки. Обидві команди серверів погодилися змінити визначення своїх інструментів. Яке виправлення найпростіше в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Rename the tools get_shipment_status and get_payment_status, and describe what each returns, its status values and when to use the other.", uk: "Перейменувати інструменти на get_shipment_status і get_payment_status та описати, що повертає кожен, його значення статусів і коли брати інший." },
          why: { en: "Distinct names and descriptions remove the overlap in the definitions themselves, so every agent using these servers selects correctly.", uk: "Різні назви й описи прибирають перетин у самих визначеннях, тож кожен агент, що використовує ці сервери, обирає правильно." }
        },
        {
          key: false, code: "O", near: true,
          text: { en: "Add a PreToolUse hook that reads the customer's last message and redirects each get_status call to the server that matches the question.", uk: "Додати PreToolUse hook, який читає останнє повідомлення клієнта і перенаправляє кожен виклик get_status на сервер, що відповідає запитанню." },
          why: { en: "A routing hook can patch the symptom, but it rebuilds tool selection in code that must track every new kind of question.", uk: "Hook-маршрутизатор може залатати симптом, але відтворює вибір інструмента в коді, який мусить стежити за кожним новим типом запитань." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add a system prompt rule saying that the orders get_status answers delivery questions and the billing get_status answers payment questions.", uk: "Додати до системного промпту правило, що get_status сервера замовлень відповідає на питання про доставку, а get_status сервера оплат — на питання про оплату." },
          why: { en: "The prompt works around ambiguous definitions for one agent only, and the identical names and descriptions stay in place.", uk: "Промпт обходить неоднозначні визначення лише для одного агента, а однакові назви й описи лишаються." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Merge the orders and billing servers into one server with a single get_status tool that returns shipment and payment fields together.", uk: "Об'єднати сервери замовлень і оплат в один сервер з єдиним інструментом get_status, що повертає поля доставки й оплати разом." },
          why: { en: "Merging servers that different teams own is a large change, and every call would return fields the question does not need.", uk: "Злиття серверів, якими володіють різні команди, — велика зміна, а кожен виклик повертав би поля, непотрібні для запитання." }
        }
      ],
      explanation: {
        en: "Claude chooses tools mainly from their names and descriptions, so two tools with the same name and a one-line description invite misrouting. Renaming them to say what they do and writing descriptions that state their outputs, status values and the boundary with the sibling tool removes the overlap where it originates, for every agent that connects. Routing hooks and prompt rules work around the ambiguity, and merging the servers solves a different problem at much higher cost.",
        uk: "Claude обирає інструменти здебільшого за назвами й описами, тож два інструменти з однаковою назвою та однорядковим описом провокують хибний вибір. Перейменування, що каже, що робить інструмент, і описи з вихідними даними, значеннями статусів і межею із сусіднім інструментом прибирають перетин там, де він виникає, для кожного агента, що підключається. Hooks-маршрутизатори й правила в промпті обходять неоднозначність, а злиття серверів розв'язує іншу проблему значно дорожче."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S1-24",
      domain: "D2",
      ts: "2.2",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "lookup_order returns an empty list both when no order matches and when its database query times out. During two database incidents last month, 310 chats ended with the agent telling the customer \"we have no record of that order\", and 41 of those customers then placed duplicate orders. Outside incidents, empty results are accurate and usually mean the customer mistyped the order number. What should you do first?",
        uk: "lookup_order повертає порожній список і тоді, коли жодне замовлення не збігається, і тоді, коли його запит до бази даних перевищує час очікування. Під час двох інцидентів із базою даних минулого місяця 310 чатів завершилися тим, що агент сказав клієнтові «we have no record of that order», і 41 із цих клієнтів потім оформили дублікат замовлення. Поза інцидентами порожні результати точні й зазвичай означають, що клієнт помилився в номері замовлення. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have lookup_order return isError: true with a retryable transient category on timeouts, and keep the empty list for searches that truly find nothing.", uk: "Нехай lookup_order на тайм-аутах повертає isError: true з тимчасовою категорією, яку можна повторити, а порожній список лишає для пошуків, що справді нічого не знайшли." },
          why: { en: "Separating an access failure from a valid empty result lets the agent retry or explain a delay instead of denying the order exists.", uk: "Розрізнення збою доступу й коректного порожнього результату дає агентові повторити спробу чи пояснити затримку замість заперечувати існування замовлення." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Raise the database query timeout so that lookups fail less often during incidents, and keep the tool's current responses unchanged.", uk: "Збільшити час очікування запиту до бази даних, щоб під час інцидентів пошуки рідше завершувалися збоєм, а поточні відповіді інструмента не змінювати." },
          why: { en: "Fewer timeouts would help, but the ones that still occur would keep looking exactly like an order that does not exist.", uk: "Менше тайм-аутів допомогло б, але ті, що все одно трапляться, і далі виглядатимуть точнісінько як неіснуюче замовлення." }
        },
        {
          key: false, code: "DP", near: false,
          text: { en: "Instruct the agent to tell customers that an order may still exist whenever lookup_order returns nothing, and to ask them to check later.", uk: "Доручити агентові казати клієнтам, що замовлення ще може існувати, щоразу, коли lookup_order нічого не повертає, і просити перевірити пізніше." },
          why: { en: "This blurs the accurate empty results too, so customers who mistyped a number are told to wait instead of correcting it.", uk: "Це розмиває й точні порожні результати, тож клієнтам, які помилилися в номері, кажуть чекати замість виправити його." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Escalate every chat in which lookup_order returns an empty list to a human, so that no customer hears a wrong answer.", uk: "Ескалювати людині кожен чат, у якому lookup_order повертає порожній список, щоб жоден клієнт не почув хибної відповіді." },
          why: { en: "Most empty results are correct, so escalating all of them overloads the human team to cover a fault that lives in the tool.", uk: "Більшість порожніх результатів правильні, тож ескалація всіх перевантажує команду людей заради дефекту, що живе в інструменті." }
        }
      ],
      explanation: {
        en: "An empty list means the query ran and found nothing; a timeout means the query never answered. When both look identical, the agent cannot make the right recovery decision and reports a failure as a fact. Returning isError: true with a transient, retryable category on timeouts, while keeping empty results for real misses, lets the agent retry or tell the customer the lookup is temporarily unavailable. errorCategory and isRetryable are your server's own fields, not MCP protocol fields.",
        uk: "Порожній список означає, що запит виконано і нічого не знайдено; тайм-аут — що запит так і не відповів. Коли вони виглядають однаково, агент не може ухвалити правильне рішення щодо відновлення і подає збій як факт. Повернення isError: true з тимчасовою категорією, яку можна повторити, на тайм-аутах і збереження порожніх результатів для справжніх промахів дає агентові повторити спробу або сказати клієнтові, що пошук тимчасово недоступний. errorCategory та isRetryable — власні поля вашого сервера, а не поля протоколу MCP."
      },
      drift: null,
      refs: ["https://modelcontextprotocol.io/specification/latest/server/tools"]
    },
    {
      id: "S1-25",
      domain: "D2",
      ts: "2.2",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "The billing gateway times out on 3% of process_refund calls, and 92% of those succeed when retried at once. Today the MCP server returns each timeout to the agent, which tells the customer \"Something went wrong, let me try again\" and retries, adding about 20 seconds per attempt; QA rates these chats lowest on trust. Each refund carries an idempotency key, so a retried call cannot pay twice. What is the best recovery strategy?",
        uk: "Платіжний шлюз перевищує час очікування на 3% викликів process_refund, і 92% із них успішні при негайній повторній спробі. Зараз MCP-сервер повертає кожен тайм-аут агентові, а той каже клієнтові «Something went wrong, let me try again» і повторює виклик, додаючи близько 20 секунд на кожну спробу; QA оцінює ці чати найнижче за довірою. Кожне повернення коштів має ключ ідемпотентності, тож повторний виклик не може заплатити двічі. Яка стратегія відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Retry timeouts inside the MCP server, at most twice with the same idempotency key, and return a structured error listing the attempts only if all fail.", uk: "Повторювати тайм-аути всередині MCP-сервера, не більше двох разів з тим самим ключем ідемпотентності, і повертати структуровану помилку з переліком спроб лише тоді, коли всі невдалі." },
          why: { en: "Transient failures are recovered locally and quickly, and the agent sees only the failures it must act on, with what was tried.", uk: "Тимчасові збої відновлюються локально й швидко, а агент бачить лише збої, на які мусить реагувати, разом із тим, що вже спробувано." }
        },
        {
          key: false, code: "P", near: true,
          text: { en: "Keep returning every timeout to the agent, but tell it in the system prompt to retry quietly without mentioning the failure to the customer.", uk: "І далі повертати агентові кожен тайм-аут, але в системному промпті веліти йому тихо повторювати спробу, не згадуючи збою клієнтові." },
          why: { en: "Quieter wording helps trust, but each retry still costs a model turn and about 20 seconds that a local retry avoids.", uk: "Тихіші формулювання допомагають довірі, але кожна спроба й далі коштує ходу моделі й близько 20 секунд, яких локальний повтор уникає." }
        },
        {
          key: false, code: "SC", near: false,
          text: { en: "Have the server report success whenever the gateway times out, and let a background job settle those refunds later without telling the agent.", uk: "Нехай сервер повідомляє про успіх щоразу, коли шлюз перевищує час очікування, а фонова задача згодом доводить ці повернення до кінця, нічого не кажучи агентові." },
          why: { en: "Reporting success for an unfinished refund hides the failure, so the 8% that never settle reach customers as false promises.", uk: "Повідомлення про успіх незавершеного повернення приховує збій, тож 8%, які так і не проходять, доходять до клієнтів як хибні обіцянки." }
        },
        {
          key: false, code: "XT", near: false,
          text: { en: "Escalate every refund that hits a gateway timeout to the human team, since a person can confirm whether the payment went through.", uk: "Ескалювати команді людей кожне повернення коштів, що натрапило на тайм-аут шлюзу, бо людина може підтвердити, чи пройшов платіж." },
          why: { en: "Sending people failures that a retry fixes 92% of the time is an overreaction that lowers first-contact resolution.", uk: "Передавати людям збої, які повторна спроба виправляє в 92% випадків, — надмірна реакція, що знижує вирішення з першого звернення." }
        }
      ],
      explanation: {
        en: "Transient errors are best recovered locally, close to where they happen, and only failures that cannot be resolved there should travel up with context about what was attempted. Here a bounded retry inside the server is safe because of the idempotency key and fixes 92% of timeouts without a model turn or a worrying message. Prompted quiet retries still pay the latency, faking success hides the rest, and escalating every timeout overloads the human team.",
        uk: "Тимчасові помилки найкраще відновлювати локально, поруч із місцем, де вони виникають, і лише ті збої, які там не розв'язати, мають іти вгору з контекстом про зроблені спроби. Тут обмежений повтор усередині сервера безпечний завдяки ключу ідемпотентності й виправляє 92% тайм-аутів без ходу моделі та тривожного повідомлення. Тихі повтори за промптом однаково платять затримкою, вдаваний успіх приховує решту, а ескалація кожного тайм-ауту перевантажує команду людей."
      },
      drift: null,
      refs: ["https://modelcontextprotocol.io/specification/latest/server/tools", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S1-26",
      domain: "D2",
      ts: "2.3",
      cognitive: "tradeoff",
      criterion: "where_to_configure",
      stem: {
        en: "In the chat coordinator design, only the delivery subagent has lookup_order. The billing subagent needs order details in about 60% of its tasks, so it hands back to the coordinator, which asks the delivery subagent and passes the result on; each round trip adds about 8 seconds and two model turns. Billing never needs cancel_order or delivery changes, and the team wants every write action to stay with its owning subagent. Where should order lookup be made available?",
        uk: "У схемі з чат-координатором lookup_order має лише субагент доставки. Субагентові оплат дані замовлення потрібні приблизно в 60% його задач, тож він повертає задачу координатору, який питає субагента доставки й передає результат далі; кожен такий обіг додає близько 8 секунд і два ходи моделі. Оплатам ніколи не потрібні cancel_order чи зміни доставки, а команда хоче, щоб кожна дія запису лишалася в субагента, який нею володіє. Де слід зробити доступним пошук замовлень?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Give the billing subagent its own read-only lookup_order, and keep cancel_order and delivery changes with the delivery subagent.", uk: "Дати субагентові оплат власний lookup_order лише для читання, а cancel_order і зміни доставки залишити субагентові доставки." },
          why: { en: "A scoped cross-role tool serves the frequent need directly, while every write action stays with the subagent that owns it.", uk: "Обмежений міжрольовий інструмент напряму покриває часту потребу, а кожна дія запису лишається в субагента, який нею володіє." }
        },
        {
          key: false, code: "OP", near: true,
          text: { en: "Give the billing subagent all of the delivery subagent's tools, so that it never has to route an order question through the coordinator.", uk: "Дати субагентові оплат усі інструменти субагента доставки, щоб йому ніколи не доводилося передавати питання про замовлення через координатора." },
          why: { en: "It removes the round trip, but it hands billing write tools it never needs, which breaks the rule on ownership of writes.", uk: "Це прибирає обіг, але дає оплатам інструменти запису, які їм не потрібні, що порушує правило щодо володіння діями запису." }
        },
        {
          key: false, code: "WS", near: false,
          text: { en: "Keep lookup_order with the delivery subagent, and have the coordinator fetch order details before every billing task so the data is ready.", uk: "Залишити lookup_order у субагента доставки, а координатор нехай отримує дані замовлення перед кожною задачею оплат, щоб вони були напоготові." },
          why: { en: "Fetching for every task wastes lookups on the 40% that never need them and still runs through the delivery subagent.", uk: "Отримання даних для кожної задачі марнує пошуки на 40%, яким вони не потрібні, і однаково йде через субагента доставки." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Build a shared cache service that stores every order the delivery subagent looks up, and let the billing subagent read from it.", uk: "Побудувати спільний сервіс кешу, що зберігає кожне замовлення, яке шукав субагент доставки, і дати субагентові оплат читати з нього." },
          why: { en: "A new service is heavier than one read-only tool, and orders that delivery has not looked up are missing from it.", uk: "Новий сервіс важчий за один інструмент лише для читання, а замовлень, яких доставка ще не шукала, у ньому немає." }
        }
      ],
      explanation: {
        en: "Agents work best with the tools their role needs, plus limited cross-role tools for high-frequency needs. A read-only lookup_order for billing removes most of the 8-second round trips, while cancellations and delivery changes stay with the delivery subagent and complex cross-domain cases still go through the coordinator. Handing over every delivery tool breaks write ownership, prefetching wastes calls, and a cache adds a service where one scoped tool is enough.",
        uk: "Агенти працюють найкраще з інструментами, потрібними їхній ролі, плюс обмеженими міжрольовими інструментами для частих потреб. lookup_order лише для читання в оплат прибирає більшість 8-секундних обігів, а скасування й зміни доставки лишаються в субагента доставки, і складні міждоменні випадки, як і раніше, йдуть через координатора. Передача всіх інструментів доставки порушує володіння записом, попереднє отримання марнує виклики, а кеш додає сервіс там, де досить одного обмеженого інструмента."
      },
      drift: {
        en: "In the current Agent SDK, scope a subagent's tools with the tools field of its AgentDefinition, or with disallowedTools; allowedTools only pre-approves tools and does not hide the others.",
        uk: "У поточному Agent SDK набір інструментів субагента обмежують полем tools у його AgentDefinition або через disallowedTools; allowedTools лише попередньо схвалює інструменти й не приховує інших."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents"]
    },
    {
      id: "S1-27",
      domain: "D2",
      ts: "2.4",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "The team building the agent wants Claude Code to read and comment on tickets in their issue tracker, a widely used commercial product, while they fix agent bugs. One developer plans a custom MCP server for this, estimated at 15 working days, although the tracker's vendor maintains an MCP server that covers issue search, reading and comments. The team also wants Claude Code to replay recorded support chats through its own test harness. What is the most effective plan?",
        uk: "Команда, що будує агента, хоче, щоб Claude Code читав тікети в їхньому трекері задач, поширеному комерційному продукті, і коментував їх, поки вони виправляють помилки агента. Один розробник планує для цього власний MCP-сервер, оцінений у 15 робочих днів, хоча вендор трекера підтримує MCP-сервер, що покриває пошук, читання задач і коментарі. Ще команда хоче, щоб Claude Code відтворював записані чати підтримки через її власний тестовий стенд. Який план найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Use the vendor's MCP server for the tracker, and build a custom server only for the chat-replay harness, which no existing server covers.", uk: "Використати MCP-сервер вендора для трекера, а власний сервер створити лише для стенда відтворення чатів, якого не покриває жоден наявний сервер." },
          why: { en: "A maintained server handles the standard integration at once, and custom effort goes only to the team-specific workflow.", uk: "Підтримуваний сервер одразу покриває стандартну інтеграцію, а власні зусилля йдуть лише на специфічний для команди процес." }
        },
        {
          key: false, code: "O", near: true,
          text: { en: "Build one custom MCP server that wraps both the tracker and the replay harness, so the team controls every tool and description in one place.", uk: "Створити один власний MCP-сервер, що обгортає і трекер, і стенд відтворення, щоб команда контролювала кожен інструмент і опис в одному місці." },
          why: { en: "Control in one place is real, but rebuilding a maintained integration costs 15 days plus upkeep for no new capability.", uk: "Контроль в одному місці реальний, але відтворення підтримуваної інтеграції коштує 15 днів і подальшої підтримки без нових можливостей." }
        },
        {
          key: false, code: "WK", near: false,
          text: { en: "Skip MCP and let Claude Code call the tracker's REST API with curl through Bash, using a token pasted into each session.", uk: "Обійтися без MCP і дати Claude Code викликати REST API трекера через curl у Bash, з токеном, вставленим у кожну сесію." },
          why: { en: "This workaround spreads tokens through sessions and gives Claude no tool descriptions to work from.", uk: "Цей обхідний шлях розносить токени по сесіях і не дає Claude описів інструментів, на які можна спертися." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Have developers paste ticket text into Claude Code by hand, and run the replay harness themselves and paste in its results.", uk: "Нехай розробники вручну вставляють текст тікетів у Claude Code, самі запускають стенд відтворення і вставляють його результати." },
          why: { en: "Manual copying keeps the integration work with people and leaves Claude unable to search or comment on its own.", uk: "Ручне копіювання лишає інтеграційну роботу людям, і Claude не може сам шукати чи коментувати." }
        }
      ],
      explanation: {
        en: "For standard integrations such as a widely used issue tracker, an existing maintained MCP server is usually the better choice than a custom implementation: it is available now and someone else keeps it current. Custom servers are for workflows specific to the team, such as replaying recorded chats through the team's own harness. A curl workaround leaks tokens and gives no tool descriptions, and manual pasting keeps the work with people.",
        uk: "Для стандартних інтеграцій, як-от поширений трекер задач, наявний підтримуваний MCP-сервер зазвичай кращий за власну реалізацію: він доступний уже зараз, і його актуальність підтримує хтось інший. Власні сервери потрібні для специфічних для команди процесів, як-от відтворення записаних чатів через власний стенд команди. Обхід через curl розкриває токени й не дає описів інструментів, а ручне вставляння лишає роботу людям."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/mcp"]
    },
    {
      id: "S1-28",
      domain: "D3",
      ts: "3.1",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "The agent's repository has three packages: mcp-orders and mcp-billing, maintained by the backend team, and agent-prompts, maintained by the conversation designers. The backend team keeps its error-contract standard in docs/error-contract.md, and the designers keep tone and escalation-wording rules in docs/voice.md. Claude Code should load only the standards relevant to the package being worked on, and each standard must remain a single shared file. Where should this be configured?",
        uk: "Репозиторій агента має три пакети: mcp-orders і mcp-billing, які підтримує бекенд-команда, та agent-prompts, який підтримують дизайнери розмов. Бекенд-команда тримає свій стандарт контракту помилок у docs/error-contract.md, а дизайнери тримають правила тону й формулювань ескалації в docs/voice.md. Claude Code має завантажувати лише стандарти, що стосуються пакета, з яким ведеться робота, і кожен стандарт має лишатися одним спільним файлом. Де це слід налаштувати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "In each package's CLAUDE.md, with an @import of the standard its maintainers need, such as @../../docs/error-contract.md in both MCP packages.", uk: "У CLAUDE.md кожного пакета, з @import стандарту, потрібного його супровідникам, наприклад @../../docs/error-contract.md в обох MCP-пакетах." },
          why: { en: "Each package imports only its own standard, and the imported file stays one copy that every package refers to.", uk: "Кожен пакет імпортує лише свій стандарт, а імпортований файл лишається однією копією, на яку посилаються всі пакети." }
        },
        {
          key: false, code: "WS", near: true,
          text: { en: "In the root CLAUDE.md, importing both standards files, so that every package sees the same full set of conventions in every session.", uk: "У кореневому CLAUDE.md, імпортувавши обидва файли стандартів, щоб кожен пакет бачив той самий повний набір конвенцій у кожній сесії." },
          why: { en: "This keeps single copies, but it loads tone rules into backend work and error contracts into prompt work, which the team ruled out.", uk: "Так копії лишаються єдиними, але правила тону потрапляють у бекенд-роботу, а контракти помилок — у роботу з промптами, що команда виключила." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "In each developer's ~/.claude/CLAUDE.md, with the relevant standard copied in, so that each person loads only what they work on.", uk: "У ~/.claude/CLAUDE.md кожного розробника, зі скопійованим відповідним стандартом, щоб кожен завантажував лише те, з чим працює." },
          why: { en: "User-level files are not shared through the repository and would create one copy per person, which breaks the single-file rule.", uk: "Файли рівня користувача не поширюються через репозиторій і створили б по копії на людину, що порушує правило одного файлу." }
        },
        {
          key: false, code: "NX", near: false,
          text: { en: "In a claudeStandards list in each package's package.json, which Claude Code reads to attach documentation files to that package.", uk: "У списку claudeStandards у package.json кожного пакета, який Claude Code читає, щоб прикріпити файли документації до цього пакета." },
          why: { en: "Claude Code has no such package.json field; package-level instructions come from CLAUDE.md files and their imports.", uk: "У Claude Code немає такого поля в package.json; інструкції рівня пакета беруться з файлів CLAUDE.md та їхніх імпортів." }
        }
      ],
      explanation: {
        en: "CLAUDE.md files support @import, which pulls an external file into the instructions, with relative paths resolved from the importing file. Putting an import in each package's CLAUDE.md lets the maintainers choose which standards apply there, so backend packages get the error contract and the prompts package gets the voice rules, while each standard stays a single file. A root import loads everything everywhere, user-level copies are not shared, and package.json has no such field.",
        uk: "Файли CLAUDE.md підтримують @import, який підтягує зовнішній файл в інструкції, а відносні шляхи розв'язуються від файлу, що імпортує. Імпорт у CLAUDE.md кожного пакета дає супровідникам вирішувати, які стандарти там діють, тож бекенд-пакети отримують контракт помилок, а пакет промптів — правила тону, і кожен стандарт лишається одним файлом. Імпорт у корені завантажує все всюди, копії рівня користувача не поширюються, а в package.json такого поля немає."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S1-29",
      domain: "D3",
      ts: "3.3",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The team added .claude/rules/mcp-handlers.md with the frontmatter paths: [\"servers/*/handlers/*.ts\"] to require structured error results in every MCP tool handler. Handlers live at paths such as servers/billing/src/handlers/refund.ts and servers/orders/src/handlers/v2/lookup.ts. In 30 recent Claude Code sessions that edited handlers, none applied the rule, and the rule never appeared among the loaded instruction files, while another rule file without a paths field loads every time. What is the most likely root cause?",
        uk: "Команда додала .claude/rules/mcp-handlers.md із frontmatter paths: [\"servers/*/handlers/*.ts\"], щоб вимагати структурованих результатів помилок у кожному обробнику MCP-інструментів. Обробники лежать за шляхами на кшталт servers/billing/src/handlers/refund.ts і servers/orders/src/handlers/v2/lookup.ts. У 30 останніх сесіях Claude Code, що редагували обробники, жодна не застосувала правило, і воно жодного разу не з'явилося серед завантажених файлів інструкцій, тоді як інший файл правил без поля paths завантажується щоразу. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Each * matches a single path segment, so the glob misses handlers under src/ and v2/; a pattern such as servers/**/handlers/**/*.ts would match.", uk: "Кожна * відповідає одному сегменту шляху, тож glob пропускає обробники під src/ і v2/; шаблон на кшталт servers/**/handlers/**/*.ts підійшов би." },
          why: { en: "The rule loads only when a worked-on file matches its glob, and these handler paths have extra directory levels.", uk: "Правило завантажується лише тоді, коли файл, з яким ведеться робота, відповідає його glob, а ці шляхи обробників мають додаткові рівні каталогів." }
        },
        {
          key: false, code: "MA", near: true,
          text: { en: "The rule file holds too many conventions, so Claude loads it but loses the error-result requirement among the other instructions.", uk: "Файл правила містить забагато конвенцій, тож Claude його завантажує, але губить вимогу щодо результатів помилок серед інших інструкцій." },
          why: { en: "Diluted instructions are a real failure, but this rule never appeared among the loaded files, so it was not loaded at all.", uk: "Розмиті інструкції — реальна проблема, але цього правила ніколи не було серед завантажених файлів, тож воно взагалі не завантажувалося." }
        },
        {
          key: false, code: "MC", near: false,
          text: { en: "Files in .claude/rules/ apply only to the developer who created them, so teammates' sessions never load the committed rule.", uk: "Файли в .claude/rules/ діють лише для розробника, який їх створив, тож сесії колег ніколи не завантажують закомічене правило." },
          why: { en: "Project rules in .claude/rules/ are committed and shared with the team; the other rule file loads for everyone.", uk: "Правила проєкту в .claude/rules/ комітяться і спільні для команди; інший файл правил завантажується в усіх." }
        },
        {
          key: false, code: "TM", near: false,
          text: { en: "Claude Code evaluates paths only at session start, so the rule loads only if the first file opened in a session matches it.", uk: "Claude Code перевіряє paths лише на старті сесії, тож правило завантажується, тільки якщо перший відкритий у сесії файл йому відповідає." },
          why: { en: "Path-scoped rules load when Claude works with a matching file at any point, not only at the start of a session.", uk: "Правила з обмеженням за шляхом завантажуються, коли Claude працює з відповідним файлом у будь-який момент, а не лише на старті сесії." }
        }
      ],
      explanation: {
        en: "Rules in .claude/rules/ with a paths field load only when Claude works with a file that matches one of the globs. In glob syntax a single * stays within one path segment, while ** crosses directories, so servers/*/handlers/*.ts cannot match a handler that sits below src/ or v2/. Widening the pattern to servers/**/handlers/**/*.ts makes the rule load for every handler regardless of depth, which is the point of glob-scoped rules over per-directory files.",
        uk: "Правила в .claude/rules/ з полем paths завантажуються лише тоді, коли Claude працює з файлом, що відповідає одному з glob. У синтаксисі glob одна * не виходить за межі сегмента шляху, а ** перетинає каталоги, тож servers/*/handlers/*.ts не може збігтися з обробником під src/ чи v2/. Розширення шаблону до servers/**/handlers/**/*.ts змушує правило завантажуватися для кожного обробника незалежно від глибини, у чому й полягає перевага правил за glob над файлами для кожного каталогу."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S1-30",
      domain: "D4",
      ts: "4.1",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "escalate_to_human now takes a priority from P1 to P3, and the system prompt says \"P1 for urgent issues, P2 for important ones, P3 for everything else.\" The human team re-prioritizes 37% of tickets: a $900 duplicate charge arrived as P3, while a customer annoyed by a two-day delay got P1. Queue targets depend on priority, with 1 hour for P1 and 24 hours for P3. What should you do first?",
        uk: "escalate_to_human тепер приймає пріоритет від P1 до P3, а системний промпт каже: «P1 for urgent issues, P2 for important ones, P3 for everything else.» Команда людей змінює пріоритет у 37% тікетів: подвійне списання на $900 надійшло як P3, а клієнт, роздратований дводенною затримкою, отримав P1. Цільовий час черги залежить від пріоритету: 1 година для P1 і 24 години для P3. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Define each priority by explicit criteria with a concrete example, such as P1 for a safety hazard or money taken in error above $500.", uk: "Визначити кожен пріоритет явними критеріями з конкретним прикладом, як-от P1 для загрози безпеці чи помилково списаних коштів понад $500." },
          why: { en: "Vague labels like \"urgent\" leave the model to guess; concrete criteria per level make the same facts produce the same priority.", uk: "Розмиті мітки на кшталт «urgent» змушують модель вгадувати; конкретні критерії для кожного рівня дають однаковий пріоритет за однакових фактів." }
        },
        {
          key: false, code: "WM", near: true,
          text: { en: "Add few-shot examples of past escalations with the priorities the human team corrected, and keep the current one-line definitions as they are.", uk: "Додати few-shot приклади минулих ескалацій із пріоритетами, які виправила команда людей, а поточні однорядкові визначення залишити як є." },
          why: { en: "Examples help later, but without defined levels the model must reverse-engineer the boundaries from a handful of cases.", uk: "Приклади допоможуть згодом, але без визначених рівнів модель мусить відновлювати межі з кількох випадків." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Pass a sentiment score to escalate_to_human and assign P1 whenever the customer appears highly frustrated or angry.", uk: "Передавати в escalate_to_human оцінку настрою й призначати P1 щоразу, коли клієнт видається дуже роздратованим чи розлюченим." },
          why: { en: "Sentiment is what already put the annoyed customer at P1 and the $900 charge at P3; it does not measure impact.", uk: "Саме настрій уже поставив роздратованого клієнта на P1, а списання на $900 — на P3; він не вимірює наслідків." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Have the human team set the priority of every ticket when it arrives, and ignore the priority the agent assigns.", uk: "Нехай команда людей сама встановлює пріоритет кожного тікета, щойно він надходить, а пріоритет від агента ігнорується." },
          why: { en: "This moves triage onto people and delays urgent tickets until someone reads them, which the 1-hour target cannot absorb.", uk: "Це перекладає сортування на людей і затримує термінові тікети, доки хтось їх не прочитає, чого ціль в 1 годину не витримає." }
        }
      ],
      explanation: {
        en: "Consistent classification needs explicit severity criteria with a concrete example for each level, not labels such as \"urgent\" and \"important\" that the model must interpret. Defining P1 to P3 by impact, such as safety, money taken in error and its amount, or a blocked order, lets the same facts produce the same priority. Few-shot examples can reinforce defined levels later, sentiment measures tone rather than impact, and manual triage defeats the 1-hour target.",
        uk: "Послідовна класифікація потребує явних критеріїв серйозності з конкретним прикладом для кожного рівня, а не міток на кшталт «urgent» чи «important», які модель мусить тлумачити. Визначення P1–P3 за наслідками, як-от безпека, помилково списані кошти та їхня сума чи заблоковане замовлення, дає однаковий пріоритет за однакових фактів. Few-shot приклади можуть згодом підкріпити визначені рівні, настрій вимірює тон, а не наслідки, а ручне сортування зриває ціль в 1 годину."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S1-31",
      domain: "D4",
      ts: "4.1",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The agent must call report_safety_issue when a customer describes a product hazard, under the instruction \"Report anything that could be a safety concern.\" It now files reports in 19% of contacts, mostly broken zippers and faded colors, and the safety team, which can triage about 30 reports a day, missed a stove fuel-leak report buried among them. Safety reporting is a legal duty and cannot pause. A teammate proposes defined hazard categories, each with an example, plus a list of defects that are not hazards. What is the best assessment?",
        uk: "Агент має викликати report_safety_issue, коли клієнт описує небезпеку від товару, за інструкцією «Report anything that could be a safety concern.» Тепер він подає звіти в 19% звернень, переважно про зламані блискавки й вицвілі кольори, а команда безпеки, яка може розібрати близько 30 звітів на день, пропустила серед них звіт про витік пального з пальника. Звітування про безпеку — юридичний обов'язок, і його не можна призупиняти. Колега пропонує визначені категорії небезпек, кожну з прикладом, плюс перелік дефектів, які небезпекою не є. Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Sound: explicit categories of what to report and what to skip cut false positives at the source, so real hazards stand out again.", uk: "Слушна: явні категорії того, про що звітувати, а що пропускати, зменшують хибнопозитивні спрацювання в самому джерелі, тож справжні небезпеки знову помітні." },
          why: { en: "The vague instruction is the cause of the noise, and categorical criteria shrink the queue toward capacity without stopping reports.", uk: "Шум спричиняє розмита інструкція, а категоріальні критерії зменшують чергу до посильного обсягу, не зупиняючи звітування." }
        },
        {
          key: false, code: "CV", near: true,
          text: { en: "Flawed: stop the agent from filing safety reports until the instruction is rewritten and tested, so the safety team can clear its backlog.", uk: "Хибна: заборонити агентові подавати звіти про безпеку, доки інструкцію не переписано й не протестовано, щоб команда безпеки розібрала накопичене." },
          why: { en: "Pausing a noisy category can restore trust, but safety reporting is a legal duty that cannot pause, so hazards would go unreported.", uk: "Пауза для шумної категорії може повернути довіру, але звітування про безпеку — юридичний обов'язок без пауз, тож небезпеки лишилися б без звітів." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Flawed: keep the instruction, have the agent attach a confidence score to each report, and send the team only those scored above 0.8.", uk: "Хибна: залишити інструкцію, просити агента додавати до кожного звіту оцінку впевненості й передавати команді лише звіти з оцінкою понад 0,8." },
          why: { en: "Self-reported confidence does not define what a hazard is, and a filter on it could drop the very fuel-leak report that was missed.", uk: "Самооцінка впевненості не визначає, що таке небезпека, а фільтр за нею може відкинути саме той звіт про витік пального, який пропустили." }
        },
        {
          key: false, code: "O", near: false,
          text: { en: "Flawed: route every report through a second model instance that rereads the chat and confirms the hazard before the report is filed.", uk: "Хибна: пропускати кожен звіт через другий екземпляр моделі, який перечитує чат і підтверджує небезпеку, перш ніж звіт буде подано." },
          why: { en: "A second instance with the same vague instruction adds cost without defining a hazard, so the noise largely remains.", uk: "Другий екземпляр із тією самою розмитою інструкцією додає витрат, не визначаючи небезпеки, тож шум здебільшого лишається." }
        }
      ],
      explanation: {
        en: "Precision improves when the prompt names the categories to report and the ones to skip, not when it asks the model to judge \"anything that could be\" a concern. Hazard categories with an example each, such as fuel leaks, burns or load-bearing failures in climbing gear, plus an explicit skip list of cosmetic and comfort defects, shrink the queue so the team trusts it again. Pausing reports would also restore trust, but the stem rules that out.",
        uk: "Точність зростає, коли промпт називає категорії, про які треба звітувати, і ті, які слід пропускати, а не просить модель оцінювати «anything that could be» проблемою. Категорії небезпек із прикладом кожної, як-от витік пального, опіки чи руйнування несучих елементів альпіністського спорядження, плюс явний перелік косметичних дефектів і дефектів зручності, які пропускаються, зменшують чергу, і команда знову їй довіряє. Пауза у звітуванні теж повернула б довіру, але стовбур питання її виключає."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S1-32",
      domain: "D4",
      ts: "4.2",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Email replies must state the outcome, any amount, the timeline and the customer's next step. The system prompt describes these four elements in a detailed paragraph, yet QA finds 26% of replies missing at least one, and the structure varies from bullet lists to one long paragraph. Brand guidelines require a natural, personal tone, and a fixed reply template tried last quarter lowered satisfaction scores by 9 points. What is the most effective improvement?",
        uk: "Відповіді на листи мають називати результат, суму, якщо вона є, терміни й наступний крок клієнта. Системний промпт описує ці чотири елементи в детальному абзаці, проте QA виявляє, що у 26% відповідей бракує щонайменше одного, а структура коливається від маркованих списків до одного довгого абзацу. Бренд-гайд вимагає природного, особистого тону, а фіксований шаблон відповіді, випробуваний минулого кварталу, знизив оцінки задоволеності на 9 пунктів. Яке покращення найефективніше?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Add two or three complete example replies for different case types, each showing the four elements woven into a natural, personal message.", uk: "Додати дві-три повні приклади відповідей для різних типів випадків, кожен із яких показує чотири елементи, вплетені в природне, особисте повідомлення." },
          why: { en: "When detailed instructions still give inconsistent output, a few examples show the target shape and tone at once.", uk: "Коли детальні інструкції все одно дають непослідовний результат, кілька прикладів одразу показують цільову форму й тон." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Add a check that rejects any reply missing one of the four elements and asks the model to rewrite it before the email is sent.", uk: "Додати перевірку, яка відхиляє будь-яку відповідь без одного з чотирьох елементів і просить модель переписати її перед надсиланням листа." },
          why: { en: "A check catches gaps after the fact, at the cost of rewrites, and does nothing for the varying structure.", uk: "Перевірка ловить пропуски постфактум ціною переписувань і ніяк не впливає на мінливу структуру." }
        },
        {
          key: false, code: "CV", near: false,
          text: { en: "Return the four elements as JSON fields and render every reply with a fixed template, so that none of them can be left out.", uk: "Повертати чотири елементи як поля JSON і рендерити кожну відповідь фіксованим шаблоном, щоб жоден не можна було пропустити." },
          why: { en: "This guarantees the elements but brings back the template that cost 9 points of satisfaction.", uk: "Це гарантує елементи, але повертає шаблон, який коштував 9 пунктів задоволеності." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Rewrite the paragraph in capital letters and repeat the requirement for all four elements again at the end of the system prompt.", uk: "Переписати абзац великими літерами й повторити вимогу щодо всіх чотирьох елементів ще раз наприкінці системного промпту." },
          why: { en: "More emphasis on instructions that already fail to produce consistency is unlikely to change the output much.", uk: "Більший наголос на інструкціях, які вже не дають послідовності, навряд чи помітно змінить результат." }
        }
      ],
      explanation: {
        en: "Few-shot examples are the most effective way to get consistent output when detailed instructions alone still vary. Two or three complete replies, for example a refund, a delivery delay and a declined return, show how the outcome, amount, timeline and next step fit into a personal message, and the model generalizes that shape. A rejection check only catches misses afterwards, a fixed template already hurt satisfaction, and louder instructions repeat what failed.",
        uk: "Few-shot приклади — найефективніший спосіб отримати послідовний результат, коли самі лише детальні інструкції все одно дають розкид. Дві-три повні відповіді, наприклад про повернення коштів, затримку доставки і відмову в поверненні, показують, як результат, сума, терміни й наступний крок вписуються в особисте повідомлення, і модель узагальнює цю форму. Перевірка з відхиленням ловить пропуски лише постфактум, фіксований шаблон уже зашкодив задоволеності, а гучніші інструкції повторюють те, що не спрацювало."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S1-33",
      domain: "D4",
      ts: "4.3",
      cognitive: "recall",
      criterion: "most_effective",
      stem: {
        en: "The email loop asks Claude to end each reply with a JSON block holding reply_text, actions and escalate, which code parses before anything is sent. In 3.1% of emails the parse fails: a sentence follows the JSON, a quote inside reply_text is not escaped, or a closing brace is missing. Failed parses go to a manual queue that takes 4 hours on average to clear. What is the most effective way to get a record that always matches the schema?",
        uk: "Email-цикл просить Claude завершувати кожну відповідь JSON-блоком із reply_text, actions та escalate, який код розбирає, перш ніж щось надіслати. У 3,1% листів розбір не вдається: після JSON іде речення, лапки всередині reply_text не екрановано або бракує закривальної дужки. Невдалі розбори йдуть у ручну чергу, яку в середньому розбирають 4 години. Який спосіб найефективніший, щоб отримувати запис, який завжди відповідає схемі?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Define a submit_resolution tool whose input schema is the record, with strict: true, and read the record from the tool_use block's input.", uk: "Визначити інструмент submit_resolution, вхідна схема якого і є записом, зі strict: true, і читати запис із поля input блоку tool_use." },
          why: { en: "Tool use with a JSON schema returns structured input instead of free text, which removes the syntax errors behind every failed parse.", uk: "Tool use зі схемою JSON повертає структурований вхід замість вільного тексту, що прибирає синтаксичні помилки, через які падає кожен розбір." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Keep the JSON block, and on every parse failure send the error back and ask Claude to correct the JSON before the reply goes out.", uk: "Залишити JSON-блок, а при кожному невдалому розборі надсилати помилку назад і просити Claude виправити JSON, перш ніж відповідь піде." },
          why: { en: "Retrying with the error usually recovers, but it adds calls for a failure that schema-based tool use prevents in the first place.", uk: "Повтор із помилкою зазвичай рятує, але додає викликів через збій, якому tool use на основі схеми запобігає від самого початку." }
        },
        {
          key: false, code: "P", near: false,
          text: { en: "Add stricter formatting instructions and two valid JSON examples to the prompt, ending it with the line \"Output only valid JSON.\"", uk: "Додати до промпту суворіші інструкції форматування й два приклади коректного JSON, завершивши його рядком «Output only valid JSON.»" },
          why: { en: "Instructions and examples reduce syntax errors but cannot guarantee their absence, so the manual queue keeps filling.", uk: "Інструкції й приклади зменшують синтаксичні помилки, але не гарантують їх відсутності, тож ручна черга й далі наповнюється." }
        },
        {
          key: false, code: "WK", near: false,
          text: { en: "Write a lenient parser that strips trailing sentences and repairs missing braces and unescaped quotes before it parses the block.", uk: "Написати поблажливий парсер, який відкидає речення в кінці й лагодить відсутні дужки та неекрановані лапки, перш ніж розбирати блок." },
          why: { en: "Repair heuristics guess at the intended structure and can silently corrupt reply_text or the actions list.", uk: "Евристики виправлення вгадують задуману структуру й можуть непомітно зіпсувати reply_text чи список actions." }
        }
      ],
      explanation: {
        en: "Asking for JSON in text leaves syntax to chance. Defining a tool whose input_schema is the record makes Claude return it as structured tool input, and strict: true makes that input match the schema, eliminating the trailing text, escaping and brace errors. Schema compliance does not prove the content is right, so business checks still apply. Error-feedback retries recover after failing, stronger instructions only lower the rate, and a lenient parser guesses.",
        uk: "Прохання видати JSON у тексті лишає синтаксис на волю випадку. Інструмент, у якого input_schema і є записом, змушує Claude повертати його як структурований вхід інструмента, а strict: true робить цей вхід відповідним схемі, усуваючи текст після блоку, помилки екранування й дужок. Відповідність схемі не доводить правильності змісту, тож бізнесові перевірки й далі потрібні. Повтори з помилкою рятують уже після збою, суворіші інструкції лише знижують частку, а поблажливий парсер вгадує."
      },
      drift: {
        en: "The API now also offers JSON outputs (output_config.format with a json_schema) for a fixed response shape. Forcing the tool with tool_choice \"any\" or a named tool returns a 400 error on the newest models (Opus 5.5, Sonnet 5.5, Fable 5.1 and 5.2); there, keep tool_choice \"auto\" and ask for the tool in the prompt, or use JSON outputs.",
        uk: "API тепер також пропонує JSON outputs (output_config.format із json_schema) для фіксованої форми відповіді. Примусовий вибір інструмента через tool_choice \"any\" чи названий інструмент повертає помилку 400 на найновіших моделях (Opus 5.5, Sonnet 5.5, Fable 5.1 і 5.2); там залишайте tool_choice \"auto\" і просіть викликати інструмент у промпті або використовуйте JSON outputs."
      },
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"]
    },
    {
      id: "S1-34",
      domain: "D4",
      ts: "4.4",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "A second Claude pass checks each agent reply before sending and flags policy problems, such as promising a refund date or quoting an outdated return window. Supervisors dismiss 41% of the flags, but each flag stores only a free-text note, so nobody can tell which checks produce the dismissed ones. Last month the team rewrote the whole checker prompt twice, and the dismissal rate barely moved. What is the most maintainable way to improve the checker over time?",
        uk: "Другий прохід Claude перевіряє кожну відповідь агента перед надсиланням і позначає проблеми з політикою, як-от обіцянку дати повернення коштів чи застаріле вікно повернення. Супервізори відхиляють 41% позначок, але кожна позначка зберігає лише довільну текстову нотатку, тож ніхто не може сказати, які перевірки дають відхилені. Минулого місяця команда двічі переписала весь промпт перевірки, і частка відхилень майже не змінилася. Який спосіб покращувати перевірку з часом найпростіший у підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Add a detected_pattern field naming the check behind each flag, then compare dismissal rates per pattern and fix the worst checks first.", uk: "Додати поле detected_pattern, що називає перевірку, яка дала кожну позначку, потім порівнювати частки відхилень за патернами й спершу виправляти найгірші перевірки." },
          why: { en: "Structured pattern data shows which checks cause dismissals, so each fix targets a known cause instead of the whole prompt.", uk: "Структуровані дані про патерни показують, які перевірки спричиняють відхилення, тож кожне виправлення б'є в відому причину, а не в увесь промпт." }
        },
        {
          key: false, code: "AG", near: true,
          text: { en: "Track the overall dismissal rate every week and rewrite the checker prompt whenever that rate rises above 30% again.", uk: "Щотижня відстежувати загальну частку відхилень і переписувати промпт перевірки щоразу, коли вона знову перевищує 30%." },
          why: { en: "Monitoring the rate is useful, but one aggregate number hides which checks fail, which is why two full rewrites did not help.", uk: "Стежити за часткою корисно, але одне загальне число приховує, які перевірки хибні, тому два повні переписування й не допомогли." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Have the checker output a confidence score with every flag, and drop all flags scored below 0.7 to cut the dismissals.", uk: "Нехай перевірка виводить оцінку впевненості з кожною позначкою, а всі позначки з оцінкою нижче 0,7 відкидаються, щоб зменшити відхилення." },
          why: { en: "Self-reported confidence is poorly calibrated, and filtering on it hides problems without showing which checks are wrong.", uk: "Самооцінка впевненості погано відкалібрована, а фільтр за нею приховує проблеми, не показуючи, які перевірки хибні." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Ask supervisors to write a longer note for every dismissed flag, explaining in their own words why the flag was wrong.", uk: "Попросити супервізорів писати довшу нотатку до кожної відхиленої позначки й пояснювати своїми словами, чому вона хибна." },
          why: { en: "More free text adds supervisor work and is still hard to analyze across thousands of flags.", uk: "Більше довільного тексту додає роботи супервізорам і так само важко аналізується на тисячах позначок." }
        }
      ],
      explanation: {
        en: "A feedback loop needs data that can be grouped. Recording a detected_pattern with each flag, naming the rule or construct that triggered it, lets the team compute dismissal rates per pattern, see that, for example, the return-window check causes most dismissals, and fix that check alone. Whole-prompt rewrites guided by one aggregate rate are guesses, confidence filtering hides problems, and longer free-text notes do not scale.",
        uk: "Петля зворотного зв'язку потребує даних, які можна групувати. Запис detected_pattern з кожною позначкою, що називає правило чи конструкцію, яка її спричинила, дає команді рахувати частки відхилень за патернами, побачити, що, скажімо, перевірка вікна повернення дає більшість відхилень, і виправити саме її. Переписування всього промпту за одним загальним показником — це здогадки, фільтр за впевненістю приховує проблеми, а довші текстові нотатки не масштабуються."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"]
    },
    {
      id: "S1-35",
      domain: "D4",
      ts: "4.6",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Before any refund above $200, the agent records its decision and is then asked, in the same session, \"Review your decision for policy errors.\" The self-review changes 3% of decisions, yet a later QA audit finds policy errors in 11% of those refunds, mostly a missed restocking fee or a return window counted from the order date instead of the delivery date. A teammate proposes enabling extended thinking for the self-review step. What is the best assessment?",
        uk: "Перед будь-яким поверненням коштів понад $200 агент фіксує своє рішення, а потім у тій самій сесії отримує запит «Review your decision for policy errors.» Самоперевірка змінює 3% рішень, проте пізніший аудит QA знаходить помилки політики в 11% цих повернень, переважно пропущену плату за повторне складування або вікно повернення, відраховане від дати замовлення замість дати доставки. Колега пропонує ввімкнути extended thinking для кроку самоперевірки. Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Flawed: the reviewer still shares the generator's reasoning; send the case facts and decision to an independent instance with no prior context.", uk: "Хибна: рецензент і далі поділяє міркування того, хто ухвалив рішення; передайте факти випадку й рішення незалежному екземпляру без попереднього контексту." },
          why: { en: "A reviewer without the original reasoning is far more likely to question the decision than the session that made it.", uk: "Рецензент без початкових міркувань значно імовірніше поставить рішення під сумнів, ніж сесія, яка його ухвалила." }
        },
        {
          key: false, code: "SY", near: true,
          text: { en: "Flawed: the review prompt is too vague; name the restocking-fee and delivery-date rules in it and keep the review in the same session.", uk: "Хибна: промпт перевірки надто розмитий; назвіть у ньому правила плати за повторне складування й дати доставки і залиште перевірку в тій самій сесії." },
          why: { en: "Naming known error types helps, but a same-session reviewer stays anchored on its own reasoning and misses new error types.", uk: "Назвати відомі типи помилок корисно, але рецензент у тій самій сесії лишається прив'язаним до власних міркувань і пропускає нові типи помилок." }
        },
        {
          key: false, code: "SU", near: false,
          text: { en: "Sound: extended thinking gives the review step more room to reason, so it will catch the fee and date errors the quick check misses.", uk: "Слушна: extended thinking дає крокові перевірки більше простору для міркувань, тож він упіймає помилки з платою й датами, які пропускає швидка перевірка." },
          why: { en: "More reasoning inside the same context still starts from the decision it is meant to challenge.", uk: "Більше міркувань у тому самому контексті однаково виходять із рішення, яке мали б оскаржити." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Flawed: self-review cannot work, so send every refund above $200 to the human team for approval before it is issued.", uk: "Хибна: самоперевірка не може працювати, тож кожне повернення понад $200 слід надсилати команді людей на схвалення, перш ніж його видати." },
          why: { en: "Human approval would catch errors, but it moves a large share of routine refunds to people when an automated independent review fits.", uk: "Схвалення людьми ловило б помилки, але перекладає на людей велику частку рутинних повернень, коли досить автоматичної незалежної перевірки." }
        }
      ],
      explanation: {
        en: "A model reviewing its own work in the same session keeps the reasoning that produced the decision, so it rarely questions it; extended thinking adds more reasoning in that same context. A second, independent Claude instance that receives only the case facts, the policy and the proposed refund, without the generator's reasoning, is more effective at catching subtle errors. Listing known errors helps but keeps the anchoring, and routing every refund to people gives up automation.",
        uk: "Модель, яка перевіряє власну роботу в тій самій сесії, зберігає міркування, що привели до рішення, тож рідко ставить його під сумнів; extended thinking додає ще більше міркувань у тому самому контексті. Другий, незалежний екземпляр Claude, який отримує лише факти випадку, політику й запропоноване повернення, без міркувань генератора, ефективніше ловить тонкі помилки. Перелік відомих помилок допомагає, але прив'язка лишається, а передача кожного повернення людям означає відмову від автоматизації."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S1-36",
      domain: "D5",
      ts: "5.2",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "About 4% of chats open with a direct request such as \"I want to talk to a person.\" The agent currently calls get_customer and lookup_order, proposes a fix, and escalates only after the customer asks two or three more times; these chats average 2.1 out of 5 in satisfaction. Company policy says such a request must be honored at once, and the queue accepts handoffs with fields marked \"not collected\". Given these constraints, which approach should you take?",
        uk: "Близько 4% чатів починаються з прямого прохання на кшталт «I want to talk to a person.» Зараз агент викликає get_customer і lookup_order, пропонує рішення й ескалює лише після того, як клієнт попросить ще двічі-тричі; ці чати в середньому отримують 2,1 з 5 за задоволеністю. Політика компанії каже, що таке прохання слід виконувати негайно, а черга приймає передачі з полями, позначеними «not collected». З огляду на ці обмеження, який підхід слід обрати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Escalate at once when a customer asks for a person, passing what they already said and marking fields not collected.", uk: "Ескалювати негайно, коли клієнт просить людину, передаючи те, що він уже сказав, і позначаючи поля, яких агент не зібрав." },
          why: { en: "An explicit request for a human is an immediate trigger, and the queue already accepts a handoff with gaps.", uk: "Пряме прохання про людину — підстава для негайної ескалації, а черга вже приймає передачу з прогалинами." }
        },
        {
          key: false, code: "WM", near: true,
          text: { en: "Acknowledge the customer's frustration, offer to solve the issue right away yourself, and escalate only if the customer then repeats the request.", uk: "Визнати роздратування клієнта, запропонувати одразу розв'язати проблему й ескалювати, лише якщо клієнт повторить прохання." },
          why: { en: "That pattern suits a frustrated customer with a solvable issue, not an explicit request for a person, which policy says to honor at once.", uk: "Цей патерн підходить роздратованому клієнтові з розв'язною проблемою, а не прямому проханню про людину, яке політика велить виконувати негайно." }
        },
        {
          key: false, code: "CV", near: false,
          text: { en: "Run get_customer and lookup_order first so the handoff is complete, and escalate within a minute without proposing any fix.", uk: "Спершу виконати get_customer і lookup_order, щоб передача була повною, і ескалювати протягом хвилини, не пропонуючи жодного рішення." },
          why: { en: "A fuller handoff is nice, but investigating first delays the request the policy says to honor at once, and the queue does not need it.", uk: "Повніша передача — це добре, але попереднє дослідження затримує прохання, яке політика велить виконати негайно, а черзі воно не потрібне." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Escalate requests for a person only when a sentiment score shows strong anger, and keep resolving the calmer requests yourself.", uk: "Ескалювати прохання про людину, лише коли оцінка настрою показує сильний гнів, а спокійніші прохання й далі розв'язувати самому." },
          why: { en: "Tone does not change what the customer asked for, and sentiment is an unreliable trigger for escalation.", uk: "Тон не змінює того, про що просить клієнт, а настрій — ненадійна підстава для ескалації." }
        }
      ],
      explanation: {
        en: "When a customer explicitly asks for a human, the agent should escalate immediately rather than investigate or try to resolve first. Here the policy requires it and the queue accepts partial handoffs, so the agent passes on what the customer has said and marks the rest as not collected. Offering to resolve and escalating on a repeated request is the right pattern for frustration about a solvable issue, not for a direct request, and sentiment does not change the request.",
        uk: "Коли клієнт прямо просить людину, агент має ескалювати негайно, а не спершу досліджувати чи пробувати розв'язати проблему. Тут цього вимагає політика, а черга приймає неповні передачі, тож агент передає те, що сказав клієнт, і позначає решту як незібране. Запропонувати розв'язання й ескалювати після повторного прохання — правильний патерн для роздратування через розв'язну проблему, а не для прямого прохання, а настрій прохання не змінює."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S1-37",
      domain: "D5",
      ts: "5.2",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "The system prompt says \"Escalate when the customer is upset or the case is complex.\" An audit of 600 escalations found that 31% were routine delivery questions from angry customers that the agent could have resolved. Meanwhile, 27 chats in which the policy was silent, such as moving a lifetime warranty to a second-hand buyer, were closed by the agent with terms it made up. What should you do first?",
        uk: "Системний промпт каже: «Escalate when the customer is upset or the case is complex.» Аудит 600 ескалацій показав, що 31% були рутинними питаннями про доставку від розгніваних клієнтів, які агент міг вирішити сам. Тим часом 27 чатів, щодо яких політика мовчала, як-от перенесення довічної гарантії на покупця вживаного товару, агент закрив на умовах, які сам вигадав. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Replace the instruction with explicit triggers, such as a request for a person, a policy gap or no progress, with examples of resolving instead.", uk: "Замінити інструкцію явними підставами, як-от прохання про людину, прогалина в політиці чи відсутність поступу, з прикладами, коли натомість вирішувати самому." },
          why: { en: "Both failures come from the vague trigger, and defined criteria with examples fix the angry routine cases and the policy gaps together.", uk: "Обидва збої походять від розмитої підстави, а визначені критерії з прикладами виправляють і розгнівані рутинні випадки, і прогалини в політиці разом." }
        },
        {
          key: false, code: "O", near: true,
          text: { en: "Add a sentiment classifier that holds back escalation for angry customers with simple delivery issues, and leave the current escalation instruction exactly as it is.", uk: "Додати класифікатор настрою, який стримує ескалацію для розгніваних клієнтів із простими проблемами, а поточну інструкцію залишити як є." },
          why: { en: "It may trim the angry routine escalations, but it adds machinery and leaves the made-up terms in policy gaps untouched.", uk: "Це може скоротити розгнівані рутинні ескалації, але додає механізм і не зачіпає вигаданих умов у прогалинах політики." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Have the agent rate each case's complexity from 1 to 10 and escalate every case that it rates at 7 or higher.", uk: "Нехай агент оцінює складність кожного випадку від 1 до 10 й ескалює кожен, який оцінить на 7 чи вище." },
          why: { en: "Self-rated complexity is a poor proxy: the warranty cases looked simple to the agent, which is why it invented terms.", uk: "Самооцінка складності — поганий замінник: випадки з гарантією здавалися агентові простими, тому він і вигадував умови." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Escalate every warranty or policy question to the human team, whether or not the written policy already covers it.", uk: "Ескалювати команді людей кожне питання про гарантію чи політику, незалежно від того, чи письмова політика його вже охоплює." },
          why: { en: "Most of these questions are covered by policy, so this sends solvable work to people and leaves the angry routine cases as they are.", uk: "Більшість цих питань політика охоплює, тож це передає людям роботу, яку можна вирішити, і лишає розгнівані рутинні випадки як є." }
        }
      ],
      explanation: {
        en: "\"Upset or complex\" is a proxy for escalation, not a criterion. Good triggers are a customer's explicit request for a person, a policy exception or gap, and the inability to make progress, and a few examples showing when to escalate and when to resolve teach the boundary. That single change stops escalating angry routine questions and sends policy gaps such as warranty transfers to people instead of letting the agent invent terms.",
        uk: "«Upset or complex» — це замінник підстави для ескалації, а не критерій. Добрі підстави — пряме прохання клієнта про людину, виняток або прогалина в політиці й неможливість просунутися, а кілька прикладів, коли ескалювати, а коли вирішувати, показують межу. Ця одна зміна припиняє ескалацію розгніваних рутинних питань і спрямовує прогалини в політиці, як-от перенесення гарантії, до людей, замість того щоб агент вигадував умови."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S1-38",
      domain: "D5",
      ts: "5.3",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "In the coordinator design, the returns server timed out for 40 minutes during an outage. The returns subagent reported only \"returns data unavailable\", and the coordinator then ended each affected chat with a generic apology, even when the customer's other issue, a billing question, had already been answered by the billing subagent. 212 chats ended this way, and 70% of those customers contacted support again the same day. What is the best recovery strategy?",
        uk: "У схемі з координатором сервер повернень під час збою 40 хвилин не відповідав у межах часу очікування. Субагент повернень повідомив лише «returns data unavailable», і координатор завершував кожен такий чат загальним вибаченням, навіть коли інше питання клієнта, щодо оплати, субагент оплат уже розв'язав. Так завершилися 212 чатів, і 70% цих клієнтів того ж дня звернулися знову. Яка стратегія відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Have the subagent report the failure type, what it tried and any partial data, and have the coordinator send the billing answer with the return marked pending.", uk: "Нехай субагент повідомляє тип збою, що він пробував і часткові дані, а координатор надсилає відповідь щодо оплати, позначивши повернення як таке, що очікує." },
          why: { en: "Structured error context lets the coordinator keep the completed work and say exactly which part is delayed and why.", uk: "Структурований контекст помилки дає координаторові зберегти виконану роботу й точно сказати, яка частина затримується і чому." }
        },
        {
          key: false, code: "H", near: true,
          text: { en: "Have the coordinator escalate every chat with a failed subagent to a human, including the billing answer in the handoff.", uk: "Нехай координатор ескалює людині кожен чат зі збоєм субагента, додаючи відповідь щодо оплати до передачі." },
          why: { en: "Nothing is lost, but a 40-minute outage would send hundreds of routine chats to people when the agent could answer and mark the rest pending.", uk: "Нічого не губиться, але 40-хвилинний збій відправив би людям сотні рутинних чатів, тоді як агент міг відповісти й позначити решту як таку, що очікує." }
        },
        {
          key: false, code: "SC", near: false,
          text: { en: "Have the returns subagent return an empty list of returns on a timeout, so that the coordinator can carry on as normal.", uk: "Нехай субагент повернень на тайм-ауті повертає порожній список повернень, щоб координатор міг працювати як зазвичай." },
          why: { en: "An empty list reads as \"no return exists\", so the failure is hidden and customers get a wrong answer.", uk: "Порожній список читається як «повернення немає», тож збій приховано, і клієнти отримують хибну відповідь." }
        },
        {
          key: false, code: "SY", near: false,
          text: { en: "Raise the returns server's timeout, and keep the coordinator's current behavior of ending the chat when any subagent fails.", uk: "Збільшити час очікування сервера повернень і зберегти поточну поведінку координатора, який завершує чат при збої будь-якого субагента." },
          why: { en: "A longer timeout does not help during a 40-minute outage, and ending the whole chat on one failure stays in place.", uk: "Довший час очікування не допоможе під час 40-хвилинного збою, а завершення всього чату через один збій лишається." }
        }
      ],
      explanation: {
        en: "Generic statuses hide what the coordinator needs, and both ending the whole workflow on one failure and disguising a failure as an empty result are anti-patterns. A subagent should return the failure type, what it attempted, any partial results and possible alternatives, so the coordinator can decide: here, deliver the completed billing answer and tell the customer the return status is delayed by an outage. Escalating every affected chat would protect the work but overload the human team.",
        uk: "Загальні статуси приховують те, що потрібно координаторові, а і завершення всього процесу через один збій, і маскування збою під порожній результат — антипатерни. Субагент має повертати тип збою, що він спробував, часткові результати й можливі альтернативи, щоб координатор вирішив: тут — надіслати готову відповідь щодо оплати й сказати клієнтові, що статус повернення затримується через збій. Ескалація кожного зачепленого чату зберегла б роботу, але перевантажила б команду людей."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents", "https://www.anthropic.com/engineering/multi-agent-research-system"]
    },
    {
      id: "S1-39",
      domain: "D5",
      ts: "5.5",
      cognitive: "diagnosis",
      criterion: "under_constraint",
      stem: {
        en: "Each refund decision carries the agent's confidence from 0 to 1, and decisions below 0.7 go to a QA reviewer before money moves; the 0.7 cutoff was chosen without data. A labeled set of 1,200 past decisions now shows a 12% error rate among partial-shipment refunds scored 0.9 or higher, against 1% for damaged-item refunds. Reviewers can check about 150 decisions a day. Given this capacity, which approach should you take?",
        uk: "Кожне рішення про повернення коштів має впевненість агента від 0 до 1, і рішення нижче 0,7 перед рухом коштів ідуть до рецензента QA; поріг 0,7 обрано без даних. Розмічений набір із 1 200 минулих рішень тепер показує 12% помилок серед повернень за частково відправлені замовлення з оцінкою 0,9 і вище проти 1% для повернень за пошкоджені товари. Рецензенти можуть перевірити близько 150 рішень на день. З огляду на цю спроможність, який підхід слід обрати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "Calibrate thresholds per case type on the labeled set, so routed volume fits 150 a day and partial shipments are reviewed even at high scores.", uk: "Відкалібрувати пороги для кожного типу випадків на розміченому наборі, щоб спрямований обсяг вміщався в 150 на день, а часткові відправлення перевірялися навіть за високих оцінок." },
          why: { en: "Calibrated thresholds put the limited review effort where errors actually occur instead of where raw scores happen to be low.", uk: "Відкалібровані пороги спрямовують обмежені зусилля рецензентів туди, де помилки справді трапляються, а не туди, де сирі оцінки випадково низькі." }
        },
        {
          key: false, code: "AG", near: true,
          text: { en: "Keep one global threshold for all case types but raise it from 0.7 to 0.9, so that more risky decisions reach a reviewer.", uk: "Залишити один загальний поріг для всіх типів випадків, але підняти його з 0,7 до 0,9, щоб більше ризикованих рішень потрапляло до рецензента." },
          why: { en: "A higher cutoff catches more, but partial shipments still fail above 0.9 and one threshold floods reviewers with safe damaged-item cases.", uk: "Вищий поріг ловить більше, але часткові відправлення й далі помиляються понад 0,9, а один поріг засипає рецензентів безпечними випадками з пошкодженими товарами." }
        },
        {
          key: false, code: "UC", near: false,
          text: { en: "Drop the confidence scores and route decisions by the customer's sentiment, since angry customers are the ones most likely to dispute.", uk: "Відмовитися від оцінок впевненості й спрямовувати рішення за настроєм клієнта, бо саме розгнівані клієнти найчастіше оскаржують." },
          why: { en: "Sentiment says nothing about whether the refund decision is correct, which is what review is meant to catch.", uk: "Настрій нічого не каже про правильність рішення щодо повернення, а саме це перевірка має ловити." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "Have reviewers check every refund decision until the agent's error rate falls below 1% in all case types.", uk: "Нехай рецензенти перевіряють кожне рішення про повернення, доки частка помилок агента не впаде нижче 1% в усіх типах випадків." },
          why: { en: "Checking everything far exceeds 150 decisions a day, so the queue would back up and delay refunds.", uk: "Перевірка всього значно перевищує 150 рішень на день, тож черга накопичуватиметься й затримуватиме повернення." }
        }
      ],
      explanation: {
        en: "Model confidence is useful for routing only after it is calibrated against labeled outcomes, and accuracy must be checked by segment. The labeled set shows high scores mean different things for different case types, so thresholds set per type send partial shipments to review even at 0.9 while letting reliable damaged-item refunds through, keeping volume within capacity. A single higher cutoff ignores the segment gap, sentiment is not accuracy, and reviewing everything exceeds capacity.",
        uk: "Впевненість моделі корисна для маршрутизації лише після калібрування за розміченими результатами, а точність треба перевіряти за сегментами. Розмічений набір показує, що високі оцінки означають різне для різних типів випадків, тож пороги для кожного типу надсилають часткові відправлення на перевірку навіть за 0,9 і пропускають надійні повернення за пошкоджені товари, тримаючи обсяг у межах спроможності. Один вищий поріг ігнорує різницю між сегментами, настрій — не точність, а перевірка всього перевищує спроможність."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S1-40",
      domain: "D5",
      ts: "5.6",
      cognitive: "diagnosis",
      criterion: "where_to_configure",
      stem: {
        en: "The billing server reads from a nightly snapshot, while the returns server is live. In 9% of escalations the agent reports a conflict such as \"billing shows no refund, returns shows refund approved\", although the approval came after the last snapshot. Neither tool result says when its data was captured, and the human team closes these tickets in under a minute by comparing times in its own systems. Where should the fix be made?",
        uk: "Сервер оплат читає дані з нічного знімка, а сервер повернень працює наживо. У 9% ескалацій агент повідомляє про конфлікт на кшталт «billing shows no refund, returns shows refund approved», хоча схвалення відбулося після останнього знімка. Жоден результат інструмента не каже, коли зафіксовано його дані, а команда людей закриває такі тікети менш ніж за хвилину, порівнюючи час у власних системах. Де слід зробити виправлення?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: { en: "In the tool results, by returning an as-of timestamp with each record and keeping it beside every value the agent reasons about.", uk: "У результатах інструментів: повертати мітку часу «станом на» з кожним записом і тримати її поруч із кожним значенням, над яким міркує агент." },
          why: { en: "With capture times attached, the agent can tell an older snapshot from newer data instead of reading the difference as a conflict.", uk: "Маючи час фіксації, агент відрізняє старіший знімок від новіших даних, а не сприймає різницю як конфлікт." }
        },
        {
          key: false, code: "P", near: true,
          text: { en: "In the system prompt, by telling the agent that billing data can lag returns data by up to a day and to trust the returns server.", uk: "У системному промпті: сказати агентові, що дані оплат можуть відставати від даних повернень до доби, і довіряти серверу повернень." },
          why: { en: "It fixes this pair today, but it hard-codes an assumption that breaks whenever a snapshot is late or the schedule changes.", uk: "Це виправляє цю пару сьогодні, але жорстко закладає припущення, яке ламається щоразу, коли знімок запізнюється чи змінюється розклад." }
        },
        {
          key: false, code: "SC", near: false,
          text: { en: "In the agent's reasoning, by dropping the billing value whenever the two sources disagree, so that no conflict is ever reported.", uk: "У міркуваннях агента: відкидати значення оплат щоразу, коли два джерела не збігаються, щоб жоден конфлікт ніколи не повідомлявся." },
          why: { en: "Silently picking one source hides genuine conflicts, such as a refund that billing really did reject.", uk: "Мовчазний вибір одного джерела приховує справжні конфлікти, як-от повернення, яке оплати справді відхилили." }
        },
        {
          key: false, code: "H", near: false,
          text: { en: "In the escalation rules, by sending every disagreement between billing and returns straight to the human team without comment.", uk: "У правилах ескалації: надсилати кожну розбіжність між оплатами й поверненнями прямо команді людей без коментарів." },
          why: { en: "These cases are timing differences the agent could resolve, so routing them all to people keeps the needless escalations.", uk: "Ці випадки — різниця в часі, яку агент міг би розв'язати, тож передача їх усіх людям зберігає зайві ескалації." }
        }
      ],
      explanation: {
        en: "Data captured at different times can look contradictory when it is not. Requiring each source to return when its data was captured, and keeping that date with every value the agent uses, lets it read a snapshot from last night as older than a live approval and explain the timing instead of escalating. Real conflicts still surface, annotated with their sources. A prompt rule hard-codes today's schedule, silently picking one source hides genuine disagreements, and blanket escalation keeps the waste.",
        uk: "Дані, зафіксовані в різний час, можуть виглядати суперечливими, коли такими не є. Вимога, щоб кожне джерело повертало час фіксації своїх даних, і збереження цієї дати з кожним значенням, яке використовує агент, дають йому прочитати вчорашній знімок як старіший за живе схвалення і пояснити різницю в часі замість ескалації. Справжні конфлікти й далі виявляються з позначеними джерелами. Правило в промпті закладає сьогоднішній розклад, мовчазний вибір одного джерела приховує справжні розбіжності, а ескалація всього зберігає марні витрати."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://modelcontextprotocol.io/specification/latest/server/tools"]
    }
  ]
});
