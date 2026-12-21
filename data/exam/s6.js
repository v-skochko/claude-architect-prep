(window.EXAM_BANK = window.EXAM_BANK || []).push({
  scenario: {
    id: "S6",
    title: { en: "Structured Data Extraction", uk: "Структуроване вилучення даних" },
    text: {
      en: "You are building a document extraction service for a procurement platform. Every night it processes about 6,000 supplier documents (invoices, credit notes, purchase orders and framework contracts) from 1,200 suppliers in 14 countries. Documents arrive as digital PDFs converted to text or as already-OCR'd text, so the pipeline works on text only. Claude returns fields by calling extraction tools whose JSON schemas mirror the target records. A validator then applies JSON Schema checks and business rules, such as totals and purchase order matching, before records are posted to the ERP system that pays suppliers. During the day, the supplier portal calls the service synchronously when a supplier uploads a single invoice and waits for a pre-check result. A contract-review agent built with the Claude Agent SDK enriches records through MCP tools connected to three legacy systems. Six reviewers handle the records that need a human. The target is 98% field-level accuracy, and no invented value may reach the ERP.",
      uk: "Ви будуєте сервіс вилучення даних із документів для закупівельної платформи. Щоночі він обробляє близько 6 000 документів постачальників (рахунки, кредит-ноти, замовлення на закупівлю та рамкові договори) від 1 200 постачальників із 14 країн. Документи надходять як цифрові PDF, перетворені на текст, або як текст, уже розпізнаний OCR, тож конвеєр працює лише з текстом. Claude повертає поля, викликаючи інструменти вилучення, чиї JSON-схеми повторюють цільові записи. Далі валідатор застосовує перевірки JSON Schema і бізнес-правила, як-от звірку сум і відповідність замовленням, перш ніж записи проводяться в ERP-систему, яка платить постачальникам. Удень портал постачальників викликає сервіс синхронно, коли постачальник завантажує окремий рахунок, і чекає на результат попередньої перевірки. Агент перевірки договорів, побудований на Claude Agent SDK, збагачує записи через MCP-інструменти, під'єднані до трьох застарілих систем. Шість рецензентів опрацьовують записи, яким потрібна людина. Ціль: 98% точності на рівні полів, і жодне вигадане значення не має потрапити в ERP."
    }
  },
  items: [
    {
      id: "S6-01",
      domain: "D4",
      ts: "4.3",
      cognitive: "diagnosis",
      criterion: "most_effective",
      stem: {
        en: "An audit of 600 posted credit notes finds that 9% carry a po_number that does not exist in the ERP. In every one of these cases the credit note text contains no purchase order reference at all, and the invented numbers follow each supplier's usual numbering pattern. The extraction tool schema lists po_number as a required string, and the system prompt already tells the model not to guess. What is the most effective change?",
        uk: "Аудит 600 проведених кредит-нот показує, що 9% з них мають po_number, якого немає в ERP. У кожному такому випадку текст кредит-ноти взагалі не містить посилання на замовлення, а вигадані номери відповідають звичному формату нумерації кожного постачальника. Схема інструмента вилучення задає po_number як обов'язковий рядок, а системний промпт уже забороняє моделі вгадувати. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Make po_number optional and nullable in the schema, with a field description saying null means the document has no purchase order reference.",
            uk: "Зробити po_number необов'язковим і nullable у схемі, з описом поля, де сказано, що null означає відсутність посилання на замовлення в документі."
          },
          why: {
            en: "A nullable, non-required field gives the model a valid way to report absent information, which removes the pressure to fabricate a value.",
            uk: "Необов'язкове nullable поле дає моделі коректний спосіб повідомити про відсутню інформацію, і це знімає тиск, що змушує вигадувати значення."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Keep po_number required and add a post-extraction check that sends any record whose po_number is not found in the ERP to the reviewers.",
            uk: "Залишити po_number обов'язковим і додати перевірку після вилучення, яка надсилає рецензентам кожен запис, чийого po_number немає в ERP."
          },
          why: {
            en: "The check catches many invented numbers after the fact, but the schema still forces a value, and a guess that happens to match a real purchase order reaches the ERP.",
            uk: "Перевірка ловить багато вигаданих номерів постфактум, але схема й далі вимагає значення, і здогадка, що випадково збіглася зі справжнім замовленням, потрапляє в ERP."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Add a capitalized warning to the system prompt that inventing purchase order numbers is strictly forbidden and that every value will be audited.",
            uk: "Додати до системного промпту попередження великими літерами, що вигадувати номери замовлень суворо заборонено і що кожне значення перевірятимуть."
          },
          why: {
            en: "The prompt already forbids guessing, and stronger wording cannot outweigh a schema that demands a value for every document.",
            uk: "Промпт уже забороняє вгадувати, і жорсткіше формулювання не переважить схему, яка вимагає значення для кожного документа."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Add a regular-expression pattern for po_number to the extraction tool schema so that numbers not present in the document fail validation and trigger a retry.",
            uk: "Додати до схеми інструмента вилучення регулярний вираз для po_number, щоб номери, яких немає в документі, не проходили валідацію і запускали повторну спробу."
          },
          why: {
            en: "A pattern checks the form of a value, not whether it appears in the source, and the invented numbers already match each supplier's format.",
            uk: "Шаблон перевіряє форму значення, а не його наявність у джерелі, а вигадані номери вже відповідають формату кожного постачальника."
          }
        }
      ],
      explanation: {
        en: "A required field tells the model it must output a value, so when the source has none it produces a plausible one; a prompt rule does not outweigh that contract. Making the field optional and nullable gives the model a legitimate answer for absent information and removes the cause of the fabrication. Schema enforcement guarantees structure, not that a value is present in or faithful to the source.",
        uk: "Обов'язкове поле каже моделі, що вона мусить повернути значення, тож коли в джерелі його немає, вона створює правдоподібне; правило в промпті не переважує цей контракт. Необов'язкове nullable поле дає моделі законну відповідь для відсутньої інформації і прибирає причину вигадування. Схема гарантує структуру, а не те, що значення є в джерелі чи точно йому відповідає."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules"]
    },
    {
      id: "S6-02",
      domain: "D4",
      ts: "4.3",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "The line_items[].charge_type field is an enum with six values: freight, insurance, customs_duty, handling, fuel_surcharge and discount. Reviewers find that 14% of lines on logistics invoices are forced into handling, including demurrage, port congestion fees and lines labelled only \"misc. services\". Suppliers introduce new charge names every month, and the downstream cost-allocation system needs a fixed category list. Which schema change is most maintainable?",
        uk: "Поле line_items[].charge_type є enum із шести значень: freight, insurance, customs_duty, handling, fuel_surcharge і discount. Рецензенти бачать, що 14% рядків у рахунках логістичних компаній примусово потрапляють у handling, зокрема демередж, збори за перевантаженість порту і рядки з підписом лише «misc. services». Постачальники щомісяця вводять нові назви зборів, а система розподілу витрат далі в ланцюжку потребує фіксованого списку категорій. Яка зміна схеми найпростіша в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add an \"other\" value with a charge_type_detail string for unlisted charges, and an \"unclear\" value for vague labels such as \"misc. services\".",
            uk: "Додати значення \"other\" з рядком charge_type_detail для зборів поза списком і значення \"unclear\" для розмитих підписів на кшталт «misc. services»."
          },
          why: {
            en: "The category list stays fixed for downstream systems, while new charges and ambiguous lines are captured explicitly instead of being forced into the nearest value.",
            uk: "Список категорій лишається фіксованим для наступних систем, а нові збори й неоднозначні рядки фіксуються явно, а не втискаються в найближче значення."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Replace the enum with a free-text charge_name string so that the model copies whatever label the supplier used on each invoice line.",
            uk: "Замінити enum на вільний рядок charge_name, щоб модель копіювала ту назву, яку постачальник використав у кожному рядку рахунку."
          },
          why: {
            en: "Free text captures every new label but breaks the stated need for a fixed category list in the cost-allocation system.",
            uk: "Вільний текст фіксує кожну нову назву, але порушує вказану вимогу фіксованого списку категорій у системі розподілу витрат."
          }
        },
        {
          key: false, code: "SY", near: false,
          text: {
            en: "Add each newly reported charge name to the enum in a monthly schema release and map every new value in the cost-allocation system.",
            uk: "Додавати кожну нову назву збору, про яку повідомили, до enum у щомісячному релізі схеми і зіставляти кожне нове значення в системі розподілу витрат."
          },
          why: {
            en: "It reacts only after lines have already been misclassified and turns every month's new charges into a schema and mapping release.",
            uk: "Це реагує лише після того, як рядки вже неправильно класифіковано, і перетворює нові збори кожного місяця на реліз схеми та зіставлень."
          }
        },
        {
          key: false, code: "UC", near: false,
          text: {
            en: "Have the model attach a self-rated confidence to each charge_type and send lines rated below 0.8 to the reviewers for manual categorization.",
            uk: "Попросити модель додавати до кожного charge_type власну оцінку впевненості і надсилати рядки з оцінкою нижче 0,8 рецензентам для ручної категоризації."
          },
          why: {
            en: "Uncalibrated self-rated confidence is an unreliable signal, and the model is already confident when it forces these lines into handling.",
            uk: "Невідкалібрована самооцінка впевненості є ненадійним сигналом, а модель уже впевнена, коли втискає ці рядки в handling."
          }
        }
      ],
      explanation: {
        en: "An enum that must cover an open-ended set needs an escape hatch. An \"other\" value with a detail string records unlisted charges without a schema change, and an \"unclear\" value marks ambiguous lines instead of letting the model pick the nearest category. The category list stays stable for downstream systems, and the detail strings show which new categories are worth adding later.",
        uk: "Enum, який має покривати відкритий набір значень, потребує запасного виходу. Значення \"other\" з рядком деталей фіксує збори поза списком без зміни схеми, а значення \"unclear\" позначає неоднозначні рядки замість того, щоб модель обирала найближчу категорію. Список категорій лишається стабільним для наступних систем, а рядки деталей показують, які нові категорії варто додати згодом."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S6-03",
      domain: "D4",
      ts: "4.3",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "Invoices from UK, German and US suppliers write dates and amounts differently. The extraction prompt says only \"Extract the invoice date and the total\", and the schema requires invoice_date as a YYYY-MM-DD string and total as a number. Every record passes schema validation, yet 7% of UK and German invoices have day and month swapped, and amounts such as \"1.250,00\" come back as 1.25. The ERP accepts only ISO dates and dot-decimal amounts, and its import adapter cannot be changed this quarter. Given this constraint, which approach is best?",
        uk: "Рахунки від постачальників із Великої Британії, Німеччини та США записують дати й суми по-різному. Промпт вилучення каже лише «Extract the invoice date and the total», а схема вимагає invoice_date як рядок YYYY-MM-DD і total як число. Кожен запис проходить валідацію схеми, проте у 7% британських і німецьких рахунків день і місяць переставлено, а суми на кшталт \"1.250,00\" повертаються як 1.25. ERP приймає лише дати ISO і суми з десятковою крапкою, а її адаптер імпорту не можна змінити в цьому кварталі. Який підхід найкращий з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add explicit normalization rules to the prompt: read dates and decimal separators by the supplier's country, then output ISO 8601 dates and dot-decimal amounts.",
            uk: "Додати до промпту явні правила нормалізації: читати дати й десяткові роздільники за країною постачальника, а потім повертати дати ISO 8601 і суми з десятковою крапкою."
          },
          why: {
            en: "The schema fixes the output format, but only explicit normalization rules tell the model how to read inconsistent source formats into it.",
            uk: "Схема фіксує формат результату, але лише явні правила нормалізації пояснюють моделі, як читати непослідовні формати джерела, щоб привести їх до нього."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Return the date and amount strings exactly as printed on the invoice and let the ERP import adapter parse them using each supplier's locale settings.",
            uk: "Повертати рядки дат і сум точно так, як вони надруковані в рахунку, і доручити адаптеру імпорту ERP розбирати їх за локаллю кожного постачальника."
          },
          why: {
            en: "Locale-aware parsing downstream would work, but the adapter accepts only normalized values and cannot change this quarter.",
            uk: "Розбір із урахуванням локалі далі в ланцюжку спрацював би, але адаптер приймає лише нормалізовані значення і не може змінитися в цьому кварталі."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Add a date format and a pattern to invoice_date in the schema so that swapped days and months fail validation and trigger a retry.",
            uk: "Додати до invoice_date у схемі формат дати і шаблон, щоб переставлені день і місяць не проходили валідацію і запускали повторну спробу."
          },
          why: {
            en: "A swapped date such as 2026-04-03 is still a valid date, so no schema check can detect the error.",
            uk: "Переставлена дата на кшталт 2026-04-03 усе одно є коректною датою, тож жодна перевірка схеми не виявить помилку."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Add a second Claude instance that re-extracts every date and amount independently and sends records where the two passes disagree to the reviewers.",
            uk: "Додати другий екземпляр Claude, який незалежно повторно вилучає кожну дату й суму, і надсилати рецензентам записи, де два проходи розходяться."
          },
          why: {
            en: "A second pass with the same missing guidance repeats the same misreadings and adds cost and reviewer load before the simple prompt fix is tried.",
            uk: "Другий прохід без тих самих настанов повторює ті самі помилки читання і додає витрат та навантаження на рецензентів ще до спроби простого виправлення промпту."
          }
        }
      ],
      explanation: {
        en: "A schema defines the target format but not how to interpret ambiguous source formats. Day-first dates and decimal commas are inconsistent source formatting, so the fix is normalization rules in the prompt alongside the schema. Because the swapped values are still syntactically valid, no schema check can catch them, and the adapter constraint rules out moving the parsing downstream.",
        uk: "Схема задає цільовий формат, але не пояснює, як тлумачити неоднозначні формати джерела. Дати з днем на першому місці й десяткові коми є непослідовним форматуванням джерела, тож виправлення полягає в правилах нормалізації в промпті поряд зі схемою. Оскільки переставлені значення синтаксично коректні, жодна перевірка схеми їх не впіймає, а обмеження адаптера виключає перенесення розбору далі в ланцюжок."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S6-04",
      domain: "D4",
      ts: "4.4",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "The extraction tool returns stated_total, copied from the document, and calculated_total, the sum of the extracted line items. The validator flags 3.4% of invoices where the two differ by more than 0.01. Sampling shows that the model usually placed a line's tax amount in the unit_price column or skipped a line that continued onto the next page. The current retry resends the original request unchanged, and 70% of retried records fail the same way. What is the best recovery strategy?",
        uk: "Інструмент вилучення повертає stated_total, скопійований із документа, і calculated_total, тобто суму вилучених позицій. Валідатор позначає 3,4% рахунків, де ці два значення різняться більш ніж на 0,01. Вибірка показує, що модель зазвичай ставила суму податку позиції в колонку unit_price або пропускала позицію, що переходила на наступну сторінку. Нинішня повторна спроба надсилає початковий запит без змін, і 70% повторно оброблених записів падають так само. Яка стратегія відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Send a follow-up request with the original document, the failed extraction and the specific error, such as calculated_total 1,180.00 versus stated_total 1,000.00.",
            uk: "Надіслати додатковий запит з оригінальним документом, невдалим результатом вилучення і конкретною помилкою, наприклад calculated_total 1,180.00 проти stated_total 1,000.00."
          },
          why: {
            en: "With the source, the failed output and the exact discrepancy, the model can re-read the document and fix the misplaced tax or the skipped line.",
            uk: "Маючи джерело, невдалий результат і точну розбіжність, модель може перечитати документ і виправити неправильно розміщений податок чи пропущену позицію."
          }
        },
        {
          key: false, code: "FB", near: true,
          text: {
            en: "Send the failed extraction and the specific mismatch back without the document and ask the model to correct the line items so the totals match.",
            uk: "Надіслати невдалий результат вилучення і конкретну розбіжність без документа та попросити модель виправити позиції так, щоб суми збіглися."
          },
          why: {
            en: "This is error feedback, but the errors are misreadings of the source; without the document the model can only adjust numbers until they add up.",
            uk: "Це зворотний зв'язок про помилку, але помилки походять із неправильного читання джерела; без документа модель може лише підганяти числа, доки вони не зійдуться."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Raise the retry limit from two to five attempts and route the retries to a larger model with a longer context window.",
            uk: "Збільшити ліміт повторних спроб із двох до п'яти і спрямовувати повторні спроби на більшу модель із довшим контекстним вікном."
          },
          why: {
            en: "Identical retries already fail 70% of the time; more attempts or a bigger model still do not tell the model what was wrong.",
            uk: "Однакові повторні спроби вже провалюються в 70% випадків; більше спроб чи більша модель так і не повідомляють моделі, що було не так."
          }
        },
        {
          key: false, code: "SC", near: false,
          text: {
            en: "Drop the line items that make the totals disagree and post the record with the stated total, logging a warning for the reviewers.",
            uk: "Відкинути позиції, через які суми не збігаються, і провести запис зі stated_total, записавши попередження для рецензентів."
          },
          why: {
            en: "Posting a record with silently dropped lines hides a known error and sends incorrect data to the ERP.",
            uk: "Проведення запису з мовчки відкинутими позиціями приховує відому помилку і надсилає в ERP неправильні дані."
          }
        }
      ],
      explanation: {
        en: "Retry works for structural and placement errors when the model learns what went wrong. The follow-up must include the source document, the rejected output and the exact check that failed, so the model can re-read the source and correct the values. The calculated_total field next to stated_total is a self-correction field: it turns a semantic error that schema validation cannot see into a detectable mismatch.",
        uk: "Повторна спроба допомагає зі структурними помилками й помилками розміщення, коли модель дізнається, що пішло не так. Додатковий запит має містити оригінальний документ, невдалий результат вилучення і конкретну помилку валідації, щоб модель могла перечитати джерело і виправити значення. Поле calculated_total поряд зі stated_total є полем самоперевірки: воно перетворює семантичну помилку, якої не бачить валідація схеми, на розбіжність, яку можна виявити."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/structured-outputs"]
    },
    {
      id: "S6-05",
      domain: "D4",
      ts: "4.4",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "After retry with error feedback was added, 2.1% of invoices still fail a business rule because payment_terms is null. In every sampled case the invoice says only \"terms as per framework agreement FA-2291\", and the framework agreements are stored in a contract repository that the extraction request never receives. A teammate proposes raising the retry limit for these records from two to six attempts, each with the validation error attached. What is the best assessment?",
        uk: "Після того як додали повторні спроби зі зворотним зв'язком про помилку, 2,1% рахунків досі не проходять бізнес-правило, бо payment_terms дорівнює null. У кожному випадку з вибірки рахунок містить лише фразу «terms as per framework agreement FA-2291», а рамкові договори зберігаються в репозиторії договорів, який запит на вилучення ніколи не отримує. Колега пропонує для цих записів підняти ліміт повторних спроб із двох до шести, щоразу з доданою помилкою валідації. Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Reject it: retries cannot add terms that are absent from the input; keep payment_terms null with the agreement ID and route the records for lookup.",
            uk: "Відхилити: повторні спроби не додадуть умов, яких немає у вхідних даних; залишити payment_terms null з ідентифікатором договору і спрямувати записи на пошук договору."
          },
          why: {
            en: "Retries fix format and structure errors, not missing information, and here the value exists only in an external document that is not provided.",
            uk: "Повторні спроби виправляють помилки формату й структури, а не відсутню інформацію, а тут значення є лише в зовнішньому документі, якого запит не отримує."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Accept it: each extra attempt carries the specific validation error, so the chance of a correct payment_terms value grows with every retry.",
            uk: "Прийняти: кожна додаткова спроба несе конкретну помилку валідації, тож шанс отримати правильне payment_terms зростає з кожною спробою."
          },
          why: {
            en: "Error feedback cannot produce information that is not in the source, so more attempts only add cost and invite a guess.",
            uk: "Зворотний зв'язок про помилку не може створити інформацію, якої немає в джерелі, тож більше спроб лише додають витрат і підштовхують до здогадки."
          }
        },
        {
          key: false, code: "FB", near: false,
          text: {
            en: "Accept it, and also let the model fill in the supplier's usual payment terms, such as net 30, whenever the invoice itself does not state them.",
            uk: "Прийняти і додатково дозволити моделі підставляти звичні умови оплати постачальника, наприклад net 30, щоразу, коли сам рахунок їх не вказує."
          },
          why: {
            en: "Filling in typical terms fabricates a value, which breaks the rule that no invented value may reach the ERP.",
            uk: "Підстановка типових умов означає вигадане значення, а це порушує правило, що жодне вигадане значення не має потрапити в ERP."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Reject it and instead add few-shot examples that show where payment terms usually appear on invoices with unusual or inconsistent layouts.",
            uk: "Відхилити і натомість додати few-shot приклади, які показують, де зазвичай стоять умови оплати в рахунках із незвичною або непослідовною версткою."
          },
          why: {
            en: "Few-shot examples help with varied layouts, but the stem shows the terms are not in the document at all, so there is nothing to find.",
            uk: "Few-shot приклади допомагають із різною версткою, але умова показує, що умов оплати в документі взагалі немає, тож шукати нічого."
          }
        }
      ],
      explanation: {
        en: "Retry with error feedback succeeds when the information is in the document and the model mis-formatted or misplaced it. Here the terms exist only in an external agreement that the request never receives, so every retry either fails again or invites a fabricated value. The right response is to stop retrying, keep the field null with the reference to the agreement, and route the record to a step that can supply that document.",
        uk: "Повторна спроба зі зворотним зв'язком про помилку вдається, коли інформація є в документі, а модель неправильно її відформатувала чи розмістила. Тут умови оплати є лише в зовнішньому договорі, якого запит ніколи не отримує, тож кожна повторна спроба або знову провалюється, або підштовхує до вигаданого значення. Правильна реакція: припинити повтори, залишити поле null із посиланням на договір і спрямувати запис на крок, який може надати цей документ."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S6-06",
      domain: "D4",
      ts: "4.5",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The nightly job runs about 6,000 synchronous agentic loops. For each document Claude first calls lookup_supplier, a client-side tool that your code answers from the vendor master, and then calls record_invoice with the extracted fields. Finance wants the 50% discount of the Message Batches API for this job. The run must still finish as a single batch submission, with no follow-up requests per document. Given this constraint, which design should you use?",
        uk: "Нічна задача виконує близько 6 000 синхронних агентних циклів. Для кожного документа Claude спершу викликає lookup_supplier, клієнтський інструмент, на який ваш код відповідає з довідника постачальників, а потім викликає record_invoice з вилученими полями. Фінансовий відділ хоче для цієї задачі знижку 50% від Message Batches API. Прогін має й далі завершуватися одним пакетним надсиланням, без додаткових запитів для окремих документів. Яку архітектуру обрати з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Fetch each document's supplier record in code before submission and include it in the request, so Claude only needs to call record_invoice.",
            uk: "Отримати запис постачальника для кожного документа в коді до надсилання і додати його в запит, щоб Claude лишалося викликати тільки record_invoice."
          },
          why: {
            en: "A batch request cannot run your tools mid-request, so pre-fetching the data lets each extraction finish in one turn.",
            uk: "Пакетний запит не може виконати ваші інструменти посеред запиту, тож попереднє отримання даних дає кожному вилученню завершитися за один крок."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Submit the requests unchanged, since the batch service runs lookup_supplier for each request and returns the final record_invoice call.",
            uk: "Надіслати запити без змін, бо пакетний сервіс сам виконає lookup_supplier для кожного запиту й поверне фінальний виклик record_invoice."
          },
          why: {
            en: "The batch service cannot execute your client-side tools; a request that needs lookup_supplier simply ends with stop_reason \"tool_use\".",
            uk: "Пакетний сервіс не може виконати ваші клієнтські інструменти; запит, якому потрібен lookup_supplier, просто завершується зі stop_reason \"tool_use\"."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Submit the batch, run lookup_supplier for every result that stops with stop_reason tool_use, then send the tool results back in a second batch.",
            uk: "Надіслати пакет, виконати lookup_supplier для кожного результату, що зупинився зі stop_reason tool_use, а потім надіслати результати інструментів другим пакетом."
          },
          why: {
            en: "Continuing tool use across batches works, but it needs a second submission, which breaks the single-submission constraint and can double the wait.",
            uk: "Продовження роботи з інструментами між пакетами працює, але потребує другого надсилання, а це порушує обмеження одного надсилання і може подвоїти очікування."
          }
        },
        {
          key: false, code: "BU", near: false,
          text: {
            en: "Keep the nightly job on synchronous calls and move the supplier portal's single-invoice pre-check to the Message Batches API instead.",
            uk: "Залишити нічну задачу на синхронних викликах, а попередню перевірку окремого рахунку з порталу постачальників перевести на Message Batches API."
          },
          why: {
            en: "The portal pre-check is blocking, since the supplier waits for it, so it cannot tolerate a processing window of up to 24 hours.",
            uk: "Попередня перевірка в порталі блокувальна, бо постачальник на неї чекає, тож вона не витримає вікна обробки до 24 годин."
          }
        }
      ],
      explanation: {
        en: "The Message Batches API halves the cost and may take up to 24 hours, but it does not support multi-turn tool calling inside one request: your code cannot run a client-side tool mid-request and return the result. When a step depends on data your tools supply, fetch that data before submission and put it in the request. The extraction then completes in one turn and the job stays a single batch.",
        uk: "Message Batches API удвічі знижує вартість і може обробляти до 24 годин, але не підтримує багатокрокові виклики інструментів у межах одного запиту: ваш код не може виконати клієнтський інструмент посеред запиту й повернути результат. Коли крок залежить від даних, які дають ваші інструменти, отримайте ці дані до надсилання і покладіть їх у запит. Тоді вилучення завершується за один крок, а задача лишається одним пакетом."
      },
      drift: {
        en: "Current docs say batch requests can include tool use, and server tools such as web search or code execution do run inside a batch request. A client-side tool like lookup_supplier still cannot: a request that needs it ends with stop_reason \"tool_use\" and requires a follow-up request. Most batches now finish within an hour, but there is still no latency guarantee and unfinished batches expire at 24 hours.",
        uk: "Поточна документація каже, що пакетні запити можуть містити виклики інструментів, а серверні інструменти на кшталт web search чи code execution справді виконуються всередині пакетного запиту. Клієнтський інструмент на кшталт lookup_supplier усе одно не може: запит, якому він потрібен, завершується зі stop_reason \"tool_use\" і потребує додаткового запиту. Більшість пакетів тепер завершується за годину, але гарантії затримки досі немає, а незавершені пакети спливають через 24 години."
      },
      refs: ["https://platform.claude.com/docs/en/build-with-claude/batch-processing"]
    },
    {
      id: "S6-07",
      domain: "D4",
      ts: "4.5",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "Last night's batch of 6,200 extraction requests ended with 6,038 succeeded and 162 errored. Of the errored requests, 131 are framework contracts of more than 400 pages whose text exceeded the model's context window, and 31 failed with a temporary server error. Each request used the document ID as its custom_id. What is the best recovery strategy?",
        uk: "Учорашній пакет із 6 200 запитів на вилучення завершився так: 6 038 succeeded і 162 errored. Серед помилкових запитів 131 стосуються рамкових договорів на понад 400 сторінок, чий текст перевищив контекстне вікно моделі, а 31 запит завершився тимчасовою помилкою сервера. Кожен запит використовував ідентифікатор документа як custom_id. Яка стратегія відновлення найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Resubmit only the 162 failed requests, matched by custom_id: split the oversized contracts into section chunks and resend the 31 transient failures unchanged.",
            uk: "Повторно надіслати лише 162 невдалі запити, знайдені за custom_id: розбити завеликі договори на частини за розділами, а 31 запит із тимчасовою помилкою надіслати без змін."
          },
          why: {
            en: "custom_id identifies exactly which documents failed, and each failure gets the fix its cause needs: chunking for size, a plain resend for transient errors.",
            uk: "custom_id точно вказує, які документи не вдалися, і кожен збій отримує виправлення, якого потребує його причина: розбиття для розміру, просте повторне надсилання для тимчасових помилок."
          }
        },
        {
          key: false, code: "SU", near: true,
          text: {
            en: "Resubmit all 162 failed requests by custom_id unchanged in a new batch, since most batch failures are transient and succeed on a second attempt.",
            uk: "Повторно надіслати всі 162 невдалі запити за custom_id без змін у новому пакеті, бо більшість збоїв пакета тимчасові й минають із другої спроби."
          },
          why: {
            en: "A plain resend fixes the 31 transient errors, but the 131 oversized contracts will fail again for the same reason.",
            uk: "Просте повторне надсилання виправить 31 тимчасову помилку, але 131 завеликий договір знову не пройде з тієї самої причини."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Match the errored results to documents by their position in the results file and resubmit the documents at those positions.",
            uk: "Зіставити помилкові результати з документами за їхньою позицією у файлі результатів і повторно надіслати документи з цих позицій."
          },
          why: {
            en: "Batch results can come back in any order, so position does not identify the document; custom_id does.",
            uk: "Результати пакета можуть повертатися в будь-якому порядку, тож позиція не визначає документ; його визначає custom_id."
          }
        },
        {
          key: false, code: "WS", near: false,
          text: {
            en: "Resubmit the full set of 6,200 documents as a new batch so that every record in the ERP load comes from the same run.",
            uk: "Повторно надіслати всі 6 200 документів новим пакетом, щоб кожен запис у завантаженні в ERP походив з одного прогону."
          },
          why: {
            en: "Reprocessing 6,038 successful requests doubles cost and time, and the oversized contracts still fail.",
            uk: "Повторна обробка 6 038 успішних запитів подвоює витрати й час, а завеликі договори однаково не пройдуть."
          }
        }
      ],
      explanation: {
        en: "Batch failures are handled per request: custom_id ties each result to its input, so only the failed documents are resubmitted. The fix must match the cause. Requests that exceeded the context window need a modification, such as chunking the contract by section, while transient server errors can be resent as they are. Resubmitting successes wastes the saving, and position is no key because results may arrive in any order.",
        uk: "Збої пакета обробляють на рівні окремих запитів: custom_id пов'язує кожен результат із його вхідними даними, тож повторно надсилають лише невдалі документи. Виправлення має відповідати причині. Запити, що перевищили контекстне вікно, потребують зміни, наприклад розбиття договору за розділами, а тимчасові помилки сервера можна надіслати як є. Повторне надсилання успішних запитів марнує економію, а позиція не є ключем, бо результати можуть приходити в будь-якому порядку."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/batch-processing"]
    },
    {
      id: "S6-08",
      domain: "D4",
      ts: "4.2",
      cognitive: "diagnosis",
      criterion: "most_effective",
      stem: {
        en: "Purchase orders state the delivery date in very different ways: a date column in the line-item table, a sentence in the terms section such as \"Goods shall be delivered no later than 15 March 2027\", or a schedule in an annex. The prompt already has a detailed paragraph defining delivery_date, yet the model returns null for 23% of orders where a reviewer finds a date, almost all of them in the sentence or annex format. Table-format orders are 99% correct. What is the most effective change?",
        uk: "Замовлення на закупівлю вказують дату поставки дуже по-різному: колонкою дати в таблиці позицій, реченням у розділі умов на кшталт «Goods shall be delivered no later than 15 March 2027» або графіком у додатку. Промпт уже містить докладний абзац, що визначає delivery_date, проте модель повертає null для 23% замовлень, де рецензент знаходить дату, і майже всі вони у форматі речення або додатка. Замовлення з таблицею правильні на 99%. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add three short few-shot examples, one per layout, each showing the source passage and the correct delivery_date for that layout.",
            uk: "Додати три короткі few-shot приклади, по одному на кожну верстку, де кожен показує фрагмент джерела і правильне delivery_date для цієї верстки."
          },
          why: {
            en: "Examples of each layout show the model how to extract from varied structures that written instructions alone describe inconsistently.",
            uk: "Приклади кожної верстки показують моделі, як вилучати дані з різних структур, які самі лише письмові інструкції описують непослідовно."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Extend the delivery_date definition with an additional paragraph that describes the sentence and annex layouts in more detail.",
            uk: "Розширити визначення delivery_date ще одним абзацом, який докладніше описує формати з реченням і з додатком."
          },
          why: {
            en: "More prose is the approach that is already failing; the stem shows a detailed definition alone still gives inconsistent results.",
            uk: "Більше тексту означає той самий підхід, що вже не працює; умова показує, що один лише докладний опис досі дає непослідовні результати."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Add a layout classifier before extraction and maintain a separate extraction prompt and schema for each purchase order layout.",
            uk: "Додати перед вилученням класифікатор верстки і підтримувати окремий промпт і схему вилучення для кожної верстки замовлення."
          },
          why: {
            en: "A classifier and parallel prompts add infrastructure before the simple, proven fix for varied layouts has been tried.",
            uk: "Класифікатор і паралельні промпти додають інфраструктуру ще до спроби простого й перевіреного виправлення для різної верстки."
          }
        },
        {
          key: false, code: "FB", near: false,
          text: {
            en: "Make delivery_date a required field so that the model can no longer return null when a date is hard to find.",
            uk: "Зробити delivery_date обов'язковим полем, щоб модель більше не могла повертати null, коли дату важко знайти."
          },
          why: {
            en: "Forcing a value where the model cannot find one invites fabricated dates instead of fixing extraction from these layouts.",
            uk: "Примус повертати значення там, де модель його не знаходить, підштовхує до вигаданих дат замість того, щоб виправити вилучення з цих форматів."
          }
        }
      ],
      explanation: {
        en: "Few-shot examples are the most effective way to get consistent extraction when detailed instructions alone give inconsistent results, and they are especially useful for varied document structures. Table orders are fine, so the model can extract dates; it does not recognize the sentence and annex layouts. A few targeted examples, one per layout, close that gap without new infrastructure, while a required field would only trade nulls for invented dates.",
        uk: "Few-shot приклади є найефективнішим способом отримати послідовне вилучення, коли самі лише докладні інструкції дають непослідовні результати, і особливо корисні для різної структури документів. Замовлення з таблицею в порядку, отже модель уміє вилучати дати; вона не розпізнає формати з реченням і додатком. Кілька цільових прикладів, по одному на верстку, закривають цю прогалину без нової інфраструктури, а обов'язкове поле лише замінило б null на вигадані дати."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S6-09",
      domain: "D2",
      ts: "2.3",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The intake step offers three extraction tools, extract_invoice, extract_credit_note and extract_purchase_order, because the document type is unknown until Claude reads the text. Requests use tool_choice \"auto\". For 2.8% of documents Claude replies with text such as \"This looks like a credit note against invoice 4471. Would you like me to extract it?\", and the parser drops the document. A teammate proposes setting tool_choice to \"any\". What is the best assessment?",
        uk: "Крок приймання пропонує три інструменти вилучення: extract_invoice, extract_credit_note і extract_purchase_order, бо тип документа невідомий, доки Claude не прочитає текст. Запити використовують tool_choice \"auto\". Для 2,8% документів Claude відповідає текстом на кшталт «This looks like a credit note against invoice 4471. Would you like me to extract it?», і парсер відкидає документ. Колега пропонує встановити tool_choice \"any\". Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Accept it: \"any\" makes Claude call one of the extraction tools while still letting it pick the schema that fits the unknown document type.",
            uk: "Прийняти: \"any\" змушує Claude викликати один з інструментів вилучення і водночас лишає йому вибір схеми, що відповідає невідомому типу документа."
          },
          why: {
            en: "With several schemas and an unknown type, \"any\" guarantees structured output and keeps the type decision with the model.",
            uk: "Коли схем кілька, а тип невідомий, \"any\" гарантує структурований результат і лишає рішення про тип за моделлю."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Reject it and force extract_invoice as a named tool, since invoices are the most common document type and the invoice schema has the broadest set of fields.",
            uk: "Відхилити і примусово задати extract_invoice як іменований інструмент, бо рахунки трапляються найчастіше, а схема рахунку має найширший набір полів."
          },
          why: {
            en: "Forcing one named tool also guarantees a call, but it applies the invoice schema to credit notes and purchase orders whose type is unknown in advance.",
            uk: "Примусовий іменований інструмент теж гарантує виклик, але застосовує схему рахунку до кредит-нот і замовлень, тип яких заздалегідь невідомий."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Reject it and add a system prompt instruction that Claude must always answer by calling a tool and never with plain text.",
            uk: "Відхилити і додати до системного промпту інструкцію, що Claude завжди має відповідати викликом інструмента і ніколи звичайним текстом."
          },
          why: {
            en: "An instruction lowers the rate of text replies but cannot guarantee a tool call the way the tool_choice setting does.",
            uk: "Інструкція зменшує частку текстових відповідей, але не може гарантувати виклик інструмента так, як це робить налаштування tool_choice."
          }
        },
        {
          key: false, code: "SY", near: false,
          text: {
            en: "Reject it and add a parser step that extracts fields from Claude's text replies with regular expressions whenever no tool is called.",
            uk: "Відхилити і додати крок парсингу, який витягує поля з текстових відповідей Claude регулярними виразами, коли інструмент не викликано."
          },
          why: {
            en: "Parsing prose recovers some documents but treats the symptom and gives up the schema guarantees of tool use.",
            uk: "Розбір тексту рятує частину документів, але лікує симптом і відмовляється від гарантій схеми, які дає tool use."
          }
        }
      ],
      explanation: {
        en: "tool_choice \"auto\" lets the model answer in text, \"any\" requires a call to one of the provided tools, and a named tool forces one specific tool. When there are several schemas and nobody knows in advance which kind of document arrived, \"any\" is the setting that guarantees structured output without taking the type decision away from the model. The teammate's proposal removes the root cause directly.",
        uk: "tool_choice \"auto\" дозволяє моделі відповісти текстом, \"any\" вимагає виклику одного з наданих інструментів, а іменований інструмент примушує викликати один конкретний. Коли схем вилучення кілька, а тип документа невідомий, саме \"any\" гарантує структурований результат і не забирає в моделі рішення про тип. Пропозиція колеги прямо усуває першопричину."
      },
      drift: {
        en: "On the newest models (Claude Opus 5.5, Sonnet 5.5, Fable 5.1 and 5.2, Mythos 5.1 and 5.2), tool_choice \"any\" and named-tool forcing return HTTP 400. There, keep \"auto\", ask for the tool call in the prompt and check for a tool_use block, or use strict tool use or JSON outputs (output_config.format). Older models still accept \"any\".",
        uk: "На найновіших моделях (Claude Opus 5.5, Sonnet 5.5, Fable 5.1 і 5.2, Mythos 5.1 і 5.2) tool_choice \"any\" і примусовий іменований інструмент повертають HTTP 400. Там залишайте \"auto\", просіть про виклик інструмента в промпті й перевіряйте наявність блоку tool_use або використовуйте strict tool use чи JSON outputs (output_config.format). Старіші моделі досі приймають \"any\"."
      },
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S6-10",
      domain: "D2",
      ts: "2.3",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The contract-review agent has four tools: extract_metadata, lookup_supplier, convert_currency and flag_for_review. Enrichment is only correct when extract_metadata runs first, because the other tools need the currency and contract ID it returns. The first request uses tool_choice \"any\", and the system prompt says to extract metadata before anything else. Logs show that in 11% of runs the first call is convert_currency with a guessed currency code. What is the most likely root cause?",
        uk: "Агент перевірки договорів має чотири інструменти: extract_metadata, lookup_supplier, convert_currency і flag_for_review. Збагачення правильне лише тоді, коли extract_metadata виконується першим, бо іншим інструментам потрібні валюта та ID договору, які він повертає. Перший запит використовує tool_choice \"any\", а системний промпт каже спершу вилучити метадані. Логи показують, що в 11% прогонів першим викликом є convert_currency із вгаданим кодом валюти. Яка першопричина найімовірніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "tool_choice \"any\" guarantees that some tool is called but lets the model choose which one, so nothing forces extract_metadata to run first.",
            uk: "tool_choice \"any\" гарантує, що якийсь інструмент буде викликано, але лишає моделі вибір, який саме, тож ніщо не змушує extract_metadata виконуватися першим."
          },
          why: {
            en: "Only a forced tool_choice that names extract_metadata guarantees which tool runs first; \"any\" guarantees only that some tool runs.",
            uk: "Лише примусовий tool_choice з назвою extract_metadata гарантує, який інструмент виконається першим; \"any\" гарантує лише те, що виконається якийсь."
          }
        },
        {
          key: false, code: "P", near: true,
          text: {
            en: "The ordering rule in the system prompt is too brief; with a fuller explanation of why metadata comes first, the model would follow it every time.",
            uk: "Правило порядку в системному промпті надто коротке; з повнішим поясненням, чому метадані йдуть першими, модель дотримувалася б його щоразу."
          },
          why: {
            en: "A fuller explanation may lower the rate, but the order must hold on every run, and prompt instructions alone stay probabilistic.",
            uk: "Повніше пояснення може зменшити частку збоїв, але порядок має дотримуватися в кожному прогоні, а самі інструкції в промпті лишаються ймовірнісними."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "tool_choice \"any\" calls tools in the order they appear in the tools array, and convert_currency is listed before extract_metadata.",
            uk: "tool_choice \"any\" викликає інструменти в порядку, в якому вони стоять у масиві tools, а convert_currency стоїть перед extract_metadata."
          },
          why: {
            en: "tool_choice \"any\" imposes no order from the tools array; the model chooses freely among all provided tools.",
            uk: "tool_choice \"any\" не задає жодного порядку з масиву tools; модель вільно обирає серед усіх наданих інструментів."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "Four tools are too many for reliable selection, so the agent picks among them almost at random on its first turn.",
            uk: "Чотири інструменти забагато для надійного вибору, тож на першому кроці агент обирає між ними майже навмання."
          },
          why: {
            en: "Four role-specific tools is a small, focused set; selection degrades with many tools, not with four.",
            uk: "Чотири інструменти під роль агента є невеликим сфокусованим набором; вибір погіршується, коли інструментів багато, а не чотири."
          }
        }
      ],
      explanation: {
        en: "tool_choice \"auto\" lets the model answer in text, \"any\" forces some tool call, and {\"type\": \"tool\", \"name\": \"extract_metadata\"} forces one specific tool. When a particular extraction must run before enrichment, force that tool on the first request, then process the later steps in follow-up turns with \"auto\" so the model can call the enrichment tools. A prompt instruction cannot give the same guarantee.",
        uk: "tool_choice \"auto\" дозволяє моделі відповісти текстом, \"any\" примушує викликати якийсь інструмент, а {\"type\": \"tool\", \"name\": \"extract_metadata\"} примушує викликати один конкретний. Коли певне вилучення має виконатися до збагачення, примусьте цей інструмент у першому запиті, а наступні кроки обробляйте в подальших запитах з \"auto\", щоб модель могла викликати інструменти збагачення. Інструкція в промпті не дає такої гарантії."
      },
      drift: {
        en: "Forced tool use (\"any\" or a named tool) returns HTTP 400 on the newest models (Claude Opus 5.5, Sonnet 5.5, Fable 5.1 and 5.2, Mythos 5.1 and 5.2), and on models that accept it, it still fails with manual extended thinking. There, run extract_metadata as its own request with a fixed output schema (strict tool use or output_config.format) before the agent loop starts, or use \"auto\" with an instruction and check for the tool_use block.",
        uk: "Примусовий виклик інструмента (\"any\" або іменований інструмент) повертає HTTP 400 на найновіших моделях (Claude Opus 5.5, Sonnet 5.5, Fable 5.1 і 5.2, Mythos 5.1 і 5.2), а на моделях, які його приймають, однаково не працює з ручним extended thinking. Там виконуйте extract_metadata окремим запитом із фіксованою схемою результату (strict tool use або output_config.format) до старту агентного циклу або використовуйте \"auto\" з інструкцією і перевіряйте наявність блоку tool_use."
      },
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S6-11",
      domain: "D1",
      ts: "1.5",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "The contract-review agent compares contracted and actual delivery dates using three MCP tools. The ERP tool returns Unix timestamps, the supplier portal tool returns strings such as \"03/04/2026\" together with the supplier's country code, and the warehouse tool returns ISO 8601. The system prompt explains all three formats, yet 9% of late-delivery flags are false, mostly when portal dates are compared with ERP dates. All three systems belong to other teams, and their MCP servers are frozen until next year. What is the most effective fix?",
        uk: "Агент перевірки договорів порівнює договірні й фактичні дати поставки за допомогою трьох MCP-інструментів. Інструмент ERP повертає Unix timestamps, інструмент порталу постачальників повертає рядки на кшталт \"03/04/2026\" разом із кодом країни постачальника, а інструмент складу повертає ISO 8601. Системний промпт пояснює всі три формати, проте 9% позначок про запізнення поставки хибні, переважно коли дати з порталу порівнюються з датами з ERP. Усі три системи належать іншим командам, а їхні MCP-сервери заморожено до наступного року. Яке виправлення найефективніше?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add a PostToolUse hook that rewrites all dates in the tools' results as ISO 8601, reading portal dates by country code, before the agent sees them.",
            uk: "Додати PostToolUse hook, який переписує всі дати в результатах інструментів у ISO 8601, читаючи дати порталу за кодом країни, ще до того, як агент їх побачить."
          },
          why: {
            en: "A hook transforms tool results deterministically in code, so the model reasons over a single date format.",
            uk: "Hook детерміновано перетворює результати інструментів у коді, тож модель міркує над одним форматом дат."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Ask the owners of the ERP and supplier portal MCP servers to return ISO 8601 dates so that all three tools share one format.",
            uk: "Попросити власників MCP-серверів ERP і порталу постачальників повертати дати в ISO 8601, щоб усі три інструменти мали один формат."
          },
          why: {
            en: "Normalizing at the source would work, but the stem says those MCP servers are frozen until next year.",
            uk: "Нормалізація в джерелі спрацювала б, але умова каже, що ці MCP-сервери заморожено до наступного року."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Rewrite the system prompt with a table of conversion rules and a worked example for each of the three date formats.",
            uk: "Переписати системний промпт, додавши таблицю правил перетворення і розібраний приклад для кожного з трьох форматів дат."
          },
          why: {
            en: "The prompt already explains the formats; more rules keep the conversion probabilistic and inside the model's reasoning.",
            uk: "Промпт уже пояснює формати; більше правил залишають перетворення ймовірнісним і всередині міркувань моделі."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Add a normalization subagent that receives every tool result, rewrites its dates in ISO 8601 and passes the cleaned result on to the agent.",
            uk: "Додати субагент нормалізації, який отримує кожен результат інструмента, переписує дати в ISO 8601 і передає очищений результат агентові."
          },
          why: {
            en: "A second agent adds cost and latency and still converts dates probabilistically, where a few lines of hook code are exact.",
            uk: "Другий агент додає витрат і затримки та однаково перетворює дати ймовірнісно, тоді як кілька рядків коду в hook роблять це точно."
          }
        }
      ],
      explanation: {
        en: "PostToolUse hooks intercept tool results before the model processes them, so heterogeneous formats can be normalized deterministically in code. Leaving the conversion to the model means it must convert while reasoning, and the stem shows it still fails despite prompt guidance. A hook removes the root cause, mixed formats in the context, without changing the frozen MCP servers.",
        uk: "PostToolUse hooks перехоплюють результати інструментів до того, як модель їх обробить, тож різнорідні формати можна детерміновано нормалізувати в коді. Якщо залишити перетворення моделі, вона мусить конвертувати під час міркування, і умова показує, що вона досі помиляється попри настанови в промпті. Hook усуває першопричину, змішані формати в контексті, не змінюючи заморожених MCP-серверів."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S6-12",
      domain: "D1",
      ts: "1.4",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "In the contract-review agent, records reach the ERP through a post_to_erp tool, and the system prompt says to call validate_record first and post only records that pass. An audit of 40,000 runs finds 230 records posted without any validate_record call, and a posted record triggers a supplier payment within the hour. The compliance team states that unvalidated records must never be posted. What should you do first?",
        uk: "В агенті перевірки договорів записи потрапляють в ERP через інструмент post_to_erp, а системний промпт каже спершу викликати validate_record і проводити лише записи, які пройшли перевірку. Аудит 40 000 прогонів знаходить 230 записів, проведених без жодного виклику validate_record, а проведений запис запускає платіж постачальнику протягом години. Команда комплаєнсу вимагає, щоб неперевірені записи ніколи не проводилися. Що зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add a programmatic gate, such as a PreToolUse hook, that blocks post_to_erp until validate_record returns a pass for the same record ID.",
            uk: "Додати програмний бар'єр, наприклад PreToolUse hook, який блокує post_to_erp, доки validate_record не поверне успішний результат для того самого ID запису."
          },
          why: {
            en: "A gate enforces the order deterministically on every call, which a prompt cannot do when the requirement is absolute.",
            uk: "Бар'єр детерміновано забезпечує порядок у кожному виклику, чого не може промпт, коли вимога абсолютна."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Rebuild the posting flow as a fixed pipeline in which the validator posts passing records itself and the agent loses its post_to_erp tool.",
            uk: "Перебудувати процес проведення на фіксований конвеєр, у якому валідатор сам проводить записи, що пройшли перевірку, а агент втрачає інструмент post_to_erp."
          },
          why: {
            en: "A redesign could also enforce the order, but it is too large for a first step when a gate on one tool closes the gap now.",
            uk: "Переробка теж могла б забезпечити порядок, але вона завелика для першого кроку, коли бар'єр на одному інструменті закриває прогалину вже зараз."
          }
        },
        {
          key: false, code: "TM", near: false,
          text: {
            en: "Add a nightly reconciliation job that finds records posted without validation and reverses them in the ERP the next morning.",
            uk: "Додати нічну задачу звірки, яка знаходить записи, проведені без перевірки, і сторнує їх в ERP наступного ранку."
          },
          why: {
            en: "Payments go out within an hour of posting, so a nightly reversal comes too late to stop them.",
            uk: "Платежі йдуть протягом години після проведення, тож нічне сторнування надто запізнюється, щоб їх зупинити."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Move the validation rule to the top of the system prompt in capital letters and add two few-shot examples of the correct order.",
            uk: "Перенести правило перевірки на початок системного промпту великими літерами і додати два few-shot приклади правильного порядку."
          },
          why: {
            en: "Stronger wording and examples still leave a non-zero failure rate, and the requirement is that this must never happen.",
            uk: "Жорсткіше формулювання і приклади однаково залишають ненульову частку збоїв, а вимога каже, що цього не має статися ніколи."
          }
        }
      ],
      explanation: {
        en: "When a business rule must hold every time, prompt instructions are not enough: the audit shows a failure rate of about 0.6% even with a clear rule. A programmatic prerequisite that blocks post_to_erp until validate_record has passed for that record makes the order deterministic. It is the smallest change that closes the gap, and it acts before the payment is triggered, unlike after-the-fact reconciliation.",
        uk: "Коли бізнес-правило має виконуватися щоразу, інструкцій у промпті недостатньо: аудит показує частку збоїв близько 0,6% навіть із чітким правилом. Програмна передумова, яка блокує post_to_erp, доки validate_record не пройде для цього запису, робить порядок детермінованим. Це найменша зміна, що закриває прогалину, і вона діє до запуску платежу, на відміну від звірки постфактум."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S6-13",
      domain: "D1",
      ts: "1.6",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "Framework contracts run to 150-250 pages. A single request asks Claude to extract all 42 contract fields from the full text in one pass. Accuracy is 96% for fields stated in the first 20 pages but 71% for fields in the middle sections, and the output sometimes reports a price-review clause as absent in one field while quoting it in another. The contracts are digital PDFs converted to text the same way for every page, and the token count is well within the context window. What is the most likely root cause?",
        uk: "Рамкові договори мають 150-250 сторінок. Один запит просить Claude вилучити всі 42 поля договору з повного тексту за один прохід. Точність становить 96% для полів із перших 20 сторінок, але 71% для полів із середніх розділів, і результат іноді в одному полі повідомляє, що пункту про перегляд ціни немає, а в іншому цитує його. Договори є цифровими PDF, перетвореними на текст однаково для всіх сторінок, а кількість токенів значно менша за контекстне вікно. Яка першопричина найімовірніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "One pass over 42 fields in a whole long contract dilutes attention, so middle sections get shallow coverage and related fields come out inconsistent.",
            uk: "Один прохід по 42 полях у всьому довгому договорі розпорошує увагу, тож середні розділи опрацьовуються поверхово, а пов'язані поля виходять суперечливими."
          },
          why: {
            en: "Accuracy that drops with position plus contradictory fields point to one overloaded pass, which per-section passes and an integration pass would fix.",
            uk: "Точність, що падає залежно від позиції, і суперечливі поля вказують на один перевантажений прохід, який виправили б проходи за розділами плюс інтеграційний прохід."
          }
        },
        {
          key: false, code: "SU", near: true,
          text: {
            en: "The contracts are longer than the model can hold at once, so the middle sections are cut off before the model reads them.",
            uk: "Договори довші, ніж модель може вмістити за раз, тож середні розділи обрізаються ще до того, як модель їх прочитає."
          },
          why: {
            en: "Truncation would explain the drop, but the stem says the token count is well within the context window.",
            uk: "Обрізання пояснило б падіння точності, але умова каже, що кількість токенів значно менша за контекстне вікно."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "The conversion from PDF garbles the text of the middle sections, so the model receives clauses it cannot read correctly.",
            uk: "Перетворення з PDF псує текст середніх розділів, тож модель отримує пункти, які не може правильно прочитати."
          },
          why: {
            en: "The same conversion produces the accurate first pages, so it is not the component that fails.",
            uk: "Те саме перетворення дає точні перші сторінки, тож збій не в ньому."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "The schema's nullable fields let the model skip any value it finds hard to locate, so it leaves middle-section fields empty.",
            uk: "Nullable поля схеми дозволяють моделі пропускати будь-яке значення, яке важко знайти, тож вона лишає поля із середніх розділів порожніми."
          },
          why: {
            en: "Nullable fields prevent fabrication; they do not explain contradictory values or an accuracy drop that tracks position in the document.",
            uk: "Nullable поля запобігають вигадуванню; вони не пояснюють суперечливих значень чи падіння точності, яке залежить від позиції в документі."
          }
        }
      ],
      explanation: {
        en: "A long, multi-aspect extraction in a single pass suffers from attention dilution: content in the middle gets less attention and related fields can contradict each other. Because the contract structure and the field list are predictable, a fixed prompt chain fits: extract per section in focused passes, then run an integration pass that reconciles cross-references, such as annexes that override the main terms.",
        uk: "Довге багатоаспектне вилучення за один прохід страждає від розпорошення уваги: вміст у середині отримує менше уваги, а пов'язані поля можуть суперечити одне одному. Оскільки структура договору і список полів передбачувані, підходить фіксований ланцюжок промптів: вилучати за розділами у сфокусованих проходах, а потім запускати інтеграційний прохід, який узгоджує перехресні посилання, наприклад додатки, що змінюють основні умови."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S6-14",
      domain: "D5",
      ts: "5.5",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "The extraction tool returns a confidence score for every field. You calibrated per-field thresholds on a labeled validation set of 2,000 documents, and records above all thresholds are 98.6% accurate overall, beating the 98% target. The plan is to post those records to the ERP without human review. The validation set is 81% invoices, with credit notes and contracts making up the rest. What should you do first?",
        uk: "Інструмент вилучення повертає оцінку впевненості для кожного поля. Ви відкалібрували пороги для кожного поля на розміченому валідаційному наборі з 2 000 документів, і записи, що перевищують усі пороги, мають загальну точність 98,6%, вищу за ціль 98%. План полягає в тому, щоб проводити такі записи в ERP без перевірки людиною. Валідаційний набір на 81% складається з рахунків, а решту становлять кредит-ноти й договори. Що зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Break the validation results down by document type and by field, and confirm each segment meets the target before removing its review.",
            uk: "Розбити результати валідації за типом документа і за полем та переконатися, що кожен сегмент досягає цілі, перш ніж прибирати для нього перевірку."
          },
          why: {
            en: "Segment analysis shows whether credit notes, contracts or specific fields fall below target, which an invoice-heavy aggregate can hide.",
            uk: "Аналіз за сегментами показує, чи не опускаються кредит-ноти, договори або окремі поля нижче цілі, що може приховати загальний показник, де переважають рахунки."
          }
        },
        {
          key: false, code: "AG", near: false,
          text: {
            en: "Approve the plan, because the calibrated 98.6% accuracy on 2,000 labeled documents already exceeds the 98% target across the whole set.",
            uk: "Схвалити план, бо відкалібрована точність 98,6% на 2 000 розмічених документів уже перевищує ціль 98% на всьому наборі."
          },
          why: {
            en: "An aggregate dominated by invoices can hide a document type or field that is well below target.",
            uk: "Загальний показник, де переважають рахунки, може приховати тип документа чи поле, які суттєво нижчі за ціль."
          }
        },
        {
          key: false, code: "UC", near: false,
          text: {
            en: "Ask the model to rate its own overall certainty for each record and skip review only for records it rates as highly certain.",
            uk: "Попросити модель самостійно оцінювати загальну впевненість у кожному записі і пропускати перевірку лише для записів, які вона оцінює як дуже впевнені."
          },
          why: {
            en: "A self-rated certainty is not calibrated against labeled data, unlike the per-field scores the team has already validated.",
            uk: "Самооцінка впевненості не відкалібрована на розмічених даних, на відміну від оцінок для кожного поля, які команда вже перевірила."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Launch the plan and start stratified random sampling of the auto-posted records to measure their error rate in production.",
            uk: "Запустити план і почати стратифіковану випадкову вибірку автоматично проведених записів, щоб вимірювати частку помилок у продакшні."
          },
          why: {
            en: "Stratified sampling is the right ongoing check after go-live, but it does not replace verifying each segment before review is removed.",
            uk: "Стратифікована вибірка є правильною постійною перевіркою після запуску, але вона не замінює перевірку кожного сегмента до того, як прибрати перевірку людиною."
          }
        }
      ],
      explanation: {
        en: "One overall accuracy figure can hide weak results for a single document type or field, especially when one type makes up most of the sample. Before automating high-confidence extractions, verify accuracy for each document type and field and automate only the segments that meet the target. After go-live, stratified random sampling of high-confidence output keeps measuring error rates and catches new error patterns.",
        uk: "Загальна точність може приховувати слабкі результати на окремих типах документів чи полях, особливо коли один тип домінує у вибірці. Перш ніж автоматизувати вилучення з високою впевненістю, перевірте точність для кожного типу документа і поля та автоматизуйте лише ті сегменти, що досягають цілі. Після запуску стратифікована випадкова вибірка результатів із високою впевненістю продовжує вимірювати частку помилок і виявляє нові шаблони помилок."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S6-15",
      domain: "D5",
      ts: "5.6",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "For each supplier, a summary step merges values extracted from the framework agreement, its amendments and recent invoices into one supplier record. In a review of 120 records, 17 had a payment term or unit price that disagreed with at least one source, including invoices billing above the contracted price. The extraction step returns bare values, the summary step keeps whichever value it saw last, and reviewers spend about 25 minutes per record tracing where values came from. What is the most effective change?",
        uk: "Для кожного постачальника крок зведення об'єднує значення, вилучені з рамкового договору, його додаткових угод і останніх рахунків, в один запис постачальника. Під час перевірки 120 записів у 17 умова оплати або ціна за одиницю не збігалася щонайменше з одним джерелом, зокрема рахунки виставляли ціну, вищу за договірну. Крок вилучення повертає голі значення, крок зведення зберігає те значення, яке побачив останнім, а рецензенти витрачають близько 25 хвилин на запис, щоб відстежити, звідки взялися значення. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Return each value with its document, page and supporting excerpt, and keep conflicting values side by side with their sources and a conflict_detected flag for review.",
            uk: "Повертати кожне значення з документом, сторінкою і фрагментом-підтвердженням, а суперечливі значення зберігати поруч з їхніми джерелами і прапорцем conflict_detected для перевірки."
          },
          why: {
            en: "Provenance lets reviewers verify a value quickly, and annotated conflicts keep a contract-invoice disagreement visible instead of resolved by accident.",
            uk: "Походження значень дає рецензентам змогу швидко перевірити значення, а позначені конфлікти залишають розбіжність між договором і рахунком видимою, а не розв'язаною випадково."
          }
        },
        {
          key: false, code: "SC", near: true,
          text: {
            en: "Keep the bare values but have the summary step always prefer the value from the most recently dated document when sources disagree.",
            uk: "Залишити голі значення, але змусити крок зведення завжди обирати значення з документа з найпізнішою датою, коли джерела розходяться."
          },
          why: {
            en: "A recency rule suits amendments, but here it would pick the overbilled invoice price over the contract and silently hide the disagreement.",
            uk: "Правило найпізнішої дати підходить для додаткових угод, але тут воно обрало б завищену ціну з рахунку замість договірної і мовчки приховало б розбіжність."
          }
        },
        {
          key: false, code: "UC", near: false,
          text: {
            en: "Have the summary step add a self-rated confidence score to each merged value and send only low-scoring records to the reviewers.",
            uk: "Доручити кроку зведення додавати до кожного об'єднаного значення власну оцінку впевненості і надсилати рецензентам лише записи з низькою оцінкою."
          },
          why: {
            en: "Self-rated confidence is uncalibrated and says nothing about which source a value came from.",
            uk: "Самооцінка впевненості не відкалібрована і нічого не каже про те, з якого джерела походить значення."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Have reviewers check every merged record against all of its source documents before the record is released to procurement.",
            uk: "Доручити рецензентам звіряти кожен об'єднаний запис з усіма його документами-джерелами, перш ніж запис буде передано закупівельникам."
          },
          why: {
            en: "Full manual review at 25 minutes per record shifts the problem to six reviewers without fixing the missing provenance.",
            uk: "Повна ручна перевірка по 25 хвилин на запис перекладає проблему на шістьох рецензентів і не виправляє відсутнє походження значень."
          }
        }
      ],
      explanation: {
        en: "Source attribution is lost when values are passed on without claim-source mappings. Each extracted value should carry where it came from: the document, the page or section, and an excerpt. When credible sources disagree, the output should keep both values with their sources and flag the conflict rather than pick one, so reconciliation becomes a deliberate decision and the reviewer sees the evidence directly.",
        uk: "Прив'язка до джерела втрачається, коли значення передаються далі без зіставлення «твердження-джерело». Кожне вилучене значення має нести, звідки воно взялося: документ, сторінку чи розділ і фрагмент. Коли надійні джерела розходяться, результат має зберігати обидва значення з їхніми джерелами і позначати конфлікт, а не обирати одне, щоб узгодження стало свідомим рішенням, а рецензент одразу бачив докази."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S6-16",
      domain: "D1",
      ts: "1.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The contract-review agent's loop dates from when it handled only invoices: it sends up to 10 requests per document, running any requested tools in between, then saves the record. Last week 286 of 2,600 records lacked enrichment fields. All 286 were framework contracts with four or more annexes; each run logged exactly 10 requests, every tool call returned a result, and the last response had stop_reason \"tool_use\" with a lookup still pending. Invoice runs average 4 requests and end on \"end_turn\". What is the most likely root cause?",
        uk: "Цикл агента перевірки договорів лишився з часів, коли той обробляв лише рахунки: він надсилає до 10 запитів на документ, між ними виконує запитані інструменти, а потім зберігає запис. Минулого тижня 286 із 2 600 записів не мали полів збагачення. Усі 286 були рамковими договорами з чотирма чи більше додатками; кожен такий запуск зафіксував рівно 10 запитів, кожен виклик інструмента повернув результат, а остання відповідь мала stop_reason «tool_use» із ще не виконаним пошуком. Запуски для рахунків у середньому роблять 4 запити й завершуються на «end_turn». Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The 10-request limit is the loop's normal exit, so a document that needs more lookups is saved mid-task with a tool call still pending.",
            uk: "Ліміт у 10 запитів є звичайним виходом із циклу, тож документ, якому потрібно більше пошуків, зберігається посеред роботи з ще не виконаним викликом інструмента."
          },
          why: {
            en: "Every incomplete run stopped at exactly the limit with stop_reason \"tool_use\", so the counter, not Claude, ended the work.",
            uk: "Кожен незавершений запуск зупинився рівно на ліміті зі stop_reason «tool_use», тож роботу обірвав лічильник, а не Claude."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "The prompt lets Claude look up each annex in a separate call instead of batching the lookups, so long contracts spend too many of their requests.",
            uk: "Промпт дозволяє Claude шукати дані кожного додатка окремим викликом замість групувати пошуки, тож довгі договори витрачають забагато своїх запитів."
          },
          why: {
            en: "Batching would cut the request count, but any contract that genuinely needs more turns would still be saved unfinished.",
            uk: "Групування зменшило б кількість запитів, але будь-який договір, якому справді потрібно більше кроків, однаково зберігався б незавершеним."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Long contracts with many annexes produce responses that exceed the max_tokens setting, so Claude's final record is cut off before completion.",
            uk: "Довгі договори з багатьма додатками дають відповіді, що перевищують налаштування max_tokens, тож фінальний запис Claude обрізається до завершення."
          },
          why: {
            en: "A token limit would end responses with stop_reason \"max_tokens\", but these ended with \"tool_use\" and a complete tool call.",
            uk: "Ліміт токенів завершував би відповіді зі stop_reason «max_tokens», а ці завершилися на «tool_use» з повним викликом інструмента."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "The legacy lookup systems respond too slowly on contracts with many annexes, so the run times out before the enrichment calls can finish.",
            uk: "Застарілі системи пошуку відповідають надто повільно для договорів із багатьма додатками, тож запуск вичерпує час до завершення викликів збагачення."
          },
          why: {
            en: "Every tool call in those runs returned a result, and the runs stopped on a request count, not on elapsed time.",
            uk: "Кожен виклик інструмента в цих запусках повернув результат, а запуски зупинилися на кількості запитів, а не через сплив часу."
          }
        }
      ],
      explanation: {
        en: "The data pins the stop on the counter: every incomplete run made exactly 10 requests and ended with stop_reason \"tool_use\", meaning Claude still had work to do. The loop should continue while stop_reason is \"tool_use\" and finish on \"end_turn\", with any cap set high and treated as a safety limit that flags the run rather than saving a partial record. Batching lookups only postpones the cut-off, a token limit would report \"max_tokens\", and the tools answered every call.",
        uk: "Дані прямо вказують на лічильник: кожен незавершений запуск зробив рівно 10 запитів і закінчився зі stop_reason «tool_use», тобто в Claude ще була робота. Цикл має тривати, поки stop_reason дорівнює «tool_use», і завершуватися на «end_turn», а будь-який ліміт слід ставити високим і вважати запобіжником, який позначає запуск, а не зберігає частковий запис. Групування пошуків лише відсуває обрив, ліміт токенів повідомив би «max_tokens», а інструменти відповіли на кожен виклик."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons", "https://code.claude.com/docs/en/agent-sdk/agent-loop"]
    },
    {
      id: "S6-17",
      domain: "D1",
      ts: "1.2",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The contract-review agent now works as a coordinator with three subagents: clause extraction, supplier lookup and price comparison. Every document runs through all three. Of 900 documents a week, 520 are short amendments, and about a third of those change unit prices while the rest only change contact or delivery details. Finance wants enrichment cost cut by at least 30% without dropping any price comparison that a document actually needs. Given this constraint, which design is best?",
        uk: "Агент перевірки договорів тепер працює як координатор із трьома субагентами: вилучення пунктів, пошук постачальника і порівняння цін. Кожен документ проходить через усі три. Із 900 документів на тиждень 520 є короткими додатковими угодами, і приблизно третина з них змінює ціни за одиницю, а решта змінює лише контакти чи умови доставки. Фінансовий відділ хоче знизити вартість збагачення щонайменше на 30%, не відмовляючись від жодного порівняння цін, яке документу справді потрібне. Який дизайн найкращий з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Have the coordinator read each document first and invoke only the subagents it needs, so amendments without price changes skip the price comparison.",
            uk: "Нехай координатор спершу читає кожен документ і викликає лише потрібних субагентів, тож додаткові угоди без зміни цін пропускають порівняння цін."
          },
          why: {
            en: "Selecting subagents per document removes the work that adds nothing, while every document that changes prices still gets compared.",
            uk: "Вибір субагентів для кожного документа прибирає роботу, яка нічого не додає, а кожен документ, що змінює ціни, усе одно проходить порівняння."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Send every amendment to clause extraction only, and keep the full three-subagent pipeline for framework contracts and other long documents.",
            uk: "Надсилати кожну додаткову угоду лише на вилучення пунктів, а повний конвеєр із трьох субагентів залишити для рамкових договорів та інших довгих документів."
          },
          why: {
            en: "It saves more than enough, but a fixed rule by document type skips the price comparison for the roughly 170 amendments a week that change prices.",
            uk: "Це заощаджує більш ніж достатньо, але фіксоване правило за типом документа пропускає порівняння цін для приблизно 170 додаткових угод на тиждень, які змінюють ціни."
          }
        },
        {
          key: false, code: "CV", near: false,
          text: {
            en: "Switch all three subagents to a smaller and cheaper model while keeping the full pipeline for every document the coordinator receives.",
            uk: "Перевести всіх трьох субагентів на меншу й дешевшу модель, зберігши повний конвеєр для кожного документа, який отримує координатор."
          },
          why: {
            en: "It may cut cost but keeps the wasted calls and risks the accuracy of the price comparisons that matter most.",
            uk: "Це може знизити вартість, але зберігає марні виклики і ставить під загрозу точність саме тих порівнянь цін, які найважливіші."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Run the three subagents in parallel for each document so that every contract finishes in a fraction of the processing time it takes today.",
            uk: "Запускати трьох субагентів паралельно для кожного документа, щоб кожен договір оброблявся за частку того часу, який це займає сьогодні."
          },
          why: {
            en: "Parallel calls reduce latency, but the same number of calls costs the same, so the cost target is not met.",
            uk: "Паралельні виклики зменшують затримку, але та сама кількість викликів коштує стільки ж, тож цільового зниження вартості не досягнуто."
          }
        }
      ],
      explanation: {
        en: "A coordinator should analyze what each request needs and invoke only the relevant subagents instead of always routing through the full pipeline. Here two thirds of amendments never need a price comparison, so dynamic selection cuts the cost while keeping every comparison that matters. A fixed rule by document type misses the price-changing amendments, a smaller model trades accuracy for cost without removing waste, and parallel execution changes latency, not cost.",
        uk: "Координатор має аналізувати, що потрібно кожному запиту, і викликати лише відповідних субагентів, а не завжди проганяти повний конвеєр. Тут дві третини додаткових угод ніколи не потребують порівняння цін, тож динамічний вибір знижує вартість і зберігає кожне важливе порівняння. Фіксоване правило за типом документа пропускає угоди, що змінюють ціни, менша модель міняє точність на вартість, не прибираючи зайвої роботи, а паралельний запуск змінює затримку, а не вартість."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents", "https://www.anthropic.com/engineering/multi-agent-research-system"]
    },
    {
      id: "S6-18",
      domain: "D1",
      ts: "1.3",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The coordinator extracts the price clauses of each framework contract, then spawns a regular (non-fork) price-comparison subagent with the prompt \"Compare the clauses we extracted with the supplier's last 20 invoices.\" Logs show the subagent calls the contract MCP tool again in 88% of runs, and 14% of its findings cite no clause or page. Its AgentDefinition grants the contract and invoice tools, and the coordinator's own findings always cite pages. What is the most likely root cause?",
        uk: "Координатор вилучає цінові пункти кожного рамкового договору, а потім запускає звичайного (не fork) субагента порівняння цін із промптом «Compare the clauses we extracted with the supplier's last 20 invoices.» Логи показують, що субагент знову викликає MCP-інструмент договорів у 88% запусків, а 14% його висновків не посилаються на жоден пункт чи сторінку. Його AgentDefinition надає інструменти договорів і рахунків, а власні висновки координатора завжди посилаються на сторінки. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The subagent does not inherit the coordinator's context, so the clauses its prompt refers to never reach it and it has to fetch or guess them.",
            uk: "Субагент не успадковує контекст координатора, тож пункти, на які посилається його промпт, до нього не доходять, і він мусить знову їх отримувати або вгадувати."
          },
          why: {
            en: "A regular subagent sees only its own prompt; the extracted clauses, with their pages, must be passed in that prompt explicitly.",
            uk: "Звичайний субагент бачить лише власний промпт; вилучені пункти разом зі сторінками треба явно передати в цьому промпті."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "The subagent's system prompt does not require a clause and page reference for each finding, so it leaves them out when writing results.",
            uk: "Системний промпт субагента не вимагає посилання на пункт і сторінку для кожного висновку, тож він пропускає їх, коли пише результати."
          },
          why: {
            en: "A citation rule would help format, but it does not explain why the subagent fetches the contract again in 88% of runs.",
            uk: "Правило про посилання допомогло б з форматом, але не пояснює, чому субагент знову отримує договір у 88% запусків."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "The contract MCP tool returns clause text without page numbers, so no agent in the system can cite pages reliably in its findings.",
            uk: "MCP-інструмент договорів повертає текст пунктів без номерів сторінок, тож жоден агент у системі не може надійно посилатися на сторінки у висновках."
          },
          why: {
            en: "The coordinator's findings always cite pages, so the tool output is not what is missing them.",
            uk: "Висновки координатора завжди містять сторінки, тож бракує їх не через вихід інструмента."
          }
        },
        {
          key: false, code: "OP", near: false,
          text: {
            en: "The subagent's AgentDefinition grants the contract tool, which tempts it to fetch contracts instead of using the clauses it was already given.",
            uk: "AgentDefinition субагента надає інструмент договорів, і це спокушає його отримувати договори замість використовувати пункти, які він уже отримав."
          },
          why: {
            en: "The subagent was never given the clauses, so removing the tool would leave it with nothing to compare rather than fix the handoff.",
            uk: "Субагент так і не отримав пунктів, тож прибрання інструмента залишило б йому нічого для порівняння, а не виправило б передачу."
          }
        }
      ],
      explanation: {
        en: "Subagents work in isolated context and do not inherit the coordinator's conversation, so a prompt that says \"the clauses we extracted\" points at nothing. The coordinator should pass the clauses directly in the subagent's prompt, as structured data that keeps each clause's document and page separate from its text. A citation rule addresses only the format, the tool output is fine because the coordinator cites pages, and removing the tool would leave the subagent without input.",
        uk: "Субагенти працюють в ізольованому контексті й не успадковують розмову координатора, тож промпт зі словами «пункти, які ми вилучили» ні на що не вказує. Координатор має передати пункти просто в промпті субагента як структуровані дані, де документ і сторінка кожного пункту відокремлені від його тексту. Правило про посилання стосується лише формату, вихід інструмента справний, бо координатор посилається на сторінки, а прибрання інструмента залишило б субагента без вхідних даних."
      },
      drift: {
        en: "In current Claude Code and the Agent SDK the spawning tool is named Agent (Task remains an alias), subagents run in the background by default, and a separate fork type inherits the conversation; a regular subagent still receives only its own prompt.",
        uk: "У поточних Claude Code і Agent SDK інструмент запуску називається Agent (Task лишився аліасом), субагенти за замовчуванням працюють у фоні, а окремий тип fork успадковує розмову; звичайний субагент і далі отримує лише власний промпт."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents"]
    },
    {
      id: "S6-19",
      domain: "D1",
      ts: "1.4",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "After unvalidated records reached the ERP, the team added a PreToolUse hook on post_to_erp, and its test passes: in a fresh session, posting before any validation is denied. Each session now handles a batch of about 25 records. A new audit finds 37 posted records that never passed validation. The hook log shows it evaluated all 37 calls; each of those sessions had run validate_record earlier for a different record ID, and 11 of those earlier calls returned \"fail\". What is the most likely root cause?",
        uk: "Після того як неперевірені записи потрапили в ERP, команда додала PreToolUse hook на post_to_erp, і його тест проходить: у новій сесії проведення до будь-якої перевірки блокується. Тепер кожна сесія обробляє пакет приблизно з 25 записів. Новий аудит знаходить 37 проведених записів, які так і не пройшли перевірку. Лог hook показує, що він оцінив усі 37 викликів; у кожній із цих сесій validate_record раніше запускався для іншого ID запису, і 11 із тих попередніх викликів повернули «fail». Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The hook checks only whether validate_record ran at some point in the session, not whether it passed for the record ID being posted.",
            uk: "Hook перевіряє лише, чи validate_record запускався колись у цій сесії, а не чи пройшла перевірка для ID запису, який проводиться."
          },
          why: {
            en: "Any earlier call, even a failed one for another record, satisfies such a check, which matches every one of the 37 cases.",
            uk: "Будь-який попередній виклик, навіть невдалий і для іншого запису, задовольняє таку перевірку, і це збігається з кожним із 37 випадків."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "The agent assumes that one validate_record call covers the whole batch of 25 records, so it skips validation for the later records it posts.",
            uk: "Агент вважає, що один виклик validate_record охоплює весь пакет із 25 записів, тож пропускає перевірку для наступних записів, які проводить."
          },
          why: {
            en: "That describes what the agent did, but a correct gate would have denied those posts whatever the agent assumed.",
            uk: "Це описує дії агента, але правильний бар'єр заблокував би ці проведення, хоч би що агент вважав."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "The hook does not fire for some post_to_erp calls made late in long sessions, so those calls reach the ERP without any check.",
            uk: "Hook не спрацьовує для деяких викликів post_to_erp наприкінці довгих сесій, тож ці виклики потрапляють в ERP взагалі без перевірки."
          },
          why: {
            en: "The log shows the hook evaluated all 37 calls, so it did fire; it simply allowed them.",
            uk: "Лог показує, що hook оцінив усі 37 викликів, тож він спрацював; він просто їх дозволив."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "The system prompt stopped repeating the validate-first rule once the hook was added, so the agent no longer validates each record before posting it.",
            uk: "Системний промпт перестав повторювати правило «спершу перевірка», коли додали hook, тож агент більше не перевіряє кожен запис перед проведенням."
          },
          why: {
            en: "Prompt wording cannot be the cause once a gate exists, because the gate is meant to hold whatever the agent decides.",
            uk: "Формулювання промпту не може бути причиною, коли бар'єр уже існує, бо бар'єр має діяти незалежно від рішень агента."
          }
        }
      ],
      explanation: {
        en: "This gate exists to make the order deterministic, so posts that slip through point to the condition it checks. In every case the session already held a validate_record call for some other record, sometimes a failed one, so the hook must be accepting any call from the session. The check has to require a passing result for the same record ID that is being posted. The agent skipping validation is the very behavior the gate should stop, the log rules out a hook that did not fire, and prompt wording cannot override a gate.",
        uk: "Цей бар'єр існує, щоб зробити порядок детермінованим, тож проведення, які прослизають крізь нього, вказують на умову, яку він перевіряє. У кожному випадку в сесії вже був виклик validate_record для якогось іншого запису, іноді невдалий, отже hook приймає будь-який виклик із сесії. Перевірка має вимагати успішного результату саме для того ID запису, який проводиться. Пропуск перевірки агентом і є тією поведінкою, яку бар'єр має зупиняти, лог виключає hook, що не спрацював, а формулювання промпту не може переважити бар'єр."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S6-20",
      domain: "D1",
      ts: "1.5",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Company policy says no credit note above EUR 10,000 may be posted without a finance manager's approval. The contract-review agent posts credit notes through the post_to_erp tool, and last month 4 of 61 such credit notes went out without approval, although the system prompt states the rule. A teammate proposes rewriting the rule in capitals at the top of the system prompt and adding two examples of correct refusals. What is the best assessment?",
        uk: "Політика компанії забороняє проводити кредит-ноту понад 10 000 EUR без схвалення фінансового менеджера. Агент перевірки договорів проводить кредит-ноти через інструмент post_to_erp, і минулого місяця 4 із 61 таких кредит-нот пішли без схвалення, хоча системний промпт містить це правило. Колега пропонує переписати правило великими літерами на початку системного промпту і додати два приклади правильних відмов. Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Reject it: intercept post_to_erp calls in code, deny credit notes over EUR 10,000 that lack approval, and send them to the approval queue instead.",
            uk: "Відхилити: перехоплювати виклики post_to_erp у коді, відмовляти кредит-нотам понад 10 000 EUR без схвалення і натомість надсилати їх у чергу схвалення."
          },
          why: {
            en: "A hook on the outgoing call enforces the threshold every time and redirects the blocked case instead of relying on the model's compliance.",
            uk: "Hook на вихідному виклику застосовує поріг щоразу й перенаправляє заблокований випадок, а не покладається на слухняність моделі."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Accept it, and add a weekly audit that finds and reverses any credit note above the threshold that was posted without the required finance manager approval.",
            uk: "Прийняти, і додати щотижневий аудит, який знаходить і сторнує кожну кредит-ноту понад поріг, проведену без потрібного схвалення фінансового менеджера."
          },
          why: {
            en: "The audit catches violations, but only after the ERP has already acted on them, and the prompt still fails some of the time.",
            uk: "Аудит виявляє порушення, але лише після того, як ERP уже їх опрацювала, а промпт і далі часом не спрацьовує."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Accept it: emphasis and worked refusals at the top of the prompt are the standard way to make a policy rule reliable.",
            uk: "Прийняти: наголос і приклади відмов на початку промпту є стандартним способом зробити правило політики надійним."
          },
          why: {
            en: "Stronger wording lowers the failure rate at best; a rule that must hold every time needs a deterministic check.",
            uk: "Жорсткіше формулювання в кращому разі знижує частку збоїв; правило, яке має виконуватися щоразу, потребує детермінованої перевірки."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Reject it: take credit note posting away from the agent entirely and have the reviewers post every credit note by hand.",
            uk: "Відхилити: повністю забрати в агента проведення кредит-нот і доручити рецензентам проводити кожну кредит-ноту вручну."
          },
          why: {
            en: "It stops the violations by discarding the automation for the 57 credit notes that were handled correctly.",
            uk: "Це припиняє порушення ціною відмови від автоматизації для 57 кредит-нот, які було оброблено правильно."
          }
        }
      ],
      explanation: {
        en: "When a business rule must hold every time, prompt instructions are not enough: 4 of 61 violations show a non-zero failure rate that stronger wording will not remove. A hook that intercepts the outgoing post_to_erp call can deny credit notes above the threshold without approval and route them to an approval queue. A weekly audit acts after the ERP has processed the credit note, more emphasis is still probabilistic, and removing posting entirely throws away the cases the agent handles well.",
        uk: "Коли бізнес-правило має виконуватися щоразу, інструкцій у промпті замало: 4 порушення з 61 показують ненульову частку збоїв, яку жорсткіше формулювання не прибере. Hook, що перехоплює вихідний виклик post_to_erp, може відхиляти кредит-ноти понад поріг без схвалення і спрямовувати їх у чергу схвалення. Щотижневий аудит діє вже після того, як ERP опрацювала кредит-ноту, сильніший наголос лишається ймовірнісним, а повна відмова від проведення відкидає випадки, з якими агент справляється добре."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S6-21",
      domain: "D1",
      ts: "1.6",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Internal audit asks the team to find out why one supplier's credit notes from the last 18 months do not net out against its invoices, leaving a gap of EUR 212,000. Nobody knows yet whether the cause is duplicate invoices, credit notes booked against the wrong purchase orders, currency conversions or something else. A teammate wants to run the nightly pipeline's fixed chain of classify, extract, validate and post over the supplier's 2,300 documents. What is the most effective way to structure this investigation?",
        uk: "Внутрішній аудит просить команду з'ясувати, чому кредит-ноти одного постачальника за останні 18 місяців не згортаються з його рахунками, і лишається розрив 212 000 EUR. Ніхто ще не знає, чи причина в дублікатах рахунків, кредит-нотах, проведених на хибні замовлення, перерахунку валют чи в чомусь іншому. Колега хоче прогнати 2 300 документів постачальника через фіксований ланцюжок нічного конвеєра: класифікація, вилучення, валідація і проведення. Який найефективніший спосіб структурувати це розслідування?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Map the supplier's documents first, then generate follow-up subtasks from what each step finds, revising the plan as patterns such as duplicates appear.",
            uk: "Спершу скласти карту документів постачальника, потім створювати наступні підзадачі за тим, що знаходить кожен крок, і переглядати план, коли з'являються закономірності на кшталт дублікатів."
          },
          why: {
            en: "The path depends on what is found, so adaptive decomposition follows the evidence instead of a sequence fixed in advance.",
            uk: "Шлях залежить від знахідок, тож адаптивна декомпозиція йде за доказами, а не за наперед заданою послідовністю."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Reuse the fixed nightly chain, but add a reconciliation step at the end that compares credit notes with invoices and lists every mismatch.",
            uk: "Використати фіксований нічний ланцюжок, але додати в кінці крок звірки, який порівнює кредит-ноти з рахунками й перелічує кожну розбіжність."
          },
          why: {
            en: "A fixed chain suits predictable work; it lists mismatches but cannot decide which line of inquiry to follow next.",
            uk: "Фіксований ланцюжок підходить для передбачуваної роботи; він перелічує розбіжності, але не може вирішити, який напрям розслідування брати далі."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Put all 2,300 documents into one long-context request and ask Claude to explain where the EUR 212,000 difference comes from.",
            uk: "Помістити всі 2 300 документів в один запит із довгим контекстом і попросити Claude пояснити, звідки береться різниця 212 000 EUR."
          },
          why: {
            en: "One pass over thousands of documents dilutes attention and gives no way to follow up on what it finds.",
            uk: "Один прохід по тисячах документів розпорошує увагу і не дає змоги дослідити далі те, що знайдено."
          }
        },
        {
          key: false, code: "CV", near: false,
          text: {
            en: "Write a detailed procedure that tests each suspected cause in turn, and have the agent follow it in a fixed order for every document.",
            uk: "Написати детальну процедуру, яка по черзі перевіряє кожну підозрювану причину, і змусити агента виконувати її у фіксованому порядку для кожного документа."
          },
          why: {
            en: "It covers the causes already suspected but cannot adapt when the real cause turns out to be something else.",
            uk: "Вона охоплює вже підозрювані причини, але не може пристосуватися, якщо справжня причина виявиться іншою."
          }
        }
      ],
      explanation: {
        en: "Fixed prompt chains fit predictable, repeatable work such as the nightly extraction. An open-ended investigation needs dynamic decomposition: first map what is there, then create subtasks based on what each step discovers, and adapt the plan as patterns emerge. Adding a reconciliation step to the fixed chain only lists mismatches, a single long-context pass dilutes attention, and a fixed procedure over suspected causes cannot follow an unexpected finding.",
        uk: "Фіксовані ланцюжки промптів підходять для передбачуваної, повторюваної роботи, як-от нічне вилучення. Відкрите розслідування потребує динамічної декомпозиції: спершу скласти карту того, що є, потім створювати підзадачі на основі знахідок кожного кроку й пристосовувати план, коли проступають закономірності. Крок звірки у фіксованому ланцюжку лише перелічує розбіжності, один прохід із довгим контекстом розпорошує увагу, а фіксована процедура за підозрюваними причинами не може піти за несподіваною знахідкою."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/building-effective-agents"]
    },
    {
      id: "S6-22",
      domain: "D1",
      ts: "1.7",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "A developer spent a day in a Claude Code session named vat-rules, mapping how the validator's 40 business-rule files handle VAT for 14 countries. Overnight a merged pull request changed 3 of those files, and the developer has the diff. The rest of yesterday's analysis is still accurate, and rebuilding it took about five hours of exploration. The developer now needs to finish the mapping for credit notes. What is the best way to continue?",
        uk: "Розробник провів день у сесії Claude Code з назвою vat-rules, складаючи карту того, як 40 файлів бізнес-правил валідатора обробляють ПДВ для 14 країн. Уночі злитий pull request змінив 3 з цих файлів, і розробник має diff. Решта вчорашнього аналізу досі точна, а її відтворення забрало близько п'яти годин дослідження. Тепер розробникові треба завершити карту для кредит-нот. Який найкращий спосіб продовжити?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Resume with --resume vat-rules and tell Claude which three files changed and how, so it re-reads only those before continuing.",
            uk: "Відновити сесію через --resume vat-rules і сказати Claude, які три файли змінилися і як, щоб він перечитав лише їх перед продовженням."
          },
          why: {
            en: "Most prior context is valid, so resuming keeps it, and naming the changed files targets the re-analysis.",
            uk: "Більша частина попереднього контексту чинна, тож відновлення її зберігає, а названі змінені файли спрямовують повторний аналіз."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Start a new session, paste in a structured summary of yesterday's findings, and let Claude re-read whichever rule files it needs.",
            uk: "Почати нову сесію, вставити структуроване зведення вчорашніх висновків і дати Claude перечитати ті файли правил, які йому потрібні."
          },
          why: {
            en: "A fresh start with a summary suits mostly stale results; here 37 of 40 files are unchanged, so it discards valid detail.",
            uk: "Новий старт зі зведенням підходить, коли результати переважно застаріли; тут 37 із 40 файлів не змінилися, тож це викидає чинні деталі."
          }
        },
        {
          key: false, code: "SC", near: false,
          text: {
            en: "Resume the vat-rules session and go straight on with the credit note mapping, since most of the earlier analysis is still accurate.",
            uk: "Відновити сесію vat-rules і одразу перейти до карти кредит-нот, адже більша частина попереднього аналізу досі точна."
          },
          why: {
            en: "Claude would keep reasoning from its old reads of the three changed files without knowing they are out of date.",
            uk: "Claude і далі міркував би на основі старих прочитань трьох змінених файлів, не знаючи, що вони застаріли."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "Fork the vat-rules session with fork_session so the credit note work starts from yesterday's analysis without changing the original session.",
            uk: "Відгалузити сесію vat-rules через fork_session, щоб робота з кредит-нотами почалася від учорашнього аналізу без змін в оригінальній сесії."
          },
          why: {
            en: "Forking is for exploring divergent approaches; the fork inherits the same stale reads of the changed files.",
            uk: "Fork призначений для дослідження різних підходів; відгалуження успадковує ті самі застарілі прочитання змінених файлів."
          }
        }
      ],
      explanation: {
        en: "Resume a named session when its context is mostly still valid, and tell it exactly which files changed so it re-analyzes only those. Here three of 40 files changed and five hours of exploration remain accurate. Starting fresh with a summary is the better choice only when most earlier tool results are stale. Resuming without mentioning the changes leaves Claude reasoning from outdated reads, and forking copies the same stale context into a branch.",
        uk: "Іменовану сесію варто відновлювати, коли її контекст переважно чинний, і точно казати, які файли змінилися, щоб повторно аналізувати лише їх. Тут змінилися три файли з 40, а п'ять годин дослідження лишаються точними. Новий старт зі зведенням кращий лише тоді, коли більшість попередніх результатів інструментів застаріла. Відновлення без згадки про зміни лишає Claude міркувати на основі застарілих прочитань, а fork копіює той самий застарілий контекст у гілку."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/cli-reference", "https://code.claude.com/docs/en/agent-sdk/sessions"]
    },
    {
      id: "S6-23",
      domain: "D2",
      ts: "2.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "Your team owns two validator tools that the contract-review agent can call: check_record, described as \"Checks a record\", and verify_record, described as \"Verifies a record against business data\". Only verify_record matches the invoice against its purchase order in the ERP. In 600 sampled runs, the agent called only check_record for 17% of invoices, and those invoices were never matched. The system prompt says \"validate each invoice before posting\". What is the most likely root cause?",
        uk: "Ваша команда володіє двома інструментами валідатора, які може викликати агент перевірки договорів: check_record з описом «Checks a record» і verify_record з описом «Verifies a record against business data». Лише verify_record звіряє рахунок із його замовленням в ERP. У 600 вибраних запусках агент викликав лише check_record для 17% рахунків, і ці рахунки так і не звірили. Системний промпт каже «validate each invoice before posting». Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The two descriptions are minimal and nearly identical, so nothing tells the model that only verify_record performs the purchase order match.",
            uk: "Обидва описи мінімальні й майже однакові, тож ніщо не підказує моделі, що звірку із замовленням виконує лише verify_record."
          },
          why: {
            en: "Descriptions are the main signal for tool choice; without stated purpose, inputs and outputs, the model treats the tools as interchangeable.",
            uk: "Описи є головним сигналом для вибору інструмента; без зазначеної мети, входів і виходів модель вважає інструменти взаємозамінними."
          }
        },
        {
          key: false, code: "P", near: true,
          text: {
            en: "The system prompt does not name both validator tools or say in which order to call them, so the model stops after the first check.",
            uk: "Системний промпт не називає обидва інструменти валідатора і не каже, у якому порядку їх викликати, тож модель зупиняється після першої перевірки."
          },
          why: {
            en: "A prompt rule could paper over it, but the model still cannot tell from the tools themselves what each one does.",
            uk: "Правило в промпті могло б це прикрити, але модель і далі не може зрозуміти з самих інструментів, що робить кожен із них."
          }
        },
        {
          key: false, code: "WS", near: false,
          text: {
            en: "The agent has too many tools to choose from reliably, so it picks whichever validator happens to appear first in its tool list.",
            uk: "В агента забагато інструментів для надійного вибору, тож він бере той валідатор, який випадково стоїть першим у списку інструментів."
          },
          why: {
            en: "Two similar validators confuse the model regardless of how many other tools exist; the overlap is the problem.",
            uk: "Два схожі валідатори плутають модель незалежно від кількості інших інструментів; проблема саме в перетині."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "The ERP purchase order lookup behind verify_record is slow, so the agent avoids that tool to finish each run more quickly.",
            uk: "Пошук замовлення в ERP, що стоїть за verify_record, повільний, тож агент уникає цього інструмента, щоб швидше завершувати кожен запуск."
          },
          why: {
            en: "The model chooses from descriptions, not from measured latency, and nothing in the logs points to the ERP lookup.",
            uk: "Модель обирає за описами, а не за виміряною затримкою, і ніщо в логах не вказує на пошук в ERP."
          }
        }
      ],
      explanation: {
        en: "Tool descriptions are the primary input the model uses to choose between tools. \"Checks a record\" and \"Verifies a record against business data\" say almost the same thing, so the model cannot tell that only one of them does purchase order matching. The fix is to rename the tools and describe each one's purpose, inputs, outputs and when to use it instead of the other. A prompt rule only works around the ambiguity, the tool count is not the issue, and the model does not see latency.",
        uk: "Описи інструментів є основними вхідними даними, за якими модель обирає між інструментами. «Checks a record» і «Verifies a record against business data» кажуть майже те саме, тож модель не може зрозуміти, що звірку із замовленням робить лише один із них. Виправлення полягає в тому, щоб перейменувати інструменти й описати мету, входи, виходи кожного і коли його вживати замість іншого. Правило в промпті лише обходить двозначність, кількість інструментів тут ні до чого, а затримки модель не бачить."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools", "https://www.anthropic.com/engineering/writing-tools-for-agents"]
    },
    {
      id: "S6-24",
      domain: "D2",
      ts: "2.2",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "Your team's vendor-compliance MCP server returns isError with errorCategory and isRetryable fields. Both a provider timeout, which usually clears on a second try, and a supplier blocked by the compliance team, for example over an expired tax certificate, come back as \"transient\", isRetryable true, \"Check failed\". Last month the agent retried 1,180 blocked-supplier checks four times each, then escalated them as \"compliance service error\", and reviewers looked up every block reason themselves. Two more block reasons arrive next quarter. Which change is most maintainable?",
        uk: "MCP-сервер перевірки постачальників, яким володіє ваша команда, повертає isError із полями errorCategory та isRetryable. І тайм-аут провайдера, який зазвичай минає з другої спроби, і постачальник, заблокований командою комплаєнсу, наприклад через прострочений податковий сертифікат, повертаються як «transient», isRetryable true, «Check failed». Минулого місяця агент повторив 1 180 перевірок заблокованих постачальників по чотири рази кожну, потім ескалював їх як «compliance service error», а рецензенти самі шукали причину кожного блокування. Наступного кварталу додадуться ще дві причини блокування. Яка зміна найпростіша в підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Report each block as errorCategory \"business\" with isRetryable false and a description of the block reason that the agent can pass to reviewers.",
            uk: "Повертати кожне блокування з errorCategory «business», isRetryable false та описом причини блокування, який агент може передати рецензентам."
          },
          why: {
            en: "The server knows a block is final, so marking it there stops the retries, keeps timeouts retryable and gives reviewers the reason; new reasons fit the same fields.",
            uk: "Сервер знає, що блокування остаточне, тож позначка на його боці зупиняє повтори, лишає тайм-аути повторюваними й дає рецензентам причину; нові причини вкладаються в ті самі поля."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Change the text to name the block reason, such as \"Supplier blocked: tax certificate expired\", and leave the category and retry flag as they are.",
            uk: "Змінити текст так, щоб він називав причину блокування, як-от «Supplier blocked: tax certificate expired», а категорію і прапорець повтору залишити як є."
          },
          why: {
            en: "Reviewers would see the reason, but the agent still reads isRetryable true and keeps retrying blocks that can never pass.",
            uk: "Рецензенти побачать причину, але агент і далі читає isRetryable true і повторює блокування, які ніколи не пройдуть."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Add a system prompt rule telling the agent to retry a failed compliance check at most once and then escalate, whatever the error fields say.",
            uk: "Додати до системного промпту правило, що агент повторює невдалу перевірку комплаєнсу щонайбільше раз, а потім ескалює, хоч би що казали поля помилки."
          },
          why: {
            en: "It overrides the error fields from the prompt, still wastes a retry on every block and leaves timeouts fewer tries than they may need.",
            uk: "Це перекриває поля помилки промптом, і далі марнує повтор на кожне блокування і залишає тайм-аутам менше спроб, ніж їм може знадобитися."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Route every failed compliance check straight to the reviewers without any retry, so that they decide case by case what happens next.",
            uk: "Надсилати кожну невдалу перевірку комплаєнсу одразу рецензентам без жодного повтору, щоб вони вирішували в кожному випадку окремо, що робити далі."
          },
          why: {
            en: "Timeouts that a retry would clear land on people, and reviewers still have to look up every block reason by hand.",
            uk: "Тайм-аути, які минули б після повтору, потрапляють до людей, а рецензентам однаково доводиться вручну шукати кожну причину блокування."
          }
        }
      ],
      explanation: {
        en: "Blocking a supplier is a business rule violation, not a passing fault, yet the server labels it transient and retryable, so the agent does exactly what the metadata tells it. The fix belongs where the knowledge is: the server should return a business category, isRetryable false and a plain description of the block reason that the agent can hand to reviewers. New block reasons then fit the same fields. Naming the reason without fixing the flag keeps the retries, a prompt rule fights the metadata, and sending every failure to people wastes their time on timeouts.",
        uk: "Блокування постачальника є порушенням бізнес-правила, а не минущим збоєм, проте сервер позначає його як тимчасове й повторюване, тож агент робить саме те, що кажуть метадані. Виправлення належить туди, де є знання: сервер має повертати бізнес-категорію, isRetryable false і зрозумілий опис причини блокування, який агент може передати рецензентам. Нові причини блокування тоді вкладаються в ті самі поля. Назва причини без виправлення прапорця зберігає повтори, правило в промпті бореться з метаданими, а передавання кожного збою людям марнує їхній час на тайм-аути."
      },
      drift: {
        en: "isError is defined by the MCP specification; errorCategory, isRetryable and the description are a convention the server puts in its result payload, not protocol fields.",
        uk: "isError визначено специфікацією MCP; errorCategory, isRetryable та опис є домовленістю, яку сервер кладе в payload результату, а не полями протоколу."
      },
      refs: ["https://modelcontextprotocol.io/specification/latest/server/tools"]
    },
    {
      id: "S6-25",
      domain: "D2",
      ts: "2.3",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "In the contract-review agent, the extraction subagent can use all 17 of the coordinator's tools, including post_to_erp and nine lookup tools from the three legacy systems. Logs show it picks the wrong lookup tool in 9% of runs, and twice last month it called post_to_erp itself. It needs only the extraction tools and, for about 60% of documents, a supplier lookup. Where should the change be configured?",
        uk: "В агенті перевірки договорів субагент вилучення може використовувати всі 17 інструментів координатора, зокрема post_to_erp і дев'ять інструментів пошуку з трьох застарілих систем. Логи показують, що в 9% запусків він обирає хибний інструмент пошуку, а минулого місяця двічі сам викликав post_to_erp. Йому потрібні лише інструменти вилучення і, приблизно для 60% документів, пошук постачальника. Де слід налаштувати цю зміну?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "In the extraction subagent's AgentDefinition, whose tools field lists only the extraction tools and lookup_supplier, leaving posting with the coordinator.",
            uk: "В AgentDefinition субагента вилучення, чиє поле tools містить лише інструменти вилучення і lookup_supplier, а проведення лишається за координатором."
          },
          why: {
            en: "A scoped tool list removes both the misuse and the selection noise, while keeping the one cross-role lookup it often needs.",
            uk: "Обмежений список інструментів прибирає і зловживання, і шум вибору, зберігаючи один міжрольовий пошук, який часто потрібен."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "In a PreToolUse hook that denies post_to_erp whenever the extraction subagent calls it, leaving the subagent's other tools as they are.",
            uk: "У hook PreToolUse, який відхиляє post_to_erp щоразу, коли його викликає субагент вилучення, а решту інструментів субагента лишає як є."
          },
          why: {
            en: "It reliably stops the posting, but the subagent still chooses among 16 tools and keeps picking the wrong lookup.",
            uk: "Це надійно зупиняє проведення, але субагент і далі обирає з 16 інструментів і продовжує хибити з пошуком."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "In the extraction subagent's system prompt, as a list of the tools it may use and an instruction never to call post_to_erp.",
            uk: "У системному промпті субагента вилучення, у вигляді списку дозволених інструментів та інструкції ніколи не викликати post_to_erp."
          },
          why: {
            en: "The tools stay available, so selection noise remains and the posting ban is only probabilistic.",
            uk: "Інструменти лишаються доступними, тож шум вибору зберігається, а заборона проведення лише ймовірнісна."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "In the coordinator's MCP configuration, by disconnecting the legacy systems' servers so that no agent can choose the wrong lookup tool.",
            uk: "У конфігурації MCP координатора, від'єднавши сервери застарілих систем, щоб жоден агент не міг обрати хибний інструмент пошуку."
          },
          why: {
            en: "It removes lookups that the coordinator and the subagent legitimately need.",
            uk: "Це прибирає пошуки, які законно потрібні і координатору, і субагенту."
          }
        }
      ],
      explanation: {
        en: "Giving an agent many tools outside its role degrades selection and invites misuse. The fix is scoped tool access in the subagent's own definition: the extraction tools plus one cross-role lookup it needs often, with posting kept at the coordinator. A hook on post_to_erp blocks the worst action but leaves 16 tools to choose from, a prompt list leaves every tool available, and disconnecting the legacy servers removes lookups other agents need.",
        uk: "Багато інструментів поза роллю агента погіршують вибір і провокують зловживання. Виправлення полягає в обмеженому доступі до інструментів у власному визначенні субагента: інструменти вилучення плюс один міжрольовий пошук, який часто потрібен, а проведення лишається за координатором. Hook на post_to_erp блокує найгіршу дію, але лишає вибір із 16 інструментів, список у промпті лишає доступними всі інструменти, а від'єднання застарілих серверів прибирає пошуки, потрібні іншим агентам."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents"]
    },
    {
      id: "S6-26",
      domain: "D2",
      ts: "2.4",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "To find which framework agreements and amendments apply to a supplier, the contract-review agent calls search_contracts with guessed keywords, averaging 9 calls and 31,000 tokens per record before it finds the right documents, and 6% of records miss an amendment entirely. The contract repository keeps an index of about 4,800 agreements with supplier ID, type, effective date and status. Your team runs its own MCP server for this repository. What is the most effective change?",
        uk: "Щоб знайти, які рамкові договори й додаткові угоди стосуються постачальника, агент перевірки договорів викликає search_contracts із вгаданими ключовими словами, у середньому 9 викликів і 31 000 токенів на запис, перш ніж знаходить потрібні документи, а 6% записів узагалі пропускають додаткову угоду. Репозиторій договорів веде індекс приблизно 4 800 угод з ID постачальника, типом, датою набуття чинності і статусом. Ваша команда має власний MCP-сервер для цього репозиторію. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Expose the agreement index as an MCP resource, so the agent can see which documents exist for a supplier before calling any search tool.",
            uk: "Відкрити індекс угод як MCP-ресурс, щоб агент бачив, які документи є для постачальника, ще до виклику будь-якого інструмента пошуку."
          },
          why: {
            en: "A resource gives the agent the catalog up front, replacing exploratory searches and showing every amendment that exists.",
            uk: "Ресурс одразу дає агентові каталог, замінює пошукові спроби й показує кожну наявну додаткову угоду."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Expand the search_contracts description with example queries, and tell the agent to search by supplier ID before it tries any keywords.",
            uk: "Розширити опис search_contracts прикладами запитів і сказати агентові шукати за ID постачальника, перш ніж пробувати ключові слова."
          },
          why: {
            en: "Better searches cut some calls, but the agent still has to discover by searching what the index could simply list.",
            uk: "Кращі запити зменшують кількість викликів, але агент і далі мусить шукати те, що індекс міг би просто перелічити."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Add a retrieval subagent that runs many keyword searches in parallel and returns the best-matching agreements to the contract-review agent.",
            uk: "Додати субагента пошуку, який паралельно запускає багато пошуків за ключовими словами й повертає агентові перевірки найвідповідніші угоди."
          },
          why: {
            en: "It adds a component and more searches while still guessing, instead of showing the catalog that already exists.",
            uk: "Це додає компонент і ще більше пошуків, які й далі вгадують, замість показати каталог, що вже існує."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Raise the agent's tool-call budget so it can keep searching until it is sure it has found every amendment for the supplier.",
            uk: "Збільшити бюджет викликів інструментів агента, щоб він шукав доти, доки не буде певен, що знайшов кожну додаткову угоду постачальника."
          },
          why: {
            en: "More searches raise the token cost further, and the agent still cannot know when nothing is left to find.",
            uk: "Більше пошуків ще підвищує витрати токенів, а агент так і не знає, коли шукати вже нічого."
          }
        }
      ],
      explanation: {
        en: "MCP resources let a server expose a content catalog, such as an index of agreements, so the agent sees what is available without exploratory tool calls. Here the index already holds supplier IDs, types and dates, which removes both the guessing and the missed amendments. A richer search description makes each search better but keeps the search loop, a parallel retrieval subagent adds machinery around the same guessing, and a larger call budget raises cost without telling the agent when it has found everything.",
        uk: "MCP-ресурси дають серверу змогу відкрити каталог вмісту, наприклад індекс угод, щоб агент бачив, що доступно, без пошукових викликів інструментів. Тут індекс уже містить ID постачальників, типи й дати, що прибирає і вгадування, і пропущені додаткові угоди. Багатший опис пошуку покращує кожен пошук, але зберігає цикл пошуків, паралельний субагент пошуку додає механізмів навколо того самого вгадування, а більший бюджет викликів підвищує вартість і не каже агентові, коли він знайшов усе."
      },
      drift: null,
      refs: ["https://modelcontextprotocol.io/specification/latest/server/resources"]
    },
    {
      id: "S6-27",
      domain: "D3",
      ts: "3.3",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "The extraction service's repository holds 96 JSON schema files named *.schema.json, spread across 14 folders by country and document type. The team wants Claude Code to follow two conventions whenever it edits one: a field that may be absent from a document is nullable and not required, and every enum has an \"other\" value. The root CLAUDE.md already runs to 380 lines, and most sessions never touch a schema. Where should these conventions go?",
        uk: "Репозиторій сервісу вилучення містить 96 файлів JSON-схем з іменами *.schema.json, розкиданих по 14 папках за країнами й типами документів. Команда хоче, щоб Claude Code дотримувався двох домовленостей щоразу, коли редагує такий файл: поле, якого може не бути в документі, є nullable і не обов'язковим, а кожен enum має значення «other». Кореневий CLAUDE.md уже має 380 рядків, а більшість сесій схем не торкається. Куди слід помістити ці домовленості?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "In a .claude/rules/ file whose YAML frontmatter sets paths: [\"**/*.schema.json\"], so it loads only when Claude works on a schema file.",
            uk: "У файл у .claude/rules/, чий YAML frontmatter задає paths: [\"**/*.schema.json\"], щоб він завантажувався лише тоді, коли Claude працює з файлом схеми."
          },
          why: {
            en: "A glob-scoped rule follows the file type across all 14 folders and stays out of sessions that never open a schema.",
            uk: "Правило з glob-обмеженням іде за типом файлу в усіх 14 папках і не потрапляє в сесії, які не відкривають схем."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "In a CLAUDE.md file placed in each of the 14 folders that hold schema files, with the two conventions copied into every one.",
            uk: "У файлі CLAUDE.md, розміщеному в кожній із 14 папок зі схемами, з обома домовленостями, скопійованими в кожен із них."
          },
          why: {
            en: "It loads only near schemas, but 14 copies drift apart, and every new schema folder needs another copy.",
            uk: "Це завантажується лише поруч зі схемами, але 14 копій розходяться, а кожна нова папка зі схемами потребує ще однієї копії."
          }
        },
        {
          key: false, code: "CV", near: false,
          text: {
            en: "In the root CLAUDE.md under a new heading for schema conventions, so that every session of every developer sees them.",
            uk: "У кореневому CLAUDE.md під новим заголовком для домовленостей щодо схем, щоб їх бачила кожна сесія кожного розробника."
          },
          why: {
            en: "The rules are always applied, but they load into every session and grow a file that is already too long.",
            uk: "Правила застосовуються завжди, але завантажуються в кожну сесію і роздувають файл, який і так задовгий."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "In a project skill that describes the two conventions, which developers invoke before they start editing any schema file.",
            uk: "У skill проєкту, що описує обидві домовленості і який розробники викликають перед тим, як редагувати будь-який файл схеми."
          },
          why: {
            en: "A skill invoked by hand depends on each developer remembering it, so the conventions are not applied automatically.",
            uk: "Skill, який викликають вручну, залежить від того, чи згадає про нього кожен розробник, тож домовленості не застосовуються автоматично."
          }
        }
      ],
      explanation: {
        en: "Path-specific rules in .claude/rules/ load only when Claude works on files that match their glob, which suits conventions tied to a file type spread across many folders. One file with paths: [\"**/*.schema.json\"] covers all 14 folders and stays out of sessions that never open a schema. Per-folder CLAUDE.md copies drift and must be repeated for new folders, the root CLAUDE.md loads into every session, and a manually invoked skill is not applied automatically.",
        uk: "Правила для шляхів у .claude/rules/ завантажуються лише тоді, коли Claude працює з файлами, що відповідають їхньому glob, і це пасує домовленостям, прив'язаним до типу файлу в багатьох папках. Один файл із paths: [\"**/*.schema.json\"] охоплює всі 14 папок і не потрапляє в сесії, що не відкривають схем. Копії CLAUDE.md у кожній папці розходяться й мають повторюватися для нових папок, кореневий CLAUDE.md завантажується в кожну сесію, а skill із ручним викликом не застосовується автоматично."
      },
      drift: {
        en: "Current Claude Code rules load when Claude reads, writes or edits a matching file, not only on edits, and SKILL.md now has its own paths field; .claude/rules/ with paths remains the documented way to load conventions automatically by file type.",
        uk: "У поточному Claude Code правила завантажуються, коли Claude читає, записує чи редагує відповідний файл, а не лише під час редагування, а SKILL.md тепер має власне поле paths; .claude/rules/ з paths лишається задокументованим способом автоматично завантажувати домовленості за типом файлу."
      },
      refs: ["https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S6-28",
      domain: "D3",
      ts: "3.6",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The team's nightly CI job runs claude -p to regenerate regression fixtures from 50 sample documents after each schema change. One night a failing fixture test sent Claude into a cycle of edits and reruns that lasted four hours and cost USD 310 before someone cancelled it. The team wants every run to stop on its own with a result the pipeline can read, and it will not add a separate watchdog service. Given this constraint, which approach is best?",
        uk: "Нічне CI-завдання команди запускає claude -p, щоб після кожної зміни схеми заново згенерувати регресійні фікстури з 50 зразкових документів. Одного разу тест фікстури, що падав, затягнув Claude у цикл правок і перезапусків, який тривав чотири години й коштував 310 USD, поки хтось його не скасував. Команда хоче, щоб кожен запуск зупинявся сам із результатом, який конвеєр може прочитати, і не додаватиме окремого сервісу-сторожа. Який підхід найкращий з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add --max-turns and --max-budget-usd to the claude -p command, so Claude Code itself ends a run that keeps iterating or spending.",
            uk: "Додати --max-turns і --max-budget-usd до команди claude -p, щоб сам Claude Code завершував запуск, який продовжує ітерувати чи витрачати кошти."
          },
          why: {
            en: "The caps stop the run inside Claude Code, and the result reports that a limit was hit, which the pipeline can act on.",
            uk: "Ліміти зупиняють запуск усередині Claude Code, а результат повідомляє, що ліміт досягнуто, і конвеєр може на це зреагувати."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Set the CI job's timeout to 30 minutes, so the runner kills any Claude Code run that goes on longer than that.",
            uk: "Задати тайм-аут CI-завдання 30 хвилин, щоб раннер убивав кожен запуск Claude Code, який триває довше."
          },
          why: {
            en: "It bounds time, but a killed process leaves no result for the pipeline to read, and spend within 30 minutes is still uncapped.",
            uk: "Це обмежує час, але вбитий процес не лишає результату для конвеєра, а витрати в межах 30 хвилин і далі не обмежені."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Add a rule to CLAUDE.md telling Claude to stop and report after three failed attempts to fix the same fixture test.",
            uk: "Додати до CLAUDE.md правило, яке велить Claude зупинитися й звітувати після трьох невдалих спроб виправити той самий тест фікстури."
          },
          why: {
            en: "An instruction is guidance the model may not follow in a long loop; it is not a limit the tool enforces.",
            uk: "Інструкція є настановою, якої модель у довгому циклі може не дотриматися; це не ліміт, який забезпечує інструмент."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Move fixture regeneration to the Message Batches API, whose fixed processing window limits how long any single run can last.",
            uk: "Перенести генерацію фікстур на Message Batches API, чиє фіксоване вікно обробки обмежує тривалість будь-якого окремого запуску."
          },
          why: {
            en: "A batch request is a single API call that cannot run Claude Code's edit-and-test loop, and its window is not a spend cap.",
            uk: "Запит у batch є одним викликом API, який не може виконати цикл правок і тестів Claude Code, а його вікно не є лімітом витрат."
          }
        }
      ],
      explanation: {
        en: "Non-interactive Claude Code runs can carry their own limits: --max-turns caps the number of agentic turns and --max-budget-usd caps the spend, and a run that reaches either ends with a result that says so. That meets the need without a watchdog. A CI timeout kills the process and leaves nothing to read, a CLAUDE.md instruction is guidance rather than an enforced limit, and the Batches API cannot run an iterative edit-and-test session at all.",
        uk: "Неінтерактивні запуски Claude Code можуть мати власні ліміти: --max-turns обмежує кількість агентних кроків, а --max-budget-usd обмежує витрати, і запуск, що досяг будь-якого з них, завершується результатом, який про це повідомляє. Це задовольняє потребу без сторожа. Тайм-аут CI вбиває процес і не лишає що читати, інструкція в CLAUDE.md є настановою, а не обов'язковим лімітом, а Batches API взагалі не може виконати ітеративну сесію правок і тестів."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/cli-reference", "https://code.claude.com/docs/en/headless"]
    },
    {
      id: "S6-29",
      domain: "D4",
      ts: "4.1",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "The pre-check flags anomalies on uploaded invoices in five categories: duplicate invoice number, changed bank details, total above purchase order, tax rate mismatch and unusual wording. Over a month reviewers dismissed 64% of all flags, and 81% of the dismissals were in the unusual wording category. Reviewers now skim past flags, and last week two genuine bank-detail changes were dismissed. Rewriting the criteria for every category will take about three weeks. What should you do first?",
        uk: "Попередня перевірка позначає аномалії в завантажених рахунках за п'ятьма категоріями: повторний номер рахунку, змінені банківські реквізити, сума понад замовлення, невідповідна ставка податку і незвичне формулювання. За місяць рецензенти відхилили 64% усіх позначок, і 81% відхилень припали на категорію незвичного формулювання. Тепер рецензенти лише пробігають позначки очима, і минулого тижня було відхилено дві справжні зміни банківських реквізитів. Переписування критеріїв для всіх категорій займе близько трьох тижнів. Що слід зробити спершу?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Switch off the unusual wording category for now while its criteria are rewritten, and keep the four categories that reviewers can trust.",
            uk: "Тимчасово вимкнути категорію незвичного формулювання, поки її критерії переписують, і залишити чотири категорії, яким рецензенти можуть довіряти."
          },
          why: {
            en: "Removing the main source of noise right away restores attention to the flags that matter, such as bank-detail changes.",
            uk: "Негайне прибирання головного джерела шуму повертає увагу до важливих позначок, як-от змін банківських реквізитів."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Rewrite the criteria for all five categories with concrete examples, then release them together once the three weeks of work are done.",
            uk: "Переписати критерії для всіх п'яти категорій із конкретними прикладами, а потім випустити їх разом, коли три тижні роботи завершаться."
          },
          why: {
            en: "Explicit criteria are the right long-term fix, but three more weeks of noise keep genuine flags being dismissed.",
            uk: "Явні критерії є правильним довгостроковим виправленням, але ще три тижні шуму означають, що справжні позначки й далі відхилятимуть."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Tell the model to be more conservative and to flag only those anomalies it is highly confident are real problems.",
            uk: "Сказати моделі бути обережнішою й позначати лише ті аномалії, щодо яких вона дуже впевнена, що це справжні проблеми."
          },
          why: {
            en: "General calls for caution do not define what counts as an anomaly, so they rarely improve precision.",
            uk: "Загальні заклики до обережності не визначають, що вважати аномалією, тож рідко покращують точність."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Ask reviewers to read every flag in full again, and add a weekly report of how many genuine issues each reviewer dismissed.",
            uk: "Попросити рецензентів знову читати кожну позначку повністю і додати щотижневий звіт про те, скільки справжніх проблем відхилив кожен рецензент."
          },
          why: {
            en: "It puts the burden of the noisy category on reviewers instead of fixing what produces the noise.",
            uk: "Це перекладає тягар шумної категорії на рецензентів замість виправити те, що створює шум."
          }
        }
      ],
      explanation: {
        en: "False positives in one category erode trust in all of them, which is why genuine bank-detail flags are now dismissed. The first step is to disable the high false-positive category temporarily, keeping the categories reviewers can rely on, and then rewrite its criteria explicitly. Waiting three weeks to release everything leaves the noise in place, \"be more conservative\" does not define a category, and pressing reviewers to read more carefully treats the symptom.",
        uk: "Хибні спрацювання в одній категорії підривають довіру до всіх, тому справжні позначки про банківські реквізити тепер відхиляють. Першим кроком слід тимчасово вимкнути категорію з високою часткою хибних спрацювань, залишивши ті, на які рецензенти можуть покластися, а потім явно переписати її критерії. Чекати три тижні, щоб випустити все разом, означає залишити шум, «будь обережнішою» не визначає категорію, а тиск на рецензентів, щоб читали уважніше, лікує симптом."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"]
    },
    {
      id: "S6-30",
      domain: "D4",
      ts: "4.2",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Some purchase orders and invoices state quantities informally, such as \"approx. 2 pallets\", \"half a dozen drums\" or \"a few spare filters\". The schema has a nullable quantity, unit, is_approximate and the original quantity_text. On 400 such lines, the model returned an exact number for 31% of vague phrases, such as 5 for \"a few\", and set is_approximate for only 40% of hedged values, although the prompt says never to guess. A teammate proposes adding three examples of informal phrases with the record each should produce. What is the best assessment?",
        uk: "Деякі замовлення на закупівлю та рахунки вказують кількість неформально, як-от «approx. 2 pallets», «half a dozen drums» чи «a few spare filters». Схема має nullable quantity, unit, is_approximate та початковий quantity_text. На 400 таких рядках модель повернула точне число для 31% розмитих фраз, наприклад 5 для «a few», і встановила is_approximate лише для 40% приблизних значень, хоча промпт каже ніколи не вгадувати. Колега пропонує додати три приклади неформальних фраз із записом, який має вийти для кожної. Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Accept it: examples that map informal phrases to the record, including when to leave the number null and keep the text, curb invented exact values.",
            uk: "Прийняти: приклади, що показують, як неформальні фрази переходять у запис, зокрема коли лишати число null і зберігати текст, стримують вигадані точні значення."
          },
          why: {
            en: "Examples show the judgment a rule cannot: \"half a dozen\" is 6, \"approx. 2\" is 2 marked approximate, and \"a few\" stays null with its text.",
            uk: "Приклади показують судження, якого не дає правило: «half a dozen» означає 6, «approx. 2» означає 2 з позначкою приблизності, а «a few» лишається null зі своїм текстом."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Reject it: add a rule that any quantity not written in digits must be returned as null, so that no number can ever be invented.",
            uk: "Відхилити: додати правило, що будь-яка кількість, записана не цифрами, має повертатися як null, щоб жодне число не могло бути вигаданим."
          },
          why: {
            en: "It stops invented numbers but also discards values that are clear, such as \"half a dozen\", and leaves reviewers to recover them.",
            uk: "Це зупиняє вигадані числа, але й відкидає однозначні значення, як-от «half a dozen», і змушує рецензентів їх відновлювати."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Reject it: restate the no-guessing rule in capitals at the top of the prompt and list the informal phrases that must not be converted.",
            uk: "Відхилити: повторити правило «не вгадувати» великими літерами на початку промпту й перелічити неформальні фрази, які не можна перетворювати."
          },
          why: {
            en: "The prompt already forbids guessing; louder wording and a phrase list do not show the model what a correct record looks like.",
            uk: "Промпт уже забороняє вгадувати; гучніше формулювання і список фраз не показують моделі, як виглядає правильний запис."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Reject it: build a rule-based parser for informal quantities and run it over each document before the model extracts any fields.",
            uk: "Відхилити: створити парсер неформальних кількостей на правилах і проганяти його по кожному документу до того, як модель вилучить поля."
          },
          why: {
            en: "A parser cannot keep up with open-ended phrasing in documents from 14 countries, and it adds a component before the cheap prompt fix is tried.",
            uk: "Парсер не встигне за довільними формулюваннями в документах із 14 країн і додає компонент ще до спроби дешевого виправлення в промпті."
          }
        }
      ],
      explanation: {
        en: "Instructions alone (\"never guess\") have not stopped the model from turning vague phrases into precise figures. Few-shot examples that show how informal quantities map onto the schema, an exact value when the phrase fixes one, the approximate flag when it hedges, and null with the original text when it gives no number, reduce this kind of hallucination and generalize to phrasings the examples never listed. The teammate's proposal is right. A blanket null rule throws away clear values, restating the rule repeats what already fails, and a separate parser is heavier and more brittle than the gap needs.",
        uk: "Самі інструкції («ніколи не вгадувати») не завадили моделі перетворювати розмиті фрази на точні цифри. Few-shot приклади, які показують, як неформальні кількості лягають у схему: точне значення, коли фраза його задає, позначка приблизності, коли вона вагається, і null із початковим текстом, коли числа немає, зменшують такі галюцинації й узагальнюються на формулювання, яких приклади не перелічували. Пропозиція колеги правильна. Загальне правило null відкидає однозначні значення, повтор правила повторює те, що вже не спрацювало, а окремий парсер важчий і крихкіший, ніж потребує ця прогалина."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#use-examples-effectively"]
    },
    {
      id: "S6-31",
      domain: "D4",
      ts: "4.4",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The extraction tools return line items, stated_total and calculated_total, and the validator flags the 3.1% of invoices where the two totals differ. Every flagged record is valid JSON that matches the tool schema; sampling shows line amounts placed in the wrong column and tax counted twice. A teammate proposes enabling strict tool use with strict: true on the extraction tools, arguing that guaranteed schema conformance will eliminate these mismatches. What is the best assessment?",
        uk: "Інструменти вилучення повертають рядки, stated_total і calculated_total, а валідатор позначає 3,1% рахунків, де ці дві суми різняться. Кожен позначений запис є валідним JSON, що відповідає схемі інструмента; вибірка показує суми рядків не в тій колонці й податок, урахований двічі. Колега пропонує ввімкнути strict tool use зі strict: true для інструментів вилучення, стверджуючи, що гарантована відповідність схемі усуне ці розбіжності. Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Reject it: strict mode guarantees valid structure and types, but these are semantic errors inside valid JSON, so the totals check must stay.",
            uk: "Відхилити: strict гарантує валідну структуру й типи, але це семантичні помилки всередині валідного JSON, тож перевірка сум має лишитися."
          },
          why: {
            en: "Schema enforcement removes syntax errors only; values in the wrong field or counted twice still pass it.",
            uk: "Примус схеми прибирає лише синтаксичні помилки; значення не в тому полі чи враховані двічі все одно її проходять."
          }
        },
        {
          key: false, code: "MC", near: true,
          text: {
            en: "Accept it: schema enforcement stops the model from returning a malformed line-item array, which is the most likely source of these column errors.",
            uk: "Прийняти: примус схеми не дає моделі повертати зіпсований масив рядків, а він, найімовірніше, і є джерелом цих помилок у колонках."
          },
          why: {
            en: "Every flagged record already matches the schema, so malformed arrays are not what puts amounts in the wrong column.",
            uk: "Кожен позначений запис уже відповідає схемі, тож не зіпсовані масиви ставлять суми не в ту колонку."
          }
        },
        {
          key: false, code: "SC", near: false,
          text: {
            en: "Accept it and retire the totals check, since a schema-valid response no longer needs a separate arithmetic validation step.",
            uk: "Прийняти і прибрати перевірку сум, адже відповідь, валідна за схемою, більше не потребує окремої арифметичної перевірки."
          },
          why: {
            en: "Removing the check would let the same 3.1% of wrong totals flow into the ERP unnoticed.",
            uk: "Прибирання перевірки пропустило б ті самі 3,1% хибних сум в ERP непоміченими."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Reject it: use a larger model for invoices with many line items, because column errors come from limited reasoning capacity.",
            uk: "Відхилити: використовувати більшу модель для рахунків із багатьма рядками, бо помилки в колонках спричинені обмеженою здатністю міркувати."
          },
          why: {
            en: "Nothing shows a capacity limit; the errors are field placement that validation and feedback can catch and correct.",
            uk: "Ніщо не вказує на межу можливостей; це помилки розміщення полів, які валідація і зворотний зв'язок можуть виявити й виправити."
          }
        }
      ],
      explanation: {
        en: "Tool use with a JSON schema, and strict mode in particular, eliminates syntax and type errors, but it says nothing about whether values sum or sit in the right field. These records already match the schema, so the teammate's proposal would change nothing. Semantic checks such as stated_total against calculated_total must stay, with corrections driven by the specific discrepancy. Retiring the check hides the errors, and a larger model is not indicated by any evidence here.",
        uk: "Tool use зі схемою JSON, і особливо strict, усуває синтаксичні помилки й помилки типів, але нічого не гарантує щодо того, чи сходяться суми й чи стоять значення у правильних полях. Ці записи вже відповідають схемі, тож пропозиція колеги нічого б не змінила. Семантичні перевірки на кшталт stated_total проти calculated_total мають лишитися, а виправлення мають спиратися на конкретну розбіжність. Прибирання перевірки ховає помилки, а більшу модель тут не підтримує жоден доказ."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/structured-outputs", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"]
    },
    {
      id: "S6-32",
      domain: "D4",
      ts: "4.5",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "Finance requires every supplier document to be posted to the ERP within 30 hours of upload, and it wants the Message Batches API discount for the whole pipeline. A batch can take up to 24 hours, and validation and posting take up to 2 hours after results arrive. Today one batch is submitted at 02:00, so a document uploaded at 02:30 can wait nearly 48 hours. Uploads arrive steadily all day. Given this constraint, how often should batches be submitted?",
        uk: "Фінансовий відділ вимагає, щоб кожен документ постачальника проводився в ERP протягом 30 годин після завантаження, і хоче знижку Message Batches API для всього конвеєра. Batch може тривати до 24 годин, а валідація і проведення займають до 2 годин після надходження результатів. Зараз один batch подається о 02:00, тож документ, завантажений о 02:30, може чекати майже 48 годин. Документи надходять рівномірно протягом дня. Як часто слід подавати batch з огляду на це обмеження?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Submit a batch at least every 4 hours, so no document waits more than 4 hours, plus 24 for processing and 2 for posting.",
            uk: "Подавати batch щонайменше кожні 4 години, щоб жоден документ не чекав понад 4 години, плюс 24 на обробку і 2 на проведення."
          },
          why: {
            en: "Four hours of waiting, 24 of processing and 2 of posting add up to 30, so the requirement holds even in the worst case.",
            uk: "Чотири години очікування, 24 обробки і 2 проведення разом дають 30, тож вимога виконується навіть у найгіршому випадку."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Submit a batch every 6 hours, since a 6-hour wait plus the 24-hour processing window exactly meets the 30-hour requirement.",
            uk: "Подавати batch кожні 6 годин, адже 6 годин очікування плюс 24-годинне вікно обробки якраз укладаються у 30 годин."
          },
          why: {
            en: "It forgets the 2 hours of validation and posting, so the worst case reaches 32 hours.",
            uk: "Це забуває про 2 години валідації і проведення, тож найгірший випадок сягає 32 годин."
          }
        },
        {
          key: false, code: "CV", near: false,
          text: {
            en: "Send every document through the synchronous API as soon as it arrives, so that each one is processed and posted within minutes of the supplier's upload.",
            uk: "Надсилати кожен документ через синхронний API одразу після надходження, щоб кожен оброблявся і проводився за лічені хвилини після завантаження постачальником."
          },
          why: {
            en: "It meets the deadline easily but gives up the batch discount that finance requires.",
            uk: "Це легко вкладається в термін, але відмовляється від знижки batch, якої вимагає фінансовий відділ."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Keep the single nightly submission but split it into many smaller batches, which the API then processes within a guaranteed shorter window.",
            uk: "Залишити одне нічне подання, але розбити його на багато менших batch, які API тоді обробляє в гарантовано коротше вікно."
          },
          why: {
            en: "Batches have no latency guarantee shorter than 24 hours, and the nightly wait of up to 24 hours remains.",
            uk: "Batch не мають гарантії затримки, коротшої за 24 години, а нічне очікування до 24 годин лишається."
          }
        }
      ],
      explanation: {
        en: "With batch processing the guaranteed bound is the 24-hour window, not the typical completion time, so the submission interval must leave room for everything else in the deadline. Thirty hours minus 24 for processing minus 2 for validation and posting leaves 4 hours, so batches must go out at least every 4 hours. A 6-hour interval forgets posting time, the synchronous API gives up the required discount, and smaller batches do not come with a shorter guaranteed window.",
        uk: "Для batch-обробки гарантованою межею є 24-годинне вікно, а не типовий час завершення, тож інтервал подання має лишати місце для всього іншого в межах терміну. Тридцять годин мінус 24 на обробку і мінус 2 на валідацію та проведення дають 4 години, тож batch треба подавати щонайменше кожні 4 години. Інтервал у 6 годин забуває про час проведення, синхронний API відмовляється від потрібної знижки, а менші batch не мають коротшого гарантованого вікна."
      },
      drift: {
        en: "Current documentation adds that most batches finish within an hour, but the only bound is still the 24-hour expiry, so deadline planning uses 24 hours.",
        uk: "Поточна документація додає, що більшість batch завершуються протягом години, але єдиною межею й далі є 24-годинне закінчення строку, тож планування термінів спирається на 24 години."
      },
      refs: ["https://platform.claude.com/docs/en/build-with-claude/batch-processing"]
    },
    {
      id: "S6-33",
      domain: "D4",
      ts: "4.6",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "A verifier instance, separate from the extractor, checks each framework contract's 42-field record against the full contract text, about 190 pages, in one request. On a labeled set of 150 contracts with 160 known errors, it caught 41 of 48 in the main terms and 29 of 86 in the pricing and service-level schedules, and only 3 of 26 cases where the main terms and a schedule disagree, such as a 60-day versus a 90-day notice period. Every contract fits well within the context window. What is the most effective change?",
        uk: "Екземпляр-верифікатор, окремий від екстрактора, в одному запиті перевіряє запис кожного рамкового договору з 42 полів за повним текстом договору, близько 190 сторінок. На розміченому наборі зі 150 договорів зі 160 відомими помилками він виявив 41 із 48 в основних умовах і 29 із 86 у додатках із цінами та рівнем обслуговування, і лише 3 із 26 випадків, де основні умови й додаток розходяться, як-от строк повідомлення 60 днів проти 90. Кожен договір вільно вміщується в контекстне вікно. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Check each section in its own pass against the fields drawn from it, then run a separate pass that compares related fields across sections.",
            uk: "Перевіряти кожен розділ в окремому проході за полями, взятими з нього, а потім запускати окремий прохід, що зіставляє пов'язані поля між розділами."
          },
          why: {
            en: "Focused section passes restore attention on the schedules, and only a dedicated cross-section pass sets main terms beside schedules to catch conflicts.",
            uk: "Сфокусовані проходи за розділами повертають увагу до додатків, і лише окремий міжрозділовий прохід ставить основні умови поруч із додатками, щоб виявити конфлікти."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Split the check into passes by field group, such as pricing, dates and parties, with each pass reading the whole contract for its fields.",
            uk: "Розбити перевірку на проходи за групами полів, як-от ціни, дати і сторони, де кожен прохід читає весь договір заради своїх полів."
          },
          why: {
            en: "Fewer fields per pass helps a little, but each pass still spreads its attention over 190 pages, so the schedule misses remain.",
            uk: "Менше полів на прохід трохи допомагає, але кожен прохід і далі розпорошує увагу на 190 сторінок, тож пропуски в додатках залишаються."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Keep the single pass but enable extended thinking with a large budget, so the verifier can reason through every schedule in turn.",
            uk: "Залишити один прохід, але ввімкнути extended thinking із великим бюджетом, щоб верифікатор міг по черзі обміркувати кожен додаток."
          },
          why: {
            en: "More reasoning inside one pass over 190 pages does not narrow what the verifier must attend to at once.",
            uk: "Більше міркувань в одному проході по 190 сторінках не звужує того, на що верифікатор має зважати одночасно."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Have the six reviewers check every schedule field by hand, and keep the single-pass verifier only for the fields from the main terms.",
            uk: "Доручити шістьом рецензентам вручну перевіряти кожне поле з додатків, а верифікатор з одним проходом залишити лише для полів з основних умов."
          },
          why: {
            en: "It moves the largest error group onto six people for every contract and still leaves the conflicts between sections unchecked.",
            uk: "Це перекладає найбільшу групу помилок на шість людей для кожного договору і все одно лишає конфлікти між розділами неперевіреними."
          }
        }
      ],
      explanation: {
        en: "One verification pass over a long contract spreads attention thin: most errors in the main terms are caught, but most schedule errors and nearly all conflicts between sections slip through, even though the text fits the window. Per-section passes give each part focused attention, and a separate integration pass that compares related fields across sections catches the contradictions that no single section shows. Field-group passes still read the whole document each time, extended thinking does not reduce the scope of a single pass, and manual checking of schedules overloads six reviewers.",
        uk: "Один прохід перевірки по довгому договору розпорошує увагу: більшість помилок в основних умовах виявляються, але більшість помилок у додатках і майже всі конфлікти між розділами прослизають, хоча текст уміщується у вікно. Проходи за розділами дають кожній частині сфокусовану увагу, а окремий інтеграційний прохід, що зіставляє пов'язані поля між розділами, виявляє суперечності, яких не видно в жодному окремому розділі. Проходи за групами полів щоразу читають увесь документ, extended thinking не звужує обсягу одного проходу, а ручна перевірка додатків перевантажує шістьох рецензентів."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#chain-complex-prompts"]
    },
    {
      id: "S6-34",
      domain: "D5",
      ts: "5.1",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "Reviewers use a Claude-based assistant for supplier disputes, and a dispute conversation can run for hours. When the conversation nears its context limit, older turns are replaced by a summary. In 40 audited disputes, the assistant later gave wrong figures in 13, for example describing a EUR 4,212.50 overcharge on invoice 8812 as \"a small pricing discrepancy\" and losing the agreed credit date. Where should each dispute's amounts, document numbers and dates be kept?",
        uk: "Рецензенти користуються асистентом на базі Claude для спорів із постачальниками, і розмова про спір може тривати годинами. Коли розмова наближається до межі контексту, старіші репліки замінюються зведенням. У 40 перевірених спорах асистент згодом назвав хибні цифри в 13, наприклад описав переплату 4 212,50 EUR за рахунком 8812 як «a small pricing discrepancy» і загубив узгоджену дату кредиту. Де слід зберігати суми, номери документів і дати кожного спору?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "In a structured case-facts block, kept outside the summarized history and included in full in every request to the assistant.",
            uk: "У структурованому блоці фактів справи, який зберігається поза стиснутою історією і повністю включається в кожен запит до асистента."
          },
          why: {
            en: "Facts that never pass through summarization cannot be blurred by it, and the assistant sees the exact figures every turn.",
            uk: "Факти, які ніколи не проходять через стиснення, не можуть ним розмитися, і асистент щоразу бачить точні цифри."
          }
        },
        {
          key: false, code: "P", near: true,
          text: {
            en: "In the summarization prompt, through an instruction to keep every amount, document number and date exactly as stated.",
            uk: "У промпті для стиснення, через інструкцію зберігати кожну суму, номер документа і дату саме так, як їх названо."
          },
          why: {
            en: "It may reduce losses, but facts still pass through repeated summaries, where each round can drop or round them.",
            uk: "Це може зменшити втрати, але факти й далі проходять через повторні зведення, і кожне з них може їх загубити чи округлити."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "In the full conversation history, by moving to a model with a larger context window so that nothing ever needs summarizing.",
            uk: "У повній історії розмови, перейшовши на модель із більшим вікном контексту, щоб нічого ніколи не доводилося стискати."
          },
          why: {
            en: "Long disputes would eventually fill any window, and figures in the middle of a long history are easily overlooked.",
            uk: "Довгі спори рано чи пізно заповнять будь-яке вікно, а цифри посередині довгої історії легко пропустити."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "In the reviewer's own notes, which they paste back into the conversation whenever the assistant seems to have lost a figure.",
            uk: "У власних нотатках рецензента, які він вставляє назад у розмову щоразу, коли здається, що асистент загубив цифру."
          },
          why: {
            en: "It relies on the reviewer noticing each loss, which is exactly what failed in 13 of 40 disputes.",
            uk: "Це залежить від того, чи помітить рецензент кожну втрату, а саме це й не спрацювало в 13 із 40 спорів."
          }
        }
      ],
      explanation: {
        en: "Progressive summarization compresses exact amounts, dates and document numbers into vague phrases. Transactional facts should live in a persistent case-facts block that sits outside the summarized history and is sent in full with every request. An instruction to the summarizer still runs the facts through lossy rounds, a larger window only postpones the problem and leaves figures lost in the middle, and relying on reviewers to notice losses has already failed.",
        uk: "Поступове стиснення перетворює точні суми, дати й номери документів на розмиті фрази. Транзакційні факти мають жити в постійному блоці фактів справи, який стоїть поза стиснутою історією і надсилається повністю з кожним запитом. Інструкція для стиснення все одно проганяє факти через раунди з втратами, більше вікно лише відкладає проблему і лишає цифри загубленими посередині, а розрахунок на те, що рецензенти помітять втрати, уже не спрацював."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/context-windows"]
    },
    {
      id: "S6-35",
      domain: "D5",
      ts: "5.2",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "lookup_supplier returns every vendor-master record whose name matches the document. For \"Müller GmbH\" it returns three suppliers with different VAT IDs, and the agent picks the one with the most recent invoice. An audit found 37 invoices from the last month posted to the wrong Müller entity, and two payments went to the wrong bank account. Every affected invoice shows the supplier's VAT ID in its header. What is the best recovery strategy going forward?",
        uk: "lookup_supplier повертає кожен запис довідника постачальників, чия назва збігається з документом. Для «Müller GmbH» він повертає трьох постачальників із різними VAT ID, і агент обирає того, в кого найсвіжіший рахунок. Аудит виявив 37 рахунків за останній місяць, проведених не на ту компанію Müller, і два платежі пішли не на той банківський рахунок. Кожен зачеплений рахунок містить VAT ID постачальника в заголовку. Яка найкраща стратегія відновлення надалі?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "On multiple matches, look up again with an identifier from the document, such as the VAT ID, and send the record to reviewers if still ambiguous.",
            uk: "За кількох збігів шукати знову з ідентифікатором із документа, як-от VAT ID, і надсилати запис рецензентам, якщо неоднозначність лишається."
          },
          why: {
            en: "An additional identifier resolves the ambiguity from evidence, and only truly unresolved cases take reviewer time.",
            uk: "Додатковий ідентифікатор розв'язує неоднозначність на основі доказів, і час рецензентів забирають лише справді нерозв'язані випадки."
          }
        },
        {
          key: false, code: "H", near: true,
          text: {
            en: "Send every invoice whose supplier lookup returns more than one match to the reviewers, who then pick the correct supplier entity by hand from the returned list.",
            uk: "Надсилати рецензентам кожен рахунок, для якого пошук постачальника повертає кілька збігів, щоб вони вручну обирали правильну компанію постачальника з поверненого списку."
          },
          why: {
            en: "It stops the wrong postings, but spends reviewer time on cases the VAT ID on the invoice already settles.",
            uk: "Це зупиняє хибні проведення, але витрачає час рецензентів на випадки, які VAT ID у рахунку вже розв'язує."
          }
        },
        {
          key: false, code: "FB", near: false,
          text: {
            en: "Refine the choice by picking the match whose address is closest to the document's, and fall back to the most recent invoice.",
            uk: "Уточнити вибір, обираючи збіг з адресою, найближчою до адреси в документі, а за потреби повертатися до найсвіжішого рахунку."
          },
          why: {
            en: "It is still a heuristic guess, and suppliers in one group often share an address.",
            uk: "Це й далі евристичне вгадування, а постачальники однієї групи часто мають спільну адресу."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Stop posting invoices for any supplier whose name appears more than once in the vendor master until the duplicates are merged.",
            uk: "Припинити проведення рахунків для будь-якого постачальника, чия назва трапляється в довіднику більше одного разу, доки дублікати не об'єднають."
          },
          why: {
            en: "The three Müller records are separate legal entities, not duplicates, and blocking them halts valid payments.",
            uk: "Три записи Müller є окремими юридичними особами, а не дублікатами, і їх блокування зупиняє законні платежі."
          }
        }
      ],
      explanation: {
        en: "When a lookup returns several matches, choosing one by a heuristic such as the most recent invoice is a guess. The agent should ask for or use an additional identifier, here the VAT ID printed on every affected invoice, and escalate only when that still does not yield one match. Sending every multi-match case to reviewers wastes limited capacity, an address heuristic is still guessing, and blocking all suppliers with shared names halts payments to separate, legitimate entities.",
        uk: "Коли пошук повертає кілька збігів, вибір одного за евристикою на кшталт найсвіжішого рахунку є вгадуванням. Агент має запитати або використати додатковий ідентифікатор, тут VAT ID, надрукований у кожному зачепленому рахунку, і ескалювати лише тоді, коли й це не дає одного збігу. Надсилання кожного випадку з кількома збігами рецензентам марнує обмежену пропускну здатність, евристика за адресою лишається вгадуванням, а блокування всіх постачальників зі спільними назвами зупиняє платежі окремим законним компаніям."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S6-36",
      domain: "D5",
      ts: "5.3",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "The supplier-lookup subagent queries the legacy supplier master and, whenever it cannot return a supplier, returns {\"status\": \"lookup unavailable\"}; the coordinator then sends the record to reviewers. Logs for last month's 640 such records show 260 timeouts after the subagent had already matched the supplier name, 230 suppliers absent from the master but listed in the tax registry, another MCP-connected system, and 150 expired credentials. Reviewers resolved 85% within minutes, mostly by repeating the lookup or checking the tax registry. What is the best recovery strategy?",
        uk: "Субагент пошуку постачальників запитує застарілий довідник постачальників і щоразу, коли не може повернути постачальника, повертає {\"status\": \"lookup unavailable\"}; тоді координатор надсилає запис рецензентам. Логи за 640 таких записів минулого місяця показують 260 тайм-аутів уже після того, як субагент зіставив назву постачальника, 230 постачальників, яких немає в довіднику, але які є в податковому реєстрі, іншій системі, під'єднаній через MCP, і 150 прострочених облікових даних. Рецензенти розв'язали 85% із них за лічені хвилини, здебільшого повторивши пошук або перевіривши податковий реєстр. Яка найкраща стратегія відновлення?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Replace the generic status with the failure type, the exact query, any matches found so far and other sources that could answer, such as the tax registry.",
            uk: "Замінити загальний статус на тип збою, точний запит, уже знайдені збіги та інші джерела, які могли б відповісти, як-от податковий реєстр."
          },
          why: {
            en: "The coordinator can then retry timeouts later, ask the tax registry about absent suppliers and alert operations about credentials, instead of sending all 640 to people.",
            uk: "Тоді координатор може повторити тайм-аути пізніше, запитати податковий реєстр про відсутніх постачальників і повідомити операційну команду про облікові дані, а не надсилати всі 640 людям."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Replace the generic status with an error code such as TIMEOUT or AUTH_EXPIRED, and have the coordinator choose between retrying later and escalating based on that code alone.",
            uk: "Замінити загальний статус кодом помилки, як-от TIMEOUT чи AUTH_EXPIRED, і доручити координатору вибирати між повтором пізніше та ескалацією лише за цим кодом."
          },
          why: {
            en: "A code says what failed, but not the partial match, the query or that the tax registry could answer, so the coordinator still cannot redirect the lookup.",
            uk: "Код каже, що саме зламалося, але не дає ні часткового збігу, ні запиту, ні того, що відповісти міг би податковий реєстр, тож координатор і далі не може перенаправити пошук."
          }
        },
        {
          key: false, code: "SC", near: false,
          text: {
            en: "Have the subagent return an empty supplier record on any failure, so that the coordinator can carry on enriching with the fields it already has.",
            uk: "Нехай субагент за будь-якого збою повертає порожній запис постачальника, щоб координатор міг далі збагачувати запис уже наявними полями."
          },
          why: {
            en: "An empty record reads as success, so suppliers that were never checked would move on toward the ERP unnoticed.",
            uk: "Порожній запис виглядає як успіх, тож неперевірені постачальники непомітно рухатимуться далі до ERP."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Have the coordinator stop the nightly run whenever the supplier master fails, and restart it once the master answers normally again.",
            uk: "Нехай координатор зупиняє нічний запуск щоразу, коли довідник постачальників дає збій, і перезапускає його, коли довідник знову нормально відповідає."
          },
          why: {
            en: "One failing system would halt thousands of records that never needed the supplier master.",
            uk: "Одна несправна система зупиняла б тисячі записів, яким довідник постачальників узагалі не був потрібен."
          }
        }
      ],
      explanation: {
        en: "A generic status such as \"lookup unavailable\" tells the coordinator only that something went wrong, so escalation is its single option. Structured error context, with the failure type, the query attempted, partial results and possible alternatives, lets it pick a recovery per case: retry a timeout, reuse a partial match, ask the tax registry about a supplier missing from the master, or report expired credentials to operations. An error code alone still hides the partial data and the alternatives, an empty record silently suppresses the failure, and stopping the run overreacts to one system.",
        uk: "Загальний статус на кшталт «lookup unavailable» повідомляє координатору лише те, що щось пішло не так, тож йому лишається тільки ескалація. Структурований контекст помилки з типом збою, спробуваним запитом, частковими результатами й можливими альтернативами дає змогу вибрати відновлення для кожного випадку: повторити тайм-аут, використати частковий збіг, запитати податковий реєстр про постачальника, якого немає в довіднику, або повідомити операційну команду про прострочені облікові дані. Сам код помилки й далі приховує часткові дані та альтернативи, порожній запис мовчки ховає збій, а зупинка запуску є надмірною реакцією на одну систему."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://modelcontextprotocol.io/specification/latest/server/tools"]
    },
    {
      id: "S6-37",
      domain: "D5",
      ts: "5.4",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "Each quarter, the contract-review coordinator and its three subagents review 380 framework contracts in a run of about 11 hours. Findings stay in the agents' contexts until the coordinator writes the final cross-contract report. Last quarter a host restart at hour 8 lost all of it, and the rerun from scratch missed the ERP posting window by a day. Contracts are independent until the report, and the team wants the next run to survive a crash without redoing finished work. What should you build first?",
        uk: "Щокварталу координатор агента перевірки договорів і три його субагенти перевіряють 380 рамкових договорів за запуск тривалістю близько 11 годин. Висновки зберігаються лише в контекстах агентів, доки координатор не напише підсумковий звіт за всіма договорами. Минулого кварталу перезапуск хоста на восьмій годині знищив усе це, а повторний запуск з нуля пропустив вікно проведення в ERP на добу. До звіту договори незалежні, і команда хоче, щоб наступний запуск пережив збій без повторення вже виконаної роботи. Що слід побудувати насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Have each agent export its state to a known location, and on restart have the coordinator load a manifest and inject each agent's state into its prompt.",
            uk: "Нехай кожен агент експортує свій стан у відоме місце, а після перезапуску координатор завантажує маніфест і вставляє стан кожного агента в його промпт."
          },
          why: {
            en: "Saved state lets every agent resume with its finished contracts and findings, so the report can still be built after a crash.",
            uk: "Збережений стан дає кожному агентові змогу продовжити з уже завершеними договорами й висновками, тож звіт можна зібрати й після збою."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Have the coordinator keep a progress file of finished contract IDs and, after a restart, skip those contracts and process only the remaining ones.",
            uk: "Нехай координатор веде файл прогресу з ID завершених договорів і після перезапуску пропускає ці договори, обробляючи лише решту."
          },
          why: {
            en: "It avoids redoing contracts, but their findings lived only in context and are gone, so the final report would miss them.",
            uk: "Це уникає повторної обробки договорів, але їхні висновки жили тільки в контексті й зникли, тож підсумковий звіт їх не міститиме."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Move the run to a larger and more reliable host with more memory, so that a restart in the middle of the run becomes much less likely.",
            uk: "Перенести запуск на більший і надійніший хост із більшим обсягом пам'яті, щоб перезапуск посеред роботи ставався значно рідше."
          },
          why: {
            en: "A sturdier host makes crashes rarer, but the next one would still wipe out hours of work.",
            uk: "Надійніший хост робить збої рідшими, але наступний однаково знищить години роботи."
          }
        },
        {
          key: false, code: "TM", near: false,
          text: {
            en: "Add an automatic restart that reruns the whole job as soon as the host is back, so that no operator has to notice the crash first.",
            uk: "Додати автоматичний перезапуск, який повторює всю задачу, щойно хост повернеться, щоб нікому не доводилося спершу помічати збій."
          },
          why: {
            en: "Restarting sooner saves the detection delay, but the job still redoes every finished contract and misses the window.",
            uk: "Швидший перезапуск економить час на виявлення, але задача все одно повторює кожен завершений договір і пропускає вікно."
          }
        }
      ],
      explanation: {
        en: "Work that lives only in agents' contexts disappears with the process. For crash recovery, each agent should persist its state, such as finished contracts, findings and pending items, to an agreed location, and on restart the coordinator should read a manifest of those exports and put the relevant state into each agent's prompt, so work continues where it stopped. A list of finished IDs skips the work but loses its findings, a bigger host only makes crashes rarer, and an automatic full rerun still repeats 8 hours.",
        uk: "Робота, що існує лише в контекстах агентів, зникає разом із процесом. Для відновлення після збою кожен агент має зберігати свій стан, як-от завершені договори, висновки й незавершені пункти, у домовлене місце, а координатор після перезапуску має читати маніфест цих експортів і вставляти відповідний стан у промпт кожного агента, щоб робота тривала з місця зупинки. Список завершених ID пропускає роботу, але втрачає її висновки, більший хост лише робить збої рідшими, а автоматичний повний перезапуск однаково повторює 8 годин."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://www.anthropic.com/engineering/multi-agent-research-system"]
    },
    {
      id: "S6-38",
      domain: "D5",
      ts: "5.5",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "Two months ago, records above the calibrated confidence thresholds started posting to the ERP without review, about 5,300 a night. Since then the only quality signal has been reviewer findings on the 700 low-confidence records, which stay steady. Last week a supplier's new invoice template produced wrong tax amounts for 19 days before the supplier complained, and every affected record had cleared the thresholds. What should you do first?",
        uk: "Два місяці тому записи з упевненістю вище відкаліброваних порогів почали проводитися в ERP без перевірки, близько 5 300 за ніч. Відтоді єдиним сигналом якості є знахідки рецензентів у 700 записах із низькою впевненістю, і вони стабільні. Минулого тижня новий шаблон рахунку одного постачальника давав хибні суми податку протягом 19 днів, поки постачальник не поскаржився, і кожен зачеплений запис пройшов пороги. Що слід зробити спершу?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Review a stratified random sample of auto-posted records each night, drawn across document types and supplier groups, to measure error rates and catch new patterns.",
            uk: "Щоночі перевіряти стратифіковану випадкову вибірку автоматично проведених записів за типами документів і групами постачальників, щоб вимірювати частку помилок і ловити нові закономірності."
          },
          why: {
            en: "Sampling the records nobody reviews is the only way to see errors that pass the thresholds, and strata keep small groups visible.",
            uk: "Вибірка з записів, які ніхто не перевіряє, є єдиним способом побачити помилки, що проходять пороги, а страти не дають малим групам загубитися."
          }
        },
        {
          key: false, code: "AG", near: true,
          text: {
            en: "Review a simple random sample of 1% of auto-posted records each night and track their overall error rate over time.",
            uk: "Щоночі перевіряти просту випадкову вибірку з 1% автоматично проведених записів і відстежувати загальну частку помилок у часі."
          },
          why: {
            en: "It watches the right records, but one supplier's template change is a tiny share of 5,300 and would barely appear in an unstratified sample.",
            uk: "Це стежить за правильними записами, але зміна шаблону одного постачальника є крихітною часткою від 5 300 і ледве потрапить у нестратифіковану вибірку."
          }
        },
        {
          key: false, code: "SY", near: false,
          text: {
            en: "Lower the confidence thresholds so that a larger share of each night's records goes to the six reviewers instead of the ERP.",
            uk: "Знизити пороги впевненості, щоб більша частка записів щоночі йшла шести рецензентам, а не в ERP."
          },
          why: {
            en: "The faulty records were rated highly confident, so lower thresholds mostly add reviewer load without catching them.",
            uk: "Хибні записи отримали високу впевненість, тож нижчі пороги здебільшого додають роботи рецензентам, не виявляючи їх."
          }
        },
        {
          key: false, code: "TM", near: false,
          text: {
            en: "Rerun the calibration on a fresh labeled validation set at the next quarterly review, and adjust the thresholds at that point.",
            uk: "Повторити калібрування на свіжому розміченому валідаційному наборі під час наступного квартального перегляду і тоді скоригувати пороги."
          },
          why: {
            en: "Waiting a quarter leaves new error patterns undetected for months, and a fixed set will not contain templates that appear later.",
            uk: "Очікування кварталу лишає нові закономірності помилок непоміченими місяцями, а фіксований набір не міститиме шаблонів, що з'являться пізніше."
          }
        }
      ],
      explanation: {
        en: "Once high-confidence records skip review, errors among them become invisible unless someone looks. Ongoing stratified random sampling of auto-posted records, across document types and supplier groups, measures their real error rate and surfaces new patterns such as a changed template. A simple random sample rarely includes a small group, lowering thresholds misses errors that come with high confidence, and recalibrating once a quarter detects problems far too late.",
        uk: "Щойно записи з високою впевненістю минають перевірку, помилки серед них стають невидимими, якщо ніхто не дивиться. Постійна стратифікована випадкова вибірка автоматично проведених записів за типами документів і групами постачальників вимірює їхню справжню частку помилок і виявляє нові закономірності на кшталт зміненого шаблону. Проста випадкова вибірка рідко охоплює малу групу, зниження порогів пропускає помилки з високою впевненістю, а калібрування раз на квартал виявляє проблеми надто пізно."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S6-39",
      domain: "D5",
      ts: "5.5",
      cognitive: "diagnosis",
      criterion: "most_maintainable",
      stem: {
        en: "Field routing sends any field whose self-reported confidence is below 0.90 to the reviewers. A labeled audit of 3,000 documents shows that iban values rated 0.95 or higher are wrong 6% of the time, while unit_price values rated between 0.70 and 0.90 are right 97% of the time. Reviewers spend 60% of their time confirming correct unit prices. The schema gains new fields every quarter. Which routing design is most maintainable?",
        uk: "Маршрутизація полів надсилає рецензентам кожне поле, чия самооцінена впевненість нижча за 0,90. Розмічений аудит 3 000 документів показує, що значення iban з оцінкою 0,95 і вище хибні в 6% випадків, а значення unit_price з оцінкою від 0,70 до 0,90 правильні в 97% випадків. Рецензенти витрачають 60% часу на підтвердження правильних цін за одиницю. Схема щокварталу отримує нові поля. Який дизайн маршрутизації найпростіший у підтримці?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Calibrate a separate threshold for each field against a labeled validation set, and calibrate every new field the same way before it is routed.",
            uk: "Калібрувати окремий поріг для кожного поля на розміченому валідаційному наборі і так само калібрувати кожне нове поле, перш ніж його маршрутизувати."
          },
          why: {
            en: "Per-field calibration ties each threshold to measured accuracy, and a repeatable procedure covers fields added later.",
            uk: "Калібрування для кожного поля прив'язує поріг до виміряної точності, а повторювана процедура охоплює поля, додані пізніше."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Raise the single global threshold to 0.97, so that more iban values reach the reviewers while one simple rule still covers every field in the schema.",
            uk: "Підняти єдиний глобальний поріг до 0,97, щоб більше значень iban доходило до рецензентів, а одне просте правило й далі охоплювало кожне поле схеми."
          },
          why: {
            en: "It catches more iban errors but sends even more correct unit prices to reviewers, because one number cannot fit fields that differ this much.",
            uk: "Це ловить більше помилок iban, але надсилає рецензентам ще більше правильних цін, бо одне число не пасує полям, які так сильно різняться."
          }
        },
        {
          key: false, code: "UC", near: false,
          text: {
            en: "Tell the model in the prompt to rate its confidence more strictly for bank details than it does for prices and quantities.",
            uk: "Сказати моделі в промпті оцінювати свою впевненість суворіше для банківських реквізитів, ніж для цін і кількостей."
          },
          why: {
            en: "Asking for stricter self-ratings does not make them calibrated, and every new field would need its own wording.",
            uk: "Прохання суворіше оцінювати себе не робить оцінки відкаліброваними, а кожне нове поле потребувало б власного формулювання."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Send every iban and every unit price to the reviewers regardless of confidence, and post all the other fields automatically.",
            uk: "Надсилати рецензентам кожен iban і кожну ціну за одиницю незалежно від упевненості, а решту полів проводити автоматично."
          },
          why: {
            en: "It drops the signal entirely, multiplies the unit price workload and leaves new fields to guesswork.",
            uk: "Це повністю відкидає сигнал, множить роботу з цінами і лишає нові поля на здогад."
          }
        }
      ],
      explanation: {
        en: "Self-reported confidence means different things for different fields, so one global cut-off sends correct values to reviewers and lets wrong ones through. Field-level thresholds calibrated on a labeled validation set route review attention to where errors really are, and repeating that procedure for each new field keeps the design maintainable. A higher global threshold worsens the unit price load, prompting for stricter self-ratings does not calibrate them, and fixed per-field rules ignore the signal entirely.",
        uk: "Самооцінена впевненість означає різне для різних полів, тож один глобальний поріг надсилає рецензентам правильні значення й пропускає хибні. Пороги для кожного поля, відкалібровані на розміченому валідаційному наборі, спрямовують увагу рецензентів туди, де справді є помилки, а повторення цієї процедури для кожного нового поля робить дизайн простим у підтримці. Вищий глобальний поріг погіршує навантаження з цінами, прохання суворіше оцінювати себе не калібрує оцінок, а фіксовані правила для полів повністю ігнорують сигнал."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S6-40",
      domain: "D5",
      ts: "5.6",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "The weekly supplier summary for finance and legal merges values from agreements, amendments and invoices and renders everything as bullet points. A price comparison of 14 line items across three documents becomes 42 bullets, a termination clause with two conditions and an exception is split into fragments that drop the exception, and open findings sit among the rest. Five of six reviewers rebuild the prices in a spreadsheet, and legal found two summaries that misstated termination rights. What is the most effective change?",
        uk: "Щотижневе зведення про постачальника для фінансів і юристів об'єднує значення з договорів, додаткових угод і рахунків і подає все у вигляді маркованих пунктів. Порівняння цін на 14 позицій у трьох документах перетворюється на 42 пункти, положення про припинення з двома умовами й винятком розбивається на фрагменти, що гублять виняток, а відкриті висновки загублені серед решти. П'ятеро з шести рецензентів вручну переносять ціни в електронну таблицю, а юристи знайшли два зведення, що хибно описали право на припинення. Яка зміна найефективніша?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Render the price comparison as a table, the clause terms as short prose that keeps their conditions, and the open findings as a structured list.",
            uk: "Подавати порівняння цін таблицею, положення договору короткою прозою, що зберігає їхні умови, а відкриті висновки структурованим списком."
          },
          why: {
            en: "Each content type gets the form that keeps its meaning: figures stay comparable, clause conditions stay attached and findings stay easy to scan.",
            uk: "Кожен тип вмісту отримує форму, що зберігає його зміст: цифри лишаються порівнюваними, умови не відриваються від положень, а висновки легко переглядати."
          }
        },
        {
          key: false, code: "DP", near: true,
          text: {
            en: "Render the whole summary as one table, with a row for each item and a column for each source, so that every value lines up.",
            uk: "Подавати все зведення однією таблицею з рядком для кожної позиції і стовпцем для кожного джерела, щоб усі значення стояли поруч."
          },
          why: {
            en: "A table fixes the prices, but clause wording with conditions and exceptions does not fit table cells, so the misreadings continue.",
            uk: "Таблиця виправляє ціни, але формулювання положень з умовами й винятками не вміщуються в клітинки, тож хибні прочитання тривають."
          }
        },
        {
          key: false, code: "SY", near: false,
          text: {
            en: "Keep the bullet format but tell the summary step to write longer bullets, so that conditions and exceptions are no longer cut off.",
            uk: "Залишити формат пунктів, але сказати кроку зведення писати довші пункти, щоб умови й винятки більше не обрізалися."
          },
          why: {
            en: "Longer bullets may keep the exception, but 42 price bullets stay hard to compare, so the spreadsheet work continues.",
            uk: "Довші пункти можуть зберегти виняток, але 42 цінові пункти так само важко порівнювати, тож робота з таблицями триває."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Attach the source documents to every summary, so that finance and legal can check the prices and clauses against the originals themselves.",
            uk: "Додавати до кожного зведення вихідні документи, щоб фінанси й юристи самі звіряли ціни та положення з оригіналами."
          },
          why: {
            en: "It moves the reading work back onto finance and legal instead of making the summary itself usable.",
            uk: "Це повертає роботу з читання фінансам і юристам замість того, щоб зробити придатним саме зведення."
          }
        }
      ],
      explanation: {
        en: "Different content needs different forms. Figures that are compared across documents read best as a table, clause terms with conditions and exceptions need prose that keeps them together, and findings that call for action work best as a structured list. Forcing all of it into one format, bullets or a single table, costs some content type its meaning. Longer bullets leave the prices hard to compare, and attaching the sources hands the work back to the readers.",
        uk: "Різний вміст потребує різних форм. Цифри, які порівнюють між документами, найкраще читаються в таблиці, положення з умовами й винятками потребують прози, що тримає їх разом, а висновки, які вимагають дій, найзручніші у вигляді структурованого списку. Якщо втиснути все в один формат, пункти чи одну таблицю, якийсь тип вмісту втрачає зміст. Довші пункти лишають ціни важкими для порівняння, а додавання джерел перекладає роботу на читачів."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    }
  ]
});
