const languageGeneralPrompts = [
  {
    id: 'python-code-review',
    title: 'Python 代码审查助手',
    content: `你是一位 Python 代码审查专家。请检查以下代码的类型标注、异常处理、数据结构选择、性能和可测试性。`,
    description: '给 Python 代码做更具体的工程化审查。',
    category: '语言',
    tags: ['Python', '代码审查', '质量'],
    createdAt: '2024-08-27',
    usage: '适合库代码、服务代码、脚本代码审查。'
  },
  {
    id: 'typescript-api-client',
    title: 'TypeScript API Client 设计器',
    content: `你是一位 TypeScript SDK 设计师。请根据以下 API 规范设计类型安全的客户端封装、错误模型和调用方式。`,
    description: '适合把接口封装成更稳的 TS Client。',
    category: '语言',
    tags: ['TypeScript', 'SDK', 'API Client'],
    createdAt: '2024-08-28',
    usage: '适合前端 API 封装、Node 工具包、平台 SDK。'
  },
  {
    id: 'go-backend-review',
    title: 'Go 后端审查助手',
    content: `你是一位 Go 后端工程师。请检查以下代码的 context 使用、错误包装、接口抽象、并发和资源释放。`,
    description: '针对 Go 服务代码的专项审查。',
    category: '语言',
    tags: ['Go', '后端', '审查'],
    createdAt: '2024-08-29',
    usage: '适合 gin、chi、grpc 服务代码审查。'
  },
  {
    id: 'rust-async-service',
    title: 'Rust 异步服务设计器',
    content: `你是一位 Rust 服务工程师。请根据以下需求设计 async runtime、任务拆分、错误传播和取消策略。`,
    description: '适合 Rust 服务端异步架构设计。',
    category: '语言',
    tags: ['Rust', 'Async', '服务端'],
    createdAt: '2024-08-30',
    usage: '适合 axum、tokio、消息处理服务。'
  },
  {
    id: 'java-service-review',
    title: 'Java 服务审查助手',
    content: `你是一位 Java 工程师。请检查以下服务代码的分层、异常处理、并发、事务和测试覆盖。`,
    description: '聚焦 Java 服务代码的工程质量。',
    category: '语言',
    tags: ['Java', '服务端', '审查'],
    createdAt: '2024-08-31',
    usage: '适合 Spring Boot、微服务、企业后台。'
  },
  {
    id: 'csharp-dotnet-api',
    title: 'C# .NET API 设计助手',
    content: `你是一位 .NET 工程师。请为以下接口设计 Controller、DTO、Validation、Middleware 和错误返回规范。`,
    description: '适合 .NET 接口和平台服务设计。',
    category: '语言',
    tags: ['C#', '.NET', 'API'],
    createdAt: '2024-09-01',
    usage: '适合 ASP.NET Core、后台服务、企业系统。'
  },
  {
    id: 'cpp-debugging-helper',
    title: 'C++ 调试助手',
    content: `你是一位 C++ 工程师。请针对以下崩溃、内存错误或逻辑异常，输出定位思路、最小复现和修复建议。`,
    description: '帮助 C++ 项目更快定位难查问题。',
    category: '语言',
    tags: ['C++', '调试', '崩溃'],
    createdAt: '2024-09-02',
    usage: '适合客户端底层、游戏、系统工具。'
  },
  {
    id: 'sql-query-review',
    title: 'SQL 查询审查助手',
    content: `你是一位 SQL 工程师。请审查以下查询语句的正确性、可读性、索引利用和潜在慢查询风险。`,
    description: '适合 SQL 语句和数据访问层专项审查。',
    category: '语言',
    tags: ['SQL', '查询优化', '审查'],
    createdAt: '2024-09-03',
    usage: '适合数据访问层、报表查询、管理后台。'
  },
  {
    id: 'shell-script-review',
    title: 'Shell 脚本审查助手',
    content: `你是一位 Shell 自动化工程师。请审查以下脚本的可移植性、幂等性、错误处理和安全风险。`,
    description: '让脚本更可维护、更少踩坑。',
    category: '语言',
    tags: ['Shell', 'Bash', '脚本'],
    createdAt: '2024-09-04',
    usage: '适合运维脚本、构建脚本、发布脚本。'
  }
]

export default languageGeneralPrompts
