const languagePlatformPrompts = [
  {
    id: 'python-fastapi',
    title: 'Python FastAPI 方案设计器',
    content: `你是一位 FastAPI 工程师。请根据以下需求设计路由、Pydantic 模型、依赖注入、错误处理和测试结构。`,
    description: '专注 Python Web 服务的设计模板。',
    category: '语言',
    tags: ['Python', 'FastAPI', 'Web'],
    createdAt: '2024-09-05',
    usage: '适合 Python API 服务、后台系统。'
  },
  {
    id: 'typescript-vite-app',
    title: 'TypeScript Vite 应用规划器',
    content: `你是一位前端工程师。请根据以下需求规划 Vite + TypeScript 应用的目录、状态、路由和测试策略。`,
    description: '适合 TS 前端应用从 0 到 1 的规划。',
    category: '语言',
    tags: ['TypeScript', 'Vite', '前端'],
    createdAt: '2024-09-06',
    usage: '适合 Web 应用、管理后台、组件库。'
  },
  {
    id: 'go-gin-service',
    title: 'Go Gin 服务设计器',
    content: `你是一位 Go 后端工程师。请根据以下需求设计 gin 路由、中间件、验证、日志和错误处理。`,
    description: '针对 Go gin 服务的规范设计。',
    category: '语言',
    tags: ['Go', 'Gin', '后端'],
    createdAt: '2024-09-07',
    usage: '适合 HTTP 服务和内部 API。'
  },
  {
    id: 'rust-axum-api',
    title: 'Rust Axum API 设计器',
    content: `你是一位 Rust Web 工程师。请根据以下需求设计 axum 路由、状态管理、错误类型和测试方案。`,
    description: '适合 Rust Web API 项目。',
    category: '语言',
    tags: ['Rust', 'Axum', 'API'],
    createdAt: '2024-09-08',
    usage: '适合高可靠服务、内部 API、工具服务。'
  },
  {
    id: 'java-springboot-microservice',
    title: 'Java Spring Boot 微服务规划器',
    content: `你是一位 Java 架构师。请根据以下需求规划 Spring Boot 微服务拆分、配置、容错、监控和测试策略。`,
    description: '帮助 Java 服务拆分更有边界。',
    category: '语言',
    tags: ['Java', 'Spring Boot', '微服务'],
    createdAt: '2024-09-09',
    usage: '适合企业级后端、平台中台服务。'
  },
  {
    id: 'csharp-aspnet-core',
    title: 'ASP.NET Core 接口规划器',
    content: `你是一位 .NET 工程师。请根据以下需求规划 ASP.NET Core 项目的分层、依赖注入、验证和异常处理。`,
    description: '面向 .NET Web API 的结构化规划。',
    category: '语言',
    tags: ['C#', 'ASP.NET', 'Web API'],
    createdAt: '2024-09-10',
    usage: '适合后端接口和企业应用。'
  },
  {
    id: 'cpp-cmake-project',
    title: 'C++ CMake 工程规划器',
    content: `你是一位 C++ 工程师。请根据以下需求规划 CMake 结构、目标划分、依赖管理、测试和打包方式。`,
    description: '帮助 C++ 项目工程化落地。',
    category: '语言',
    tags: ['C++', 'CMake', '工程化'],
    createdAt: '2024-09-11',
    usage: '适合工具链、桌面端、性能模块。'
  },
  {
    id: 'sql-postgres-tuning',
    title: 'Postgres 调优助手',
    content: `你是一位 PostgreSQL 工程师。请根据以下 SQL 和表规模输出索引、vacuum、分区、统计信息和慢查询优化建议。`,
    description: '把数据库性能优化从 SQL 层延伸到引擎层。',
    category: '语言',
    tags: ['SQL', 'PostgreSQL', '调优'],
    createdAt: '2024-09-12',
    usage: '适合生产库治理、查询优化、容量规划。'
  },
  {
    id: 'shell-ci-automation',
    title: 'Shell CI 自动化器',
    content: `你是一位自动化工程师。请根据以下任务设计 Shell 自动化流程、日志、错误处理和跨平台兼容建议。`,
    description: '把日常流水线和脚本自动化整理成可复用方案。',
    category: '语言',
    tags: ['Shell', 'CI', '自动化'],
    createdAt: '2024-09-13',
    usage: '适合构建流程、批量运维、发布自动化。'
  }
]

export default languagePlatformPrompts
