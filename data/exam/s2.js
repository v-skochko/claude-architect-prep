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
        en: "Before adding multi-currency support, you need every place where amounts are formatted or rounded. Yesterday the main session ran more than 70 searches and file reads; by the time it began the design, context was 85% full, auto-compaction had run twice, and two agreed decisions were lost. Today you will repeat the discovery and then design the change in the same session. What is the most effective way to run the discovery?",
        uk: "Перед додаванням підтримки кількох валют вам потрібні всі місця, де суми форматуються чи округлюються. Учора основна сесія виконала понад 70 пошуків і читань файлів; коли вона дійшла до дизайну, контекст був заповнений на 85%, автокомпакція спрацювала двічі, і два погоджені рішення загубилися. Сьогодні ви повторите дослідження, а потім у тій самій сесії спроєктуєте зміну. Який спосіб провести дослідження найефективніший?"
      },
      options: [
        {
          key: true, code: null, near: false,
          text: {
            en: "Delegate the discovery to the Explore subagent with a specific question, so that the searches run in its own context and only a summary returns.",
            uk: "Доручити дослідження субагенту Explore з конкретним питанням, щоб пошуки виконувалися в його власному контексті, а повертався лише підсумок."
          },
          why: {
            en: "The Explore subagent isolates verbose discovery output and returns a summary, which preserves the main context for the design.",
            uk: "Субагент Explore ізолює багатослівний вивід дослідження й повертає підсумок, що зберігає основний контекст для дизайну."
          }
        },
        {
          key: false, code: "WM", near: true,
          text: {
            en: "Run the discovery in plan mode, so that Claude only reads and searches the code and cannot change any files until the design is ready.",
            uk: "Провести дослідження в plan mode, щоб Claude лише читав і шукав у коді й не міг змінити жодного файлу, доки дизайн не готовий."
          },
          why: {
            en: "Plan mode makes exploration safe, but its search output still fills the main context, which is the problem here.",
            uk: "Plan mode робить дослідження безпечним, але його результати пошуку все одно заповнюють основний контекст, а проблема саме в цьому."
          }
        },
        {
          key: false, code: "SU", near: false,
          text: {
            en: "Switch the session to a model with a larger context window so that all 70 searches and the design fit without compaction.",
            uk: "Перемкнути сесію на модель із більшим контекстним вікном, щоб усі 70 пошуків і дизайн вмістилися без компакції."
          },
          why: {
            en: "A larger window postpones exhaustion but still fills the main context with raw search output.",
            uk: "Більше вікно відкладає вичерпання, але однаково заповнює основний контекст сирими результатами пошуку."
          }
        },
        {
          key: false, code: "H", near: false,
          text: {
            en: "Run the searches yourself in a terminal and paste the matching lines into the conversation, so that Claude sees only relevant results.",
            uk: "Виконати пошуки самостійно в терміналі й вставити знайдені рядки в розмову, щоб Claude бачив лише релевантні результати."
          },
          why: {
            en: "Manual searching shifts the work to you and still pastes large volumes of output into the main context.",
            uk: "Ручний пошук перекладає роботу на вас і все одно вставляє великі обсяги виводу в основний контекст."
          }
        }
      ],
      explanation: {
        en: "When a multi-phase task begins with verbose discovery, delegating that phase to the Explore subagent keeps its search output in a separate context and returns only the findings. Yesterday's root cause was raw discovery output crowding the main conversation until compaction dropped agreed decisions. Isolating the discovery, rather than enlarging the window or making the exploration read-only, preserves the context that the design phase needs.",
        uk: "Коли багатоетапна задача починається з багатослівного дослідження, делегування цього етапу субагенту Explore тримає його результати пошуку в окремому контексті й повертає лише висновки. Учорашня першопричина — сирий вивід дослідження, який заповнював основну розмову, доки компакція не викинула погоджені рішення. Ізоляція дослідження, а не збільшення вікна чи режим лише для читання, зберігає контекст, потрібний для етапу дизайну."
      },
      drift: {
        en: "In current Claude Code the subagent tool is named Agent (renamed from Task in v2.1.63; Task still works as an alias). Explore is read-only and skips CLAUDE.md, and the Agent SDK docs say spawned subagents run in the background by default.",
        uk: "У поточному Claude Code інструмент субагентів називається Agent (перейменований із Task у v2.1.63; Task і далі працює як псевдонім). Explore працює лише на читання й пропускає CLAUDE.md, а документація Agent SDK каже, що запущені субагенти за замовчуванням працюють у фоні."
      },
      refs: ["https://code.claude.com/docs/en/sub-agents"]
    }
  ]
});
