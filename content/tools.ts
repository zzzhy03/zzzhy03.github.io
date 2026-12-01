const repository = "https://github.com/zzzhy03/academic-workflow";

export const academicWorkflow = {
  slug: "academic-workflow",
  name: "Academic Workflow",
  summary: {
    en: "Reusable AI agent skills for writing papers, designing research figures, and preparing academic presentations.",
    zh: "将论文写作、学术图稿设计与研究报告准备中的实践经验整理为可复用的 AI agent skills。",
  },
  description: {
    en: "AI agent skills for clear manuscripts, editable research figures, and academic talks and posters, refined through research practice.",
    zh: "从科研实践中提炼的 AI agent skills，支持论文结构与语言修订、可编辑学术图稿设计，以及学术报告和海报准备。",
  },
  tags: [
    { en: "Paper writing", zh: "论文写作" },
    { en: "Figure design", zh: "图稿设计" },
    { en: "Presentations", zh: "学术报告" },
    { en: "Agent skills", zh: "Agent skills" },
  ],
  repository,
  documentation: {
    en: `${repository}#readme`,
    zh: `${repository}/blob/main/README.zh-CN.md`,
  },
  releases: `${repository}/releases/latest`,
  license: `${repository}/blob/main/LICENSE`,
  skills: [
    {
      slug: "academic-paper-writing",
      title: { en: "Academic Paper Writing", zh: "学术论文写作" },
      description: {
        en: "Manuscript structure, language and punctuation, technical exposition, evidence, and final review.",
        zh: "论文结构、语言与标点、技术内容表达、证据解释和终稿审阅。",
      },
      href: `${repository}/blob/main/skills/academic-paper-writing/SKILL.md`,
    },
    {
      slug: "academic-diagram-design",
      title: { en: "Academic Diagram Design", zh: "学术示意图设计" },
      description: {
        en: "Editable method overviews and schematics, compact layouts, and publication exports.",
        zh: "可编辑的方法概览与示意图、紧凑排版和论文图稿导出。",
      },
      href: `${repository}/blob/main/skills/academic-diagram-design/SKILL.md`,
    },
    {
      slug: "academic-presentations",
      title: { en: "Academic Presentations", zh: "学术报告与展示" },
      description: {
        en: "Research talks, slide content, speaker notes, and academic posters.",
        zh: "学术报告、幻灯片内容、讲述要点与学术海报。",
      },
      href: `${repository}/blob/main/skills/academic-presentations/SKILL.md`,
    },
  ],
} as const;

export const tools = [academicWorkflow] as const;
