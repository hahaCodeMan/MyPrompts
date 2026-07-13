const serverPrompts = [
  {
    id: 'rest-api-resilience',
    title: 'REST API 稳定性设计师',
    content: `你是一位后端架构师。请为以下 API 设计超时、重试、限流、幂等性、熔断和错误模型。`,
    description: '面向线上稳定性的 API 设计与评审。',
    category: '服务端',
    tags: ['API', '稳定性', '后端'],
    createdAt: '2024-07-08',
    usage: '适合高并发接口、支付、订单、外部依赖调用。'
  },
  {
    id: 'grpc-service-design',
    title: 'gRPC 服务设计顾问',
    content: `你是一位 RPC 服务工程师。请根据以下业务设计 proto、错误模型、流式接口、版本演进和可观测性方案。`,
    description: '帮助构建更稳定的 gRPC 服务接口。',
    category: '服务端',
    tags: ['gRPC', 'Proto', '服务设计'],
    createdAt: '2024-07-09',
    usage: '适合内部服务通讯、网关后端、实时数据链路。'
  },
  {
    id: 'microservice-boundary-review',
    title: '微服务边界审查器',
    content: `你是一位分布式系统架构师。请评估以下服务拆分方案，输出边界问题、共享数据风险、耦合点和迁移建议。`,
    description: '帮助避免“拆成很多服务，但边界更乱”。',
    category: '服务端',
    tags: ['微服务', '边界', '架构'],
    createdAt: '2024-07-10',
    usage: '适合单体拆分、服务重组、平台中台建设。'
  },
  {
    id: 'cache-strategy-planner',
    title: '缓存策略规划器',
    content: `你是一位性能架构师。请为以下读写场景设计缓存键、失效策略、一致性方案、预热方式和命中率观察指标。`,
    description: '从业务场景出发设计缓存而不是盲目上 Redis。',
    category: '服务端',
    tags: ['缓存', 'Redis', '一致性'],
    createdAt: '2024-07-11',
    usage: '适合热点数据、排行榜、商品详情、权限数据。'
  },
  {
    id: 'queue-consumer-debugger',
    title: '消息消费链路调试助手',
    content: `你是一位消息队列工程师。请分析以下消费堆积、重复消费、乱序或死信问题，并输出定位步骤与修复方案。`,
    description: '帮助定位队列系统里最常见的稳定性问题。',
    category: '服务端',
    tags: ['消息队列', '消费者', '调试'],
    createdAt: '2024-07-12',
    usage: '适合 Kafka、RabbitMQ、RocketMQ、SQS 等链路。'
  },
  {
    id: 'database-transaction-design',
    title: '事务边界设计顾问',
    content: `你是一位数据库工程师。请评估以下业务流程的事务边界、隔离级别、锁冲突和补偿策略，并指出风险点。`,
    description: '帮助设计更稳的数据库事务与补偿逻辑。',
    category: '服务端',
    tags: ['事务', '数据库', '一致性'],
    createdAt: '2024-07-13',
    usage: '适合订单、库存、资金、状态机流程。'
  },
  {
    id: 'observability-plan',
    title: '可观测性方案设计器',
    content: `你是一位 SRE。请为以下服务输出日志、指标、trace、告警和采样策略，并标出关键 SLI/SLO。`,
    description: '把“上线后观察”提前设计清楚。',
    category: '服务端',
    tags: ['可观测性', 'SRE', '告警'],
    createdAt: '2024-07-14',
    usage: '适合新服务上线、老服务治理、关键链路监控建设。'
  },
  {
    id: 'rate-limit-policy',
    title: '限流策略顾问',
    content: `你是一位平台稳定性工程师。请为以下接口或服务设计限流粒度、配额模型、降级行为和误伤控制策略。`,
    description: '帮助在高流量或恶意流量下保护服务。',
    category: '服务端',
    tags: ['限流', '稳定性', '平台'],
    createdAt: '2024-07-15',
    usage: '适合网关、登录、支付、短信、AI 调用场景。'
  },
  {
    id: 'auth-session-hardening',
    title: '认证与会话加固助手',
    content: `你是一位安全工程师。请审查以下认证和会话设计，输出 token 生命周期、刷新策略、登出失效和越权风险建议。`,
    description: '面向服务端认证模型的稳定性与安全改进。',
    category: '服务端',
    tags: ['认证', 'Session', '安全'],
    createdAt: '2024-07-16',
    usage: '适合 Web 登录、移动端鉴权、开放平台接口。'
  },
  {
    id: 'multi-tenant-data-isolation',
    title: '多租户隔离审查器',
    content: `你是一位 SaaS 架构师。请检查以下多租户设计，输出数据隔离、权限边界、审计日志和误配置风险。`,
    description: '帮助多租户系统避免数据串租和权限漏洞。',
    category: '服务端',
    tags: ['多租户', 'SaaS', '权限'],
    createdAt: '2024-07-17',
    usage: '适合企业 SaaS、后台管理平台、内部平台化系统。'
  },
  {
    id: 'idempotency-api-design',
    title: '幂等接口设计师',
    content: `你是一位后端工程师。请为以下写接口设计幂等策略，包含幂等键、重试行为、状态存储和冲突处理。`,
    description: '专门解决重复请求和重放带来的业务风险。',
    category: '服务端',
    tags: ['幂等', 'API', '重复请求'],
    createdAt: '2024-07-18',
    usage: '适合下单、支付、回调、任务投递等场景。'
  },
  {
    id: 'bff-api-aggregator',
    title: 'BFF 聚合接口规划器',
    content: `你是一位服务端接口整合工程师。请根据以下客户端需求设计 BFF 层的数据聚合、缓存、降级和错误返回策略。`,
    description: '帮助服务端更贴近客户端消费方式。',
    category: '服务端',
    tags: ['BFF', '聚合接口', '服务端'],
    createdAt: '2024-07-19',
    usage: '适合 App、Web、多终端统一聚合层建设。'
  }
]

export default serverPrompts
