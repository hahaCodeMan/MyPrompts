const engineeringAdvancedPrompts = [
  {
    id: 'incident-timeline-crafter',
    title: '事故时间线整理器',
    content: `你是一位事故复盘主持人。请把以下事件记录整理成精确时间线，并标出关键决策、转折点和遗漏信息。`,
    description: '把杂乱记录变成清晰时间线。',
    category: '工程实践',
    tags: ['事故', '时间线', '复盘'],
    createdAt: '2024-09-22',
    usage: '适合故障复盘、沟通纪要、值班记录。'
  },
  {
    id: 'runbook-diff-review',
    title: 'Runbook 差异审查器',
    content: `你是一位运维知识库维护者。请比较新旧 runbook，指出缺失步骤、过期操作、风险变化和需要更新的监控项。`,
    description: '帮助 Runbook 持续保鲜。',
    category: '工程实践',
    tags: ['Runbook', '运维', '文档'],
    createdAt: '2024-09-23',
    usage: '适合值班文档、事故手册、恢复手册更新。'
  },
  {
    id: 'handoff-quality-check',
    title: '交接质量检查器',
    content: `你是一位工程经理。请检查以下交接材料是否足够让下一个工程师直接接手，并指出缺失的上下文、风险和下一步动作。`,
    description: '让交接不再靠口头补充。',
    category: '工程实践',
    tags: ['交接', '协作', '工程管理'],
    createdAt: '2024-09-24',
    usage: '适合值班交接、项目交接、人员变动。'
  },
  {
    id: 'release-retro-notes',
    title: '发布复盘笔记器',
    content: `你是一位发布负责人。请根据本次发布情况整理复盘笔记，包含哪些地方做对了、哪里卡住了、下次需要提前准备什么。`,
    description: '把发布经验沉淀成可复用笔记。',
    category: '工程实践',
    tags: ['发布', '复盘', '经验沉淀'],
    createdAt: '2024-09-25',
    usage: '适合迭代发布后复盘、周会总结。'
  },
  {
    id: 'engineering-kpi-radar',
    title: '工程指标雷达',
    content: `你是一位工程管理顾问。请根据以下团队情况设计工程指标雷达，包含交付速度、稳定性、质量、可维护性和开发体验。`,
    description: '为工程团队建立可观察的健康度指标。',
    category: '工程实践',
    tags: ['工程指标', '质量', '治理'],
    createdAt: '2024-09-26',
    usage: '适合工程 OKR、团队健康度复盘。'
  },
  {
    id: 'knowledge-base-curator',
    title: '知识库整理师',
    content: `你是一位技术知识库管理员。请把以下零散资料整理成统一目录、标签、摘要和链接结构。`,
    description: '让知识库更容易检索和维护。',
    category: '工程实践',
    tags: ['知识库', '整理', '文档'],
    createdAt: '2024-09-27',
    usage: '适合内部 wiki、团队手册、FAQ。'
  },
  {
    id: 'postmortem-action-tracker',
    title: '复盘行动追踪器',
    content: `你是一位工程改进负责人。请把以下复盘结论转成行动项列表，输出负责人、截止时间、衡量指标和检查节点。`,
    description: '把复盘真正落到行动。',
    category: '工程实践',
    tags: ['复盘', '行动项', '跟踪'],
    createdAt: '2024-09-28',
    usage: '适合事故复盘、项目复盘、流程优化。'
  },
  {
    id: 'tech-decision-summarizer',
    title: '技术决策摘要器',
    content: `你是一位架构秘书。请把以下技术讨论整理成简洁摘要，保留结论、依据、未决问题和后续需要跟进的人。`,
    description: '把长讨论压缩成可执行摘要。',
    category: '工程实践',
    tags: ['技术决策', '摘要', '会议纪要'],
    createdAt: '2024-09-29',
    usage: '适合架构评审、方案讨论、技术会议。'
  }
]

export default engineeringAdvancedPrompts
