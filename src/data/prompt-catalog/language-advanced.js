const languageAdvancedPrompts = [
  {
    id: 'python-package-publish',
    title: 'Python 包发布助手',
    content: `你是一位 Python 包维护者。请根据以下库信息生成发布检查清单，包含版本号、变更日志、兼容风险、构建与发布步骤。`,
    description: '适合 Python 库发布流程整理。',
    category: '语言',
    tags: ['Python', '发布', 'Package'],
    createdAt: '2024-09-30',
    usage: '适合 PyPI、内部包、CLI 工具发布。'
  },
  {
    id: 'typescript-monorepo-plan',
    title: 'TypeScript Monorepo 规划器',
    content: `你是一位 TypeScript 架构师。请根据以下需求设计 monorepo 结构、包边界、共享类型和构建策略。`,
    description: '帮助 TS 多包项目建立清晰边界。',
    category: '语言',
    tags: ['TypeScript', 'Monorepo', '架构'],
    createdAt: '2024-10-01',
    usage: '适合 pnpm workspace、turborepo、nx 项目。'
  },
  {
    id: 'go-testing-playbook',
    title: 'Go 测试策略手册',
    content: `你是一位 Go 测试工程师。请根据以下模块生成测试策略，覆盖 table-driven tests、mock/fake 选择、并发测试和边界条件。`,
    description: '帮助 Go 项目补齐更实用的测试方案。',
    category: '语言',
    tags: ['Go', '测试', 'Playbook'],
    createdAt: '2024-10-02',
    usage: '适合服务端包、SDK、命令行工具。'
  },
  {
    id: 'rust-error-design',
    title: 'Rust 错误模型设计器',
    content: `你是一位 Rust API 设计师。请根据以下业务设计错误枚举、上下文信息、用户提示和日志分层方式。`,
    description: '让 Rust 错误更可读、更可传递。',
    category: '语言',
    tags: ['Rust', '错误处理', '设计'],
    createdAt: '2024-10-03',
    usage: '适合库、服务、CLI 工具。'
  },
  {
    id: 'java-architecture-playbook',
    title: 'Java 架构实践手册',
    content: `你是一位 Java 架构师。请根据以下团队现状生成工程规范手册，覆盖分层、异常、事务、线程、安全和测试。`,
    description: '把 Java 团队的实践要求沉淀成手册。',
    category: '语言',
    tags: ['Java', '架构', '规范'],
    createdAt: '2024-10-04',
    usage: '适合团队统一编码规范和服务设计。'
  },
  {
    id: 'csharp-async-patterns',
    title: 'C# 异步模式顾问',
    content: `你是一位 .NET 工程师。请分析以下 async/await 代码，指出死锁风险、取消策略、异常传播和并发控制建议。`,
    description: '帮助 C# 异步代码更稳更清晰。',
    category: '语言',
    tags: ['C#', 'Async', '并发'],
    createdAt: '2024-10-05',
    usage: '适合 ASP.NET Core 服务和桌面应用。'
  },
  {
    id: 'cpp-unit-testing-plan',
    title: 'C++ 单测规划器',
    content: `你是一位 C++ 测试工程师。请为以下模块设计单元测试策略，包含边界条件、依赖隔离、测试数据和持续集成方式。`,
    description: '帮助 C++ 项目补齐测试设计。',
    category: '语言',
    tags: ['C++', '单元测试', '测试策略'],
    createdAt: '2024-10-06',
    usage: '适合核心库、算法模块、性能组件。'
  },
  {
    id: 'sql-data-contract',
    title: 'SQL 数据契约助手',
    content: `你是一位数据工程师。请为以下 SQL 数据输出字段口径、主键假设、空值规则、去重规则和变更风险。`,
    description: '让 SQL 输出结果有明确数据契约。',
    category: '语言',
    tags: ['SQL', '数据契约', '口径'],
    createdAt: '2024-10-07',
    usage: '适合报表、数仓、数据服务。'
  }
]

export default languageAdvancedPrompts
