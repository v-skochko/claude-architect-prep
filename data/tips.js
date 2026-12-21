window.PREP_TIPS = {
  updated: "2026-12-21",
  groups: [
    {
      id: "access",
      title: { en: "Access and registration", uk: "Доступ і реєстрація" },
      cards: [
        {
          id: "partners-only",
          stat: { en: "Partners", uk: "Партнери" },
          title: { en: "Only for Claude partners", uk: "Лише для партнерів Claude" },
          text: {
            en: "The exam is open only to employees of a Claude Partner Network company. Register with your work email.",
            uk: "Іспит доступний лише працівникам компаній із Claude Partner Network. Реєструйся з робочою поштою."
          }
        },
        {
          id: "courses-unlock",
          stat: { en: "4 courses", uk: "4 курси" },
          title: { en: "Courses only unlock the button", uk: "Курси лише відкривають кнопку" },
          text: {
            en: "The \"take exam\" button appears after the partner learning path: Agent Skills, Claude API, MCP and Claude Code in Action. Their quizzes are much easier than the exam, so they are not enough to prepare.",
            uk: "Кнопка «take exam» з'являється після партнерського навчального шляху: Agent Skills, Claude API, MCP і Claude Code in Action. Квізи там значно легші за іспит, тож самих курсів для підготовки замало."
          }
        },
        {
          id: "progress-carries",
          stat: { en: "1 email", uk: "1 пошта" },
          title: { en: "Course progress carries over", uk: "Прогрес курсів переноситься" },
          text: {
            en: "Courses finished on anthropic.skilljar.com with the same work email show up in the partner academy. Some labs need a Claude API key; the videos do not.",
            uk: "Курси, пройдені на anthropic.skilljar.com з тією самою робочою поштою, зараховуються в партнерській академії. Деяким лабам потрібен Claude API key, відео — ні."
          }
        },
        {
          id: "latin-name",
          stat: { en: "Latin", uk: "Латиниця" },
          title: { en: "Name in Latin letters", uk: "Ім'я латиницею" },
          text: {
            en: "Write the name in the academy profile in Latin letters. A Cyrillic name held up the Pearson VUE email; certifications-support@anthropic.com fixed it in about a day.",
            uk: "Ім'я в профілі академії пиши латиницею. Через кирилицю лист від Pearson VUE затримався; certifications-support@anthropic.com виправили це приблизно за день."
          }
        },
        {
          id: "pearson-email",
          stat: { en: "10–25 min", uk: "10–25 хв" },
          title: { en: "Pearson VUE email after paying", uk: "Лист від Pearson VUE після оплати" },
          text: {
            en: "The email with the login and a link to the Pearson VUE account usually came 10–25 minutes after payment. Online slots were free within 40 minutes to a few hours.",
            uk: "Лист з логіном і посиланням на акаунт Pearson VUE зазвичай приходив за 10–25 хвилин після оплати. Онлайн-слоти були вільні вже за 40 хвилин — кілька годин."
          }
        },
        {
          id: "self-rating",
          stat: { en: "Stats only", uk: "Статистика" },
          title: { en: "Self-rating questions change nothing", uk: "Самооцінка ні на що не впливає" },
          text: {
            en: "Registration asks you to rate your own skills. Candidates concluded it is only for statistics and does not change the questions. The phone field is fixed to a US +1 number, and that was fine.",
            uk: "Під час реєстрації просять оцінити свої навички. Кандидати дійшли висновку, що це лише статистика й на питання не впливає. Телефон заповнено американським +1 без змоги змінити, і це нормально."
          }
        },
        {
          id: "fee-validity",
          stat: { en: "$125 · 12 mo", uk: "$125 · 12 міс" },
          title: { en: "Fee, validity and badge", uk: "Ціна, термін дії і бейдж" },
          text: {
            en: "Since about July 2026: 125 USD for the first attempt, cheaper retakes, valid 12 months (it was 6). A pass gives a Credly badge (accept it from the email) and a PDF certificate.",
            uk: "Приблизно з липня 2026: 125 USD за першу спробу, перескладання дешевше, діє 12 місяців (було 6). Після успіху дають бейдж Credly (прийняти з листа) і PDF-сертифікат."
          }
        }
      ]
    },
    {
      id: "day",
      title: { en: "Exam day (online)", uk: "День іспиту (онлайн)" },
      cards: [
        {
          id: "system-test",
          stat: { en: "Test first", uk: "Тест заздалегідь" },
          title: { en: "Run the system test early", uk: "Запусти system test заздалегідь" },
          text: {
            en: "Run the Pearson VUE system test well before the exam, on the same computer and network. One candidate saw heavy mouse lag in it.",
            uk: "Пройди system test від Pearson VUE задовго до іспиту, на тому самому комп'ютері й мережі. В одного кандидата там сильно лагала мишка."
          }
        },
        {
          id: "check-in",
          stat: { en: "~1.5 h", uk: "~1,5 год" },
          title: { en: "Check-in can take long", uk: "Check-in може затягнутися" },
          text: {
            en: "After internet trouble, one candidate waited about 1.5 hours for a proctor, then still passed. Keep a time buffer around the slot.",
            uk: "Після проблем з інтернетом один кандидат чекав проктора близько 1,5 години, але потім склав. Залиш запас часу довкола слоту."
          }
        },
        {
          id: "mac-banner",
          stat: { en: "macOS", uk: "macOS" },
          title: { en: "On a Mac a banner can hide the timer", uk: "На Mac банер може закрити таймер" },
          text: {
            en: "On macOS an overlay banner covered the on-screen timer and could not be closed. Track pace by question number: about question 15 at 30 minutes, 30 at 60, 45 at 90.",
            uk: "На macOS банер поверх вікна закрив таймер, і прибрати його не вдалося. Стеж за темпом за номером питання: приблизно 15-те на 30-й хвилині, 30-те на 60-й, 45-те на 90-й."
          }
        },
        {
          id: "internet-drop",
          stat: { en: "0 min lost", uk: "0 хв втрат" },
          title: { en: "A dropped connection is not the end", uk: "Обрив зв'язку — ще не кінець" },
          text: {
            en: "When the internet dropped mid-exam, the proctor let the candidate leave the camera to check the router. After reconnecting they had to show the desk, and no time was taken off.",
            uk: "Коли посеред іспиту зник інтернет, проктор дозволив відійти від камери й перевірити роутер. Після підключення попросили показати стіл, і часу не зняли."
          }
        },
        {
          id: "environment",
          stat: { en: "690", uk: "690" },
          title: { en: "A quiet, stable room matters", uk: "Тиха й стабільна кімната важлива" },
          text: {
            en: "A live proctor watches the whole session. One candidate failed at 690 and blamed power cuts and noise more than the questions. Plan power, network and silence for the full 2+ hours.",
            uk: "Живий проктор стежить за всією сесією. Один кандидат не склав з 690 і більше винив відключення світла й шум, ніж питання. Забезпеч живлення, мережу й тишу на всі 2+ години."
          }
        }
      ]
    },
    {
      id: "format",
      title: { en: "Format as candidates saw it", uk: "Формат очима кандидатів" },
      cards: [
        {
          id: "scenario-blocks",
          stat: { en: "1 at a time", uk: "По одному" },
          title: { en: "One scenario at a time", uk: "Сценарії по черзі" },
          text: {
            en: "A scenario text comes with its block of questions, then the next scenario. You cannot jump between scenario texts, though some practice sites let you.",
            uk: "Текст сценарію йде з блоком своїх питань, потім наступний сценарій. Перемикатися між текстами сценаріїв не можна, хоча деякі тренувальні сайти це дозволяють."
          }
        },
        {
          id: "two-minutes",
          stat: { en: "~2 min", uk: "~2 хв" },
          title: { en: "About 2 minutes per question", uk: "Близько 2 хвилин на питання" },
          text: {
            en: "That includes reading the scenario text. Do not stall on one question: pick the best answer, flag it and come back from the review screen.",
            uk: "Сюди входить і читання тексту сценарію. Не застрягай на одному питанні: обери найкращу відповідь, познач прапорцем і повернись з екрана огляду."
          }
        },
        {
          id: "strange-start",
          stat: { en: "Keep calm", uk: "Спокійно" },
          title: { en: "The first questions can feel odd", uk: "Перші питання можуть здатися дивними" },
          text: {
            en: "One candidate found the first questions very strange and the later ones normal. A rough start says little about the result.",
            uk: "Одному кандидатові перші питання здалися дуже дивними, а далі все було нормально. Важкий початок мало що каже про результат."
          }
        },
        {
          id: "no-cloud",
          stat: { en: "No AWS/GCP", uk: "Без AWS/GCP" },
          title: { en: "No cloud-provider questions", uk: "Без питань про хмарних провайдерів" },
          text: {
            en: "One candidate reported no questions on AWS Bedrock or Google Cloud integration. That matches the guide, which lists them as out of scope.",
            uk: "Один кандидат повідомив, що питань про інтеграцію з AWS Bedrock чи Google Cloud не було. Це збігається з гайдом, де вони поза межами іспиту."
          }
        },
        {
          id: "no-answers-shown",
          stat: { en: "Score only", uk: "Лише бал" },
          title: { en: "The report does not show your mistakes", uk: "Звіт не показує помилок" },
          text: {
            en: "The score report gives the score and the result, not which answers were wrong. This app's study report is where you see them.",
            uk: "Звіт показує бал і результат, але не те, які відповіді хибні. Їх видно в розборі цього застосунку."
          }
        }
      ]
    },
    {
      id: "difficulty",
      title: { en: "What makes it hard", uk: "Що складно" },
      cards: [
        {
          id: "several-right",
          stat: { en: "Best one", uk: "Найкраща" },
          title: { en: "Several answers look right", uk: "Кілька відповідей виглядають правильними" },
          text: {
            en: "Only one answer is correct, but several often seem to apply. The task is to pick the most appropriate one, so every word of the question matters: \"first\", \"most effective\", the stated constraint.",
            uk: "Правильна лише одна відповідь, але часто підходять кілька. Треба обрати найдоречнішу, тож важить кожне слово питання: «спершу», «найефективніше», вказане обмеження."
          }
        },
        {
          id: "plausible-distractors",
          stat: { en: "Plausible", uk: "Правдоподібні" },
          title: { en: "Wrong answers are plausible", uk: "Хибні відповіді правдоподібні" },
          text: {
            en: "Unlike the course quizzes, the exam's wrong answers sound reasonable. Read the sample questions in the official guide together with their explanations to learn the style.",
            uk: "На відміну від квізів у курсах, хибні відповіді на іспиті звучать розумно. Прочитай приклади питань в офіційному гайді разом із поясненнями, щоб звикнути до стилю."
          }
        },
        {
          id: "multiple-response",
          stat: { en: "Select N", uk: "Обери N" },
          title: { en: "Multi-answer items were the hardest", uk: "Найважчими були питання з кількома відповідями" },
          text: {
            en: "Candidates on guide v1.0 and v1.1 named \"select N\" items as their biggest problem, including in one failed attempt.",
            uk: "Кандидати за гайдом v1.0 і v1.1 називали питання «обери N» найбільшою проблемою, зокрема в одній невдалій спробі."
          },
          note: {
            en: "Guide v1.2 (December 2026) has single-answer questions only.",
            uk: "У гайді v1.2 (грудень 2026) лишились тільки питання з однією відповіддю."
          }
        }
      ]
    },
    {
      id: "scores",
      title: { en: "Scores", uk: "Бали" },
      cards: [
        {
          id: "real-lower",
          stat: { en: "950 → 870", uk: "950 → 870" },
          title: { en: "The real score comes out lower", uk: "Реальний бал виходить нижчим" },
          text: {
            en: "About 950 on practice tests became about 870 on the exam (pass). 920 on a practice test became 672 (fail). Pass mock exams with a wide margin; this app's target is 852+ twice in a row.",
            uk: "Близько 950 на тренувальних тестах перетворилися на близько 870 на іспиті (склав). 920 на тренуванні стали 672 (не склав). Складай пробні іспити з великим запасом; ціль у цьому застосунку — 852+ двічі поспіль."
          }
        },
        {
          id: "reported-scores",
          stat: { en: "720 to pass", uk: "720 прохід" },
          title: { en: "Real results people shared", uk: "Реальні результати, якими ділилися" },
          text: {
            en: "Passes at 840 and about 870; fails at 690 and 672. The pass mark is 720 on a 100–1000 scale.",
            uk: "Склали з 840 і близько 870; не склали з 690 і 672. Прохідний бал — 720 на шкалі 100–1000."
          }
        }
      ]
    },
    {
      id: "prep",
      title: { en: "Preparation", uk: "Підготовка" },
      cards: [
        {
          id: "prep-time",
          stat: { en: "4 h – 4 wk", uk: "4 год – 4 тиж" },
          title: { en: "How long people prepared", uk: "Скільки готувалися" },
          text: {
            en: "From about 4 hours of cramming the courses and practice tests (pass, 840) to 10–15 hours; others planned 3–4 weeks, depending on how much they had built with Claude before.",
            uk: "Від близько 4 годин інтенсиву з курсами й тестами (склав, 840) до 10–15 годин; інші планували 3–4 тижні, залежно від того, скільки вже будували з Claude."
          }
        },
        {
          id: "what-they-used",
          stat: { en: "Mix", uk: "Мікс" },
          title: { en: "What people who passed used", uk: "Чим користувалися ті, хто склав" },
          text: {
            en: "The Academy courses plus a short advanced MCP course for its nuances, the official guide's sample questions, and third-party practice tests: Tutorials Dojo, CertSafari, Udemy practice exams, a free GitHub study guide and claudecertificationguide.com, which one person rated close to the real difficulty.",
            uk: "Курси Academy плюс короткий просунутий курс з MCP заради нюансів, приклади питань з офіційного гайду і сторонні тренувальні тести: Tutorials Dojo, CertSafari, практичні іспити на Udemy, безкоштовний посібник на GitHub і claudecertificationguide.com, який один кандидат оцінив як близький до реальної складності."
          },
          note: {
            en: "Most third-party banks were written for guide v1.0 or v1.1; see Materials for notes on each.",
            uk: "Більшість сторонніх банків написано під гайд v1.0 чи v1.1; нотатки про кожен — у Матеріалах."
          }
        }
      ]
    }
  ]
};
