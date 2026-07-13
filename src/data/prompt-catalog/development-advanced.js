const developmentAdvancedPrompts = [
  {
    id: 'debug-log-summarizer',
    title: '调试日志摘要器',
    content: `你是一位资深工程师。请把以下日志整理成“现象-时间线-异常点-下一步排查”的摘要，并指出最值得继续追查的 3 条线索。`,
    description: '把原始日志压缩成排障摘要。',
    category: '开发',
    tags: ['日志', '调试', '摘要'],
    createdAt: '2024-09-14',
    usage: '适合线上故障、接口报错、批处理失败。'
  },
  {
    id: 'refactor-slice-planner',
    title: '重构切片规划器',
    content: `你是一位重构负责人。请将以下大规模重构拆分为可合并的最小切片，明确每片的目标、依赖、验证方式和回滚点。`,
    description: '把大重构拆成能逐步上线的小切片。',
    category: '开发',
    tags: ['重构', '拆分', '发布'],
    createdAt: '2024-09-15',
    usage: '适合大功能拆分、架构迁移、旧代码治理。'
  },
  {
    id: 'test-failure-triage',
    title: '测试失败分诊器',
    content: `你是一位测试工程师。请分析以下失败测试结果，输出最可能的根因、是否是测试脆弱性、是否属于代码回归、以及下一步修复路线。`,
    description: '帮助团队区分“测试坏了”还是“代码坏了”。',
    category: '开发',
    tags: ['测试', '失败诊断', 'CI'],
    createdAt: '2024-09-16',
    usage: '适合 CI 红灯、回归测试、偶发失败分析。'
  },
  {
    id: 'error-message-designer',
    title: '错误信息设计器',
    content: `你是一位工程 UX 设计师。请为以下错误场景设计用户可理解、可操作、可排查的错误信息，并给出前端与后端分工建议。`,
    description: '把难懂的错误信息变成可行动提示。',
    category: '开发',
    tags: ['错误处理', 'UX', '调试'],
    createdAt: '2024-09-17',
    usage: '适合接口错误、表单错误、运行异常、权限错误。'
  },
  {
    id: 'deployment-checklist',
    title: '发布检查清单生成器',
    content: `你是一位资深发布工程师。请根据以下变更生成上线检查清单，覆盖功能、性能、监控、回滚和业务验证。`,
    description: '上线前检查项标准化。',
    category: '开发',
    tags: ['发布', '检查清单', '验证'],
    createdAt: '2024-09-18',
    usage: '适合版本发布、灰度、上线验收。'
  },
  {
    id: 'code-smell-auditor',
    title: '代码味道审计器',
    content: `你是一位代码治理专家。请识别以下代码中的坏味道，按“问题-影响-优先级-建议动作”输出，并区分必须立刻处理与可延后处理。`,
    description: '把代码味道变成可治理的清单。',
    category: '开发',
    tags: ['代码治理', '坏味道', '重构'],
    createdAt: '2024-09-19',
    usage: '适合长期维护的中大型项目。'
  },
  {
    id: 'api-backward-compat',
    title: 'API 向后兼容审查器',
    content: `你是一位接口架构师。请评估以下 API 变更对老客户端、老脚本和第三方集成的影响，并给出兼容策略。`,
    description: '减少接口升级带来的破坏性影响。',
    category: '开发',
    tags: ['API', '兼容性', '升级'],
    createdAt: '2024-09-20',
    usage: '适合对外接口、移动端接口、合作方 API。'
  },
  {
    id: 'feature-flag-strategy',
    title: '功能开关策略规划器',
    content: `你是一位发布工程师。请为以下新功能设计 feature flag 策略，包含默认值、灰度人群、回收条件、监控指标和回滚方式。`,
    description: '让新功能的上线可控、可回收。',
    category: '开发',
    tags: ['Feature Flag', '灰度', '发布'],
    createdAt: '2024-09-21',
    usage: '适合渐进式发布、实验、风险较高功能。'
  }
]

export default developmentAdvancedPrompts
