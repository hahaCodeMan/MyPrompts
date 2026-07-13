const devopsAdvancedPrompts = [
  {
    id: 'docker-layer-cache-plan',
    title: 'Docker 层缓存规划器',
    content: `你是一位容器构建工程师。请优化以下 Dockerfile 的层缓存、构建步骤和最终镜像体积，并说明如何验证。`,
    description: '提高容器构建速度和可维护性。',
    category: '工程实践',
    tags: ['Docker', '缓存', '构建'],
    createdAt: '2024-11-01',
    usage: '适合 CI 构建、镜像优化、发布流程。'
  },
  {
    id: 'k8s-probes-review',
    title: 'K8s 探针审查器',
    content: `你是一位 Kubernetes 工程师。请检查以下 readiness/liveness/startup probe 设计，输出阈值、路径和误杀风险建议。`,
    description: '帮助探针设计更合理。',
    category: '工程实践',
    tags: ['Kubernetes', '探针', '稳定性'],
    createdAt: '2024-11-02',
    usage: '适合线上服务健康检查配置。'
  },
  {
    id: 'helm-chart-review',
    title: 'Helm Chart 评审助手',
    content: `你是一位云原生工程师。请审查以下 Helm chart 的 values、模板、默认值和环境差异，并给出可维护性建议。`,
    description: '帮助 Helm 模板更清晰可维护。',
    category: '工程实践',
    tags: ['Helm', 'Kubernetes', '模板'],
    createdAt: '2024-11-03',
    usage: '适合多环境部署和平台模板治理。'
  },
  {
    id: 'ci-cache-strategy',
    title: 'CI 缓存策略设计器',
    content: `你是一位 DevOps 工程师。请根据以下流水线设计缓存策略，覆盖依赖缓存、构建缓存、命中率和失效条件。`,
    description: '减少 CI 时间浪费。',
    category: '工程实践',
    tags: ['CI', '缓存', 'DevOps'],
    createdAt: '2024-11-04',
    usage: '适合 GitHub Actions、GitLab CI、Jenkins。'
  },
  {
    id: 'monitoring-budget-plan',
    title: '监控预算规划器',
    content: `你是一位 SRE。请为以下服务制定监控预算，平衡告警数量、信号质量和响应成本。`,
    description: '让告警系统更有价值，不是更多。',
    category: '工程实践',
    tags: ['监控', 'SRE', '告警'],
    createdAt: '2024-11-05',
    usage: '适合监控系统治理、告警降噪。'
  },
  {
    id: 'infra-cost-review',
    title: '基础设施成本审查器',
    content: `你是一位云成本工程师。请分析以下基础设施成本项，输出浪费点、可优化项、保留理由和节省预估。`,
    description: '把云成本优化做成工程动作。',
    category: '工程实践',
    tags: ['成本优化', '基础设施', '云'],
    createdAt: '2024-11-06',
    usage: '适合云账单治理、资源优化、预算控制。'
  },
  {
    id: 'backup-restore-drill',
    title: '备份恢复演练助手',
    content: `你是一位运维负责人。请为以下系统设计备份恢复演练方案，包含演练频率、验证指标、失败处理和复盘方式。`,
    description: '确保备份真的能恢复。',
    category: '工程实践',
    tags: ['备份', '恢复', '演练'],
    createdAt: '2024-11-07',
    usage: '适合数据库、对象存储、关键配置备份。'
  },
  {
    id: 'secrets-management-review',
    title: '密钥管理审查器',
    content: `你是一位安全运维工程师。请检查以下密钥、token 或证书管理方式，输出泄露风险、轮换策略、权限边界和审计建议。`,
    description: '帮助敏感凭据管理更安全。',
    category: '工程实践',
    tags: ['Secrets', '安全', '运维'],
    createdAt: '2024-11-08',
    usage: '适合 CI 密钥、云凭据、证书、API token。'
  }
]

export default devopsAdvancedPrompts
