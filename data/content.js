window.PREP_CONTENT = {
  version: 1,
  exam: {
    name: { en: "Claude Certified Architect – Foundations", uk: "Claude Certified Architect – Foundations" },
    facts: [
      { en: "60 questions, 120 minutes, passing score 720 of 1000", uk: "60 питань, 120 хвилин, прохідний бал 720 з 1000" },
      { en: "4 of 6 production scenarios are drawn per sitting", uk: "На іспиті випадають 4 з 6 продакшн-сценаріїв" },
      { en: "Proctored by Pearson: no Claude, no docs during the exam", uk: "Проктор Pearson: без Claude і без документації" },
      { en: "Open to Claude Partner Network members only (company email)", uk: "Тільки для учасників Claude Partner Network (корпоративна пошта)" },
      { en: "Valid 12 months; on-time renewal is free", uk: "Діє 12 місяців; вчасне продовження безкоштовне" }
    ],
    note: {
      en: "Format details and domain weights come from a third-party guide (Educative, Dec 2026). Check the official exam guide in the Partner Academy.",
      uk: "Формат і вагу розділів взято зі стороннього гайду (Educative, грудень 2026). Звір з офіційним exam guide у Partner Academy."
    }
  },

  plan: [
    {
      id: "w0",
      title: { en: "Week 0 · Access", uk: "Тиждень 0 · Доступ" },
      items: [
        { id: "w0-1", text: { en: "Check whether the company is in the Claude Partner Network", uk: "Перевірити, чи компанія є в Claude Partner Network" } },
        { id: "w0-2", text: { en: "Sign in to the Partner Academy with the company email", uk: "Зайти в Partner Academy з корпоративною поштою" } },
        { id: "w0-3", text: { en: "Read the official exam guide end to end", uk: "Прочитати офіційний exam guide від початку до кінця" } }
      ]
    },
    {
      id: "w1",
      title: { en: "Week 1 · Foundations + Claude Code", uk: "Тиждень 1 · База + Claude Code" },
      items: [
        { id: "w1-1", text: { en: "Course: Claude 101", uk: "Курс: Claude 101" } },
        { id: "w1-2", text: { en: "Course: Claude Code in Action", uk: "Курс: Claude Code in Action" } },
        { id: "w1-3", text: { en: "Map where each setting lives: CLAUDE.md, settings.json, hooks, skills, subagents", uk: "Розкласти, де що задається: CLAUDE.md, settings.json, hooks, skills, subagents" } },
        { id: "w1-4", text: { en: "Run Claude Code headless (claude -p) in a CI-like script", uk: "Запустити Claude Code headless (claude -p) у CI-подібному скрипті" } }
      ]
    },
    {
      id: "w2",
      title: { en: "Week 2 · Agentic architecture", uk: "Тиждень 2 · Агентна архітектура" },
      items: [
        { id: "w2-1", text: { en: "Course: Building with the Claude API", uk: "Курс: Building with the Claude API" } },
        { id: "w2-2", text: { en: "Read the Agent SDK docs", uk: "Прочитати документацію Agent SDK" } },
        { id: "w2-3", text: { en: "Build a small orchestrator + subagents research agent", uk: "Зібрати маленького дослідника: оркестратор + субагенти" } }
      ]
    },
    {
      id: "w3",
      title: { en: "Week 3 · Tools, MCP, prompts, structured output", uk: "Тиждень 3 · Tools, MCP, промпти, structured output" },
      items: [
        { id: "w3-1", text: { en: "Course: Introduction to Model Context Protocol", uk: "Курс: Introduction to Model Context Protocol" } },
        { id: "w3-2", text: { en: "Write your own MCP server with two tools", uk: "Написати свій MCP-сервер з двома tools" } },
        { id: "w3-3", text: { en: "Build an extraction pipeline with JSON schema validation and retry", uk: "Зробити extraction-пайплайн з валідацією JSON schema і retry" } }
      ]
    },
    {
      id: "w4",
      title: { en: "Week 4 · Context, reliability, scenarios", uk: "Тиждень 4 · Контекст, надійність, сценарії" },
      items: [
        { id: "w4-1", text: { en: "Study prompt caching, compaction and long sessions", uk: "Розібрати prompt caching, compaction і довгі сесії" } },
        { id: "w4-2", text: { en: "Walk through all 6 exam scenarios on paper", uk: "Розібрати на папері всі 6 сценаріїв іспиту" } }
      ]
    },
    {
      id: "w5",
      title: { en: "Week 5 · Practice tests", uk: "Тиждень 5 · Пробні тести" },
      items: [
        { id: "w5-1", text: { en: "Take practice tests and review every mistake", uk: "Пройти пробні тести і розібрати кожну помилку" } },
        { id: "w5-2", text: { en: "Book the exam once practice scores are steadily 80% or higher", uk: "Записатися на іспит, коли пробні тести стабільно від 80%" } }
      ]
    }
  ],

  domains: [
    {
      id: "d1",
      weight: 27,
      title: { en: "Agentic Architecture & Orchestration", uk: "Агентна архітектура й оркестрація" },
      topics: [
        { id: "d1-1", text: { en: "When is a single agent enough, and when do you need multiple agents?", uk: "Коли вистачає одного агента, а коли потрібна мультиагентна система?" } },
        { id: "d1-2", text: { en: "How does the agent loop work (model → tool call → result → model)?", uk: "Як працює agent loop (модель → виклик tool → результат → модель)?" } },
        { id: "d1-3", text: { en: "How does an orchestrator split work and pass context to subagents?", uk: "Як оркестратор ділить роботу і передає контекст субагентам?" } },
        { id: "d1-4", text: { en: "Where should a human be in the loop, and how do you stop a runaway agent?", uk: "Де потрібна людина в циклі і як зупинити агента, що пішов не туди?" } },
        { id: "d1-5", text: { en: "How do you handle tool errors, retries and partial failures?", uk: "Як обробляти помилки tools, повтори і часткові збої?" } }
      ]
    },
    {
      id: "d2",
      weight: 20,
      title: { en: "Claude Code Configuration & Workflows", uk: "Налаштування і воркфлоу Claude Code" },
      topics: [
        { id: "d2-1", text: { en: "What is the CLAUDE.md hierarchy (user, project, folder) and which one wins?", uk: "Яка ієрархія CLAUDE.md (user, project, папка) і що з чим перекривається?" } },
        { id: "d2-2", text: { en: "Hooks vs instructions: why a hook is a guarantee and a prompt is only a hint", uk: "Hooks проти інструкцій: чому hook — це гарантія, а промпт лише підказка" } },
        { id: "d2-3", text: { en: "How do permissions and permission modes work in settings.json?", uk: "Як працюють permissions і режими дозволів у settings.json?" } },
        { id: "d2-4", text: { en: "Skills, slash commands and subagents: what each one is for", uk: "Skills, slash commands і subagents: для чого кожне" } },
        { id: "d2-5", text: { en: "How do you run Claude Code in CI (headless, allowed tools, output format)?", uk: "Як запускати Claude Code у CI (headless, дозволені tools, формат виводу)?" } }
      ]
    },
    {
      id: "d3",
      weight: 20,
      title: { en: "Prompt Engineering & Structured Output", uk: "Промпт-інженерія і structured output" },
      topics: [
        { id: "d3-1", text: { en: "System prompt vs user turn: what belongs where?", uk: "System prompt проти user turn: що куди класти?" } },
        { id: "d3-2", text: { en: "How do XML tags and few-shot examples improve reliability?", uk: "Як XML-теги і few-shot приклади підвищують надійність?" } },
        { id: "d3-3", text: { en: "How do you force a JSON shape (tool use with an input schema)?", uk: "Як змусити модель видати потрібну форму JSON (tool use зі схемою)?" } },
        { id: "d3-4", text: { en: "How do you validate output and retry when it is invalid?", uk: "Як валідувати відповідь і повторювати запит, якщо вона невалідна?" } }
      ]
    },
    {
      id: "d4",
      weight: 18,
      title: { en: "Tool Design & MCP Integration", uk: "Дизайн tools та інтеграція MCP" },
      topics: [
        { id: "d4-1", text: { en: "What makes a good tool name, description and input schema?", uk: "Що робить назву, опис і input schema інструмента хорошими?" } },
        { id: "d4-2", text: { en: "How should a tool report errors so the model can recover?", uk: "Як tool має повертати помилки, щоб модель могла відновитися?" } },
        { id: "d4-3", text: { en: "MCP building blocks: tools, resources, prompts", uk: "Складові MCP: tools, resources, prompts" } },
        { id: "d4-4", text: { en: "MCP transports (stdio vs HTTP) and when to use each", uk: "Транспорти MCP (stdio чи HTTP) і коли який" } },
        { id: "d4-5", text: { en: "How many tools is too many, and how do you scope them?", uk: "Скільки tools — це забагато і як обмежувати їхній набір?" } }
      ]
    },
    {
      id: "d5",
      weight: 15,
      title: { en: "Context Management & Reliability", uk: "Керування контекстом і надійність" },
      topics: [
        { id: "d5-1", text: { en: "How does prompt caching work and what breaks the cache?", uk: "Як працює prompt caching і що ламає кеш?" } },
        { id: "d5-2", text: { en: "Compaction and summarization for long-running sessions", uk: "Compaction і підсумовування в довгих сесіях" } },
        { id: "d5-3", text: { en: "What goes into context, and what stays in files or memory?", uk: "Що класти в контекст, а що тримати у файлах чи пам'яті?" } },
        { id: "d5-4", text: { en: "Evals and guardrails: how do you know the system still works?", uk: "Evals і guardrails: як знати, що система досі працює?" } }
      ]
    }
  ],

  materials: [
    { id: "m-cert-blog", kind: "official", title: { en: "Four role-based Claude certifications (blog)", uk: "Чотири рольові сертифікації Claude (блог)" }, url: "https://www.claude.com/blog/four-role-based-claude-certifications" },
    { id: "m-cert-changelog", kind: "official", title: { en: "Claude certifications (changelog)", uk: "Сертифікації Claude (changelog)" }, url: "https://claude.com/changelog/claude-certifications" },
    { id: "m-partners", kind: "official", title: { en: "Claude Partner Network", uk: "Claude Partner Network" }, url: "https://claude.com/partners" },
    { id: "m-academy", kind: "course", title: { en: "Anthropic Academy (free courses)", uk: "Anthropic Academy (безкоштовні курси)" }, url: "https://anthropic.skilljar.com/" },
    { id: "m-docs", kind: "docs", title: { en: "Claude documentation", uk: "Документація Claude" }, url: "https://docs.claude.com/" },
    { id: "m-mcp", kind: "docs", title: { en: "Model Context Protocol", uk: "Model Context Protocol" }, url: "https://modelcontextprotocol.io/" },
    { id: "m-agents", kind: "article", title: { en: "Building effective agents", uk: "Building effective agents" }, url: "https://www.anthropic.com/engineering/building-effective-agents" },
    { id: "m-multiagent", kind: "article", title: { en: "How we built our multi-agent research system", uk: "Як Anthropic побудували мультиагентну дослідницьку систему" }, url: "https://www.anthropic.com/engineering/multi-agent-research-system" },
    { id: "m-tools", kind: "article", title: { en: "Writing effective tools for agents", uk: "Як писати ефективні tools для агентів" }, url: "https://www.anthropic.com/engineering/writing-tools-for-agents" },
    { id: "m-context", kind: "article", title: { en: "Effective context engineering for AI agents", uk: "Контекст-інженерія для AI-агентів" }, url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
    { id: "m-cc-best", kind: "article", title: { en: "Claude Code best practices", uk: "Найкращі практики Claude Code" }, url: "https://www.anthropic.com/engineering/claude-code-best-practices" },
    { id: "m-educative", kind: "guide", title: { en: "Educative: Claude Certified Architect guide (third party)", uk: "Educative: гайд по Claude Certified Architect (сторонній)" }, url: "https://www.educative.io/blog/claude-certified-architect-certification-guide" }
  ]
};
