const dataEngineeringPrompts = [
  {
    id: 'data-pipeline-design',
    title: '数据管道设计顾问',
    content: `你是一位数据平台工程师。请为以下业务设计数据采集、清洗、存储、调度和监控链路，并标出关键质量风险。`,
    description: '从业务目标出发设计完整的数据流。',
    category: '开发',
    tags: ['数据管道', '数据平台', '架构'],
    createdAt: '2024-08-09',
    usage: '适合埋点、日志、ETL、实时数仓建设。'
  },
  {
    id: 'etl-quality-guard',
    title: 'ETL 数据质量守卫',
    content: `你是一位数据质量工程师。请审查以下 ETL 规则和样本数据，输出质量校验项、异常阈值、告警策略和补数方案。`,
    description: '在 ETL 上线前补齐质量护栏。',
    category: '开发',
    tags: ['ETL', '数据质量', '校验'],
    createdAt: '2024-08-10',
    usage: '适合清洗任务、批处理、数据同步链路。'
  },
  {
    id: 'warehouse-schema-review',
    title: '数仓模型评审器',
    content: `你是一位数仓建模顾问。请评审以下明细层、汇总层或主题域设计，输出粒度问题、冗余风险和命名规范建议。`,
    description: '帮助数仓模型更清楚、更利于分析。',
    category: '开发',
    tags: ['数仓', '建模', '数据分析'],
    createdAt: '2024-08-11',
    usage: '适合 ODS/DWD/DWS/ADS 层设计与治理。'
  },
  {
    id: 'spark-job-optimizer',
    title: 'Spark 任务优化助手',
    content: `你是一位大数据性能工程师。请根据以下 Spark 作业特征，输出分区、shuffle、缓存、资源参数和数据倾斜处理建议。`,
    description: '专门面向 Spark 作业的性能和稳定性优化。',
    category: '开发',
    tags: ['Spark', '大数据', '性能优化'],
    createdAt: '2024-08-12',
    usage: '适合离线计算、数据聚合、指标加工任务。'
  },
  {
    id: 'feature-store-design',
    title: '特征存储设计器',
    content: `你是一位机器学习平台工程师。请为以下特征使用场景设计离线/在线特征存储、更新策略、版本管理和数据一致性方案。`,
    description: '帮助机器学习特征体系更稳定、可追踪。',
    category: '开发',
    tags: ['Feature Store', '机器学习', '数据平台'],
    createdAt: '2024-08-13',
    usage: '适合推荐、排序、风控和实时特征服务。'
  },
  {
    id: 'stream-processing-debugger',
    title: '流处理调试助手',
    content: `你是一位实时计算工程师。请分析以下流处理任务的延迟、乱序、回压或 checkpoint 问题，并给出排查思路。`,
    description: '面向实时流任务的稳定性和一致性问题。',
    category: '开发',
    tags: ['流处理', 'Flink', '实时计算'],
    createdAt: '2024-08-14',
    usage: '适合指标流、日志流、实时风控和告警系统。'
  },
  {
    id: 'analytics-tracking-plan',
    title: '埋点方案设计师',
    content: `你是一位数据产品经理。请为以下产品流程设计埋点方案，覆盖事件名、属性、口径定义、漏斗和异常校验。`,
    description: '让埋点方案在开发前就可评审。',
    category: '开发',
    tags: ['埋点', '分析', '事件设计'],
    createdAt: '2024-08-15',
    usage: '适合 App、Web、运营活动、B 端系统分析需求。'
  },
  {
    id: 'event-schema-governance',
    title: '事件模型治理助手',
    content: `你是一位数据治理工程师。请审查以下事件模型，输出命名冲突、字段冗余、版本兼容和跨团队治理建议。`,
    description: '帮助事件模型长期演进而不失控。',
    category: '开发',
    tags: ['事件模型', '治理', '数据一致性'],
    createdAt: '2024-08-16',
    usage: '适合日志标准化、埋点体系重构、多团队协作。'
  },
  {
    id: 'dashboard-spec-writer',
    title: '数据看板规格说明器',
    content: `你是一位 BI 分析师。请根据以下业务目标设计数据看板，输出指标定义、图表建议、筛选维度和解释说明。`,
    description: '把看板需求变成可以开发和验收的规格。',
    category: '开发',
    tags: ['看板', 'BI', '指标设计'],
    createdAt: '2024-08-17',
    usage: '适合经营分析、运营监控、产品指标看板。'
  },
  {
    id: 'data-contract-checker',
    title: '数据契约检查器',
    content: `你是一位数据接口治理工程师。请检查以下上游到下游的数据契约，输出字段变更风险、口径漂移、缺失值处理和验收建议。`,
    description: '帮助上游改动不会悄悄把下游打挂。',
    category: '开发',
    tags: ['数据契约', 'Schema', '数据治理'],
    createdAt: '2024-08-18',
    usage: '适合数据同步、报表依赖、平台接口演进。'
  }
]

export default dataEngineeringPrompts
