const serverAdvancedPrompts = [
  {
    id: 'service-slo-planner',
    title: '服务 SLO 规划器',
    content: `你是一位 SRE。请根据以下服务场景设计 SLO、错误预算、告警阈值和观测指标，并解释每项指标的业务意义。`,
    description: '把服务稳定性目标说清楚。',
    category: '服务端',
    tags: ['SLO', 'SRE', '稳定性'],
    createdAt: '2024-10-16',
    usage: '适合关键线上服务、平台治理。'
  },
  {
    id: 'database-migration-runbook',
    title: '数据库迁移 Runbook',
    content: `你是一位数据库工程师。请为以下数据库迁移生成 runbook，包含预检查、执行步骤、验证、回滚和风险控制。`,
    description: '让数据库变更更可控。',
    category: '服务端',
    tags: ['数据库', '迁移', 'Runbook'],
    createdAt: '2024-10-17',
    usage: '适合表结构变更、版本升级、数据搬迁。'
  },
  {
    id: 'background-job-reliability',
    title: '后台任务可靠性审查器',
    content: `你是一位后端工程师。请审查以下后台任务、定时任务或 worker 设计，输出重试、幂等、延迟、失败恢复和监控建议。`,
    description: '专门提升后台任务的稳定性。',
    category: '服务端',
    tags: ['后台任务', 'Worker', '可靠性'],
    createdAt: '2024-10-18',
    usage: '适合定时任务、异步消费、批处理。'
  },
  {
    id: 'service-sharding-plan',
    title: '服务分片规划器',
    content: `你是一位架构师。请为以下高负载服务设计分片策略，输出分片键、热点规避、迁移方式和容量预估。`,
    description: '让扩容和热点处理提前有方案。',
    category: '服务端',
    tags: ['分片', '扩容', '架构'],
    createdAt: '2024-10-19',
    usage: '适合大表、大用户量、高写入服务。'
  },
  {
    id: 'cache-invalidation-plan',
    title: '缓存失效规划器',
    content: `你是一位后端性能工程师。请根据以下业务场景设计缓存失效、刷新、预热和穿透保护策略。`,
    description: '减少缓存相关的性能和一致性问题。',
    category: '服务端',
    tags: ['缓存', '失效策略', '性能'],
    createdAt: '2024-10-20',
    usage: '适合商品详情、配置、权限、热点数据。'
  },
  {
    id: 'service-api-contract',
    title: '服务契约设计器',
    content: `你是一位服务端接口设计师。请为以下服务定义清晰的请求、响应、错误码、版本策略和兼容策略。`,
    description: '帮助服务端接口长期演进。',
    category: '服务端',
    tags: ['契约', '接口', '版本'],
    createdAt: '2024-10-21',
    usage: '适合服务间调用、对外开放接口。'
  },
  {
    id: 'service-failure-injection',
    title: '服务故障注入方案',
    content: `你是一位可靠性工程师。请为以下服务设计故障注入测试方案，覆盖超时、宕机、慢响应、数据异常和降级验证。`,
    description: '把故障验证提前到设计阶段。',
    category: '服务端',
    tags: ['故障注入', '可靠性', '测试'],
    createdAt: '2024-10-22',
    usage: '适合高可靠服务、SRE 演练、容灾验证。'
  },
  {
    id: 'service-observability-drilldown',
    title: '服务可观测性下钻助手',
    content: `你是一位可观测性工程师。请根据以下告警和 trace 信息，建议如何下钻到数据库、缓存、依赖服务或代码路径。`,
    description: '帮助定位服务端问题的下钻路径。',
    category: '服务端',
    tags: ['可观测性', 'Trace', '告警'],
    createdAt: '2024-10-23',
    usage: '适合链路追踪、告警排查、性能问题分析。'
  }
]

export default serverAdvancedPrompts
