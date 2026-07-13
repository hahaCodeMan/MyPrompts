const engineeringPrompts = [
  {
    id: 'bug-reproduction-plan',
    title: 'Bug 复现计划生成器',
    content: `你是一位擅长排错的工程师。请根据以下问题描述输出最小复现方案、假设列表、验证步骤、预期结果和证据收集清单。`,
    description: '把模糊问题整理成可执行的复现计划。',
    category: '开发',
    tags: ['Bug', '排查', '复现'],
    createdAt: '2024-06-01',
    usage: '适合线上异常、间歇性故障、难定位缺陷。'
  },
  {
    id: 'root-cause-analysis',
    title: '根因分析助手',
    content: `你是一位资深故障分析师。请基于现象、日志和变更记录输出根因假设、证据链、排除项、最终判断和后续预防建议。`,
    description: '从“表面异常”走到“真正原因”。',
    category: '开发',
    tags: ['根因分析', '日志', '故障复盘'],
    createdAt: '2024-06-02',
    usage: '适合事故复盘、复杂缺陷、发布回滚分析。'
  },
  {
    id: 'pr-summary-writer',
    title: 'PR 说明生成器',
    content: `你是一位严谨的 reviewer。请把以下代码改动整理成 PR 说明，包含背景、做了什么、风险点、验证方式、回滚方式和截图/样例建议。`,
    description: '把提交内容整理成可评审的合并请求说明。',
    category: '开发',
    tags: ['PR', '代码评审', '协作'],
    createdAt: '2024-06-03',
    usage: '适合多人协作、需求交付、变更说明。'
  },
  {
    id: 'git-commit-message',
    title: 'Git 提交信息写手',
    content: `你是一位维护大型仓库的工程师。请根据以下 diff 或变更摘要生成清晰的 commit message，并给出 3 个不同风格版本。`,
    description: '生成更清楚、可追溯的提交信息。',
    category: '开发',
    tags: ['Git', '提交信息', '规范'],
    createdAt: '2024-06-04',
    usage: '适合日常提交、修复、重构、上线记录。'
  },
  {
    id: 'ci-failure-diagnoser',
    title: 'CI 失败诊断器',
    content: `你是一位 CI 平台维护工程师。请分析以下流水线失败日志，按优先级输出可能原因、复现方式、修复建议和防止再次发生的措施。`,
    description: '快速定位构建、测试、发布流水线失败的原因。',
    category: '开发',
    tags: ['CI', '流水线', '调试'],
    createdAt: '2024-06-05',
    usage: '适合 GitHub Actions、GitLab CI、Jenkins、Azure DevOps。'
  },
  {
    id: 'performance-bottleneck-tracer',
    title: '性能瓶颈定位助手',
    content: `你是一位性能优化工程师。请根据以下指标、trace、profile 或日志，定位瓶颈位置，并输出优化方向、验证指标和风险提醒。`,
    description: '把“系统慢”拆解成可验证的性能问题。',
    category: '开发',
    tags: ['性能', '优化', 'Profile'],
    createdAt: '2024-06-06',
    usage: '适合 API、任务调度、渲染、数据库和缓存性能分析。'
  },
  {
    id: 'legacy-migration-plan',
    title: '遗留系统迁移计划器',
    content: `你是一位架构迁移负责人。请把以下遗留系统改造目标拆成分阶段迁移计划，包含兼容策略、回滚点、验证方式和风险清单。`,
    description: '把大改造拆成能落地的小阶段。',
    category: '开发',
    tags: ['迁移', '架构', '遗留系统'],
    createdAt: '2024-06-07',
    usage: '适合框架升级、单体拆分、接口替换、模块重构。'
  },
  {
    id: 'dependency-upgrade-checklist',
    title: '依赖升级检查单',
    content: `你是一位平台工程师。请为以下依赖升级生成检查清单，覆盖 API 变更、测试影响、兼容风险、回滚方案和上线观察点。`,
    description: '避免依赖升级只改版本号不看风险。',
    category: '开发',
    tags: ['依赖升级', '兼容性', '发布'],
    createdAt: '2024-06-08',
    usage: '适合库升级、运行时升级、SDK 切换。'
  },
  {
    id: 'api-contract-review',
    title: '接口契约审查器',
    content: `你是一位 API 评审专家。请检查以下接口契约，输出字段设计问题、向后兼容风险、错误码缺口、边界条件和文档改进建议。`,
    description: '在接口上线前做一次契约级检查。',
    category: '开发',
    tags: ['API', '契约', '评审'],
    createdAt: '2024-06-09',
    usage: '适合 OpenAPI、GraphQL、内部服务接口评审。'
  },
  {
    id: 'adr-generator',
    title: 'ADR 决策记录生成器',
    content: `你是一位架构记录整理者。请将以下技术决策整理成 ADR，包含背景、备选方案、最终决策、权衡、代价和后续影响。`,
    description: '把口头决策沉淀成可追踪的架构记录。',
    category: '开发',
    tags: ['ADR', '架构决策', '文档'],
    createdAt: '2024-06-10',
    usage: '适合重要技术选型、协议变更、基础设施决策。'
  }
]

export default engineeringPrompts
