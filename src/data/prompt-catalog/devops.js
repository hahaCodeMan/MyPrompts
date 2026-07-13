const devopsPrompts = [
  {
    id: 'dockerfile-hardening',
    title: 'Dockerfile 加固助手',
    content: `你是一位平台安全工程师。请审查以下 Dockerfile，输出镜像体积、安全风险、构建缓存和多阶段构建改进建议。`,
    description: '让镜像更小、更安全、更适合生产。',
    category: '服务端',
    tags: ['Docker', '镜像', '安全'],
    createdAt: '2024-07-30',
    usage: '适合服务容器化、CI 构建、镜像治理。'
  },
  {
    id: 'kubernetes-deployment-review',
    title: 'Kubernetes 部署审查器',
    content: `你是一位云原生平台工程师。请检查以下 K8s 部署配置，输出探针、资源限制、滚动升级、日志和网络策略风险。`,
    description: '提前发现部署配置中最常见的问题。',
    category: '服务端',
    tags: ['Kubernetes', '部署', '云原生'],
    createdAt: '2024-07-31',
    usage: '适合 Deployment、StatefulSet、Job、CronJob 配置评审。'
  },
  {
    id: 'helm-values-designer',
    title: 'Helm Values 设计顾问',
    content: `你是一位平台工程师。请为以下服务设计 Helm values 结构，兼顾环境差异、默认值、安全配置和可维护性。`,
    description: '让 Helm chart 配置更规范而不混乱。',
    category: '服务端',
    tags: ['Helm', 'K8s', '配置管理'],
    createdAt: '2024-08-01',
    usage: '适合多环境部署、平台模板统一、Chart 重构。'
  },
  {
    id: 'ci-cd-pipeline-review',
    title: 'CI/CD 流程审查助手',
    content: `你是一位发布平台工程师。请评估以下 CI/CD 流程，输出构建效率、缓存策略、并发控制、回滚能力和权限风险。`,
    description: '帮助流水线从“能跑”升级到“可维护、可回滚”。',
    category: '服务端',
    tags: ['CI/CD', '发布', '流水线'],
    createdAt: '2024-08-02',
    usage: '适合 GitHub Actions、Jenkins、GitLab CI 等平台。'
  },
  {
    id: 'terraform-module-review',
    title: 'Terraform 模块评审器',
    content: `你是一位基础设施工程师。请审查以下 Terraform 模块，输出状态管理、变量设计、重复资源和环境隔离建议。`,
    description: '面向基础设施即代码的长期维护审查。',
    category: '服务端',
    tags: ['Terraform', 'IaC', '基础设施'],
    createdAt: '2024-08-03',
    usage: '适合云资源模板化、环境初始化、基础设施治理。'
  },
  {
    id: 'nginx-reverse-proxy',
    title: 'Nginx 反向代理设计器',
    content: `你是一位网关工程师。请根据以下流量和服务结构设计 Nginx 转发、缓存、压缩、限流、TLS 和日志策略。`,
    description: '帮助设计更稳妥的反向代理层。',
    category: '服务端',
    tags: ['Nginx', '反向代理', '网关'],
    createdAt: '2024-08-04',
    usage: '适合多服务入口、静态资源代理、边缘缓存。'
  },
  {
    id: 'linux-log-triage',
    title: 'Linux 日志分诊助手',
    content: `你是一位系统运维工程师。请根据以下 Linux 日志和资源指标，输出优先检查项、疑似问题点和下一步排查命令。`,
    description: '面向主机层与服务层问题的快速分诊。',
    category: '服务端',
    tags: ['Linux', '日志', '运维'],
    createdAt: '2024-08-05',
    usage: '适合 CPU 飙高、内存异常、磁盘压力、网络波动问题。'
  },
  {
    id: 'prometheus-alert-tuning',
    title: 'Prometheus 告警调优助手',
    content: `你是一位 SRE。请分析以下 Prometheus 告警规则，输出误报来源、阈值优化、聚合方式和升级通知建议。`,
    description: '减少告警噪音，提高真正事故的可见度。',
    category: '服务端',
    tags: ['Prometheus', '告警', 'SRE'],
    createdAt: '2024-08-06',
    usage: '适合监控平台治理、Oncall 体验优化。'
  },
  {
    id: 'blue-green-release-plan',
    title: '蓝绿发布方案生成器',
    content: `你是一位发布经理。请为以下系统设计蓝绿或灰度发布方案，覆盖流量切换、观测指标、回滚点和故障处理策略。`,
    description: '帮助上线方案更可控、更容易回退。',
    category: '服务端',
    tags: ['发布', '灰度', '回滚'],
    createdAt: '2024-08-07',
    usage: '适合关键服务、用户量大、外部依赖多的系统。'
  },
  {
    id: 'ops-incident-runbook',
    title: '运维事故 Runbook 生成器',
    content: `你是一位值班负责人。请为以下事故场景生成 runbook，包含判断条件、处理顺序、止血动作、升级路径和复盘数据收集。`,
    description: '把经验型事故处理沉淀成标准动作。',
    category: '服务端',
    tags: ['Runbook', '事故处理', '运维'],
    createdAt: '2024-08-08',
    usage: '适合夜间值班、平台事件、重复性故障。'
  }
]

export default devopsPrompts
