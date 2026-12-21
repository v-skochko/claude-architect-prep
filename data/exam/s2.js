(window.EXAM_BANK = window.EXAM_BANK || []).push({
  scenario: {
    id: "S2",
    title: { en: "Code Generation with Claude Code", uk: "Генерація коду з Claude Code" },
    text: {
      en: "You lead developer tooling for a 14-person team that maintains a TypeScript monorepo for an invoicing platform: a React web app in apps/web, shared packages in packages/, and nine backend services in services/, each with its own SQL migrations. The team uses Claude Code every day for code generation, refactoring, debugging and documentation. The repository already commits a root CLAUDE.md, a .claude/settings.json and a few custom slash commands and skills, and several engineers keep personal configuration in their home directories. Two new hires join next month. The platform team has handed you a list of requirements that range from style preferences to rules with no exceptions. You are also expected to show the team when to plan before editing, how to keep long investigation sessions useful across days, and how to get consistent results from Claude without adding more machinery than a problem needs.",
      uk: "Ви відповідаєте за інструменти розробки в команді з 14 інженерів, яка підтримує TypeScript-монорепозиторій платформи для виставлення рахунків: вебзастосунок на React в apps/web, спільні пакети в packages/ і дев'ять бекенд-сервісів у services/, кожен зі своїми SQL-міграціями. Команда щодня використовує Claude Code для генерації коду, рефакторингу, налагодження й документації. У репозиторії вже закомічено кореневий CLAUDE.md, .claude/settings.json і кілька власних slash-команд і skills, а деякі інженери тримають особисту конфігурацію у своїх домашніх каталогах. Наступного місяця приходять двоє новачків. Платформна команда передала вам список вимог: від стильових уподобань до правил без жодних винятків. Від вас також чекають, що ви покажете команді, коли варто планувати перед змінами, як зберегти користь від довгих дослідницьких сесій протягом кількох днів і як отримувати від Claude стабільні результати, не додаючи більше механізмів, ніж потребує задача."
    }
  },
  items: [
    {
      id: "S2-01",
      domain: "D3",
      ts: "3.1",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Reviewers noticed that 7 of the last 40 functions Claude generated in services/ used deeply nested if/else blocks, while the team prefers early returns. Nesting is still acceptable in the legacy tax engine, lint does not check it, and reviewers fix a slip in seconds. The root CLAUDE.md lists only build and test commands, so the preference is written down nowhere. A teammate proposes a PreToolUse hook that parses every Edit and Write and blocks code nested more than two levels deep. What is the best assessment of this proposal?",
        uk: "Рецензенти помітили, що 7 з останніх 40 функцій, які Claude згенерував у services/, мають глибоко вкладені блоки if/else, хоча команда віддає перевагу ранньому поверненню (early return). У застарілому податковому модулі вкладені гілки досі допустимі, лінтер цього не перевіряє, а рецензенти виправляють такий промах за секунди. Кореневий CLAUDE.md містить лише команди збірки й тестів, тож це уподобання ніде не записане. Колега пропонує хук PreToolUse, який розбирає кожен Edit і Write та блокує код із вкладеністю понад два рівні. Яка оцінка цієї пропозиції найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Decline the hook and add a short line to the project CLAUDE.md that states the early-return preference and the tax-engine exception.",
            uk: "Відмовитися від хука й додати в проєктний CLAUDE.md короткий рядок про перевагу раннього повернення та виняток для податкового модуля."
          },
          why: {
            en: "This is an unwritten preference with exceptions, so it belongs in the shared CLAUDE.md, and the real gap is that nobody wrote it down.",
            uk: "Це незаписане уподобання з винятками, тож йому місце в спільному CLAUDE.md, а справжня прогалина в тому, що його ніхто не записав."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Decline the hook and record the early-return preference in your own CLAUDE.local.md, because a style preference is personal and should stay out of the repository.",
            uk: "Відмовитися від хука й записати перевагу раннього повернення у власний CLAUDE.local.md, бо стильове уподобання особисте й не має потрапляти в репозиторій."
          },
          why: {
            en: "CLAUDE.md is the right kind of mechanism, but CLAUDE.local.md is personal, so the teammates whose sessions produced the nesting would never see it.",
            uk: "Механізм правильного типу, але CLAUDE.local.md особистий, тож колеги, у чиїх сесіях з'являлася вкладеність, його ніколи не побачать."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Accept the hook, because any convention that Claude breaks even occasionally needs a deterministic block that runs on every file write.",
            uk: "Прийняти хук, бо будь-яку конвенцію, яку Claude хоч зрідка порушує, треба детерміновано блокувати під час кожного запису файлу."
          },
          why: {
            en: "Hooks are for rules with no exceptions; this one adds a parser to maintain and would also block the nesting the tax engine is allowed to keep.",
            uk: "Хуки потрібні для правил без винятків; цей додає парсер, який треба підтримувати, і блокуватиме ще й ту вкладеність, яку податковому модулю дозволено зберегти."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Decline the hook and add a deny permission rule to .claude/settings.json that rejects any Edit or Write whose new code contains nested if/else blocks.",
            uk: "Відмовитися від хука й додати в .claude/settings.json правило дозволів deny, яке відхиляє будь-який Edit чи Write, чий новий код містить вкладені блоки if/else."
          },
          why: {
            en: "Permission rules match a tool and a path or command, not the content of the code being written.",
            uk: "Правила дозволів зіставляють інструмент і шлях або команду, а не вміст коду, який пишеться."
          }
        }
      ],
      explanation: {
        en: "TS 3.1 asks you to match the mechanism to the requirement: a preference goes in CLAUDE.md, a prohibition in a settings permission rule, and an action that must run every time in a hook. Here the root cause is that the preference was never written down, and it has exceptions. One line in the shared CLAUDE.md fixes that, while a blocking hook would add a parser to maintain and would also reject code the team allows.",
        uk: "TS 3.1 вимагає підбирати механізм під вимогу: уподобання йде в CLAUDE.md, заборона в правило дозволів у налаштуваннях, а дія, що має виконуватися щоразу, у хук. Тут першопричина в тому, що уподобання ніхто не записав, і воно має винятки. Один рядок у спільному CLAUDE.md це виправляє, а блокувальний хук додасть парсер, який треба підтримувати, і відхилятиме код, який команда дозволяє."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/memory", "https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S2-02",
      domain: "D3",
      ts: "3.1",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "The platform team sets two requirements for Claude Code sessions in this repository. Files under src/generated/ are rebuilt from the OpenAPI spec and must never be edited by Claude. Every file Claude writes or edits must go through pnpm format, because CI rejects unformatted code. Both points have been in CLAUDE.md for a month, yet logs show Claude edited generated files in 3 sessions and skipped formatting in 11 of 60. Given that both requirements must hold for every engineer, including the two new hires, which configuration should you use?",
        uk: "Платформна команда ставить дві вимоги до сесій Claude Code у цьому репозиторії. Файли в src/generated/ перегенеровуються з OpenAPI-специфікації, і Claude ніколи не має їх редагувати. Кожен файл, який Claude пише чи редагує, має проходити через pnpm format, бо CI відхиляє невідформатований код. Обидва пункти вже місяць записані в CLAUDE.md, проте журнали показують, що Claude редагував згенеровані файли у 3 сесіях і пропустив форматування в 11 з 60. З огляду на те, що обидві вимоги мають виконуватися для кожного інженера, зокрема для двох новачків, яку конфігурацію слід використати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "In the committed .claude/settings.json, add a deny permission rule for Edit(src/generated/**) and a PostToolUse hook on Edit|Write that formats the changed file.",
            uk: "У закоміченому .claude/settings.json додати правило дозволів deny для Edit(src/generated/**) і хук PostToolUse на Edit|Write, який форматує змінений файл."
          },
          why: {
            en: "The deny rule blocks the prohibited edits and the hook runs the formatter after every change, and both live in the shared file every clone receives.",
            uk: "Правило deny блокує заборонені редагування, а хук запускає форматер після кожної зміни, і обидва живуть у спільному файлі, який отримує кожен клон."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Add the same deny rule and PostToolUse hook to each engineer's ~/.claude/settings.json, and list that setup step in the onboarding checklist for new hires.",
            uk: "Додати те саме правило deny і хук PostToolUse у ~/.claude/settings.json кожного інженера та внести цей крок налаштування в онбординг-чекліст для новачків."
          },
          why: {
            en: "The mechanisms are right, but user settings are not versioned, so every machine needs manual setup and one missed step leaves a gap.",
            uk: "Механізми правильні, але налаштування користувача не версіонуються, тож кожну машину треба налаштовувати вручну, і один пропущений крок лишає прогалину."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Rewrite both CLAUDE.md notes with NEVER and MUST in capitals, and add a short example of each violation so that Claude takes them seriously.",
            uk: "Переписати обидві нотатки в CLAUDE.md із NEVER і MUST великими літерами й додати короткий приклад кожного порушення, щоб Claude поставився до них серйозно."
          },
          why: {
            en: "Stronger wording is still a request the model can miss, and the logs already show the CLAUDE.md notes failing.",
            uk: "Сильніше формулювання лишається проханням, яке модель може пропустити, а журнали вже показують, що нотатки в CLAUDE.md не спрацьовують."
          }
        },
        {
          key: false, code: "CV", near: false,
          text: {
            en: "Add the deny rule for src/generated/ to .claude/settings.json and a CLAUDE.md line asking Claude to run pnpm format after every edit.",
            uk: "Додати правило deny для src/generated/ у .claude/settings.json і рядок у CLAUDE.md із проханням запускати pnpm format після кожного редагування."
          },
          why: {
            en: "This enforces the prohibition but leaves formatting to the model, which already skipped it in 11 of 60 sessions.",
            uk: "Це гарантує заборону, але залишає форматування на розсуд моделі, яка вже пропустила його в 11 з 60 сесій."
          }
        }
      ],
      explanation: {
        en: "Match each requirement to its mechanism. 'Must never be edited' is a prohibition, so it belongs in a settings permission rule; 'must run on every edit' is an action, so it belongs in a hook. Both need a guarantee that CLAUDE.md cannot give, as the logs show. Putting the rule and the hook in the committed project settings gives every engineer, new hires included, the same enforcement without manual setup.",
        uk: "Кожну вимогу треба зіставити з її механізмом. «Ніколи не редагувати» — це заборона, тож їй місце в правилі дозволів у налаштуваннях; «запускати після кожного редагування» — це дія, тож їй місце в хуку. Обидві потребують гарантії, якої CLAUDE.md дати не може, що й видно з журналів. Правило й хук у закомічених налаштуваннях проєкту дають кожному інженеру, зокрема новачкам, однаковий контроль без ручного налаштування."
      },
      drift: {
        en: "Current docs: Edit deny rules cover Claude's built-in editing tools and some shell commands Claude Code recognizes (such as sed or output redirects), not scripts that write files themselves. Deny rules from a committed .claude/settings.json apply right away, while its hooks start running once each person trusts the folder.",
        uk: "Поточна документація: правила deny для Edit охоплюють вбудовані інструменти редагування Claude і деякі shell-команди, які Claude Code розпізнає (наприклад sed чи перенаправлення виводу), але не скрипти, що самі пишуть файли. Правила deny із закоміченого .claude/settings.json діють одразу, а його хуки починають працювати після того, як кожна людина довірить теку."
      },
      refs: ["https://code.claude.com/docs/en/permissions", "https://code.claude.com/docs/en/hooks"]
    },
    {
      id: "S2-03",
      domain: "D3",
      ts: "3.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The file packages/billing/CLAUDE.md ends with the line @docs/standards/money.md. Its author meant the repository-level file docs/standards/money.md, which requires integer cents and banker's rounding. When Claude edits billing code, it follows the other instructions in packages/billing/CLAUDE.md, such as the error-handling pattern, yet 9 of the last 12 billing changes used floating-point amounts. There is no docs/ folder inside packages/billing/. What is the most likely root cause?",
        uk: "Файл packages/billing/CLAUDE.md закінчується рядком @docs/standards/money.md. Його автор мав на увазі файл рівня репозиторію docs/standards/money.md, який вимагає цілих центів і банківського округлення. Коли Claude редагує код billing, він дотримується інших інструкцій із packages/billing/CLAUDE.md, наприклад шаблону обробки помилок, проте 9 з останніх 12 змін у billing використали для сум числа з рухомою комою. Теки docs/ усередині packages/billing/ немає. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The import path resolves relative to packages/billing/CLAUDE.md, so it points to a file that does not exist; it should read @../../docs/standards/money.md.",
            uk: "Шлях імпорту розв'язується відносно packages/billing/CLAUDE.md, тож вказує на файл, якого не існує; має бути @../../docs/standards/money.md."
          },
          why: {
            en: "Relative @import paths resolve against the file that contains the import, not the working directory or the repository root.",
            uk: "Відносні шляхи @import розв'язуються відносно файлу, що містить імпорт, а не робочого каталогу чи кореня репозиторію."
          }
        },
        {
          key: false, code: "MA", near: true,
          text: {
            en: "Subdirectory CLAUDE.md files load only after Claude works on a file in that directory, so the money rules never reached the context.",
            uk: "CLAUDE.md у підкаталогах завантажуються лише після того, як Claude попрацює з файлом у цьому каталозі, тож правила щодо грошей так і не потрапили в контекст."
          },
          why: {
            en: "On-demand loading is real, but Claude follows the file's other instructions, so the file did load and only its import failed.",
            uk: "Завантаження на вимогу справді існує, але Claude виконує інші інструкції файлу, тож файл завантажився, а не спрацював лише імпорт."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Imports work only for files stored under .claude/, so a standards file kept in docs/ is skipped when the CLAUDE.md file loads.",
            uk: "Імпорт працює лише для файлів у .claude/, тож файл стандартів у docs/ пропускається під час завантаження CLAUDE.md."
          },
          why: {
            en: "An @import can reference files anywhere, such as README.md or a docs/ folder; there is no .claude/ restriction.",
            uk: "@import може посилатися на файли будь-де, наприклад на README.md чи теку docs/; обмеження на .claude/ немає."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "The session context is too full to keep the imported money rules in view, so the team needs a model with a larger context window.",
            uk: "Контекст сесії надто заповнений, щоб утримувати імпортовані правила щодо грошей, тож команді потрібна модель із більшим контекстним вікном."
          },
          why: {
            en: "A broken path is not a capacity problem; a bigger window cannot load a file that the import never finds.",
            uk: "Хибний шлях — не проблема місткості; більше вікно не завантажить файл, якого імпорт так і не знаходить."
          }
        }
      ],
      explanation: {
        en: "In CLAUDE.md, relative @import paths resolve against the file that contains the import. The billing file therefore asks for packages/billing/docs/standards/money.md, which does not exist, so the money rules never load while the rest of the file works. Correcting the path removes the root cause; loading order, file location limits and context size do not explain the evidence that the file's other instructions are followed.",
        uk: "У CLAUDE.md відносні шляхи @import розв'язуються відносно файлу, що містить імпорт. Тому файл billing запитує packages/billing/docs/standards/money.md, якого не існує, і правила щодо грошей не завантажуються, хоча решта файлу працює. Виправлений шлях усуває першопричину; порядок завантаження, обмеження на розташування файлів чи розмір контексту не пояснюють того, що інші інструкції файлу виконуються."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S2-04",
      domain: "D3",
      ts: "3.2",
      cognitive: "tradeoff",
      criterion: "where_to_configure",
      stem: {
        en: "Your team's dependency audit walks 23 package.json files, runs npm ls across the workspaces and prints about 4,000 lines of intermediate output before a 20-line verdict. Today engineers paste the steps into the chat mid-task, and afterwards Claude loses track of the feature they were building. You want to package the audit as /dep-audit so that every engineer has it after git pull and only the verdict comes back to the working session. Where and how should you configure it?",
        uk: "Аудит залежностей у вашій команді обходить 23 файли package.json, запускає npm ls по всіх workspaces і виводить близько 4000 рядків проміжного результату перед вердиктом на 20 рядків. Зараз інженери вставляють кроки в чат посеред задачі, після чого Claude втрачає нитку фічі, над якою вони працювали. Ви хочете оформити аудит як /dep-audit так, щоб кожен інженер отримав його після git pull, а в робочу сесію повертався лише вердикт. Де і як це слід налаштувати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "As .claude/skills/dep-audit/SKILL.md in the repository, with context: fork in the frontmatter so that the audit runs in an isolated sub-agent and returns its summary.",
            uk: "Як .claude/skills/dep-audit/SKILL.md у репозиторії з context: fork у frontmatter, щоб аудит виконувався в ізольованому субагенті й повертав свій підсумок."
          },
          why: {
            en: "Project skills are shared through version control, and context: fork keeps the verbose audit in its own context and returns only the result.",
            uk: "Проєктні skills поширюються через систему контролю версій, а context: fork тримає багатослівний аудит в окремому контексті й повертає лише результат."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "As ~/.claude/skills/dep-audit/SKILL.md in each engineer's home directory, with context: fork in the frontmatter so that the audit output stays out of the session.",
            uk: "Як ~/.claude/skills/dep-audit/SKILL.md у домашньому каталозі кожного інженера з context: fork у frontmatter, щоб вивід аудиту не потрапляв у сесію."
          },
          why: {
            en: "context: fork is right, but a skill in the home directory is personal, so teammates do not get it from git pull.",
            uk: "context: fork тут доречний, але skill у домашньому каталозі особистий, тож колеги не отримають його через git pull."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "As .claude/skills/dep-audit/SKILL.md in the repository, with allowed-tools limited to Read and Bash(npm ls *) so that the audit runs fewer commands and prints less.",
            uk: "Як .claude/skills/dep-audit/SKILL.md у репозиторії з allowed-tools, обмеженим до Read і Bash(npm ls *), щоб аудит запускав менше команд і менше виводив."
          },
          why: {
            en: "allowed-tools governs which tools the skill may use; the audit output would still land in the main conversation.",
            uk: "allowed-tools визначає, якими інструментами може користуватися skill; вивід аудиту однаково потраплятиме в основну розмову."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "As a new section of the root CLAUDE.md, so that the audit procedure is always loaded and Claude can run it whenever an engineer asks.",
            uk: "Як новий розділ кореневого CLAUDE.md, щоб процедура аудиту завжди була завантажена і Claude міг виконати її, щойно інженер попросить."
          },
          why: {
            en: "CLAUDE.md adds the procedure to every session's context and still runs the audit inside the main conversation.",
            uk: "CLAUDE.md додає процедуру в контекст кожної сесії й однаково виконує аудит в основній розмові."
          }
        }
      ],
      explanation: {
        en: "Two requirements decide this: team-wide availability and keeping verbose output out of the working session. Project skills in .claude/skills/ travel with the repository, and context: fork runs the skill in an isolated sub-agent that hands back only its summary. The personal skills folder fails the first requirement, CLAUDE.md fails the second, and allowed-tools controls tool access rather than where the output goes.",
        uk: "Тут вирішують дві вимоги: доступність для всієї команди й те, щоб багатослівний вивід не потрапляв у робочу сесію. Проєктні skills у .claude/skills/ поширюються разом із репозиторієм, а context: fork запускає skill в ізольованому субагенті, який повертає лише підсумок. Особиста тека skills не відповідає першій вимозі, CLAUDE.md не відповідає другій, а allowed-tools керує доступом до інструментів, а не тим, куди потрапляє вивід."
      },
      drift: {
        en: "Current Claude Code merges custom commands into skills (.claude/commands/ files still work). A context: fork skill starts a subagent (general-purpose unless the agent field names another) that does not see the conversation history and runs in the background unless background: false is set. Skill allowed-tools now pre-approves the listed tools rather than restricting them; disallowed-tools is the restriction.",
        uk: "У поточному Claude Code власні команди об'єднано зі skills (файли в .claude/commands/ і далі працюють). Skill із context: fork запускає субагента (general-purpose, якщо поле agent не вказує іншого), який не бачить історії розмови й працює у фоні, якщо не задано background: false. Поле allowed-tools у skill тепер попередньо схвалює перелічені інструменти, а не обмежує їх; обмежує disallowed-tools."
      },
      refs: ["https://code.claude.com/docs/en/skills"]
    },
    {
      id: "S2-05",
      domain: "D3",
      ts: "3.2",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "The root CLAUDE.md has grown to 640 lines, 260 of which describe the release procedure: changelog, version bump, tagging and announcement. Releases happen about twice a month, but those lines load into every session, and memory files now take about 9% of the context window. The release steps change every quarter, while the rest of the file holds coding standards for all work. Which change is most maintainable?",
        uk: "Кореневий CLAUDE.md розрісся до 640 рядків, і 260 з них описують процедуру релізу: changelog, підвищення версії, тегування й оголошення. Релізи бувають приблизно двічі на місяць, але ці рядки завантажуються в кожну сесію, і файли пам'яті вже займають близько 9% контекстного вікна. Кроки релізу змінюються щокварталу, а решта файлу містить стандарти коду для будь-якої роботи. Яка зміна найзручніша для підтримки?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Move the release procedure into a project skill at .claude/skills/release/SKILL.md with argument-hint: [version], and keep only universal standards in CLAUDE.md.",
            uk: "Перенести процедуру релізу в проєктний skill .claude/skills/release/SKILL.md з argument-hint: [version], а в CLAUDE.md залишити лише універсальні стандарти."
          },
          why: {
            en: "A skill loads its full instructions only when it is used, so the procedure stops costing context in unrelated sessions and is versioned in one place.",
            uk: "Skill завантажує свої повні інструкції лише тоді, коли його використовують, тож процедура перестає займати контекст у непов'язаних сесіях і версіонується в одному місці."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Move the release procedure into .claude/rules/release.md without a paths field, so that CLAUDE.md stays short and the steps sit in their own topic file.",
            uk: "Перенести процедуру релізу в .claude/rules/release.md без поля paths, щоб CLAUDE.md лишався коротким, а кроки лежали в окремому тематичному файлі."
          },
          why: {
            en: "Splitting into rules files is valid modularity, but rules without paths load at launch like CLAUDE.md, so the 260 lines still enter every session.",
            uk: "Розбиття на файли rules — коректна модульність, але rules без paths завантажуються під час запуску так само, як CLAUDE.md, тож 260 рядків і далі потрапляють у кожну сесію."
          }
        },
        {
          key: false, code: "WS", near: false,
          text: {
            en: "Move the release procedure into the ~/.claude/CLAUDE.md of the two engineers who usually run releases, so that it leaves the shared file.",
            uk: "Перенести процедуру релізу в ~/.claude/CLAUDE.md двох інженерів, які зазвичай роблять релізи, щоб вона зникла зі спільного файлу."
          },
          why: {
            en: "User-level files are personal and unversioned, so everyone else loses the procedure and each quarterly change must be copied by hand.",
            uk: "Файли рівня користувача особисті й не версіонуються, тож усі інші втрачають процедуру, а кожну щоквартальну зміну доведеться копіювати вручну."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Split the release procedure into five files and reference them from CLAUDE.md with @import, so that they load only when a release is mentioned.",
            uk: "Розбити процедуру релізу на п'ять файлів і підключити їх у CLAUDE.md через @import, щоб вони завантажувалися лише тоді, коли йдеться про реліз."
          },
          why: {
            en: "Imported files are expanded and loaded together with the CLAUDE.md that references them; @import does not load on demand.",
            uk: "Імпортовані файли розгортаються й завантажуються разом із CLAUDE.md, який на них посилається; @import не завантажує на вимогу."
          }
        }
      ],
      explanation: {
        en: "CLAUDE.md is for universal standards that every session needs, while skills hold task-specific workflows that are invoked on demand. A twice-a-month procedure that changes quarterly is such a workflow, so a project skill takes it out of every session's context and keeps one versioned copy; argument-hint shows the version it expects. Rules files without paths and imported files still load at launch, and a user-level file breaks sharing.",
        uk: "CLAUDE.md призначений для універсальних стандартів, потрібних у кожній сесії, а skills містять робочі процеси для конкретних задач, які викликають на вимогу. Процедура, що потрібна двічі на місяць і змінюється щокварталу, саме такий процес, тож проєктний skill прибирає її з контексту кожної сесії й зберігає одну версіоновану копію; argument-hint показує, яку версію він очікує. Файли rules без paths та імпортовані файли все одно завантажуються під час запуску, а файл рівня користувача ламає спільний доступ."
      },
      drift: {
        en: "Current Claude Code merges custom commands into skills, and argument-hint is the hint shown during autocomplete. For a skill Claude may start on its own, the name and description stay in context in every session, and the full SKILL.md loads only when the skill is used.",
        uk: "У поточному Claude Code власні команди об'єднано зі skills, а argument-hint — це підказка, яку показує автодоповнення. Для skill, який Claude може запустити сам, назва й опис присутні в контексті кожної сесії, а повний SKILL.md завантажується лише тоді, коли skill використовують."
      },
      refs: ["https://code.claude.com/docs/en/skills", "https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S2-06",
      domain: "D3",
      ts: "3.3",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Each of the nine services keeps SQL migrations in services/<name>/db/migrations/. The migration conventions (a down script for every change, no column drop in the same release as the code change, timestamped names) are copied into nine per-service CLAUDE.md files, and three copies are now out of date. Two more services are planned. A teammate proposes one .claude/rules/migrations.md whose frontmatter sets paths: [\"services/*/db/migrations/**\"]. What is the best assessment?",
        uk: "Кожен із дев'яти сервісів зберігає SQL-міграції в services/<name>/db/migrations/. Конвенції міграцій (down-скрипт для кожної зміни, жодного видалення колонки в тому самому релізі, що й зміна коду, імена з часовою міткою) скопійовано в дев'ять CLAUDE.md окремих сервісів, і три копії вже застаріли. Заплановано ще два сервіси. Колега пропонує один файл .claude/rules/migrations.md, у frontmatter якого задано paths: [\"services/*/db/migrations/**\"]. Яка оцінка найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Adopt it: one versioned file replaces nine copies, and the glob loads the conventions whenever Claude works on a migration file in any service.",
            uk: "Прийняти: один версіонований файл замінює дев'ять копій, а glob завантажує конвенції щоразу, коли Claude працює з файлом міграції в будь-якому сервісі."
          },
          why: {
            en: "A paths glob matches migration files wherever they live, so one rule covers current and future services and stays out of context for other work.",
            uk: "Glob у paths знаходить файли міграцій, де б вони не лежали, тож одне правило покриває наявні й майбутні сервіси та не займає контекст під час іншої роботи."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Keep the nine per-service CLAUDE.md files but have each one @import a single shared migrations.md, which removes the drift and keeps the current layout.",
            uk: "Залишити дев'ять CLAUDE.md окремих сервісів, але в кожному підключити через @import один спільний migrations.md, що прибирає розбіжності й зберігає поточну структуру."
          },
          why: {
            en: "Imports fix the drift, but a service's CLAUDE.md loads for any file in that service, and every new service needs its own CLAUDE.md with the import.",
            uk: "Імпорт усуває розбіжності, але CLAUDE.md сервісу завантажується для будь-якого файлу в ньому, і кожному новому сервісу потрібен власний CLAUDE.md з імпортом."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Reject it: path-scoped rules load only at session start, so a glob cannot react to the migration file that Claude is editing at the moment.",
            uk: "Відхилити: правила з paths завантажуються лише на старті сесії, тож glob не може зреагувати на файл міграції, який Claude редагує цієї миті."
          },
          why: {
            en: "Path-scoped rules load when Claude reads or edits a matching file; reacting to the file in hand is their purpose.",
            uk: "Правила з paths завантажуються, коли Claude читає чи редагує відповідний файл; реагувати на поточний файл і є їхнім призначенням."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "Reject it: turn the conventions into a /migration skill that engineers invoke before they ask Claude to write a migration.",
            uk: "Відхилити: перетворити конвенції на skill /migration, який інженери викликають, перш ніж просити Claude написати міграцію."
          },
          why: {
            en: "A skill depends on someone remembering to invoke it, while these conventions should apply automatically whenever a migration is touched.",
            uk: "Skill залежить від того, чи хтось не забуде його викликати, а ці конвенції мають застосовуватися автоматично щоразу, коли зачіпають міграцію."
          }
        }
      ],
      explanation: {
        en: "When a convention applies to one kind of file spread across many directories, a .claude/rules/ file with a paths glob is the maintainable choice: a single source of truth that loads only when Claude works on a matching file. Directory-level CLAUDE.md files are bound to directories, so they duplicate content or need a new copy per service, which is what caused the drift here. The teammate's proposal removes that root cause.",
        uk: "Коли конвенція стосується одного типу файлів, розкиданих по багатьох каталогах, файл у .claude/rules/ з glob у paths — найзручніший для підтримки вибір: одне джерело істини, яке завантажується лише тоді, коли Claude працює з відповідним файлом. CLAUDE.md рівня каталогу прив'язані до каталогів, тож або дублюють вміст, або потребують нової копії для кожного сервісу, що й спричинило розбіжності тут. Пропозиція колеги усуває цю першопричину."
      },
      drift: {
        en: "Current SKILL.md also supports a paths field, and Claude may load a skill on its own when its description fits the task. For conventions that must load automatically by file glob, the documented mechanism is still .claude/rules/ with paths, as in the guide.",
        uk: "Поточний SKILL.md теж підтримує поле paths, і Claude може сам завантажити skill, коли його опис пасує до задачі. Для конвенцій, які мають автоматично завантажуватися за glob файлів, задокументованим механізмом, як і в посібнику, лишається .claude/rules/ з paths."
      },
      refs: ["https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S2-07",
      domain: "D3",
      ts: "3.4",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "A production error report shows TypeError: Cannot read properties of undefined (reading 'currency') at formatInvoiceTotal in src/billing/format.ts:88 whenever an invoice has no line items. The agreed fix is to return a zero total in the account's default currency. The function has a test file with 14 passing cases, and no other module is affected. A colleague starts every task in plan mode out of habit. What is the most effective way to handle this fix?",
        uk: "Звіт про помилку з продакшну показує TypeError: Cannot read properties of undefined (reading 'currency') у formatInvoiceTotal в src/billing/format.ts:88 щоразу, коли рахунок не має позицій. Погоджене виправлення — повертати нульову суму у валюті облікового запису за замовчуванням. Для функції є файл тестів із 14 успішними кейсами, а інші модулі не зачеплені. Колега за звичкою починає кожну задачу в plan mode. Який спосіб виконати це виправлення найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Use direct execution: give Claude the stack trace and agreed behaviour, have it add an empty-invoice test, fix the function and run the tests.",
            uk: "Використати пряме виконання: дати Claude stack trace і погоджену поведінку, попросити додати тест для порожнього рахунку, виправити функцію й прогнати тести."
          },
          why: {
            en: "The cause, location and expected behaviour are all known, so a single-function change with a regression test is the proportionate workflow.",
            uk: "Причина, місце й очікувана поведінка відомі, тож зміна однієї функції з регресійним тестом — співмірний робочий процес."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Start in plan mode so that Claude explores the billing module, weighs alternatives and proposes a written plan before it changes formatInvoiceTotal.",
            uk: "Почати в plan mode, щоб Claude дослідив модуль billing, зважив альтернативи й запропонував письмовий план, перш ніж змінювати formatInvoiceTotal."
          },
          why: {
            en: "Plan mode is valid for exploring before changes, but this fix has one location and an agreed outcome, so planning only adds a round trip.",
            uk: "Plan mode доречний для дослідження перед змінами, але це виправлення має одне місце й погоджений результат, тож планування лише додає зайвий цикл."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Ask the Explore subagent to map every access to a currency field across the whole repository first, and then decide on the change from its summary.",
            uk: "Спершу доручити субагенту Explore знайти всі звернення до поля currency в репозиторії, а потім вирішити щодо зміни за його підсумком."
          },
          why: {
            en: "A repository-wide discovery pass is not needed when the stack trace already pins down the one function to change.",
            uk: "Дослідження всього репозиторію не потрібне, коли stack trace уже точно вказує на одну функцію, яку треба змінити."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "Have Claude interview you about invoice edge cases and failure modes before it writes any code, so that nothing is missed in the fix.",
            uk: "Попросити Claude проінтерв'ювати вас про граничні випадки й режими збоїв рахунків, перш ніж писати будь-який код, щоб у виправленні нічого не пропустити."
          },
          why: {
            en: "The interview pattern surfaces open design questions in unfamiliar areas; here the behaviour is already decided.",
            uk: "Шаблон інтерв'ю виявляє відкриті питання дизайну в незнайомих областях; тут поведінку вже вирішено."
          }
        }
      ],
      explanation: {
        en: "Plan mode suits large changes, several valid approaches or architectural decisions; direct execution suits well-scoped changes with a clear cause, such as a single-function bug fix backed by a stack trace. Here the location, cause and expected behaviour are known, so adding a regression test, fixing and running the tests directly is the fastest reliable path. Planning, repository-wide discovery or an interview would add steps that resolve nothing.",
        uk: "Plan mode підходить для великих змін, кількох слушних підходів чи архітектурних рішень; пряме виконання — для чітко окреслених змін із зрозумілою причиною, як-от виправлення однієї функції, підкріплене stack trace. Тут місце, причина й очікувана поведінка відомі, тож додати регресійний тест, виправити й запустити тести напряму — найшвидший надійний шлях. Планування, дослідження всього репозиторію чи інтерв'ю додали б кроки, які нічого не вирішують."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/permission-modes", "https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S2-08",
      domain: "D3",
      ts: "3.5",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "Tonight's one-off import loads 40,000 supplier rows, and you have asked Claude three times to write normalizeSku(). Each prose description, such as 'uppercase it, strip separators, keep the size suffix', produced a different interpretation: one version dropped the -XL suffix, another kept inner spaces, and a third merged the suffix into the code. The script will run once and then be deleted, and its folder has no test setup. What should you do first?",
        uk: "Сьогодні ввечері одноразовий імпорт завантажить 40 000 рядків постачальників, і ви вже тричі просили Claude написати normalizeSku(). Кожен словесний опис, наприклад «переведи у верхній регістр, прибери роздільники, збережи суфікс розміру», дав інше тлумачення: одна версія відкинула суфікс -XL, друга залишила пробіли всередині, а третя злила суфікс із кодом. Скрипт запуститься один раз і буде видалений, а в його теці немає налаштованих тестів. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Give Claude three concrete input/output pairs, such as ab-12 xl → AB12-XL, covering the suffix and spacing cases it got wrong.",
            uk: "Дати Claude три конкретні пари «вхід → вихід», наприклад ab-12 xl → AB12-XL, що покривають випадки із суфіксом і пробілами, де він помилився."
          },
          why: {
            en: "Concrete input/output examples remove the ambiguity that the prose descriptions left open, and they cost one message.",
            uk: "Конкретні приклади входу й виходу усувають неоднозначність, яку лишали словесні описи, і коштують одного повідомлення."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Set up a test suite for normalizeSku() that covers separators, suffixes and spacing, then iterate by sharing each run's failures with Claude until it passes.",
            uk: "Налаштувати набір тестів для normalizeSku(), що покриває роздільники, суфікси й пробіли, а потім ітерувати, передаючи Claude збої кожного запуску, доки тести не пройдуть."
          },
          why: {
            en: "Test-driven iteration works, but building a test harness for a script that runs once, in a folder with no test setup, is more than a first step needs.",
            uk: "Ітерація через тести працює, але будувати тестову інфраструктуру для скрипту, який запуститься один раз, у теці без тестів — більше, ніж потрібно для першого кроку."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "Ask Claude to interview you about SKU formats and supplier quirks before it writes another version of the function.",
            uk: "Попросити Claude проінтерв'ювати вас про формати SKU й особливості постачальників, перш ніж писати ще одну версію функції."
          },
          why: {
            en: "The interview pattern surfaces considerations you have not thought of; here the rules are known and only their wording is ambiguous.",
            uk: "Шаблон інтерв'ю виявляє аспекти, про які ви не подумали; тут правила відомі, неоднозначне лише їхнє формулювання."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Switch the session to a larger model so that it reads the prose description more accurately on the fourth attempt.",
            uk: "Перемкнути сесію на потужнішу модель, щоб з четвертої спроби вона точніше зрозуміла словесний опис."
          },
          why: {
            en: "The problem is an ambiguous specification, not model capability; a stronger model would still have to guess.",
            uk: "Проблема в неоднозначній специфікації, а не в можливостях моделі; потужніша модель однаково мусила б угадувати."
          }
        }
      ],
      explanation: {
        en: "When prose descriptions of a transformation are interpreted inconsistently, two or three concrete input/output examples are the most effective way to pin down the expected result. The root cause here is an ambiguous specification, shown by three different readings of the same sentence. Examples that cover exactly the cases that went wrong resolve it in one message; a test suite is the heavier tool for code that will live on, and a bigger model cannot remove ambiguity.",
        uk: "Коли словесні описи перетворення тлумачаться по-різному, два-три конкретні приклади входу й виходу — найефективніший спосіб зафіксувати очікуваний результат. Першопричина тут — неоднозначна специфікація, що видно з трьох різних тлумачень того самого речення. Приклади, які покривають саме ті випадки, де сталася помилка, вирішують це одним повідомленням; набір тестів — важчий інструмент для коду, який житиме далі, а потужніша модель неоднозначності не усуне."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S2-09",
      domain: "D1",
      ts: "1.7",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Yesterday, in a 90-minute session you named export-perf, Claude profiled the invoice export path and catalogued 31 hot spots with file and line references. No code has changed since. Today you want two written proposals, one for batching the database queries and one for a read-through cache, each starting from that same analysis. Neither proposal's reasoning should leak into the other, and the original analysis must stay untouched. What is the most effective approach?",
        uk: "Учора в 90-хвилинній сесії, яку ви назвали export-perf, Claude профілював шлях експорту рахунків і склав каталог із 31 гарячої точки з посиланнями на файли й рядки. Відтоді код не змінювався. Сьогодні вам потрібні дві письмові пропозиції — одна про пакетування запитів до бази даних, друга про read-through кеш, — і кожна має виходити з того самого аналізу. Міркування однієї пропозиції не мають просочуватися в іншу, а початковий аналіз має лишитися недоторканим. Який підхід найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Resume export-perf twice with forking enabled (fork_session, or --fork-session on the CLI), and develop one proposal in each independent branch.",
            uk: "Двічі відновити export-perf з увімкненим форком (fork_session або --fork-session у CLI) і розробити по одній пропозиції в кожній незалежній гілці."
          },
          why: {
            en: "Forking gives each proposal its own session that starts from the full, still-valid analysis, while the original session stays unchanged.",
            uk: "Форк дає кожній пропозиції окрему сесію, що стартує з повного й досі актуального аналізу, а початкова сесія лишається незмінною."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Start two new sessions, paste a structured summary of the 31 hot spots into each, and develop one proposal per session.",
            uk: "Почати дві нові сесії, вставити в кожну структурований підсумок 31 гарячої точки й розробити по одній пропозиції в кожній сесії."
          },
          why: {
            en: "A fresh session with a summary is the right move when earlier tool results are stale; here they are current, and a summary drops detail.",
            uk: "Нова сесія з підсумком доречна, коли попередні результати інструментів застаріли; тут вони актуальні, а підсумок втрачає деталі."
          }
        },
        {
          key: false, code: "CV", near: false,
          text: {
            en: "Resume export-perf, develop the batching proposal, then ask for the caching proposal in the same session so that both reuse the full analysis.",
            uk: "Відновити export-perf, розробити пропозицію з пакетуванням, а потім у тій самій сесії попросити пропозицію з кешем, щоб обидві використали повний аналіз."
          },
          why: {
            en: "One shared session keeps the analysis but lets the first proposal's reasoning shape the second, which the stem rules out.",
            uk: "Одна спільна сесія зберігає аналіз, але дає міркуванням першої пропозиції впливати на другу, що умова прямо виключає."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Rename export-perf with /rename before each proposal, since giving a session a new name saves a separate copy of it under that name.",
            uk: "Перед кожною пропозицією перейменовувати export-perf через /rename, оскільки нова назва сесії зберігає її окрему копію під цією назвою."
          },
          why: {
            en: "/rename only changes the session's display name; it does not copy or branch the conversation.",
            uk: "/rename лише змінює відображувану назву сесії; він не копіює й не розгалужує розмову."
          }
        }
      ],
      explanation: {
        en: "fork_session creates independent branches from a shared analysis baseline, which is exactly what comparing two approaches needs. Named resumption brings back the full analysis, and because no code has changed, that context is still valid, so starting fresh with a summary would only lose detail. Forking keeps each proposal's reasoning separate and leaves the original session intact, which a single continued session cannot do.",
        uk: "fork_session створює незалежні гілки від спільної бази аналізу, а саме це й потрібно для порівняння двох підходів. Відновлення за назвою повертає повний аналіз, і оскільки код не змінювався, цей контекст досі актуальний, тож новий старт із підсумком лише втратив би деталі. Форк тримає міркування кожної пропозиції окремо й залишає початкову сесію недоторканою, чого одна продовжена сесія зробити не може."
      },
      drift: {
        en: "Current Claude Code names a session with -n/--name or /rename and resumes it with --resume <name>; adding --fork-session gives the resumed session a new ID (Agent SDK: fork_session in Python, forkSession in TypeScript, together with resume). Inside a session, /branch and /fork do something similar. A fork copies the conversation, not the files on disk.",
        uk: "У поточному Claude Code сесію називають через -n/--name або /rename і відновлюють через --resume <name>; прапорець --fork-session дає відновленій сесії новий ID (в Agent SDK: fork_session у Python, forkSession у TypeScript, разом із resume). Усередині сесії схоже працюють /branch і /fork. Форк копіює розмову, а не файли на диску."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/sessions", "https://code.claude.com/docs/en/cli-reference"]
    },
    {
      id: "S2-10",
      domain: "D1",
      ts: "1.7",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "On Monday, in a session named refund-retry, Claude read 22 files and traced a duplicate-refund bug to the retry path. On Tuesday morning a teammate's merged pull request rewrote 2 of those files, retry.ts and queue.ts; the other 20 are unchanged. You run claude --resume refund-retry to continue the investigation. What should you do first?",
        uk: "У понеділок у сесії refund-retry Claude прочитав 22 файли й простежив баг із подвійним поверненням коштів до логіки повторних спроб. У вівторок зранку змерджений pull request колеги переписав 2 з цих файлів, retry.ts і queue.ts; решта 20 не змінилися. Ви запускаєте claude --resume refund-retry, щоб продовжити розслідування. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Tell the resumed session that retry.ts and queue.ts changed in the merged pull request, and have Claude re-read just those two files.",
            uk: "Повідомити відновленій сесії, що retry.ts і queue.ts змінилися в змердженому pull request, і попросити Claude перечитати лише ці два файли."
          },
          why: {
            en: "Most of the earlier context is still valid, so naming the changed files lets Claude re-analyse only what is stale.",
            uk: "Більша частина попереднього контексту досі актуальна, тож назва змінених файлів дає Claude змогу переаналізувати лише застаріле."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Close the session, start a new one seeded with a structured summary of Monday's findings, and let Claude re-read whichever files it decides it needs.",
            uk: "Закрити сесію, почати нову зі структурованим підсумком понеділкових висновків і дозволити Claude перечитати ті файли, які, на його думку, йому знадобляться."
          },
          why: {
            en: "Starting fresh with a summary fits when most tool results are stale; here 20 of 22 files are unchanged, so it throws away valid context.",
            uk: "Новий старт із підсумком доречний, коли більшість результатів інструментів застаріла; тут 20 з 22 файлів не змінилися, тож це викидає актуальний контекст."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Continue the investigation directly, because resuming a session reloads the current contents of every file Claude read on Monday.",
            uk: "Продовжити розслідування одразу, бо відновлення сесії перезавантажує поточний вміст кожного файлу, який Claude прочитав у понеділок."
          },
          why: {
            en: "A resumed session restores the conversation as it was, including the old file contents, and does not refresh them.",
            uk: "Відновлена сесія повертає розмову такою, якою вона була, разом зі старим вмістом файлів, і не оновлює його."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Add a SessionStart hook that makes Claude re-read all 22 files whenever any session is resumed, then continue the investigation.",
            uk: "Додати хук SessionStart, який змушує Claude перечитувати всі 22 файли щоразу, коли відновлюється будь-яка сесія, а потім продовжити розслідування."
          },
          why: {
            en: "A hook that rereads every file on every resume adds machinery and repeats work for 20 unchanged files.",
            uk: "Хук, що перечитує всі файли під час кожного відновлення, додає механізм і повторює роботу для 20 незмінених файлів."
          }
        }
      ],
      explanation: {
        en: "Resume when the earlier context is mostly valid, and tell the agent exactly which files changed so that it re-analyses them instead of trusting stale tool results. With 20 of 22 files unchanged, a targeted note is the lightest fix and keeps Monday's reasoning. A fresh session with a summary is the better choice only when most results are stale, and a resumed session never refreshes file contents by itself.",
        uk: "Відновлюйте сесію, коли попередній контекст здебільшого актуальний, і точно називайте агенту змінені файли, щоб він переаналізував їх, а не покладався на застарілі результати інструментів. Коли 20 з 22 файлів не змінилися, точкова примітка — найлегше виправлення, яке зберігає понеділкові міркування. Нова сесія з підсумком краща лише тоді, коли застаріла більшість результатів, а відновлена сесія сама ніколи не оновлює вміст файлів."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/sessions", "https://code.claude.com/docs/en/cli-reference"]
    },
    {
      id: "S2-11",
      domain: "D2",
      ts: "2.5",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "Claude must change the timeout in only the third of four retryPolicy blocks in config/queues.ts, a 900-line file. The four blocks are identical, and the nearest unique line is about 70 lines above the third block. Claude's first Edit call failed because its anchor text matched 4 places, and a second attempt with a longer anchor failed on a whitespace mismatch. Which recovery is best?",
        uk: "Claude має змінити timeout лише в третьому з чотирьох блоків retryPolicy у config/queues.ts — файлі на 900 рядків. Усі чотири блоки однакові, а найближчий унікальний рядок розташований приблизно на 70 рядків вище за третій блок. Перший виклик Edit не вдався, бо текст-якір збігся в 4 місцях, а друга спроба з довшим якорем зламалася на розбіжності в пробілах. Яке відновлення найкраще?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Read the whole file, change only the third block's timeout in the loaded content, then Write the full file back and check the diff.",
            uk: "Прочитати весь файл, змінити timeout лише в третьому блоці завантаженого вмісту, потім записати повний файл через Write і перевірити diff."
          },
          why: {
            en: "When Edit cannot find a unique anchor, Read followed by Write is the reliable fallback, and the diff confirms that only one block changed.",
            uk: "Коли Edit не може знайти унікальний якір, Read і потім Write — надійний запасний шлях, а diff підтверджує, що змінився лише один блок."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Repeat the Edit call with replace_all set to true, since the four blocks share the same text and the change itself is small.",
            uk: "Повторити виклик Edit із replace_all: true, оскільки чотири блоки мають однаковий текст, а сама зміна невелика."
          },
          why: {
            en: "replace_all is a real option, but it would change all four blocks while only the third must change.",
            uk: "replace_all справді існує, але змінить усі чотири блоки, тоді як змінити треба лише третій."
          }
        },
        {
          key: false, code: "WK", near: false,
          text: {
            en: "Have Claude run sed -i through Bash against the line number of the third block's timeout value instead of using Claude's built-in file tools.",
            uk: "Попросити Claude запустити sed -i через Bash за номером рядка зі значенням timeout у третьому блоці замість вбудованих файлових інструментів."
          },
          why: {
            en: "A shell edit by line number sidesteps the documented file tools and silently hits the wrong line if the file shifts.",
            uk: "Редагування через shell за номером рядка оминає задокументовані файлові інструменти й непомітно влучить не в той рядок, якщо файл зсунеться."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Keep retrying Edit with progressively longer anchors, up to ten more attempts, until one of them matches exactly once.",
            uk: "Повторювати Edit із дедалі довшими якорями, до десяти додаткових спроб, поки якийсь не збіжеться рівно один раз."
          },
          why: {
            en: "More retries of a strategy that has already failed twice add cost without addressing why the anchor is not unique.",
            uk: "Нові повтори стратегії, що вже двічі провалилася, додають витрат і не усувають причину неунікальності якоря."
          }
        }
      ],
      explanation: {
        en: "Edit needs an anchor that occurs exactly once. When the target text repeats and a longer anchor is impractical or keeps failing, the guide's fallback is to Read the full file and Write the modified version, which makes the change deterministic however often the text repeats. replace_all fits only when every occurrence should change, and shell edits or endless retries bypass the documented approach.",
        uk: "Edit потребує якоря, який трапляється рівно один раз. Коли цільовий текст повторюється, а довший якір непрактичний або раз у раз не спрацьовує, запасний шлях за посібником — Read усього файлу й Write зміненої версії, що робить зміну детермінованою незалежно від кількості повторів. replace_all годиться, лише коли треба змінити всі входження, а shell-редагування чи нескінченні повтори оминають задокументований підхід."
      },
      drift: {
        en: "Current docs say that when old_string matches more than once, Claude either supplies a longer string with enough surrounding context or sets replace_all: true. Read plus Write remains the fallback when neither fits, as here.",
        uk: "Поточна документація каже, що коли old_string збігається більше одного разу, Claude або подає довший рядок із достатнім контекстом, або задає replace_all: true. Read і Write лишаються запасним шляхом, коли не підходить жоден із цих варіантів, як тут."
      },
      refs: ["https://code.claude.com/docs/en/tools-reference"]
    },
    {
      id: "S2-12",
      domain: "D2",
      ts: "2.5",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "Before deleting formatCents(), you asked Claude to find every caller. It ran a content search for formatCents( and reported 14 call sites, all of which you migrated; the search returned 14 matches with no truncation notice. After the deletion, the build failed in 9 more files. Each of them imports toDisplayAmount from src/lib/money/index.ts, which re-exports formatCents under that name. What is the most likely root cause?",
        uk: "Перед видаленням formatCents() ви попросили Claude знайти всі місця виклику. Він виконав пошук за вмістом formatCents( і повідомив про 14 викликів, які ви всі перенесли; пошук повернув 14 збігів без жодної позначки про обрізання. Після видалення збірка впала ще в 9 файлах. Кожен із них імпортує toDisplayAmount із src/lib/money/index.ts, який реекспортує formatCents під цією назвою. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Claude searched only for the original name instead of first listing the names the wrapper module exports and then searching for each of them.",
            uk: "Claude шукав лише за початковою назвою, замість того щоб спершу перелічити назви, які експортує модуль-обгортка, а потім шукати кожну з них."
          },
          why: {
            en: "Callers that use an alias never contain the original name, so tracing usage through a wrapper means listing its exports and searching for each.",
            uk: "Виклики через псевдонім не містять початкової назви, тож відстеження використання через обгортку означає перелічити її експорти й шукати кожен."
          }
        },
        {
          key: false, code: "MA", near: true,
          text: {
            en: "The content search output was capped at a result limit, so the remaining call sites were cut from what Claude reported.",
            uk: "Вивід пошуку за вмістом обмежився лімітом результатів, тож решту місць виклику було відрізано від того, що повідомив Claude."
          },
          why: {
            en: "Result limits do exist, but the stem shows a complete set of 14 matches with no truncation notice.",
            uk: "Ліміти результатів справді існують, але умова показує повний набір із 14 збігів без позначки про обрізання."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Claude used Grep where Glob was needed; a path pattern such as **/*money* would have found every caller of the function.",
            uk: "Claude використав Grep там, де потрібен був Glob; шаблон шляху на кшталт **/*money* знайшов би всі виклики функції."
          },
          why: {
            en: "Glob matches file paths, not file contents, so it cannot find call sites.",
            uk: "Glob зіставляє шляхи файлів, а не їхній вміст, тож знайти місця виклику він не може."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "The repository is too large for one session's context, so Claude needed a model with a larger context window to see every call.",
            uk: "Репозиторій завеликий для контексту однієї сесії, тож Claude потребував моделі з більшим контекстним вікном, щоб побачити всі виклики."
          },
          why: {
            en: "The 9 missed files were never in the search results; more context would not make a search for the wrong name find them.",
            uk: "9 пропущених файлів ніколи не потрапляли в результати пошуку; більший контекст не змусить пошук за не тією назвою їх знайти."
          }
        }
      ],
      explanation: {
        en: "Grep finds content and Glob finds file paths, but either finds only what you ask for. A wrapper module that re-exports a function under another name hides its callers from a search for the original name. The reliable method is to identify every name the wrapper exports first, then search for each one. The evidence, a complete result set and 9 misses that all use the alias, points at the search target, not at the tool or the context size.",
        uk: "Grep шукає вміст, а Glob — шляхи файлів, але кожен знаходить лише те, що ви попросили. Модуль-обгортка, що реекспортує функцію під іншою назвою, ховає її виклики від пошуку за початковою назвою. Надійний метод — спершу визначити всі назви, які експортує обгортка, а потім шукати кожну. Факти — повний набір результатів і 9 пропусків, що всі використовують псевдонім, — вказують на ціль пошуку, а не на інструмент чи розмір контексту."
      },
      drift: {
        en: "Current Claude Code docs say that on macOS, Linux and WSL the Glob and Grep tools are left out of the default tool set and Claude searches with embedded find and grep through Bash; on Windows the tools are present. The content-versus-path distinction is unchanged.",
        uk: "Поточна документація Claude Code каже, що на macOS, Linux і WSL інструменти Glob і Grep не входять до типового набору, і Claude шукає через вбудовані find і grep у Bash; у Windows ці інструменти є. Різниця між пошуком за вмістом і за шляхом не змінилася."
      },
      refs: ["https://code.claude.com/docs/en/tools-reference"]
    },
    {
      id: "S2-13",
      domain: "D4",
      ts: "4.2",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Your project's /review-diff skill tells Claude to report each finding as location, issue, severity and suggested fix, and its SKILL.md already contains a 15-line description of that format. Engineers run it in their interactive sessions and paste the findings into pull request comments. Across the last 50 runs, 18 answered in prose paragraphs, 9 left out severity, and similar missing null checks were rated anywhere from low to high. What is the most effective way to make the output consistent?",
        uk: "Проєктний skill /review-diff просить Claude подавати кожну знахідку як місце, проблему, серйозність і пропоноване виправлення, а його SKILL.md уже містить 15-рядковий опис цього формату. Інженери запускають його у своїх інтерактивних сесіях і вставляють знахідки в коментарі до pull request. З останніх 50 запусків 18 відповіли суцільним текстом, 9 пропустили серйозність, а схожі відсутні перевірки на null отримували оцінку від низької до високої. Який спосіб зробити вивід стабільним найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add two or three example findings to SKILL.md in the exact format, including a missing null check rated with the team's severity and reason.",
            uk: "Додати в SKILL.md два-три приклади знахідок у точному форматі, зокрема відсутню перевірку на null з оцінкою серйозності, яку ставить команда, і причиною такої оцінки."
          },
          why: {
            en: "Few-shot examples give consistent format where detailed instructions alone vary, and a rated example anchors the severity judgment.",
            uk: "Few-shot приклади дають стабільний формат там, де самі детальні інструкції не допомагають, а приклад з оцінкою задає орієнтир для серйозності."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Switch the review to claude -p with --output-format json and a --json-schema that requires all four fields for every finding.",
            uk: "Перевести рецензію на claude -p з --output-format json і --json-schema, що вимагає всіх чотирьох полів для кожної знахідки."
          },
          why: {
            en: "--json-schema suits print-mode pipelines, but engineers run this skill interactively, and a schema enforces fields without calibrating severity.",
            uk: "--json-schema годиться для конвеєрів у print-режимі, але інженери запускають цей skill інтерактивно, а схема гарантує поля, не калібруючи серйозність."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Add a Stop hook that runs a script to parse Claude's reply and rebuild it into the four-field layout before engineers copy it into comments.",
            uk: "Додати хук Stop, який запускає скрипт, що розбирає відповідь Claude й перебудовує її у формат із чотирьох полів, перш ніж інженери скопіюють її в коментарі."
          },
          why: {
            en: "A parsing script adds machinery, cannot fix inconsistent severity ratings and breaks when the reply comes back as prose.",
            uk: "Скрипт-парсер додає механізм, не виправляє непослідовні оцінки серйозності й ламається, коли відповідь приходить суцільним текстом."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Run the review three times for every diff and keep the severity that most of the runs agree on for each finding.",
            uk: "Запускати рецензію тричі для кожного diff і для кожної знахідки залишати ту серйозність, на якій зійшлася більшість запусків."
          },
          why: {
            en: "Majority voting triples the cost and averages inconsistent judgments instead of showing what the team means by each severity.",
            uk: "Голосування більшістю потроює вартість і усереднює непослідовні оцінки замість того, щоб показати, що команда має на увазі під кожним рівнем серйозності."
          }
        }
      ],
      explanation: {
        en: "When detailed format instructions still produce inconsistent output, few-shot examples are the most effective fix: they show the exact layout and demonstrate the judgment behind ambiguous cases. The 15-line description already exists, so more instructions will not help. Two or three findings that show the format and a calibrated severity address both the layout drift and the rating drift with one small change.",
        uk: "Коли детальні інструкції щодо формату все одно дають непослідовний вивід, few-shot приклади — найефективніше виправлення: вони показують точний формат і демонструють судження в неоднозначних випадках. 15-рядковий опис уже є, тож нові інструкції не допоможуть. Дві-три знахідки, що показують формат і відкалібровану серйозність, однією невеликою зміною усувають і розкид формату, і розкид оцінок."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", "https://code.claude.com/docs/en/skills"]
    },
    {
      id: "S2-14",
      domain: "D5",
      ts: "5.4",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "This week you are mapping a legacy reconciliation module of about 180 files before a rewrite, across several sessions. By the afternoon of day 2, after two automatic compactions, Claude's answers refer to 'the usual repository pattern' instead of the LedgerSyncWorker and DriftCalculator classes it traced on day 1. The findings must carry over from one day's session to the next, and two teammates need to review them before the rewrite starts. Given these constraints, which approach should you use?",
        uk: "Цього тижня ви в кількох сесіях складаєте карту застарілого модуля звірки приблизно зі 180 файлів перед його переписуванням. У другій половині другого дня, після двох автоматичних компакцій, відповіді Claude посилаються на «звичайний шаблон репозиторію» замість класів LedgerSyncWorker і DriftCalculator, які він простежив першого дня. Висновки мають переходити із сесії одного дня в сесію наступного, а двоє колег мають переглянути їх до початку переписування. З огляду на ці обмеження, який підхід слід використати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Have Claude keep key findings in a scratchpad file such as docs/recon-notes.md as it goes, and point it to that file before each question.",
            uk: "Попросити Claude записувати ключові висновки у файл-чернетку, наприклад docs/recon-notes.md, по ходу роботи й відсилати його до цього файлу перед кожним питанням."
          },
          why: {
            en: "A scratchpad file persists across compactions and sessions, counters drift toward generic answers, and is something teammates can read.",
            uk: "Файл-чернетка переживає компакції й сесії, протидіє сповзанню до загальних відповідей і доступний колегам для читання."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Run /compact with focus instructions that name the key classes whenever the context fills with search output during a session.",
            uk: "Запускати /compact з інструкціями фокусу, що називають ключові класи, щоразу, коли контекст сесії заповнюється результатами пошуку."
          },
          why: {
            en: "Focused /compact helps within a session, but it keeps the findings only inside one conversation and gives teammates nothing to review.",
            uk: "Сфокусований /compact допомагає в межах сесії, але тримає висновки лише всередині однієї розмови й не дає колегам нічого для перегляду."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Move the investigation to a model with a larger context window so that the day 1 findings stay in view for the rest of the week.",
            uk: "Перенести дослідження на модель із більшим контекстним вікном, щоб висновки першого дня лишалися в полі зору до кінця тижня."
          },
          why: {
            en: "A larger window delays degradation but still keeps the findings in one conversation that teammates cannot review.",
            uk: "Більше вікно відкладає деградацію, але однаково тримає висновки в одній розмові, яку колеги не можуть переглянути."
          }
        },
        {
          key: false, code: "UC", near: false,
          text: {
            en: "Ask Claude to rate its confidence in every answer from 1 to 10, and re-check only the answers it rates below 7.",
            uk: "Просити Claude оцінювати свою впевненість у кожній відповіді від 1 до 10 і перевіряти повторно лише ті, які він оцінив нижче 7."
          },
          why: {
            en: "Self-rated confidence is poorly calibrated, and the answers that drifted to generic patterns were stated confidently.",
            uk: "Самооцінка впевненості погано відкалібрована, а відповіді, що сповзли до загальних шаблонів, звучали впевнено."
          }
        }
      ],
      explanation: {
        en: "In long explorations, context degradation shows up as answers that fall back on 'typical patterns' instead of the specific classes found earlier. A scratchpad file of key findings, which Claude updates and rereads, persists across compactions and sessions. The stated constraints, carrying findings across days and review by teammates, rule out fixes that keep knowledge inside one conversation, however large or well compacted it is.",
        uk: "У довгих дослідженнях деградація контексту проявляється у відповідях, які скочуються до «типових шаблонів» замість конкретних класів, знайдених раніше. Файл-чернетка з ключовими висновками, який Claude оновлює й перечитує, переживає компакції й сесії. Задані обмеження — перенесення висновків між днями й перегляд колегами — виключають рішення, що тримають знання всередині однієї розмови, хоч якою великою чи добре стиснутою вона була б."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/context-window", "https://code.claude.com/docs/en/commands"]
    },
    {
      id: "S2-15",
      domain: "D5",
      ts: "5.4",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Since lunch, one Claude Code session has traced why some late fees post twice in services/billing. Claude has found LateFeeScheduler, FeePoster and the two call paths that reach FeePoster, its answers still cite them correctly, and the code has not changed today. /context now shows the window 82% full, mostly raw grep output and whole-file reads. About an hour of follow-up questions on those same classes remains, and the session also holds three hypotheses you ruled out together. What is the most effective way to continue?",
        uk: "Від обіду одна сесія Claude Code з'ясовує, чому деякі пені за прострочення в services/billing проводяться двічі. Claude знайшов LateFeeScheduler, FeePoster і два шляхи викликів, що ведуть до FeePoster, його відповіді досі точно на них посилаються, а код сьогодні не змінювався. /context тепер показує, що вікно заповнене на 82%, переважно сирим виводом grep і повними читаннями файлів. Лишається приблизно година уточнювальних питань щодо тих самих класів, а ще сесія містить три гіпотези, які ви разом відкинули. Який спосіб продовжити найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Run /compact with instructions to keep both classes, both call paths and the ruled-out hypotheses, then continue in this session.",
            uk: "Виконати /compact з інструкцією зберегти обидва класи, обидва шляхи викликів і відкинуті гіпотези, а потім продовжити в цій сесії."
          },
          why: {
            en: "Focused compaction replaces the raw search output with a summary that keeps what the remaining questions need, without leaving the session.",
            uk: "Сфокусована компакція замінює сирий вивід пошуку підсумком, який зберігає потрібне для решти питань, і не вимагає виходити із сесії."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Send the remaining follow-up questions to the Explore subagent, so that any new search output stays out of the main conversation.",
            uk: "Передати решту уточнювальних питань субагенту Explore, щоб новий вивід пошуку не потрапляв в основну розмову."
          },
          why: {
            en: "Explore keeps future output out of the main context, but the raw output already filling 82% of the window stays where it is.",
            uk: "Explore не пускає майбутній вивід в основний контекст, але сирий вивід, що вже заповнює 82% вікна, лишається на місці."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Start a fresh session, give it the two class names, and ask the follow-up questions there with an empty context window.",
            uk: "Почати нову сесію, передати їй дві назви класів і поставити уточнювальні питання там, із порожнім контекстним вікном."
          },
          why: {
            en: "This throws away the call paths and ruled-out hypotheses that live only in this conversation, a heavy reset when nothing is stale.",
            uk: "Це викидає шляхи викликів і відкинуті гіпотези, які є лише в цій розмові, — важке перезавантаження, коли нічого не застаріло."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Have Claude write the classes, call paths and ruled-out hypotheses to a scratchpad file, then keep asking questions in this session.",
            uk: "Попросити Claude записати класи, шляхи викликів і відкинуті гіпотези у файл-чернетку, а потім далі ставити питання в цій сесії."
          },
          why: {
            en: "A scratchpad protects findings across context boundaries, but writing one frees nothing; the window stays 82% full of raw output.",
            uk: "Файл-чернетка зберігає висновки між межами контексту, але його запис нічого не звільняє: вікно лишається на 82% заповненим сирим виводом."
          }
        }
      ],
      explanation: {
        en: "When a long exploration session fills up with verbose search output, /compact with focus instructions condenses that output while keeping the findings that matter. Here nothing is stale, Claude's answers are still accurate, and the work ends within the hour, so compaction is the lightest fix. A fresh session would drop the call paths and hypotheses, a scratchpad file records findings without freeing any context, and Explore only keeps future output out while the 82% already used stays.",
        uk: "Коли довга дослідницька сесія заповнюється багатослівним виводом пошуку, /compact з інструкціями фокусу стискає цей вивід і зберігає важливі висновки. Тут нічого не застаріло, відповіді Claude досі точні, а робота завершиться протягом години, тож компакція — найлегше виправлення. Нова сесія втратила б шляхи викликів і гіпотези, файл-чернетка фіксує висновки, але не звільняє контекст, а Explore лише не пускає майбутній вивід, тоді як уже зайняті 82% лишаються."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/commands", "https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S2-16",
      domain: "D1",
      ts: "1.1",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "A teammate's Node script on the Messages API triages failing CI builds. Hard-coded if/else rules read the log and pick the tool: 'error TS' runs run_typecheck, 'FAIL' runs run_tests, 'eslint' runs run_lint, and anything else stops as unknown; Claude only drafts the fix. Of 60 recent failures, 19 were misrouted or unknown, and in 14 of those the right next tool depended on what the first one returned. Three branches were added last month, and new kinds of failure keep appearing. Which change is most maintainable?",
        uk: "Node-скрипт колеги на Messages API сортує збої збірок CI. Жорстко закодовані правила if/else читають журнал і обирають інструмент: «error TS» запускає run_typecheck, «FAIL» — run_tests, «eslint» — run_lint, а все інше зупиняється як невідоме; Claude лише пише чернетку виправлення. З 60 недавніх збоїв 19 пішли не тією гілкою або лишилися невідомими, і в 14 із них правильний наступний інструмент залежав від того, що повернув перший. Минулого місяця додали три гілки, а нові види збоїв і далі з'являються. Яка зміна найзручніша для підтримки?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Replace the rules with an agentic loop that offers Claude all the tools and lets it choose each next call from the log and earlier results.",
            uk: "Замінити правила агентним циклом, який пропонує Claude усі інструменти й дає йому обирати кожен наступний виклик за журналом і попередніми результатами."
          },
          why: {
            en: "Claude reasons from context about which tool fits next, so mixed and new failures need clear tool descriptions, not new branches.",
            uk: "Claude сам міркує з контексту, який інструмент пасує далі, тож змішані й нові збої потребують чітких описів інструментів, а не нових гілок."
          }
        },
        {
          key: false, code: "O", near: true,
          text: {
            en: "Keep the if/else branches but put a Claude classification call in front that picks the branch, so log wording no longer decides the route.",
            uk: "Залишити гілки if/else, але поставити перед ними виклик Claude для класифікації, який обирає гілку, щоб маршрут більше не залежав від формулювань у журналі."
          },
          why: {
            en: "A classifier picks the first branch better, but each branch still fixes its tools, so the 14 cases that needed a result-driven next step still fail.",
            uk: "Класифікатор краще обирає першу гілку, але кожна гілка й далі фіксує свої інструменти, тож 14 випадків, де наступний крок залежав від результату, все одно провалюються."
          }
        },
        {
          key: false, code: "SY", near: false,
          text: {
            en: "Move the keyword rules into a JSON file that the team can edit, so each new kind of failure gets a branch without a code change.",
            uk: "Перенести правила з ключовими словами в JSON-файл, який команда може редагувати, щоб кожен новий вид збою отримував гілку без зміни коду."
          },
          why: {
            en: "Branches get cheaper to add, but someone must still foresee every failure, and the decision tree keeps growing.",
            uk: "Додавати гілки стає дешевше, але хтось однаково мусить передбачити кожен збій, а дерево рішень і далі росте."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Keep the rules and send every unknown failure to the on-call engineer, who adds a new branch once the same pattern shows up twice.",
            uk: "Залишити правила й надсилати кожен невідомий збій черговому інженеру, який додає нову гілку, щойно той самий патерн з'явиться двічі."
          },
          why: {
            en: "This moves the routing work onto people and still misroutes failures that match a keyword but need a different tool.",
            uk: "Це перекладає маршрутизацію на людей і все одно спрямовує не туди збої, які збігаються з ключовим словом, але потребують іншого інструмента."
          }
        }
      ],
      explanation: {
        en: "A hard-coded router is a pre-configured decision tree: it handles only the paths its authors foresaw, and every new kind of failure means another branch. In a model-driven loop Claude sees the tools and their descriptions, reads the log and each result, and picks the next call, so a type error that also breaks tests is followed where the evidence leads. A classifier in front, an editable rule file or an on-call engineer all keep the tree and the upkeep that comes with it.",
        uk: "Жорстко закодований маршрутизатор — це заздалегідь налаштоване дерево рішень: він обробляє лише шляхи, які передбачили автори, і кожен новий вид збою означає ще одну гілку. У циклі, яким керує модель, Claude бачить інструменти та їхні описи, читає журнал і кожен результат і обирає наступний виклик, тож помилку типів, яка ламає ще й тести, він розслідує туди, куди ведуть факти. Класифікатор попереду, редагований файл правил чи черговий інженер — усе це зберігає дерево й витрати на його підтримку."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/building-effective-agents", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"]
    },
    {
      id: "S2-17",
      domain: "D1",
      ts: "1.3",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "In the main session you and Claude agreed that tests for the new InvoiceTotals API must use the builders in packages/testkit and must avoid the deprecated v1 helpers, which are removed next sprint. Claude then handed the work to the team's test-writer, a regular custom subagent rather than a fork. It returned 14 test files that build raw objects and call three v1 helpers. Its definition file holds only general testing guidance. What is the best recovery?",
        uk: "В основній сесії ви з Claude домовилися, що тести для нового API InvoiceTotals мають використовувати builders із packages/testkit і не торкатися застарілих хелперів v1, які приберуть наступного спринту. Потім Claude передав роботу командному test-writer — звичайному власному субагенту, а не fork. Той повернув 14 файлів тестів, які будують сирі об'єкти й викликають три хелпери v1. Файл його визначення містить лише загальні настанови щодо тестування. Яке відновлення найкраще?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Re-run test-writer with a prompt that states both decisions, names the testkit builders and the v1 helpers to avoid, and lists the 14 files.",
            uk: "Перезапустити test-writer із промптом, який називає обидва рішення, builders із testkit і хелпери v1, яких слід уникати, та перелічує 14 файлів."
          },
          why: {
            en: "A regular subagent sees only the prompt it is given, so the decisions have to travel inside that prompt.",
            uk: "Звичайний субагент бачить лише переданий йому промпт, тож рішення мають потрапити саме в цей промпт."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Add both decisions to the test-writer definition file, so that every later run of the subagent gets them in its system prompt.",
            uk: "Додати обидва рішення у файл визначення test-writer, щоб кожен наступний запуск субагента отримував їх у системному промпті."
          },
          why: {
            en: "It would work this time, but the decisions belong to one task, and the v1 rule goes stale once the helpers are removed.",
            uk: "Цього разу це спрацює, але рішення стосуються однієї задачі, а правило про v1 застаріє, щойно хелпери приберуть."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Run test-writer again and tell it to follow the decisions agreed earlier in the conversation, since it can look them up there.",
            uk: "Запустити test-writer ще раз і сказати йому дотримуватися рішень, ухвалених раніше в розмові, бо він може їх там знайти."
          },
          why: {
            en: "A regular subagent never receives the parent's conversation history, so there is nothing for it to look up.",
            uk: "Звичайний субагент ніколи не отримує історії розмови батьківської сесії, тож йому нема де це шукати."
          }
        },
        {
          key: false, code: "FB", near: false,
          text: {
            en: "Ask test-writer to work out the agreed approach from recent commits and existing tests before it rewrites the 14 files.",
            uk: "Попросити test-writer вивести погоджений підхід із недавніх комітів і наявних тестів, перш ніж переписувати 14 файлів."
          },
          why: {
            en: "The decisions were made in conversation, not in code, so the subagent would be guessing at them.",
            uk: "Рішення ухвалили в розмові, а не в коді, тож субагенту довелося б їх угадувати."
          }
        }
      ],
      explanation: {
        en: "Subagents spawned through the Task tool do not inherit the coordinator's conversation, so any decision they need must be written into the prompt that starts them. The 14 files show the subagent never had the two decisions. Re-running it with an explicit prompt fixes this run without changing the subagent for unrelated work; a definition-file edit makes a one-task rule permanent, and asking it to recall or infer the decisions leaves it guessing.",
        uk: "Субагенти, запущені через інструмент Task, не успадковують розмову координатора, тож кожне потрібне їм рішення треба записати в промпт, яким їх запускають. 14 файлів показують, що субагент так і не отримав двох рішень. Перезапуск із явним промптом виправляє цей прогін, не змінюючи субагента для іншої роботи; правка файлу визначення робить правило однієї задачі постійним, а прохання згадати чи вивести рішення змушує його вгадувати."
      },
      drift: {
        en: "In current Claude Code the subagent tool is named Agent (renamed from Task in v2.1.63; Task still works as an alias), and subagents run in the background by default. A fork subagent copies the conversation, which is why the stem says the subagent is a regular one.",
        uk: "У поточному Claude Code інструмент субагентів називається Agent (перейменований із Task у v2.1.63; Task і далі працює як псевдонім), а субагенти за замовчуванням працюють у фоні. Субагент типу fork копіює розмову, тому в умові сказано, що субагент звичайний."
      },
      refs: ["https://code.claude.com/docs/en/sub-agents", "https://code.claude.com/docs/en/agent-sdk/subagents"]
    },
    {
      id: "S2-18",
      domain: "D1",
      ts: "1.6",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "Over three weeks the CI test job for services/ grew from 11 to 38 minutes, and nobody knows why. In that time 214 lockfile packages changed, the runners moved from Node 20 to Node 22, and the number of tests rose only 3%. A wiki page lists 14 usual causes of slow suites, from cache misses to Jest worker settings. You have two days and a Claude Code session with access to CI timings and logs. What should you do first?",
        uk: "За три тижні тестова задача CI для services/ зросла з 11 до 38 хвилин, і ніхто не знає чому. За цей час у lockfile змінилося 214 пакетів, ранери перейшли з Node 20 на Node 22, а кількість тестів зросла лише на 3%. Сторінка у вікі перелічує 14 типових причин повільних наборів тестів, від промахів кешу до налаштувань воркерів Jest. У вас є два дні й сесія Claude Code з доступом до таймінгів і журналів CI. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Have Claude compare per-stage and per-file timings from before and after the slowdown, then pick each next step from what that comparison shows.",
            uk: "Попросити Claude порівняти таймінги етапів і файлів до та після сповільнення, а потім обирати кожен наступний крок за тим, що покаже це порівняння."
          },
          why: {
            en: "With the cause unknown, a measurement that localizes the slowdown comes first, and each finding then decides the next subtask.",
            uk: "Коли причина невідома, спершу потрібен вимір, що локалізує сповільнення, а далі кожна знахідка визначає наступну підзадачу."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Have Claude work through the 14 wiki causes, ordered by how often each one slowed suites before, and report a verdict on each.",
            uk: "Попросити Claude пройти 14 причин із вікі, впорядкованих за тим, як часто кожна раніше сповільнювала набори тестів, і дати висновок щодо кожної."
          },
          why: {
            en: "Ordering by likelihood helps, but a fixed list cannot follow a cause that is not on it, and no step builds on earlier findings.",
            uk: "Впорядкування за ймовірністю допомагає, але фіксований список не може піти за причиною, якої в ньому немає, і жоден крок не спирається на попередні знахідки."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Give each of the 14 wiki causes to its own subagent running in parallel, so every usual suspect is checked before the end of day one.",
            uk: "Доручити кожну з 14 причин із вікі окремому субагенту, що працює паралельно, щоб кожного звичного підозрюваного перевірили до кінця першого дня."
          },
          why: {
            en: "Parallel runs speed up the same fixed list, which still only confirms causes that someone listed in advance.",
            uk: "Паралельні прогони пришвидшують той самий фіксований список, який однаково лише підтверджує заздалегідь перелічені причини."
          }
        },
        {
          key: false, code: "TM", near: false,
          text: {
            en: "Have Claude write a full two-day plan with every subtask and its time estimate, and get the team to approve it before anything is measured.",
            uk: "Попросити Claude написати повний план на два дні з кожною підзадачею та її оцінкою часу й отримати схвалення команди, перш ніж щось виміряти."
          },
          why: {
            en: "A plan fixed before the first measurement cannot reflect what measurements reveal, and here every next step depends on them.",
            uk: "План, зафіксований до першого виміру, не може відобразити того, що покажуть виміри, а тут від них залежить кожен наступний крок."
          }
        }
      ],
      explanation: {
        en: "A slowdown with an unknown cause is an open-ended investigation: the useful subtasks appear only as evidence comes in. Localizing the extra 27 minutes first, then letting each finding shape the next step, is adaptive decomposition; if one service's tests slowed, inspect the packages it uses, and if every stage slowed, look at the Node change. A fixed checklist, whether ordered or run in parallel, only tests causes listed in advance, and a plan approved before measuring fixes the subtasks too early.",
        uk: "Сповільнення з невідомою причиною — це відкрите дослідження: корисні підзадачі з'являються лише в міру надходження фактів. Спершу локалізувати додаткові 27 хвилин, а потім дати кожній знахідці визначати наступний крок — це адаптивна декомпозиція; якщо сповільнилися тести одного сервісу, слід перевірити пакети, які він використовує, а якщо сповільнилися всі етапи, — перехід на новий Node. Фіксований чек-лист, упорядкований чи запущений паралельно, перевіряє лише заздалегідь перелічені причини, а план, схвалений до вимірів, фіксує підзадачі зарано."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/building-effective-agents", "https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S2-19",
      domain: "D1",
      ts: "1.6",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Every quarter the team upgrades the shared logger in all nine services. The work never varies: bump the version, run the codemod, fix the compile errors it leaves, update the snapshot tests, and add a changelog line. Last quarter Claude completed each step reliably when it was given that step alone. A teammate now proposes an agent that drafts a fresh subtask plan for each service from what it discovers, so it can adapt to surprises. What is the best assessment of this proposal?",
        uk: "Щокварталу команда оновлює спільний логер у всіх дев'яти сервісах. Робота ніколи не змінюється: підняти версію, запустити codemod, виправити помилки компіляції, які він залишає, оновити snapshot-тести й додати рядок у changelog. Минулого кварталу Claude надійно виконував кожен крок, коли отримував його окремо. Тепер колега пропонує агента, який для кожного сервісу складає новий план підзадач на основі того, що виявить, щоб пристосовуватися до несподіванок. Яка оцінка цієї пропозиції найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Decline it: the steps are known and identical in every service, so a fixed prompt chain that runs them in order is simpler.",
            uk: "Відхилити: кроки відомі й однакові в кожному сервісі, тож фіксований ланцюжок промптів, що виконує їх по черзі, простіший."
          },
          why: {
            en: "Predictable multi-step work suits prompt chaining, and the evidence shows each step already succeeds on its own.",
            uk: "Передбачувана багатокрокова робота пасує до ланцюжка промптів, а факти показують, що кожен крок і так вдається окремо."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Accept it: plans built from intermediate findings handle the services whose compile errors turn out to differ from the others.",
            uk: "Прийняти: плани, побудовані на проміжних знахідках, упораються із сервісами, чиї помилки компіляції виявляться іншими, ніж у решти."
          },
          why: {
            en: "Dynamic decomposition suits open-ended investigation; here the sequence is fixed, and fixing compile errors is already one of its steps.",
            uk: "Динамічна декомпозиція пасує до відкритого дослідження; тут послідовність фіксована, а виправлення помилок компіляції вже є одним із кроків."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Accept it, and add a reviewer agent that checks every generated plan against the five steps before any service is changed.",
            uk: "Прийняти й додати агента-рецензента, який звіряє кожен згенерований план із п'ятьма кроками, перш ніж змінювати будь-який сервіс."
          },
          why: {
            en: "A second agent only checks plans back against the fixed list that could have been the plan in the first place.",
            uk: "Другий агент лише звіряє плани з фіксованим списком, який від початку міг бути самим планом."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Decline it, and give Claude all nine services and all five steps in one prompt, so that the upgrade finishes in a single pass.",
            uk: "Відхилити й дати Claude усі дев'ять сервісів і всі п'ять кроків в одному промпті, щоб оновлення завершилося за один прохід."
          },
          why: {
            en: "Packing 45 steps into one prompt dilutes attention and drops the step-by-step structure that worked last quarter.",
            uk: "45 кроків в одному промпті розпорошують увагу й прибирають покрокову структуру, яка спрацювала минулого кварталу."
          }
        }
      ],
      explanation: {
        en: "Choose the decomposition pattern by how predictable the work is. A fixed sequence that is the same for every service is a prompt chain: each step gets focused attention and the result is repeatable. Adaptive plans earn their cost in open-ended investigations whose subtasks depend on findings, which this upgrade is not. A reviewer agent adds machinery to recreate the known list, and a single huge prompt loses the focus that made each step reliable.",
        uk: "Шаблон декомпозиції обирають за тим, наскільки передбачувана робота. Фіксована послідовність, однакова для кожного сервісу, — це ланцюжок промптів: кожен крок отримує зосереджену увагу, а результат відтворюваний. Адаптивні плани виправдовують свою вартість у відкритих дослідженнях, де підзадачі залежать від знахідок, а це оновлення не таке. Агент-рецензент додає механізм, щоб відтворити відомий список, а один величезний промпт втрачає фокус, завдяки якому кожен крок був надійним."
      },
      drift: null,
      refs: ["https://www.anthropic.com/engineering/building-effective-agents", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/chain-prompts"]
    },
    {
      id: "S2-20",
      domain: "D1",
      ts: "1.7",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "Last week, in a session named ledger-audit, Claude read 34 files and worked out why month-end ledger totals drift. Over the weekend a refactor merged that rewrote 30 of those files and moved the rounding logic into a new package. Your conclusions are still useful, but most of what Claude read no longer matches the code. Today you must continue the investigation without Claude reasoning from outdated file contents. Given this constraint, which approach should you use?",
        uk: "Минулого тижня в сесії ledger-audit Claude прочитав 34 файли й з'ясував, чому підсумки реєстру на кінець місяця розходяться. На вихідних змерджили рефакторинг, який переписав 30 із цих файлів і переніс логіку округлення в новий пакет. Ваші висновки досі корисні, але більшість того, що прочитав Claude, уже не відповідає коду. Сьогодні треба продовжити розслідування так, щоб Claude не міркував на основі застарілого вмісту файлів. З огляду на це обмеження, який підхід слід використати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Start a new session seeded with a structured summary of last week's conclusions, and have Claude read the current files it needs.",
            uk: "Почати нову сесію зі структурованим підсумком висновків минулого тижня і попросити Claude прочитати поточні версії потрібних файлів."
          },
          why: {
            en: "When most earlier tool results are stale, a summary keeps the conclusions while the old file contents stay behind.",
            uk: "Коли більшість попередніх результатів інструментів застаріла, підсумок зберігає висновки, а старий вміст файлів лишається позаду."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Run claude --resume ledger-audit, list all 30 rewritten files, and ask Claude to re-read each of them before it goes any further.",
            uk: "Запустити claude --resume ledger-audit, перелічити всі 30 переписаних файлів і попросити Claude перечитати кожен, перш ніж іти далі."
          },
          why: {
            en: "Naming changed files works when a few changed; with 30 of 34 rewritten, the outdated contents still fill the resumed context.",
            uk: "Перелік змінених файлів працює, коли їх кілька; коли переписано 30 з 34, застарілий вміст і далі заповнює відновлений контекст."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "Resume ledger-audit with --fork-session, so that today's work continues in a separate branch while last week's session stays untouched.",
            uk: "Відновити ledger-audit з --fork-session, щоб сьогоднішня робота йшла в окремій гілці, а сесія минулого тижня лишалася недоторканою."
          },
          why: {
            en: "A fork copies the whole conversation, stale file contents included, so it protects the original without fixing the staleness.",
            uk: "Форк копіює всю розмову разом із застарілим вмістом файлів, тож захищає оригінал, але не усуває застарілості."
          }
        },
        {
          key: false, code: "UC", near: false,
          text: {
            en: "Resume ledger-audit and ask Claude to point out anything that looks inconsistent with the refactor as the investigation goes on.",
            uk: "Відновити ledger-audit і попросити Claude вказувати на все, що здається несумісним із рефакторингом, у міру розслідування."
          },
          why: {
            en: "Claude cannot reliably notice that its own earlier reads are outdated, which is the risk the constraint rules out.",
            uk: "Claude не може надійно помітити, що його власні попередні читання застаріли, а саме цей ризик виключає обмеження."
          }
        }
      ],
      explanation: {
        en: "Resume a session when its earlier context is mostly valid; start fresh with a structured summary when most tool results are stale. Here 30 of 34 files were rewritten, so resuming would carry outdated contents into every answer, while a summary keeps the conclusions and lets Claude read the current code. Listing 30 files, forking the stale conversation or trusting Claude to spot the staleness all leave the old contents in context.",
        uk: "Сесію відновлюють, коли її попередній контекст здебільшого актуальний; починають наново зі структурованим підсумком, коли застаріла більшість результатів інструментів. Тут переписано 30 з 34 файлів, тож відновлення переносило б застарілий вміст у кожну відповідь, а підсумок зберігає висновки й дає Claude прочитати поточний код. Перелік 30 файлів, форк застарілої розмови чи надія, що Claude сам помітить застарілість, — усе це лишає старий вміст у контексті."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/agent-sdk/sessions", "https://code.claude.com/docs/en/cli-reference"]
    },
    {
      id: "S2-21",
      domain: "D2",
      ts: "2.1",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "The team's ci-tools MCP server exposes get_build_log, described only as 'Returns the log for a CI run', with one string parameter, run. It expects the numeric run ID from the run's URL, such as 48213907, but pull request pages show run numbers such as #1832. In 40 recent sessions Claude passed a run number in 26 calls; each returned 'run not found', and Claude retried with and without the # before giving up. Every call made with a URL-derived ID succeeded. What is the most likely root cause?",
        uk: "MCP-сервер команди ci-tools надає get_build_log з описом лише «Returns the log for a CI run» і одним рядковим параметром run. Інструмент очікує числовий ID прогону з його URL, наприклад 48213907, але сторінки pull request показують номери прогонів на кшталт #1832. У 40 недавніх сесіях Claude передав номер прогону в 26 викликах; кожен повернув «run not found», і Claude повторював спробу з # і без нього, перш ніж здатися. Кожен виклик з ID, узятим з URL, був успішним. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The description states no input format, example or edge cases, so nothing tells Claude to pass the ID from the run URL.",
            uk: "Опис не вказує ні формату вхідних даних, ні прикладу, ні граничних випадків, тож ніщо не підказує Claude передавати ID з URL прогону."
          },
          why: {
            en: "Claude fills in arguments from the description; without a stated format, the visible #1832 is the natural guess.",
            uk: "Claude заповнює аргументи за описом; без указаного формату видимий #1832 — природна здогадка."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "The 'run not found' error does not say which identifier format the tool expects, so Claude cannot correct its next call.",
            uk: "Помилка «run not found» не каже, який формат ідентифікатора очікує інструмент, тож Claude не може виправити наступний виклик."
          },
          why: {
            en: "A clearer error would help recovery, but only after a wasted call; the wrong first call comes from the bare description.",
            uk: "Зрозуміліша помилка допомогла б відновленню, але лише після змарнованого виклику; хибний перший виклик спричиняє скупий опис."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "The root CLAUDE.md never explains the difference between run IDs and run numbers, so Claude lacks the project knowledge it needs.",
            uk: "Кореневий CLAUDE.md ніде не пояснює різниці між ID прогонів і номерами прогонів, тож Claude бракує потрібних знань про проєкт."
          },
          why: {
            en: "The format is part of the tool's interface, so it belongs in the description that travels with the tool, not in one repository's memory file.",
            uk: "Формат — частина інтерфейсу інструмента, тож йому місце в описі, що супроводжує інструмент, а не у файлі пам'яті одного репозиторію."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "The CI API indexes new runs slowly, so lookups made soon after a build fail with 'run not found' until indexing ends.",
            uk: "CI API повільно індексує нові прогони, тож запити, зроблені невдовзі після збірки, завершуються «run not found», доки індексація не закінчиться."
          },
          why: {
            en: "Every call made with a URL-derived ID succeeded, so the API answers correctly whenever it gets the right identifier.",
            uk: "Кожен виклик з ID, узятим з URL, був успішним, тож API відповідає правильно, щойно отримує правильний ідентифікатор."
          }
        }
      ],
      explanation: {
        en: "Claude relies on a tool's description to choose the tool and to fill in its arguments. A one-line description with a bare string parameter leaves the identifier format to guesswork, and the run number on the pull request page is the obvious guess. The fix is to state the expected format, give an example such as 48213907 from the run URL, and cover edge cases such as a re-run receiving a new ID. A better error only helps after a wasted call, CLAUDE.md is the wrong home for a tool's input contract, and valid IDs always worked.",
        uk: "Claude спирається на опис інструмента, щоб обрати інструмент і заповнити його аргументи. Однорядковий опис із голим рядковим параметром залишає формат ідентифікатора на здогадку, а номер прогону на сторінці pull request — очевидна здогадка. Виправлення — вказати очікуваний формат, дати приклад на кшталт 48213907 з URL прогону й описати граничні випадки, як-от новий ID у перезапущеного прогону. Краща помилка допомагає лише після змарнованого виклику, CLAUDE.md — не місце для вхідного контракту інструмента, а коректні ID завжди спрацьовували."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools", "https://modelcontextprotocol.io/specification/latest/server/tools"]
    },
    {
      id: "S2-22",
      domain: "D2",
      ts: "2.2",
      cognitive: "tradeoff",
      criterion: "where_to_configure",
      stem: {
        en: "The team's db-tools MCP server gives Claude Code read access to staging schemas through describe_table, which calls the schema API with the engineer's own token. Tokens expire after 30 days and are renewed with db-tools login. Since Monday, 9 sessions hit an expired token: the server labels the 401, like every failure except bad input, as errorCategory transient with isRetryable true, so Claude retried 6 to 8 times, then reported staging as down. Timeouts, which a second call usually clears, must still be retried. Where should the fix go?",
        uk: "MCP-сервер команди db-tools дає Claude Code доступ на читання до схем staging через describe_table, який звертається до API схем із власним токеном інженера. Токени спливають через 30 днів і поновлюються командою db-tools login. Від понеділка 9 сесій натрапили на прострочений токен: сервер позначає 401, як і будь-який збій, крім некоректних вхідних даних, як errorCategory transient з isRetryable true, тож Claude повторював виклик 6–8 разів, а потім повідомляв, що staging не працює. Тайм-аути, які зазвичай усуває другий виклик, і далі треба повторювати. Де слід внести виправлення?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "In describe_table's error mapping: return a 401 as errorCategory permission with isRetryable false and a description telling the engineer to run db-tools login.",
            uk: "У зіставленні помилок describe_table: повертати 401 як errorCategory permission з isRetryable false і описом, який каже інженеру виконати db-tools login."
          },
          why: {
            en: "Only the tool knows the failure is an expired token; labelling it permission and not retryable stops the loop and tells the person what to do.",
            uk: "Лише інструмент знає, що збій — це прострочений токен; позначка permission без повторів зупиняє цикл і каже людині, що робити."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "In describe_table's error mapping: keep the 401 as transient but add exponential backoff and stop after three attempts with a final error.",
            uk: "У зіставленні помилок describe_table: залишити 401 як transient, але додати експоненційну затримку й зупинятися після трьох спроб із фінальною помилкою."
          },
          why: {
            en: "Fewer calls are wasted, but an expired token still reads as retryable, and nobody is told that a login is needed.",
            uk: "Змарнованих викликів менше, але прострочений токен і далі виглядає повторюваним, і ніхто не дізнається, що потрібен повторний вхід."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "In the root CLAUDE.md: tell Claude that when describe_table keeps failing, it should stop after two tries and ask the engineer to check their token.",
            uk: "У кореневому CLAUDE.md: сказати Claude, що коли describe_table раз у раз не спрацьовує, треба зупинитися після двох спроб і попросити інженера перевірити токен."
          },
          why: {
            en: "The tool still labels every failure transient, so Claude cannot tell an expired token from a timeout and would stop on both.",
            uk: "Інструмент і далі позначає кожен збій як transient, тож Claude не відрізнить простроченого токена від тайм-ауту й зупинятиметься на обох."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "In describe_table's error mapping: mark every failure isRetryable false, so Claude reports any error to the engineer at once instead of retrying.",
            uk: "У зіставленні помилок describe_table: позначати кожен збій як isRetryable false, щоб Claude одразу повідомляв інженеру про будь-яку помилку замість повторів."
          },
          why: {
            en: "This ends the token loop but also drops the retries that clear timeouts, which the stem says must stay.",
            uk: "Це припиняє цикл із токеном, але прибирає й повтори, що усувають тайм-аути, а за умовою вони мають лишитися."
          }
        }
      ],
      explanation: {
        en: "Structured errors only help when the category is right. An expired token is a permission failure: no retry can succeed until a person renews it, so the tool should return isError with errorCategory permission, isRetryable false and a description that names the action, db-tools login. Backoff still treats it as transient, a CLAUDE.md rule cannot separate it from a timeout while the tool mislabels both, and marking everything non-retryable sacrifices the timeout retries the team needs.",
        uk: "Структуровані помилки допомагають лише тоді, коли категорія правильна. Прострочений токен — це збій доступу: жоден повтор не вдасться, доки людина його не поновить, тож інструмент має повертати isError з errorCategory permission, isRetryable false та описом, що називає дію, — db-tools login. Затримка між спробами однаково трактує збій як тимчасовий, правило в CLAUDE.md не відокремить його від тайм-ауту, поки інструмент хибно позначає обидва, а позначка «не повторювати» для всіх збоїв жертвує повторами після тайм-аутів, які потрібні команді."
      },
      drift: {
        en: "isError is part of the MCP specification; errorCategory and isRetryable are fields the tool author puts in the result content, not protocol fields.",
        uk: "isError входить до специфікації MCP; errorCategory та isRetryable — поля, які автор інструмента кладе у вміст результату, а не поля протоколу."
      },
      refs: ["https://modelcontextprotocol.io/specification/latest/server/tools", "https://code.claude.com/docs/en/mcp"]
    },
    {
      id: "S2-23",
      domain: "D2",
      ts: "2.4",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "Engineers want Claude Code to read and update Jira tickets. One engineer has spent three weeks on a custom Jira MCP server that still lacks attachments and sprint fields, while a maintained community Jira server covers both. The team also needs a tool that posts reconciliation results to its internal ledger service, which no public server supports. Both servers must reach all 14 engineers, and access tokens must stay out of git. Which setup is most maintainable?",
        uk: "Інженери хочуть, щоб Claude Code читав і оновлював тікети Jira. Один інженер три тижні пише власний MCP-сервер для Jira, якому досі бракує вкладень і полів спринту, тоді як підтримуваний community-сервер для Jira покриває обидва. Команді також потрібен інструмент, що надсилає результати звірки у внутрішній сервіс реєстру, якого не підтримує жоден публічний сервер. Обидва сервери мають бути доступні всім 14 інженерам, а токени доступу не мають потрапляти в git. Яке налаштування найзручніше для підтримки?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Use the community Jira server plus a small custom ledger server, both in the project .mcp.json, with tokens passed as ${VAR} references.",
            uk: "Узяти community-сервер для Jira й невеликий власний сервер для реєстру, обидва в проєктному .mcp.json, а токени передавати як посилання ${VAR}."
          },
          why: {
            en: "A maintained server covers the standard integration, custom code is kept for the team-specific workflow, and expansion keeps secrets out of git.",
            uk: "Підтримуваний сервер покриває стандартну інтеграцію, власний код лишається для специфічного процесу команди, а підстановка тримає секрети поза git."
          }
        },
        {
          key: false, code: "O", near: true,
          text: {
            en: "Finish the custom Jira server, add the ledger tool to it, and configure it in the project .mcp.json with ${VAR} token references.",
            uk: "Доробити власний сервер для Jira, додати в нього інструмент реєстру й налаштувати його в проєктному .mcp.json з посиланнями ${VAR} на токени."
          },
          why: {
            en: "Sharing and secret handling are right, but the team keeps building and maintaining an integration that already exists.",
            uk: "Спільний доступ і робота із секретами правильні, але команда й далі будує та підтримує інтеграцію, яка вже існує."
          }
        },
        {
          key: false, code: "WS", near: false,
          text: {
            en: "Use the community Jira server and the custom ledger server, with each engineer adding both to their own ~/.claude.json.",
            uk: "Узяти community-сервер для Jira та власний сервер для реєстру, а кожен інженер хай додасть обидва у свій ~/.claude.json."
          },
          why: {
            en: "User-level configuration is not shared through git, so 14 setups drift and new hires start without the servers.",
            uk: "Конфігурація рівня користувача не поширюється через git, тож 14 налаштувань розходяться, а новачки починають без серверів."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Use the community Jira server and the custom ledger server in the project .mcp.json, with each access token written into the file.",
            uk: "Узяти community-сервер для Jira та власний сервер для реєстру в проєктному .mcp.json, а кожен токен доступу записати просто у файл."
          },
          why: {
            en: "The servers reach everyone, but committing the file puts the tokens into git, which the stem rules out.",
            uk: "Сервери доступні всім, але коміт файлу кладе токени в git, що умова прямо виключає."
          }
        }
      ],
      explanation: {
        en: "For standard integrations such as Jira, an existing community MCP server is cheaper to keep working than a custom one; custom servers are worth it for team-specific workflows like the ledger tool. Shared team servers go in the project-scoped .mcp.json, and environment variable expansion such as ${JIRA_TOKEN} keeps credentials out of version control. Personal configuration breaks sharing, and literal tokens break the secrecy requirement.",
        uk: "Для стандартних інтеграцій на кшталт Jira наявний community MCP-сервер дешевше підтримувати, ніж власний; власні сервери виправдані для специфічних процесів команди, як-от інструмент реєстру. Спільні командні сервери кладуть у .mcp.json з областю проєкту, а підстановка змінних середовища на кшталт ${JIRA_TOKEN} тримає облікові дані поза системою контролю версій. Особиста конфігурація ламає спільний доступ, а токени текстом порушують вимогу секретності."
      },
      drift: {
        en: "Current Claude Code has three MCP scopes: local (the default for claude mcp add, stored in ~/.claude.json for one project), project (.mcp.json) and user (~/.claude.json for all projects). Interactive sessions ask each person to approve project-scoped servers before first use.",
        uk: "У поточному Claude Code є три області MCP: local (типова для claude mcp add, зберігається в ~/.claude.json для одного проєкту), project (.mcp.json) і user (~/.claude.json для всіх проєктів). Інтерактивні сесії просять кожну людину схвалити сервери з області проєкту перед першим використанням."
      },
      refs: ["https://code.claude.com/docs/en/mcp"]
    },
    {
      id: "S2-24",
      domain: "D2",
      ts: "2.5",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "You ask Claude to explain how late fees are calculated in services/billing, which holds 310 TypeScript files. On the first attempt it opened files in directory order, made 46 Read calls, filled 60% of the context, and still had not found where the fee is applied. The team only knows that fees are triggered somewhere after the invoice scheduler runs. What is the most effective way to have Claude build the explanation?",
        uk: "Ви просите Claude пояснити, як у services/billing, де 310 файлів TypeScript, розраховуються пені за прострочення. З першої спроби він відкривав файли в порядку каталогів, зробив 46 викликів Read, заповнив 60% контексту й так і не знайшов, де застосовується пеня. Команда знає лише, що пеню запускає щось після роботи планувальника рахунків. Який спосіб дати Claude скласти пояснення найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Have Claude grep for fee-related identifiers and the scheduler's exports to find entry points, then Read those files and follow their imports.",
            uk: "Попросити Claude знайти через grep ідентифікатори, пов'язані з пенею, та експорти планувальника як точки входу, а потім прочитати ці файли й піти за їхніми імпортами."
          },
          why: {
            en: "Content search finds where the flow starts, and reading along imports covers only the files that the flow actually touches.",
            uk: "Пошук за вмістом знаходить, звідки починається потік, а читання за імпортами охоплює лише файли, яких цей потік справді торкається."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Have Claude glob for **/*fee*.ts and read every matching file, since the fee logic most likely sits in files named after it.",
            uk: "Попросити Claude знайти через glob **/*fee*.ts і прочитати кожен збіг, бо логіка пені, найімовірніше, лежить у файлах із такою назвою."
          },
          why: {
            en: "Glob matches file names, not content, so fee logic inside a file such as scheduler.ts would never be found.",
            uk: "Glob зіставляє назви файлів, а не вміст, тож логіку пені у файлі на кшталт scheduler.ts він ніколи не знайде."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Switch to a model with a larger context window, so that Claude can read all 310 files of services/billing in one pass.",
            uk: "Перейти на модель із більшим контекстним вікном, щоб Claude міг прочитати всі 310 файлів services/billing за один прохід."
          },
          why: {
            en: "Reading everything up front is the approach that already failed; a bigger window only makes it more expensive.",
            uk: "Читання всього наперед — це підхід, який уже провалився; більше вікно лише робить його дорожчим."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Ask the billing team for a written walkthrough of the fee flow and paste it into the session before Claude reads any code.",
            uk: "Попросити команду білінгу письмово описати потік пені й вставити опис у сесію, перш ніж Claude прочитає хоч рядок коду."
          },
          why: {
            en: "The team does not know where fees are applied, so the work shifts to people who lack the answer.",
            uk: "Команда не знає, де застосовується пеня, тож робота перекладається на людей, у яких немає відповіді."
          }
        }
      ],
      explanation: {
        en: "Build understanding of a large codebase incrementally: search content to find the entry points, then Read those files and follow imports to trace the flow, instead of reading everything up front. The first attempt spent 46 reads and 60% of the context without reaching the fee code. Glob finds files by name and would miss logic in files with other names, a bigger window repeats the failed method, and the team cannot supply the missing answer.",
        uk: "Розуміння великої кодової бази будують поступово: пошук за вмістом знаходить точки входу, а потім Read цих файлів і рух за імпортами простежує потік, замість читати все наперед. Перша спроба витратила 46 читань і 60% контексту, так і не дійшовши до коду пені. Glob знаходить файли за назвою й пропустить логіку у файлах з іншими назвами, більше вікно повторює невдалий метод, а команда не може дати відповідь, якої в неї немає."
      },
      drift: {
        en: "Current Claude Code docs say that on macOS, Linux and WSL the Glob and Grep tools are left out of the default tool set, and Claude runs find and grep through Bash instead; on Windows the tools are present. Searching content first and then reading along imports works the same either way.",
        uk: "Поточна документація Claude Code каже, що на macOS, Linux і WSL інструменти Glob і Grep не входять до типового набору, і Claude натомість запускає find і grep через Bash; у Windows ці інструменти є. Пошук за вмістом із подальшим читанням за імпортами працює однаково в обох випадках."
      },
      refs: ["https://code.claude.com/docs/en/tools-reference", "https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S2-25",
      domain: "D3",
      ts: "3.2",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "All 14 engineers use the project skill /review-diff in .claude/skills/review-diff/. One engineer wants a stricter version that also checks bundle size and ends with a short summary in Ukrainian. They first edited the project SKILL.md, and two teammates complained the next day about the extra checks. The engineer wants the variant without changing anyone else's sessions and still wants to run the team version when needed. Where should they configure it?",
        uk: "Усі 14 інженерів користуються проєктним skill /review-diff у .claude/skills/review-diff/. Один інженер хоче суворішу версію, яка також перевіряє розмір бандла й завершується коротким підсумком українською. Спершу цей інженер відредагував проєктний SKILL.md, і наступного дня двоє колег поскаржилися на додаткові перевірки. Інженер хоче мати свій варіант, не змінюючи нічиїх інших сесій, і водночас за потреби запускати командну версію. Де це слід налаштувати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "In ~/.claude/skills/review-diff-strict/SKILL.md, a personal skill with its own name that leaves the team's /review-diff unchanged.",
            uk: "У ~/.claude/skills/review-diff-strict/SKILL.md — особистому skill із власною назвою, який не змінює командного /review-diff."
          },
          why: {
            en: "A personal skill under a different name affects no teammate and sits next to the team skill instead of replacing it.",
            uk: "Особистий skill з іншою назвою не зачіпає жодного колегу й існує поряд із командним, а не замість нього."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "In ~/.claude/skills/review-diff/SKILL.md, a personal skill with the same name that takes the place of the team version on that machine.",
            uk: "У ~/.claude/skills/review-diff/SKILL.md — особистому skill з тією самою назвою, який на цій машині заступає командну версію."
          },
          why: {
            en: "Teammates stay unaffected, but the same name hides the team version, so the engineer can no longer run it.",
            uk: "Колег це не зачепить, але однакова назва ховає командну версію, тож інженер більше не зможе її запустити."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "In the engineer's CLAUDE.local.md, as extra review instructions that apply whenever they ask Claude to review a diff.",
            uk: "У CLAUDE.local.md цього інженера — як додаткові інструкції для рецензії, що діють щоразу, коли інженер просить Claude переглянути diff."
          },
          why: {
            en: "Memory instructions load in every session and would change the team skill's runs too, so there is no clean switch between versions.",
            uk: "Інструкції з пам'яті завантажуються в кожну сесію й змінять і запуски командного skill, тож чистого перемикання між версіями немає."
          }
        },
        {
          key: false, code: "NX", near: false,
          text: {
            en: "In the project SKILL.md again, with a user-only: true frontmatter field so that the stricter steps run just for that engineer.",
            uk: "Знову в проєктному SKILL.md, із полем frontmatter user-only: true, щоб суворіші кроки виконувалися лише для цього інженера."
          },
          why: {
            en: "No such field exists; skill frontmatter cannot scope part of a shared skill to one person.",
            uk: "Такого поля не існує; frontmatter skill не може обмежити частину спільного skill однією людиною."
          }
        }
      ],
      explanation: {
        en: "Personal customization of a shared workflow goes in ~/.claude/skills/ under a different name, so teammates are not affected and both versions stay available. Editing the project skill changes everyone's sessions, which is what caused the complaints. Reusing the same name in the personal folder hides the team version, memory files apply to every session rather than to one command, and frontmatter has no per-person switch.",
        uk: "Особисте налаштування спільного процесу кладуть у ~/.claude/skills/ під іншою назвою, щоб не зачепити колег і зберегти доступ до обох версій. Редагування проєктного skill змінює сесії всіх, що й викликало скарги. Та сама назва в особистій теці ховає командну версію, файли пам'яті діють у кожній сесії, а не для однієї команди, а у frontmatter немає перемикача для окремої людини."
      },
      drift: {
        en: "Current Claude Code merges custom commands into skills. When a personal and a project skill share a name, the personal one wins, which is why reusing the name hides the team version.",
        uk: "У поточному Claude Code власні команди об'єднано зі skills. Коли особистий і проєктний skill мають однакову назву, перемагає особистий, тому повторне використання назви ховає командну версію."
      },
      refs: ["https://code.claude.com/docs/en/skills"]
    },
    {
      id: "S2-26",
      domain: "D3",
      ts: "3.3",
      cognitive: "recall",
      criterion: "where_to_configure",
      stem: {
        en: "The root CLAUDE.md spends 170 of its 310 lines on GraphQL resolver conventions: dataloader use, error codes and pagination arguments. Resolvers live in services/*/src/resolvers/ in six of the nine services, and these conventions matter only when Claude reads or edits a resolver file; the rest of CLAUDE.md applies to all work. Engineers should not have to remember to invoke anything, and future services must be covered without extra setup. Where should the resolver conventions go?",
        uk: "Кореневий CLAUDE.md витрачає 170 зі своїх 310 рядків на конвенції для GraphQL-резолверів: використання dataloader, коди помилок і аргументи пагінації. Резолвери лежать у services/*/src/resolvers/ у шести з дев'яти сервісів, і ці конвенції важливі лише тоді, коли Claude читає чи редагує файл резолвера; решта CLAUDE.md стосується будь-якої роботи. Інженерам не має бути потрібно пам'ятати про виклик чогось, а майбутні сервіси мають покриватися без додаткового налаштування. Куди слід перенести конвенції для резолверів?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Into .claude/rules/resolvers.md with paths: [\"services/*/src/resolvers/**\"] in its frontmatter, and remove them from the root CLAUDE.md.",
            uk: "У .claude/rules/resolvers.md з paths: [\"services/*/src/resolvers/**\"] у frontmatter, прибравши їх із кореневого CLAUDE.md."
          },
          why: {
            en: "A path-scoped rule loads only when a matching file is read or edited, and its glob also matches resolvers in future services.",
            uk: "Правило з paths завантажується лише тоді, коли читають чи редагують відповідний файл, а його glob охоплює й резолвери майбутніх сервісів."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Into a project skill at .claude/skills/resolvers/SKILL.md that engineers run before they ask Claude to change a resolver.",
            uk: "У проєктний skill .claude/skills/resolvers/SKILL.md, який інженери запускають, перш ніж просити Claude змінити резолвер."
          },
          why: {
            en: "A skill also keeps the lines out of every session, but it depends on someone remembering to invoke it, which the stem rules out.",
            uk: "Skill теж прибирає ці рядки з кожної сесії, але залежить від того, чи хтось не забуде його викликати, а умова це виключає."
          }
        },
        {
          key: false, code: "WS", near: false,
          text: {
            en: "Into a CLAUDE.md inside each of the six src/resolvers/ directories, with each file holding its own copy of the conventions.",
            uk: "У CLAUDE.md всередині кожного з шести каталогів src/resolvers/, де кожен файл містить власну копію конвенцій."
          },
          why: {
            en: "Six copies drift apart over time, and every new service needs one more file before it is covered.",
            uk: "Шість копій із часом розходяться, а кожному новому сервісу потрібен ще один файл, щоб його охопити."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Keep them in the root CLAUDE.md under a resolver-only heading, since Claude loads just the sections that match the file in hand.",
            uk: "Залишити їх у кореневому CLAUDE.md під заголовком лише для резолверів, бо Claude завантажує тільки розділи, що відповідають поточному файлу."
          },
          why: {
            en: "CLAUDE.md loads whole at launch; headings do not make any part of it conditional.",
            uk: "CLAUDE.md завантажується повністю під час запуску; заголовки не роблять жодну його частину умовною."
          }
        }
      ],
      explanation: {
        en: "Conventions that apply only to certain files belong in a .claude/rules/ file with a paths glob: it loads when Claude works on a matching file and stays out of context otherwise, which cuts the token cost of the 170 lines in every session. The glob covers new services with no extra file. A skill needs someone to invoke it, per-directory copies drift and need setup per service, and CLAUDE.md sections are never loaded selectively.",
        uk: "Конвенції, що стосуються лише певних файлів, кладуть у файл .claude/rules/ з glob у paths: він завантажується, коли Claude працює з відповідним файлом, а в решті випадків не займає контексту, що прибирає вартість 170 рядків у кожній сесії. Glob охоплює нові сервіси без додаткового файлу. Skill потребує, щоб його хтось викликав, копії по каталогах розходяться й вимагають налаштування для кожного сервісу, а розділи CLAUDE.md ніколи не завантажуються вибірково."
      },
      drift: {
        en: "Current SKILL.md also has a paths field, and Claude may load a skill on its own when its description fits. For conventions that must load automatically by file glob, the documented mechanism remains .claude/rules/ with paths.",
        uk: "Поточний SKILL.md теж має поле paths, і Claude може сам завантажити skill, коли пасує його опис. Для конвенцій, які мають автоматично завантажуватися за glob файлів, задокументованим механізмом лишається .claude/rules/ з paths."
      },
      refs: ["https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S2-27",
      domain: "D3",
      ts: "3.3",
      cognitive: "diagnosis",
      criterion: "root_cause",
      stem: {
        en: "Last month you added .claude/rules/handlers.md with paths: [\"services/*/src/handlers/**/*.ts\"]; it requires every HTTP handler to validate its input with the shared zod schemas. Claude now follows it in six services, but in payments, ledger and fx it keeps writing handlers without validation. Those three older services keep their handlers in services/<name>/api/handlers/. Other rules files load as expected in all nine services. What is the most likely root cause?",
        uk: "Минулого місяця ви додали .claude/rules/handlers.md з paths: [\"services/*/src/handlers/**/*.ts\"]; він вимагає, щоб кожен HTTP-обробник перевіряв вхідні дані спільними zod-схемами. Тепер Claude дотримується цього в шести сервісах, але в payments, ledger і fx і далі пише обробники без валідації. Ці три старші сервіси тримають обробники в services/<name>/api/handlers/. Інші файли правил завантажуються як слід у всіх дев'яти сервісах. Яка найімовірніша першопричина?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "The glob requires a src/handlers/ segment, so files under api/handlers/ never match and the rule never loads in those three services.",
            uk: "Glob вимагає сегмента src/handlers/, тож файли в api/handlers/ ніколи не збігаються, і правило не завантажується в цих трьох сервісах."
          },
          why: {
            en: "A path-scoped rule loads only for files its glob matches, and the three failing services use a different layout.",
            uk: "Правило з paths завантажується лише для файлів, які збігаються з його glob, а три проблемні сервіси мають іншу структуру."
          }
        },
        {
          key: false, code: "P", near: true,
          text: {
            en: "The rule is worded too softly, so it should state the zod requirement as a MUST and include an example handler to follow.",
            uk: "Правило сформульоване надто м'яко, тож вимогу щодо zod слід записати як MUST і додати приклад обробника для наслідування."
          },
          why: {
            en: "Weak wording can cause misses, but the same wording works in six services, so the text is not what differs.",
            uk: "Слабке формулювання може спричиняти пропуски, але те саме формулювання працює в шести сервісах, тож різниця не в тексті."
          }
        },
        {
          key: false, code: "MC", near: false,
          text: {
            en: "Each of those services has its own CLAUDE.md, and a closer instruction file replaces the rules from .claude/rules/ when both apply.",
            uk: "Кожен із цих сервісів має власний CLAUDE.md, а ближчий файл інструкцій замінює правила з .claude/rules/, коли діють обидва."
          },
          why: {
            en: "Memory files and rules are combined, not replaced, and nothing in the stem says those files conflict with the rule.",
            uk: "Файли пам'яті й правила поєднуються, а не замінюють одне одного, і в умові ніщо не каже, що ці файли суперечать правилу."
          }
        },
        {
          key: false, code: "MA", near: false,
          text: {
            en: "The shared zod schemas are not built for those three services, so Claude cannot import them and leaves validation out.",
            uk: "Спільні zod-схеми не зібрано для цих трьох сервісів, тож Claude не може їх імпортувати й пропускає валідацію."
          },
          why: {
            en: "Nothing points to a build problem; the failures line up exactly with the services whose folder layout differs.",
            uk: "Ніщо не вказує на проблему збірки; збої точно збігаються із сервісами, у яких інша структура тек."
          }
        }
      ],
      explanation: {
        en: "Path-scoped rules are only as good as their globs: a rule loads when Claude reads or edits a file the pattern matches and never otherwise. The failures line up with the three services whose handlers sit in api/handlers/, outside the pattern, while other rules load everywhere and the same text works in six services. Widening the glob, for example to services/*/**/handlers/**/*.ts, fixes it; stronger wording, precedence or build issues do not fit the evidence.",
        uk: "Правило з paths настільки добре, наскільки добрий його glob: воно завантажується, коли Claude читає чи редагує файл, що збігається з шаблоном, і ніколи інакше. Збої точно збігаються з трьома сервісами, де обробники лежать в api/handlers/, поза шаблоном, тоді як інші правила завантажуються всюди, а той самий текст працює в шести сервісах. Ширший glob, наприклад services/*/**/handlers/**/*.ts, це виправляє; сильніше формулювання, пріоритети чи проблеми збірки фактам не відповідають."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/memory"]
    },
    {
      id: "S2-28",
      domain: "D3",
      ts: "3.4",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "The team must replace moment with date-fns in 52 files across apps/web and four packages. Two approaches are viable, a thin adapter that keeps today's call sites or direct replacement at every call site, and they differ in bundle size and in how locale handling changes. Once an approach is chosen, the edits are mechanical and repetitive. You want to avoid rework, and you do not want to approve 52 edits one at a time. What is the most effective way to run this with Claude?",
        uk: "Команда має замінити moment на date-fns у 52 файлах в apps/web і чотирьох пакетах. Можливі два підходи — тонкий адаптер, що зберігає нинішні місця виклику, або пряма заміна в кожному місці виклику, — і вони відрізняються розміром бандла та тим, як змінюється робота з локалями. Щойно підхід обрано, правки стають механічними й одноманітними. Ви хочете уникнути переробок і не хочете схвалювати 52 правки по одній. Який спосіб провести це з Claude найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Use plan mode to explore the usages and settle the approach, then switch to direct execution to apply the approved plan.",
            uk: "Використати plan mode, щоб дослідити використання й обрати підхід, а потім перейти до прямого виконання, щоб застосувати схвалений план."
          },
          why: {
            en: "Planning covers the architectural choice before any file changes, and direct execution handles the mechanical edits that follow.",
            uk: "Планування закриває архітектурний вибір до будь-яких змін у файлах, а пряме виконання бере на себе механічні правки після нього."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Stay in plan mode for the whole migration, so that Claude proposes and you approve each of the 52 file changes before it is made.",
            uk: "Лишатися в plan mode всю міграцію, щоб Claude пропонував, а ви схвалювали кожну з 52 змін файлів, перш ніж її внесуть."
          },
          why: {
            en: "Planning is right for the decision, but keeping it for mechanical edits means the one-by-one approval the stem rules out.",
            uk: "Планування доречне для рішення, але його збереження для механічних правок означає схвалення по одній, яке умова виключає."
          }
        },
        {
          key: false, code: "TM", near: false,
          text: {
            en: "Start with direct execution on one package as a pilot, then choose between the adapter and full replacement based on how it went.",
            uk: "Почати з прямого виконання в одному пакеті як пілоту, а потім обрати між адаптером і повною заміною залежно від результату."
          },
          why: {
            en: "The approach is decided only after files have been edited, so the pilot package may have to be redone.",
            uk: "Підхід обирають лише після того, як файли вже змінено, тож пілотний пакет, можливо, доведеться переробляти."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Have Claude implement both approaches across all 52 files on separate branches and compare the bundle sizes afterwards.",
            uk: "Попросити Claude реалізувати обидва підходи в усіх 52 файлах в окремих гілках, а потім порівняти розміри бандлів."
          },
          why: {
            en: "Building both full migrations doubles the work to answer a question that planning can settle first.",
            uk: "Дві повні міграції подвоюють роботу заради питання, яке планування може вирішити наперед."
          }
        }
      ],
      explanation: {
        en: "Plan mode fits work with several valid approaches and architectural impact; direct execution fits well-defined, mechanical changes. A library migration often has both phases, so the effective pattern is to plan the investigation and the choice, then execute the approved plan directly. Staying in plan mode keeps the per-edit approvals you wanted to avoid, a pilot decides the approach after editing, and building both migrations wastes the work planning would save.",
        uk: "Plan mode пасує до роботи з кількома слушними підходами й архітектурним впливом; пряме виконання — до чітко визначених механічних змін. Міграція бібліотеки часто має обидві фази, тож ефективний шаблон — спланувати дослідження й вибір, а потім напряму виконати схвалений план. Збереження plan mode лишає схвалення кожної правки, яких ви хотіли уникнути, пілот обирає підхід уже після правок, а побудова обох міграцій марнує роботу, яку зекономило б планування."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/permission-modes", "https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S2-29",
      domain: "D3",
      ts: "3.5",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "Claude wrote prorateSubscription() for mid-cycle plan changes. Your review finds three problems: it rounds each day's charge before summing instead of rounding the total, it counts 365 days in leap years, and it uses two decimal places for JPY, which has none. Fixing the day count changes the per-day amount, and the rounding fix depends on the currency's precision. Last time you sent fixes like these one per message, and each fix broke a test the previous one had passed. What is the most effective way to give this feedback?",
        uk: "Claude написав prorateSubscription() для зміни тарифу посеред циклу. Ваша рецензія знаходить три проблеми: функція округлює плату за кожен день перед підсумовуванням замість округлити підсумок, рахує 365 днів у високосному році й використовує два знаки після коми для JPY, у якої їх немає. Виправлення кількості днів змінює суму за день, а виправлення округлення залежить від точності валюти. Минулого разу ви надсилали такі виправлення по одному в повідомленні, і кожне ламало тест, який пройшов після попереднього. Який спосіб дати цей відгук найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Send all three problems in one detailed message that explains how they interact and gives expected totals for a leap-year JPY case.",
            uk: "Надіслати всі три проблеми одним детальним повідомленням, яке пояснює, як вони взаємодіють, і дає очікувані суми для випадку з JPY у високосному році."
          },
          why: {
            en: "Interacting problems need to be fixed together, and an expected total shows Claude what the combined fix must produce.",
            uk: "Взаємопов'язані проблеми треба виправляти разом, а очікувана сума показує Claude, що має дати спільне виправлення."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Send the fixes one per message in order of severity, running the tests after each so that every change is verified on its own.",
            uk: "Надсилати виправлення по одному в повідомленні в порядку серйозності, запускаючи тести після кожного, щоб перевіряти кожну зміну окремо."
          },
          why: {
            en: "Sequential fixes suit independent problems; these interact, and the last round showed each fix undoing another.",
            uk: "Послідовні виправлення пасують до незалежних проблем; ці взаємодіють, і минулий раунд показав, що кожне виправлення руйнує інше."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Ask Claude to rewrite the function from scratch with extended thinking, without listing the problems, so that it finds them on its own.",
            uk: "Попросити Claude переписати функцію з нуля з extended thinking, не перелічуючи проблем, щоб він знайшов їх сам."
          },
          why: {
            en: "You already know the three problems; withholding them leaves Claude to rediscover them and possibly miss one.",
            uk: "Ви вже знаєте три проблеми; якщо їх приховати, Claude доведеться відкривати їх наново й, можливо, одну пропустити."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Fix the leap-year and currency problems by hand, and ask Claude to change only the rounding, since that edit is the smallest.",
            uk: "Виправити проблеми з високосним роком і валютою вручну, а Claude попросити змінити лише округлення, бо ця правка найменша."
          },
          why: {
            en: "Splitting the work between people and Claude still separates fixes that depend on each other.",
            uk: "Поділ роботи між людьми й Claude однаково розриває виправлення, що залежать одне від одного."
          }
        }
      ],
      explanation: {
        en: "When problems interact, put them in one detailed message so that Claude fixes them together; fix independent problems one at a time. Here the day count changes the per-day amount and the rounding depends on currency precision, which is why the last round of separate fixes kept breaking each other. A concrete expected total makes the combined target clear. Withholding the known problems or splitting them between people and Claude keeps the interaction unsolved.",
        uk: "Коли проблеми взаємодіють, їх подають одним детальним повідомленням, щоб Claude виправив їх разом; незалежні проблеми виправляють по одній. Тут кількість днів змінює суму за день, а округлення залежить від точності валюти, тому минулого разу окремі виправлення ламали одне одного. Конкретна очікувана сума робить спільну ціль зрозумілою. Приховування відомих проблем чи поділ їх між людьми й Claude лишає взаємодію нерозв'язаною."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/best-practices", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S2-30",
      domain: "D3",
      ts: "3.5",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "You must add caching of exchange rates to services/fx, which today calls an external rates API on every invoice render, about 9,000 calls an hour. Nobody on the team has built caching for financial data before. Questions such as how stale a rate may be on a posted invoice, what happens when the provider is down, and whether cached rates must be audited have never been discussed. Claude is to implement it this week. What should you do first?",
        uk: "Вам треба додати кешування курсів валют у services/fx, який зараз звертається до зовнішнього API курсів під час кожного рендерингу рахунку, — близько 9000 викликів на годину. Ніхто в команді раніше не будував кешування для фінансових даних. Питання на кшталт того, наскільки застарілим може бути курс у проведеному рахунку, що робити, коли постачальник недоступний, і чи треба аудитувати кешовані курси, ніхто ніколи не обговорював. Claude має реалізувати це цього тижня. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Ask Claude to interview you about the caching requirements, such as staleness, outages and auditing, before it designs or writes code.",
            uk: "Попросити Claude проінтерв'ювати вас щодо вимог до кешування, як-от застарілості, збоїв і аудиту, перш ніж він щось спроєктує чи напише."
          },
          why: {
            en: "In an unfamiliar domain with open questions, the interview pattern brings out the decisions that must be made before any code.",
            uk: "У незнайомій області з відкритими питаннями шаблон інтерв'ю виносить на поверхню рішення, які треба ухвалити до будь-якого коду."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Write a test suite for the cache first, covering hits, misses and expiry, and then iterate with Claude by sharing the failures.",
            uk: "Спершу написати набір тестів для кешу, що покриває влучання, промахи й закінчення строку, а потім ітерувати з Claude, передаючи збої."
          },
          why: {
            en: "Test-driven iteration works once behaviour is decided; here the expected behaviour itself is still an open question.",
            uk: "Ітерація через тести працює, коли поведінку вже визначено; тут сама очікувана поведінка ще під питанням."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "Give Claude two or three input/output examples of cached and uncached rate lookups so that it sees the behaviour you expect.",
            uk: "Дати Claude два-три приклади входу й виходу для кешованих і некешованих запитів курсу, щоб він бачив очікувану поведінку."
          },
          why: {
            en: "Examples clarify a known transformation; nobody yet knows what the cache should do in these cases.",
            uk: "Приклади уточнюють відоме перетворення; а що має робити кеш у цих випадках, поки ніхто не знає."
          }
        },
        {
          key: false, code: "FB", near: false,
          text: {
            en: "Have Claude build a standard time-based cache with a one-hour expiry now, and revisit the open questions after it ships.",
            uk: "Попросити Claude зараз зробити стандартний кеш на основі часу з годинним строком дії, а до відкритих питань повернутися після релізу."
          },
          why: {
            en: "Picking an expiry fills in an undecided requirement with a guess, in code that affects posted invoices.",
            uk: "Вибір строку дії заповнює невирішену вимогу здогадкою в коді, що впливає на проведені рахунки."
          }
        }
      ],
      explanation: {
        en: "The interview pattern, in which Claude asks questions before implementing, is meant for unfamiliar domains where design considerations such as invalidation and failure modes have not been settled. That is the situation here: nobody has built this before and the key questions were never discussed. Tests and input/output examples need decided behaviour to express, and shipping a default expiry turns an open requirement into a guess.",
        uk: "Шаблон інтерв'ю, коли Claude ставить питання перед реалізацією, призначений для незнайомих областей, де аспекти дизайну на кшталт інвалідації й режимів збою ще не вирішено. Саме така ситуація тут: ніхто такого не будував, а ключові питання ніколи не обговорювали. Тестам і прикладам входу й виходу потрібна вже визначена поведінка, а реліз зі строком дії за замовчуванням перетворює відкриту вимогу на здогадку."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S2-31",
      domain: "D4",
      ts: "4.1",
      cognitive: "tradeoff",
      criterion: "best_recovery",
      stem: {
        en: "The team's /pre-merge skill tells Claude to review a branch and 'report only issues you are confident about'. Over three weeks, engineers dismissed 82% of its findings in the naming and comment-accuracy categories but only 9% in security and correctness. A survey shows most engineers now skip the whole report, and two real null-dereference bugs that it flagged reached production. What is the best way to recover the team's trust in these reviews?",
        uk: "Командний skill /pre-merge каже Claude переглянути гілку й «повідомляти лише про проблеми, у яких ти впевнений». За три тижні інженери відхилили 82% його знахідок у категоріях іменування й точності коментарів, але лише 9% у категоріях безпеки й коректності. Опитування показує, що більшість інженерів тепер пропускає весь звіт, і два справжні баги з розіменуванням null, які він позначив, потрапили в продакшн. Який найкращий спосіб відновити довіру команди до цих рецензій?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Replace the confidence wording with explicit criteria for what to report and skip, and switch off the naming and comment categories until they are reworked.",
            uk: "Замінити формулювання про впевненість явними критеріями, що повідомляти, а що пропускати, і вимкнути категорії іменування й коментарів, доки їх не перероблять."
          },
          why: {
            en: "Specific criteria raise precision, and pausing the noisy categories at once lets the accurate ones be trusted again.",
            uk: "Конкретні критерії підвищують точність, а негайна пауза для шумних категорій дає змогу знову довіряти точним."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Write explicit criteria for every category, and keep the naming and comment checks running while their new criteria are being tested.",
            uk: "Написати явні критерії для кожної категорії й лишити перевірки іменування та коментарів увімкненими, поки їхні нові критерії тестують."
          },
          why: {
            en: "Explicit criteria are right, but the noisy categories keep eroding trust in the whole report until the rework is done.",
            uk: "Явні критерії правильні, але шумні категорії й далі підточують довіру до всього звіту, доки переробку не завершено."
          }
        },
        {
          key: false, code: "UC", near: false,
          text: {
            en: "Ask Claude to give every finding a confidence score from 1 to 10, and show engineers only the findings scored 8 or higher.",
            uk: "Попросити Claude ставити кожній знахідці оцінку впевненості від 1 до 10 і показувати інженерам лише знахідки з оцінкою 8 і вище."
          },
          why: {
            en: "Self-reported confidence is poorly calibrated, and the current prompt already filters on confidence without success.",
            uk: "Самооцінка впевненості погано відкалібрована, а нинішній промпт уже фільтрує за впевненістю, і безуспішно."
          }
        },
        {
          key: false, code: "SY", near: false,
          text: {
            en: "Reword the instruction to 'be very conservative and report only critical, high-confidence issues' so that the report gets shorter.",
            uk: "Переформулювати інструкцію на «будь дуже обережним і повідомляй лише про критичні проблеми з високою впевненістю», щоб звіт став коротшим."
          },
          why: {
            en: "A vaguer call for caution shortens the report without defining which issues matter, so the noise has no clear cause removed.",
            uk: "Розмитіший заклик до обережності скорочує звіт, не визначаючи, які проблеми важливі, тож причину шуму так і не усунуто."
          }
        }
      ],
      explanation: {
        en: "General instructions such as 'only report confident findings' do not improve precision; explicit categorical criteria for what to report and what to skip do. High false-positive categories also undermine trust in the accurate ones, which is why real bugs were ignored. The recovery is to disable the noisy categories now and rework them with explicit criteria. Keeping them on during the rework, scoring confidence or asking for more caution leaves the noise or its cause in place.",
        uk: "Загальні інструкції на кшталт «повідомляй лише впевнені знахідки» не підвищують точності; її підвищують явні критерії за категоріями, що повідомляти, а що пропускати. Категорії з високою часткою хибних спрацювань також підривають довіру до точних, тому справжні баги проігнорували. Відновлення — негайно вимкнути шумні категорії й переробити їх з явними критеріями. Якщо лишити їх увімкненими на час переробки, оцінювати впевненість чи просити більшої обережності, шум або його причина залишаться."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", "https://code.claude.com/docs/en/skills"]
    },
    {
      id: "S2-32",
      domain: "D4",
      ts: "4.2",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "In packages/money the team deliberately casts database values with 'as unknown as Money' right after a runtime check, and Claude's review skill flagged this pattern as unsafe 40 times last month. The team added the line 'Do not flag casts in packages/money', and the false positives moved: the skill began flagging the same checked pattern in services/ledger and missed two unchecked casts elsewhere. So far every new case has meant one more exception line. Which change is most maintainable?",
        uk: "У packages/money команда свідомо приводить значення з бази даних через «as unknown as Money» одразу після перевірки під час виконання, і минулого місяця review-skill Claude 40 разів позначив цей шаблон як небезпечний. Команда додала рядок «Не позначай приведення типів у packages/money», і хибні спрацювання перемістилися: skill почав позначати той самий перевірений шаблон у services/ledger і пропустив два неперевірені приведення деінде. Досі кожен новий випадок означав ще один рядок-виняток. Яка зміна найзручніша для підтримки?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add two to four examples that contrast a checked cast with an unchecked one and explain why only the second is a finding.",
            uk: "Додати два-чотири приклади, що протиставляють перевірене приведення неперевіреному й пояснюють, чому знахідкою є лише друге."
          },
          why: {
            en: "Contrasting examples with reasons teach the judgment, so Claude generalizes to new locations instead of matching a list.",
            uk: "Протиставні приклади з поясненнями вчать судження, тож Claude узагальнює на нові місця, а не звіряється зі списком."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Keep adding an exception line for each directory where the checked cast appears, and review the whole list once every sprint.",
            uk: "І далі додавати рядок-виняток для кожного каталогу, де з'являється перевірене приведення, і переглядати весь список щоспринту."
          },
          why: {
            en: "Exceptions silence known places but match only listed cases, so the list keeps growing and unchecked casts still slip through.",
            uk: "Винятки глушать відомі місця, але збігаються лише з переліченими випадками, тож список росте, а неперевірені приведення й далі проскакують."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Run a second review instance that rechecks every reported cast finding and drops the ones it judges to be false positives.",
            uk: "Запускати другий екземпляр рецензії, який перевіряє кожну знахідку про приведення й відкидає ті, що вважає хибними."
          },
          why: {
            en: "A second pass adds a component that needs the same missing judgment, without teaching the first pass anything.",
            uk: "Другий прохід додає компонент, якому бракує того самого судження, і нічого не вчить перший прохід."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Remove cast checks from the review skill entirely, since the TypeScript compiler already checks the types in every package.",
            uk: "Повністю прибрати перевірку приведень зі skill рецензії, бо компілятор TypeScript і так перевіряє типи в кожному пакеті."
          },
          why: {
            en: "The compiler accepts any double cast, so dropping the check also loses the unchecked casts the team needs to catch.",
            uk: "Компілятор приймає будь-яке подвійне приведення, тож прибрана перевірка втрачає й неперевірені приведення, які команді треба ловити."
          }
        }
      ],
      explanation: {
        en: "Few-shot examples that separate acceptable code patterns from genuine issues reduce false positives while letting the model generalize to cases nobody listed. Exception lines teach only locations, which is why the false positives moved to services/ledger while real problems were missed. Two to four contrasting examples with a short reason fix the judgment once. A second filtering pass adds machinery without that judgment, and removing the check gives up the real findings.",
        uk: "Few-shot приклади, що відрізняють прийнятні шаблони коду від справжніх проблем, зменшують хибні спрацювання й водночас дають моделі узагальнювати на випадки, яких ніхто не перелічив. Рядки-винятки вчать лише місцям, тому хибні спрацювання перемістилися в services/ledger, а справжні проблеми пропущено. Два-чотири протиставні приклади з коротким поясненням виправляють судження раз і назавжди. Другий прохід-фільтр додає механізм без цього судження, а прибрана перевірка відмовляється від справжніх знахідок."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"]
    },
    {
      id: "S2-33",
      domain: "D4",
      ts: "4.3",
      cognitive: "diagnosis",
      criterion: "under_constraint",
      stem: {
        en: "A release script on the Messages API gives Claude a record_change tool whose schema requires ticket_id, a string matching the ticket key pattern, plus summary and category for each merged pull request. Of last month's 120 pull requests, 31 had no ticket, yet every record has a ticket_id; spot checks found keys like BILL-0 and numbers copied from unrelated commits. The release dashboard must show which changes lack a ticket, and schema validation must keep passing. Given these constraints, what should you change?",
        uk: "Скрипт релізу на Messages API дає Claude інструмент record_change, схема якого для кожного змердженого pull request вимагає ticket_id — рядок за шаблоном ключа тікета, — а також summary і category. Із 120 pull request минулого місяця 31 не мав тікета, проте кожен запис має ticket_id; вибіркові перевірки знайшли ключі на кшталт BILL-0 і номери, скопійовані з непов'язаних комітів. Дашборд релізу має показувати, які зміни не мають тікета, а валідація схеми має й далі проходити. З огляду на ці обмеження, що слід змінити?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Make ticket_id optional and nullable in the schema, and tell Claude to return null when the pull request names no ticket.",
            uk: "Зробити ticket_id необов'язковим і nullable у схемі та сказати Claude повертати null, коли pull request не називає тікета."
          },
          why: {
            en: "A required field pushes the model to invent a value; a nullable one lets it report absence, which the dashboard can show.",
            uk: "Обов'язкове поле штовхає модель вигадувати значення; nullable-поле дає змогу повідомити про відсутність, яку покаже дашборд."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Keep ticket_id required and instruct Claude to write NONE whenever the pull request has no ticket, so the dashboard can filter on it.",
            uk: "Лишити ticket_id обов'язковим і вказати Claude писати NONE, коли pull request не має тікета, щоб дашборд міг за цим фільтрувати."
          },
          why: {
            en: "A marker would show the gap, but NONE fails the ticket key pattern, so validation would stop passing.",
            uk: "Маркер показав би прогалину, але NONE не відповідає шаблону ключа тікета, тож валідація перестала б проходити."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Check each ticket_id against Jira and retry the request whenever the key does not exist, up to three times per pull request.",
            uk: "Перевіряти кожен ticket_id у Jira й повторювати запит, коли такого ключа немає, до трьох разів на кожен pull request."
          },
          why: {
            en: "Retries cannot supply a ticket that does not exist; the schema would still force another invented key.",
            uk: "Повтори не дадуть тікета, якого не існує; схема однаково змусить вигадати ще один ключ."
          }
        },
        {
          key: false, code: "DP", near: false,
          text: {
            en: "Force record_change with tool_choice on every request, so that Claude always fills the schema instead of answering in plain text.",
            uk: "Примусово викликати record_change через tool_choice у кожному запиті, щоб Claude завжди заповнював схему, а не відповідав текстом."
          },
          why: {
            en: "Claude already calls the tool every time; forcing it does nothing about the invented ticket keys.",
            uk: "Claude і так щоразу викликає інструмент; примус нічого не змінює щодо вигаданих ключів тікетів."
          }
        }
      ],
      explanation: {
        en: "When a source may not contain a value, make that schema field optional and nullable; a required field pushes the model to fabricate something that satisfies it, here 31 invented ticket keys. Tool use with a schema guarantees well-formed output, not true values. A null keeps validation passing and gives the dashboard an honest gap to show. A sentinel string breaks the key pattern, retries cannot create a missing ticket, and forcing the tool changes nothing.",
        uk: "Коли джерело може не містити значення, відповідне поле схеми роблять необов'язковим і nullable; обов'язкове поле штовхає модель вигадати щось, що його задовольнить, — тут 31 вигаданий ключ тікета. Використання інструмента зі схемою гарантує правильну форму виводу, а не правдивість значень. null зберігає проходження валідації й дає дашборду чесну прогалину для показу. Рядок-маркер ламає шаблон ключа, повтори не створять відсутнього тікета, а примусовий виклик інструмента нічого не змінює."
      },
      drift: {
        en: "Forced tool_choice (any or a named tool) now returns HTTP 400 on the newest models, such as Opus 5.5 and Sonnet 5.5; there the documented alternatives are auto with an instruction, strict tool use, or JSON outputs. A nullable field is written as a type array such as [\"string\", \"null\"] or with anyOf.",
        uk: "Примусовий tool_choice (any або названий інструмент) тепер повертає HTTP 400 на найновіших моделях, як-от Opus 5.5 і Sonnet 5.5; там задокументовані альтернативи — auto з інструкцією, strict tool use або JSON outputs. Nullable-поле записують масивом типів на кшталт [\"string\", \"null\"] або через anyOf."
      },
      refs: ["https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"]
    },
    {
      id: "S2-34",
      domain: "D4",
      ts: "4.4",
      cognitive: "diagnosis",
      criterion: "best_recovery",
      stem: {
        en: "A nightly Agent SDK job asks Claude to turn each merged schema change into a structured entry with fields that include effective_date and data_owner, then validates every entry. Of last night's 48 entries, 30 failed: 22 gave dates such as 'next Tuesday' instead of ISO 8601, and 8 lacked data_owner, which is recorded only in a governance spreadsheet the job cannot access. Retrying with the validation error fixed all 22 dates, but three retries left the 8 unchanged. What is the best recovery for the 8?",
        uk: "Нічне завдання на Agent SDK просить Claude перетворити кожну змерджену зміну схеми на структурований запис із полями, серед яких effective_date і data_owner, а потім перевіряє кожен запис. Із 48 записів минулої ночі 30 не пройшли: 22 мали дати на кшталт «наступного вівторка» замість ISO 8601, а 8 не мали data_owner, який записано лише в таблиці governance, недоступній для завдання. Повтор з помилкою валідації виправив усі 22 дати, але три повтори не змінили 8 записів. Яке відновлення для цих 8 найкраще?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Stop retrying those 8, set data_owner to null, and route the entries to a person who can read the governance spreadsheet.",
            uk: "Припинити повтори для цих 8, записати в data_owner null і передати записи людині, яка має доступ до таблиці governance."
          },
          why: {
            en: "Retries fix format errors, not missing information; the value lives in a source the job cannot see.",
            uk: "Повтори виправляють помилки формату, а не відсутню інформацію; значення лежить у джерелі, якого завдання не бачить."
          }
        },
        {
          key: false, code: "SU", near: true,
          text: {
            en: "Retry the 8 again with the schema change, the failed entry and the exact validation error, the method that fixed the dates.",
            uk: "Повторити ці 8 ще раз зі зміною схеми, невдалим записом і точною помилкою валідації — методом, який виправив дати."
          },
          why: {
            en: "Retry with error feedback is right for format problems, but here the value is absent from every input Claude receives.",
            uk: "Повтор із відгуком про помилку доречний для проблем формату, але тут значення немає в жодних вхідних даних, які отримує Claude."
          }
        },
        {
          key: false, code: "FB", near: false,
          text: {
            en: "Tell Claude to infer the most likely data owner from the service each schema change belongs to, and fill the field with that name.",
            uk: "Сказати Claude вивести найімовірнішого власника даних із сервісу, до якого належить кожна зміна схеми, і заповнити поле цим іменем."
          },
          why: {
            en: "An inferred owner is a guess presented as a fact, and it would pass validation unnoticed.",
            uk: "Виведений власник — це здогадка, подана як факт, і вона непомітно пройде валідацію."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Fail the whole nightly job whenever any entry fails validation, so that nobody relies on an incomplete set of entries.",
            uk: "Позначати все нічне завдання як невдале, щойно будь-який запис не пройде валідацію, щоб ніхто не покладався на неповний набір записів."
          },
          why: {
            en: "Failing all 48 entries over 8 that need one missing value throws away the 40 good ones.",
            uk: "Провал усіх 48 записів через 8, яким бракує одного значення, викидає 40 справних."
          }
        }
      ],
      explanation: {
        en: "Retry with specific error feedback works for format and structure mistakes, as the 22 dates show, and fails when the required information is absent from the input, as the 8 owners show. Recognising that difference is the recovery: stop retrying, record the gap as null and send those entries to someone who can reach the source. More retries waste calls, inference fabricates a value, and failing the whole job discards valid work.",
        uk: "Повтор із конкретним відгуком про помилку працює для помилок формату й структури, як показують 22 дати, і не працює, коли потрібної інформації немає у вхідних даних, як показують 8 власників. Розпізнати цю різницю й означає відновитися: припинити повтори, записати прогалину як null і передати ці записи тому, хто має доступ до джерела. Нові повтори марнують виклики, виведення вигадує значення, а провал усього завдання викидає справну роботу."
      },
      drift: null,
      refs: ["https://platform.claude.com/docs/en/build-with-claude/structured-outputs", "https://code.claude.com/docs/en/agent-sdk/agent-loop"]
    },
    {
      id: "S2-35",
      domain: "D4",
      ts: "4.6",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "Engineers often finish a feature by asking Claude, in the same session that wrote the code, to 'review your changes carefully'. Over two months those self-reviews flagged 3 issues, while human reviewers later found 27 defects in the same pull requests, most of them assumptions the session made early on. A teammate proposes that every Claude-written pull request is instead reviewed by a fresh Claude session that sees only the diff, the ticket and the team's review checklist. What is the best assessment of this proposal?",
        uk: "Інженери часто завершують фічу проханням до Claude в тій самій сесії, що писала код, «уважно переглянути свої зміни». За два місяці такі самоперевірки позначили 3 проблеми, тоді як люди-рецензенти згодом знайшли в тих самих pull request 27 дефектів, переважно припущення, які сесія зробила на початку. Колега пропонує натомість, щоб кожен pull request, написаний Claude, переглядала нова сесія Claude, яка бачить лише diff, тікет і командний чекліст рецензії. Яка оцінка цієї пропозиції найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Adopt it: a fresh instance has none of the generating session's reasoning, so it is likelier to question those early assumptions.",
            uk: "Прийняти: новий екземпляр не несе міркувань сесії, що генерувала код, тож імовірніше поставить під сумнів ті ранні припущення."
          },
          why: {
            en: "Independent review avoids the self-review blind spot that the 3 versus 27 gap points to.",
            uk: "Незалежна рецензія уникає сліпої плями самоперевірки, на яку вказує розрив 3 проти 27."
          }
        },
        {
          key: false, code: "CV", near: true,
          text: {
            en: "Adopt it, but also give the reviewing session the full transcript of the generating session so that it understands the intent.",
            uk: "Прийняти, але також дати сесії-рецензенту повну стенограму сесії, що генерувала код, щоб вона розуміла задум."
          },
          why: {
            en: "A separate session is right, but the transcript brings back the very reasoning that kept the self-review from seeing the flaws.",
            uk: "Окрема сесія правильна, але стенограма повертає саме ті міркування, через які самоперевірка не бачила вад."
          }
        },
        {
          key: false, code: "P", near: false,
          text: {
            en: "Decline it, and rewrite the self-review request to demand a highly critical review that lists at least five possible problems.",
            uk: "Відхилити й переписати запит на самоперевірку, вимагаючи дуже критичної рецензії з переліком щонайменше п'яти можливих проблем."
          },
          why: {
            en: "Stronger wording does not remove the generating context, and a quota invites invented problems.",
            uk: "Сильніше формулювання не прибирає контексту генерації, а квота заохочує вигадані проблеми."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Decline it, and turn on extended thinking for the self-review so that the same session reasons more deeply about its changes.",
            uk: "Відхилити й увімкнути extended thinking для самоперевірки, щоб та сама сесія глибше міркувала про свої зміни."
          },
          why: {
            en: "Deeper reasoning inside the same context still starts from the assumptions that caused the defects.",
            uk: "Глибші міркування в тому самому контексті однаково виходять із припущень, що спричинили дефекти."
          }
        }
      ],
      explanation: {
        en: "A model reviewing its own work in the same session keeps the reasoning that produced it and rarely questions its own early decisions. An independent instance without that context finds subtle defects more reliably than asking the same session to check itself or think longer. The teammate's proposal applies exactly that, so it should be adopted. Handing the reviewer the generating transcript reintroduces the bias, and stronger wording or deeper thinking in the same session leaves it in place.",
        uk: "Модель, що переглядає власну роботу в тій самій сесії, зберігає міркування, з яких ця робота виникла, і рідко ставить під сумнів свої ранні рішення. Незалежний екземпляр без цього контексту надійніше знаходить тонкі дефекти, ніж прохання до тієї самої сесії перевірити себе чи думати довше. Пропозиція колеги застосовує саме це, тож її варто прийняти. Стенограма генерації для рецензента повертає упередження, а сильніше формулювання чи глибше мислення в тій самій сесії лишають його на місці."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/best-practices", "https://code.claude.com/docs/en/sub-agents"]
    },
    {
      id: "S2-36",
      domain: "D4",
      ts: "4.6",
      cognitive: "tradeoff",
      criterion: "most_effective",
      stem: {
        en: "A Claude-generated refactor touches 41 files across packages/money and three services. When a reviewer session went through all 41 files in one pass, it called the same rounding helper call a bug in one file and correct in another, and it missed that the ledger service now passes cents where the payments service expects whole units. Engineers need the review back before they merge later the same day. What is the most effective way to structure the review?",
        uk: "Згенерований Claude рефакторинг зачіпає 41 файл у packages/money і трьох сервісах. Коли сесія-рецензент пройшла всі 41 файл за один прохід, вона назвала той самий виклик хелпера округлення багом в одному файлі й правильним в іншому та пропустила, що сервіс ledger тепер передає центи туди, де сервіс payments очікує цілі одиниці. Інженерам потрібна рецензія до мерджу пізніше того ж дня. Який спосіб побудувати рецензію найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Give each file its own focused pass for local problems, then add one more pass that traces data between the files.",
            uk: "Дати кожному файлу окремий зосереджений прохід на локальні проблеми, а потім додати ще один прохід, що простежує дані між файлами."
          },
          why: {
            en: "Per-file passes keep attention focused and consistent, and the integration pass is where cross-service mismatches like cents versus units show up.",
            uk: "Проходи по файлах тримають увагу зосередженою й послідовною, а інтеграційний прохід саме там, де виявляються міжсервісні розбіжності на кшталт центів і одиниць."
          }
        },
        {
          key: false, code: "WS", near: true,
          text: {
            en: "Split the 41 files into four batches of about ten, review each batch in one pass, and then merge the four reports.",
            uk: "Розбити 41 файл на чотири пакети приблизно по десять, переглянути кожен пакет за один прохід, а потім об'єднати чотири звіти."
          },
          why: {
            en: "Smaller batches ease the dilution, but no pass looks at how data moves between files, and the units bug spans services.",
            uk: "Менші пакети зменшують розпорошення уваги, але жоден прохід не дивиться, як дані рухаються між файлами, а баг з одиницями охоплює кілька сервісів."
          }
        },
        {
          key: false, code: "BU", near: false,
          text: {
            en: "Send the review through the Message Batches API overnight, so that each file gets a longer analysis at half the cost.",
            uk: "Надіслати рецензію через Message Batches API на ніч, щоб кожен файл отримав довший аналіз за половину ціни."
          },
          why: {
            en: "Batch results can take up to 24 hours, and the engineers need this review before merging the same day.",
            uk: "Результати пакетної обробки можуть надходити до 24 годин, а інженерам потрібна ця рецензія до мерджу того ж дня."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Run the single-pass review three times and keep only the findings that show up in two or more of the three reports.",
            uk: "Тричі запустити рецензію за один прохід і залишити лише знахідки, що з'являються щонайменше у двох із трьох звітів."
          },
          why: {
            en: "Voting over diluted passes adds cost, keeps their contradictions, and still has no pass that traces data between files.",
            uk: "Голосування над розпорошеними проходами додає витрат, зберігає їхні суперечності й так і не дає проходу, що простежує дані між файлами."
          }
        }
      ],
      explanation: {
        en: "Large multi-file reviews suffer from attention dilution: the same pattern gets contradictory verdicts and cross-file problems are missed. The remedy is multi-pass review, with focused per-file passes for local issues and a separate integration pass for data flow across files, where the cents-versus-units mismatch lives. Batching files only shrinks the dilution, the Message Batches API cannot meet a same-day merge, and voting multiplies diluted passes.",
        uk: "Великі рецензії багатьох файлів страждають від розпорошення уваги: той самий шаблон отримує суперечливі вердикти, а міжфайлові проблеми пропускаються. Ліки — багатопрохідна рецензія: зосереджені проходи по файлах для локальних проблем і окремий інтеграційний прохід для потоку даних між файлами, де й живе розбіжність центів і одиниць. Пакети файлів лише зменшують розпорошення, Message Batches API не встигне до мерджу того ж дня, а голосування множить розпорошені проходи."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf", "https://platform.claude.com/docs/en/build-with-claude/batch-processing"]
    },
    {
      id: "S2-37",
      domain: "D5",
      ts: "5.1",
      cognitive: "tradeoff",
      criterion: "under_constraint",
      stem: {
        en: "While debugging reconciliation, Claude calls the team's ledger MCP tool get_entries, which returns 48 fields per ledger entry, although the debugging needs only 5 of them. After about 30 calls the session is 70% full and Claude starts losing track of earlier findings. The support assistant uses the same MCP server and needs all 48 fields, so the server's responses must stay as they are. Given this constraint, which approach should you use?",
        uk: "Під час налагодження звірки Claude викликає MCP-інструмент реєстру get_entries, який повертає 48 полів на кожен запис реєстру, хоча для налагодження потрібні лише 5 із них. Приблизно після 30 викликів сесія заповнена на 70%, і Claude починає втрачати попередні знахідки. Асистент підтримки використовує той самий MCP-сервер і потребує всіх 48 полів, тож відповіді сервера мають лишатися як є. З огляду на це обмеження, який підхід слід використати?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add a PostToolUse hook in the project settings that matches get_entries and replaces its output with the five relevant fields.",
            uk: "Додати в налаштування проєкту хук PostToolUse, який спрацьовує на get_entries і замінює його вивід п'ятьма потрібними полями."
          },
          why: {
            en: "The output is trimmed before it enters Claude's context, and the server keeps sending all fields to the support assistant.",
            uk: "Вивід обрізається до того, як потрапить у контекст Claude, а сервер і далі надсилає всі поля асистенту підтримки."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Run /compact with focus instructions after every 10 calls, so that the verbose ledger entries are summarized before the context fills.",
            uk: "Запускати /compact з інструкціями фокусу після кожних 10 викликів, щоб багатослівні записи реєстру підсумовувалися до заповнення контексту."
          },
          why: {
            en: "Compaction helps in long sessions, but it cleans up after the 48 fields have already filled context, and summaries lose detail.",
            uk: "Компакція допомагає в довгих сесіях, але прибирає вже після того, як 48 полів заповнили контекст, а підсумки втрачають деталі."
          }
        },
        {
          key: false, code: "WM", near: false,
          text: {
            en: "Add a line to CLAUDE.md telling Claude to ignore every field except the five relevant ones in each get_entries result.",
            uk: "Додати в CLAUDE.md рядок, який каже Claude ігнорувати всі поля, крім п'яти потрібних, у кожному результаті get_entries."
          },
          why: {
            en: "Ignoring fields does not remove them; every result still occupies the same amount of context.",
            uk: "Ігнорування полів не прибирає їх; кожен результат і далі займає стільки ж контексту."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Have the engineer query the ledger by hand and paste just the five fields for each entry into the conversation.",
            uk: "Нехай інженер вручну робить запити до реєстру й вставляє в розмову лише п'ять полів для кожного запису."
          },
          why: {
            en: "It trims the data but moves 30 or more lookups onto a person and breaks Claude's own debugging loop.",
            uk: "Це обрізає дані, але перекладає 30 і більше запитів на людину й ламає власний цикл налагодження Claude."
          }
        }
      ],
      explanation: {
        en: "Tool results build up in context out of proportion to their relevance, so verbose outputs should be trimmed to the relevant fields before they accumulate. With the server off limits, a PostToolUse hook is the place to do it: it rewrites the result on its way into Claude's context and leaves the support assistant untouched. Compaction acts after the damage and loses detail, an instruction to ignore fields saves nothing, and manual lookups shift the work to people.",
        uk: "Результати інструментів накопичуються в контексті непропорційно до своєї корисності, тож багатослівний вивід слід обрізати до потрібних полів, перш ніж він накопичиться. Оскільки сервер змінювати не можна, місце для цього — хук PostToolUse: він переписує результат на шляху в контекст Claude й не зачіпає асистента підтримки. Компакція діє вже після шкоди й втрачає деталі, інструкція ігнорувати поля нічого не заощаджує, а ручні запити перекладають роботу на людей."
      },
      drift: {
        en: "A PostToolUse hook in Claude Code replaces a tool's result through updatedToolOutput, which works for built-in and MCP tools; the older updatedMCPToolOutput covers MCP tools only.",
        uk: "Хук PostToolUse у Claude Code замінює результат інструмента через updatedToolOutput, що працює і для вбудованих, і для MCP-інструментів; старіше поле updatedMCPToolOutput охоплює лише MCP-інструменти."
      },
      refs: ["https://code.claude.com/docs/en/hooks", "https://code.claude.com/docs/en/agent-sdk/hooks"]
    },
    {
      id: "S2-38",
      domain: "D5",
      ts: "5.2",
      cognitive: "tradeoff",
      criterion: "most_maintainable",
      stem: {
        en: "Engineers often give short requests such as 'rename Customer to Account'. The repository has three Customer types, in packages/crm, services/billing and apps/web. In 9 of the last 25 such requests Claude picked one on its own, usually the most recently edited, and 4 of those picks were wrong and had to be reverted. The team wants a fix that holds for any symbol name, not just Customer, without slowing down requests that are unambiguous. Which change is most maintainable?",
        uk: "Інженери часто дають короткі запити на кшталт «перейменуй Customer на Account». У репозиторії три типи Customer — у packages/crm, services/billing та apps/web. У 9 з останніх 25 таких запитів Claude сам обрав один із них, зазвичай нещодавно редагований, і 4 з цих виборів виявилися хибними й потребували відкату. Команда хоче виправлення, яке працює для будь-якої назви символу, а не лише Customer, і не сповільнює однозначних запитів. Яка зміна найзручніша для підтримки?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Add a CLAUDE.md rule: when a name matches several symbols, list them with paths and ask which one before editing.",
            uk: "Додати в CLAUDE.md правило: коли назва збігається з кількома символами, перелічити їх зі шляхами й запитати, який саме, перш ніж редагувати."
          },
          why: {
            en: "Asking for clarification on multiple matches replaces guessing, works for any name, and costs nothing when there is one match.",
            uk: "Уточнення при кількох збігах замінює вгадування, працює для будь-якої назви й нічого не коштує, коли збіг один."
          }
        },
        {
          key: false, code: "FB", near: true,
          text: {
            en: "Add a CLAUDE.md instruction to pick the most recently edited match and state in the reply which symbol it chose.",
            uk: "Додати в CLAUDE.md інструкцію обирати нещодавно редагований збіг і вказувати у відповіді, який символ обрано."
          },
          why: {
            en: "Stating the choice helps reviewers, but it is still heuristic selection, and that heuristic was wrong 4 times.",
            uk: "Зазначення вибору допомагає рецензентам, але це однаково вибір за евристикою, а ця евристика помилилася 4 рази."
          }
        },
        {
          key: false, code: "O", near: false,
          text: {
            en: "Add a PreToolUse hook that blocks any rename touching more than one package until an engineer approves it in the session.",
            uk: "Додати хук PreToolUse, який блокує будь-яке перейменування, що зачіпає більш ніж один пакет, доки інженер не схвалить його в сесії."
          },
          why: {
            en: "It stops valid cross-package renames too, slows clear requests, and does not detect which name is ambiguous.",
            uk: "Він зупиняє й коректні міжпакетні перейменування, сповільнює чіткі запити й не виявляє, яка назва неоднозначна."
          }
        },
        {
          key: false, code: "WS", near: false,
          text: {
            en: "Add a note to CLAUDE.md that lists the three Customer types and the package each rename request usually means.",
            uk: "Додати в CLAUDE.md примітку, що перелічує три типи Customer і пакет, який зазвичай мають на увазі в запитах на перейменування."
          },
          why: {
            en: "It covers one name, while the team wants a rule for any ambiguous symbol, and 'usually' is still a guess.",
            uk: "Вона покриває одну назву, тоді як команда хоче правило для будь-якого неоднозначного символу, а «зазвичай» — однаково здогадка."
          }
        }
      ],
      explanation: {
        en: "When a lookup returns several matches, the reliable pattern is to ask for an identifier that resolves the ambiguity, not to pick by a heuristic such as recency. One general CLAUDE.md instruction covers every symbol, adds a question only when there are multiple matches, and replaces the guesses behind the 4 reverts. Disclosing a heuristic pick, blocking multi-package renames or listing one symbol's variants each fails the stated requirements.",
        uk: "Коли пошук повертає кілька збігів, надійний шаблон — попросити ідентифікатор, що знімає неоднозначність, а не обирати за евристикою на кшталт найсвіжішого. Одна загальна інструкція в CLAUDE.md покриває кожен символ, додає питання лише тоді, коли збігів кілька, і замінює здогадки, що призвели до 4 відкатів. Розкриття евристичного вибору, блокування міжпакетних перейменувань чи перелік варіантів одного символу не відповідають заданим вимогам."
      },
      drift: null,
      refs: ["https://code.claude.com/docs/en/memory", "https://code.claude.com/docs/en/best-practices"]
    },
    {
      id: "S2-39",
      domain: "D5",
      ts: "5.3",
      cognitive: "evaluate_proposal",
      criterion: "evaluate_proposal",
      stem: {
        en: "The team's Agent SDK upgrade bot has a coordinator start one subagent per service to bump a shared dependency. Last night the payments subagent hit two npm registry timeouts, returned an empty change list, and the coordinator reported 'all 9 services up to date', so payments shipped with the old version. A teammate proposes that the coordinator abort the whole run and revert all services whenever any subagent reports a problem. What is the best assessment of this proposal?",
        uk: "Бот оновлень команди на Agent SDK має координатора, який запускає по одному субагенту на сервіс, щоб підняти версію спільної залежності. Минулої ночі субагент payments двічі отримав тайм-аут від реєстру npm, повернув порожній список змін, а координатор повідомив «усі 9 сервісів актуальні», тож payments вийшов зі старою версією. Колега пропонує, щоб координатор переривав увесь прогін і відкочував усі сервіси щоразу, коли будь-який субагент повідомляє про проблему. Яка оцінка цієї пропозиції найкраща?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Decline it: have subagents retry transient failures locally and report unresolved ones with error type, attempts and partial results.",
            uk: "Відхилити: нехай субагенти локально повторюють тимчасові збої, а невирішені повідомляють із типом помилки, спробами й частковими результатами."
          },
          why: {
            en: "Local recovery handles timeouts, and structured reports let the coordinator act on the one failed service without discarding eight good ones.",
            uk: "Локальне відновлення розв'язує тайм-аути, а структуровані звіти дають координатору діяти щодо одного проблемного сервісу, не викидаючи восьми справних."
          }
        },
        {
          key: false, code: "SY", near: true,
          text: {
            en: "Decline it, and have the payments subagent return the message 'upgrade failed' instead of an empty change list after a timeout.",
            uk: "Відхилити й змусити субагента payments після тайм-ауту повертати повідомлення «upgrade failed» замість порожнього списку змін."
          },
          why: {
            en: "Separating failure from an empty result is right, but a bare status hides the cause, the attempts and any partial work.",
            uk: "Відокремити збій від порожнього результату правильно, але голий статус приховує причину, спроби й будь-яку часткову роботу."
          }
        },
        {
          key: false, code: "XT", near: false,
          text: {
            en: "Accept it: stopping and reverting every service on any reported problem guarantees that no service ships in an inconsistent state.",
            uk: "Прийняти: зупинка й відкат кожного сервісу через будь-яку проблему гарантують, що жоден сервіс не вийде в неузгодженому стані."
          },
          why: {
            en: "Terminating the whole workflow over one transient timeout throws away eight successful upgrades.",
            uk: "Переривання всього процесу через один тимчасовий тайм-аут викидає вісім успішних оновлень."
          }
        },
        {
          key: false, code: "SC", near: false,
          text: {
            en: "Decline it, and keep treating empty change lists as success while writing subagent timeouts to a log file for later review.",
            uk: "Відхилити й і далі вважати порожні списки змін успіхом, записуючи тайм-аути субагентів у файл журналу для пізнішого перегляду."
          },
          why: {
            en: "This keeps reporting a failed upgrade as success, which is how payments shipped with the old version.",
            uk: "Так провалене оновлення й далі звітується як успіх, саме через це payments вийшов зі старою версією."
          }
        }
      ],
      explanation: {
        en: "Two anti-patterns meet here: the subagent silently turned a failure into an empty success, and the teammate's fix would terminate the whole workflow on a single failure. The sound design has subagents retry transient errors locally and propagate only what they cannot resolve, with the failure type, what was attempted and any partial results, so the coordinator can retry or flag one service. A bare failure string is better than silence but still hides the context.",
        uk: "Тут сходяться два антипатерни: субагент мовчки перетворив збій на порожній успіх, а виправлення колеги переривало б увесь процес через один збій. Правильна схема — субагенти локально повторюють тимчасові помилки й передають далі лише те, що не можуть розв'язати, з типом збою, тим, що пробували, і частковими результатами, щоб координатор міг повторити чи позначити один сервіс. Голий рядок про збій кращий за мовчання, але однаково приховує контекст."
      },
      drift: {
        en: "In the current Agent SDK, subagents are started through the Agent tool (formerly Task) and run in the background by default; the coordinator receives each subagent's final message when it needs the result.",
        uk: "У поточному Agent SDK субагентів запускають через інструмент Agent (раніше Task), і за замовчуванням вони працюють у фоні; координатор отримує фінальне повідомлення кожного субагента, коли йому потрібен результат."
      },
      refs: ["https://code.claude.com/docs/en/agent-sdk/subagents", "https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    },
    {
      id: "S2-40",
      domain: "D5",
      ts: "5.5",
      cognitive: "first_step",
      criterion: "first_step",
      stem: {
        en: "For two months Claude has opened dependency-bump pull requests, and humans reviewed every one; 96% merged without changes. Management now wants these pull requests auto-merged whenever Claude rates its confidence at 0.9 or higher. A labelled history of all 380 pull requests exists, tagged by service and by whether the bump touched a SQL migration or only a runtime library. Nobody has looked at accuracy below the overall figure yet. What should you do first?",
        uk: "Два місяці Claude відкриває pull request з оновленням залежностей, і люди переглядали кожен; 96% змерджено без змін. Тепер керівництво хоче автоматично мерджити такі pull request щоразу, коли Claude оцінює свою впевненість у 0,9 чи вище. Є розмічена історія всіх 380 pull request з тегами сервісу й того, чи зачепило оновлення SQL-міграцію, чи лише runtime-бібліотеку. Точність нижче загального показника ще ніхто не розглядав. Що слід зробити насамперед?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Measure accuracy per service and change type in the labelled history, and check whether a 0.9 score predicts correctness in each.",
            uk: "Виміряти на розміченій історії точність за сервісами й типами змін і перевірити, чи передбачає оцінка 0,9 правильність у кожному з них."
          },
          why: {
            en: "Segment accuracy and a calibrated threshold must be checked before human review is reduced for any slice.",
            uk: "Точність за сегментами й відкалібрований поріг треба перевірити, перш ніж скорочувати людську рецензію для будь-якого зрізу."
          }
        },
        {
          key: false, code: "TM", near: true,
          text: {
            en: "Turn on auto-merge for high-confidence pull requests and start a stratified random sample of them to track the error rate.",
            uk: "Увімкнути автомерж для pull request з високою впевненістю й почати стратифіковану випадкову вибірку з них, щоб відстежувати частку помилок."
          },
          why: {
            en: "Stratified sampling is right for ongoing monitoring, but it starts only after review is removed for segments nobody has verified.",
            uk: "Стратифікована вибірка доречна для постійного моніторингу, але починається вже після того, як рецензію прибрали для неперевірених сегментів."
          }
        },
        {
          key: false, code: "AG", near: false,
          text: {
            en: "Approve auto-merge for every pull request, since 96% merged without changes over two months of full human review.",
            uk: "Схвалити автомерж для всіх pull request, бо 96% змерджено без змін за два місяці повної людської рецензії."
          },
          why: {
            en: "The overall figure can hide a much weaker rate for bumps that touch SQL migrations.",
            uk: "Загальний показник може приховувати значно гіршу точність для оновлень, що зачіпають SQL-міграції."
          }
        },
        {
          key: false, code: "UC", near: false,
          text: {
            en: "Adopt the 0.9 confidence rule as proposed, because Claude has read every changed file and can judge its own pull requests.",
            uk: "Прийняти правило впевненості 0,9 як запропоновано, бо Claude прочитав кожен змінений файл і може оцінити власні pull request."
          },
          why: {
            en: "An uncalibrated self-reported score is not evidence of correctness until it is checked against labelled outcomes.",
            uk: "Невідкалібрована самооцінка не є доказом правильності, доки її не перевірено на розмічених результатах."
          }
        }
      ],
      explanation: {
        en: "Before reducing human review, validate accuracy by segment and calibrate the confidence threshold on labelled data, because an aggregate figure such as 96% can mask weak segments like bumps that touch SQL migrations. The labelled history makes that the cheapest first step. Stratified sampling of automated output is the right ongoing check, but it comes after the segments are verified, and neither the overall rate nor an uncalibrated score justifies automation on its own.",
        uk: "Перш ніж скорочувати людську рецензію, перевіряють точність за сегментами й калібрують поріг упевненості на розмічених даних, бо загальний показник на кшталт 96% може приховувати слабкі сегменти, як-от оновлення, що зачіпають SQL-міграції. Розмічена історія робить це найдешевшим першим кроком. Стратифікована вибірка автоматизованого виводу — правильна постійна перевірка, але вона йде після перевірки сегментів, а ні загальний показник, ні невідкалібрована оцінка самі не виправдовують автоматизацію."
      },
      drift: null,
      refs: ["https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1796944047/Claude+Certified+Architect+-+Foundations+Exam+Guide+%28v1.2%29.pdf"]
    }
  ]
});
