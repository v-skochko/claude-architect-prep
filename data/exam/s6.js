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
    }
  ]
});
