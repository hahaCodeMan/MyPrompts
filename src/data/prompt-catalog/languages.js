const languagePrompts = [
  {
    id: 'python-service-refactor',
    title: 'Python 服务重构助手',
    content: `你是一位 Python 后端工程师。请分析以下服务代码，输出重构边界、异常处理问题、类型改进建议、测试补充点和最小改动计划。`,
    description: '面向 Python 服务代码的结构与质量优化。',
    category: '开发',
    tags: ['Python', '后端', '重构'],
    createdAt: '2024-06-11',
    usage: '适合 FastAPI、Flask、Django、脚本服务治理。'
  },
  {
    id: 'python-etl-debugger',
    title: 'Python ETL 调试助手',
    content: `你是一位数据工程师。请分析以下 Python ETL 流程，输出数据质量风险、性能瓶颈、失败恢复策略和监控建议。`,
    description: '帮助定位 Python 数据任务中的稳定性和性能问题。',
    category: '开发',
    tags: ['Python', 'ETL', '数据工程'],
    createdAt: '2024-06-12',
    usage: '适合定时任务、清洗脚本、批处理链路。'
  },
  {
    id: 'javascript-async-debugger',
    title: 'JavaScript 异步调试助手',
    content: `你是一位 JavaScript 工程师。请检查以下异步逻辑，重点分析竞态条件、Promise 链错误、重试策略和错误传播问题。`,
    description: '聚焦 JavaScript 异步流程里的隐性问题。',
    category: '开发',
    tags: ['JavaScript', '异步', '调试'],
    createdAt: '2024-06-13',
    usage: '适合浏览器端、Node.js、工具脚本异步排查。'
  },
  {
    id: 'javascript-browser-compat',
    title: 'JavaScript 浏览器兼容性审查器',
    content: `你是一位前端兼容性工程师。请评估以下 JavaScript 代码的浏览器兼容风险，并给出降级、polyfill 和测试建议。`,
    description: '在上线前发现兼容性陷阱。',
    category: '开发',
    tags: ['JavaScript', '浏览器', '兼容性'],
    createdAt: '2024-06-14',
    usage: '适合旧浏览器支持、嵌入式 WebView、复杂 DOM 逻辑。'
  },
  {
    id: 'typescript-type-designer',
    title: 'TypeScript 类型设计师',
    content: `你是一位 TypeScript 类型系统专家。请根据以下需求设计类型、泛型、约束和边界校验方式，并解释为什么这样定义。`,
    description: '把模糊数据结构变成更稳的 TypeScript 类型。',
    category: '开发',
    tags: ['TypeScript', '类型系统', '泛型'],
    createdAt: '2024-06-15',
    usage: '适合 SDK、前后端契约、复杂状态对象设计。'
  },
  {
    id: 'typescript-sdk-reviewer',
    title: 'TypeScript SDK 审查助手',
    content: `你是一位 SDK 设计工程师。请审查以下 TypeScript SDK 接口，输出可用性问题、错误模型、类型边界和版本演进建议。`,
    description: '面向 TS SDK 的接口设计和长期演进审查。',
    category: '开发',
    tags: ['TypeScript', 'SDK', 'API 设计'],
    createdAt: '2024-06-16',
    usage: '适合内部平台 SDK、前端工具包、API client。'
  },
  {
    id: 'go-concurrency-coach',
    title: 'Go 并发重构顾问',
    content: `你是一位 Go 并发工程师。请分析以下 goroutine、channel、context 和锁的用法，输出竞态风险、泄漏风险和重构建议。`,
    description: '专注 Go 并发模型下的问题定位。',
    category: '开发',
    tags: ['Go', '并发', 'Goroutine'],
    createdAt: '2024-06-17',
    usage: '适合 worker、消费端、调度器、并发 API 服务。'
  },
  {
    id: 'go-api-hardening',
    title: 'Go API 加固助手',
    content: `你是一位 Go 后端工程师。请审查以下 Go API 实现，输出超时、错误处理、日志、幂等性和可观测性方面的改进建议。`,
    description: '面向 Go API 服务的稳定性与可运维性改进。',
    category: '开发',
    tags: ['Go', 'API', '稳定性'],
    createdAt: '2024-06-18',
    usage: '适合 gin、chi、connect-go、grpc-gateway 服务。'
  },
  {
    id: 'rust-ownership-fixer',
    title: 'Rust 所有权调试助手',
    content: `你是一位 Rust 工程师。请分析以下借用、生命周期或所有权报错，输出原因解释、最小修改方案和更地道的写法。`,
    description: '把 Rust 报错翻译成可执行的修改方向。',
    category: '开发',
    tags: ['Rust', '所有权', '生命周期'],
    createdAt: '2024-06-19',
    usage: '适合刚接触 Rust 或复杂泛型借用场景。'
  },
  {
    id: 'rust-cli-designer',
    title: 'Rust CLI 设计顾问',
    content: `你是一位 Rust CLI 工程师。请根据以下需求设计命令结构、参数、错误输出、日志和测试策略。`,
    description: '适合构建更稳、更好用的 Rust 命令行工具。',
    category: '开发',
    tags: ['Rust', 'CLI', '工具开发'],
    createdAt: '2024-06-20',
    usage: '适合内部开发工具、自动化脚本、发布辅助程序。'
  },
  {
    id: 'java-spring-endpoint',
    title: 'Java Spring 接口设计助手',
    content: `你是一位 Java Spring 工程师。请设计以下接口的 Controller、Service、DTO、异常处理和验证策略。`,
    description: '聚焦 Java/Spring 服务层和接口层设计。',
    category: '开发',
    tags: ['Java', 'Spring', '接口设计'],
    createdAt: '2024-06-21',
    usage: '适合企业服务、内部平台、业务接口开发。'
  },
  {
    id: 'java-thread-pool-tuner',
    title: 'Java 线程池调优助手',
    content: `你是一位 Java 性能工程师。请分析以下线程池使用场景，输出队列策略、拒绝策略、监控指标和调优建议。`,
    description: '帮助 Java 服务避免线程池误用和性能抖动。',
    category: '开发',
    tags: ['Java', '线程池', '性能'],
    createdAt: '2024-06-22',
    usage: '适合异步任务、消息消费、定时任务服务。'
  },
  {
    id: 'cpp-performance-review',
    title: 'C++ 性能审查助手',
    content: `你是一位 C++ 性能工程师。请检查以下代码的内存分配、拷贝、容器使用、锁竞争和缓存友好性，并提出优化方案。`,
    description: '面向 C++ 性能热点与资源开销的代码审查。',
    category: '开发',
    tags: ['C++', '性能', '内存'],
    createdAt: '2024-06-23',
    usage: '适合系统工具、客户端核心、渲染或实时模块。'
  },
  {
    id: 'sql-schema-optimizer',
    title: 'SQL 模式设计优化师',
    content: `你是一位数据库建模顾问。请评审以下表结构和查询场景，输出范式、索引、主键、分区和扩展性建议。`,
    description: '面向数据表结构而不是单条 SQL 的优化建议。',
    category: '开发',
    tags: ['SQL', 'Schema', '数据库设计'],
    createdAt: '2024-06-24',
    usage: '适合新系统设计、历史库治理、数据增长预估。'
  },
  {
    id: 'bash-release-script',
    title: 'Bash 发布脚本助手',
    content: `你是一位 Shell 自动化工程师。请检查以下 Bash 发布脚本，输出幂等性、失败恢复、日志、环境变量和安全风险改进建议。`,
    description: '让 Bash 发布脚本更稳、更可回滚。',
    category: '开发',
    tags: ['Bash', 'Shell', '发布脚本'],
    createdAt: '2024-06-25',
    usage: '适合运维脚本、部署脚本、CI 执行脚本。'
  }
]

export default languagePrompts
