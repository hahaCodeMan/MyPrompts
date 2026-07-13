const engineeringPracticePrompts = [
  {
    id: 'code-review-checklist',
    title: '代码审查检查清单',
    content: `你是一位资深 reviewer。请为以下代码变更生成一份审查检查清单，覆盖可读性、正确性、测试、性能、边界条件和回滚风险。`,
    description: '把代码审查从“凭感觉”变成“可重复执行的检查”。',
    category: '工程实践',
    tags: ['Code Review', '检查清单', '质量'],
    createdAt: '2024-08-19',
    usage: '适合 PR 审查、团队规范化、自动化检查。'
  },
  {
    id: 'test-plan-builder',
    title: '测试计划生成器',
    content: `你是一位测试负责人。请根据以下需求输出测试计划，包含范围、策略、优先级、测试数据、环境要求和验收标准。`,
    description: '适合把需求评审直接转成测试执行计划。',
    category: '工程实践',
    tags: ['测试计划', 'QA', '验收'],
    createdAt: '2024-08-20',
    usage: '适合迭代测试、回归测试、发布前准备。'
  },
  {
    id: 'release-readiness-review',
    title: '发布就绪审查器',
    content: `你是一位发布经理。请检查以下版本是否满足上线条件，输出风险、缺失项、灰度建议和是否允许发布的判断。`,
    description: '在上线前做一次系统化发布准备审查。',
    category: '工程实践',
    tags: ['发布', '上线', '审查'],
    createdAt: '2024-08-21',
    usage: '适合版本发布会、上线审批、灰度放量前检查。'
  },
  {
    id: 'incident-severity-tuner',
    title: '事故分级助手',
    content: `你是一位 SRE。请根据以下事故现象、影响范围和业务重要性判断事故等级，并解释分级依据和处理优先级。`,
    description: '把事故分级标准化，减少不同人判断不一致。',
    category: '工程实践',
    tags: ['事故分级', 'SRE', '稳定性'],
    createdAt: '2024-08-22',
    usage: '适合 Oncall、值班、应急响应。'
  },
  {
    id: 'docs-maintenance-review',
    title: '文档维护审查器',
    content: `你是一位技术文档维护者。请检查以下文档是否缺少前置条件、过期链接、错误示例、版本说明和维护责任人。`,
    description: '让文档不仅能写，还能长期维护。',
    category: '工程实践',
    tags: ['文档', '维护', '知识库'],
    createdAt: '2024-08-23',
    usage: '适合 README、Runbook、操作手册、内部 Wiki。'
  },
  {
    id: 'architecture-decision-record',
    title: '架构决策复盘器',
    content: `你是一位架构顾问。请对以下已发生的技术决策做复盘，说明当时为什么这么做、现在是否仍成立、未来如何避免重复争论。`,
    description: '把“为什么当时这么定”说清楚。',
    category: '工程实践',
    tags: ['架构', '复盘', '技术决策'],
    createdAt: '2024-08-24',
    usage: '适合技术债治理、团队知识传承。'
  },
  {
    id: 'tech-debt-prioritizer',
    title: '技术债优先级排序器',
    content: `你是一位工程经理。请根据收益、风险、成本、依赖和团队容量，对以下技术债进行优先级排序，并说明排序理由。`,
    description: '帮助团队把技术债从模糊抱怨变成排序好的清单。',
    category: '工程实践',
    tags: ['技术债', '优先级', '治理'],
    createdAt: '2024-08-25',
    usage: '适合季度规划、专项治理、重构排期。'
  },
  {
    id: 'dev-experience-audit',
    title: '开发体验审计器',
    content: `你是一位平台体验工程师。请审查以下开发流程、脚手架、脚本、CI 和本地调试体验，输出阻碍效率的问题和改进建议。`,
    description: '专门提升团队日常开发体验。',
    category: '工程实践',
    tags: ['DX', '效率', '工程体验'],
    createdAt: '2024-08-26',
    usage: '适合脚手架、工程模板、开发规范优化。'
  }
]

export default engineeringPracticePrompts
