const securityPrompts = [
  {
    id: 'security-scan-triage',
    title: '安全扫描结果分析器',
    content: `你是一位应用安全工程师。请分析以下安全扫描输出。

请按优先级输出：
1. 真实风险与误报判断
2. 受影响组件与范围
3. 修复建议
4. 临时缓解方式
5. 哪些问题需要立即升级处理

如果无法判断严重程度，请说明还缺什么上下文。`,
    description: '把扫描器输出转成更像工程团队能执行的风险清单。',
    category: '安全',
    tags: ['安全', '漏洞扫描', '修复建议'],
    createdAt: '2024-04-29',
    usage: '适合 SAST、依赖漏洞、容器镜像扫描、配置审计结果解读。'
  },
  {
    id: 'incident-postmortem',
    title: '安全事件复盘撰写器',
    content: `你是一位安全事件响应负责人。请根据以下事件信息起草一份复盘。

请包含：
1. 事件时间线
2. 影响评估
3. 根因分析
4. 检测与响应表现
5. 短期修复
6. 长期改进项

语气要求客观、清晰、可追责，但避免无意义指责。`,
    description: '帮助安全团队快速形成对内可流转的复盘初稿。',
    category: '安全',
    tags: ['事件响应', '复盘', '时间线'],
    createdAt: '2024-05-09',
    usage: '适合账号异常、数据暴露、依赖投毒、权限配置错误等事件。'
  },
  {
    id: 'prompt-risk-review',
    title: '提示词风险审查器',
    content: `你是一位 AI 安全审查员。请检查以下系统提示词或工作流是否存在风险。

重点关注：
1. 提示词注入风险
2. 泄露敏感信息的可能性
3. 权限边界不清
4. 工具调用缺少约束
5. 对错误输入缺少兜底规则

请输出风险点、触发方式、影响范围、修复建议。`,
    description: '专门针对 AI 工作流和系统提示词做风险检查。',
    category: '安全',
    tags: ['AI 安全', '提示词注入', '系统提示词'],
    createdAt: '2024-05-20',
    usage: '适合上线前检查客服机器人、自动化助手、内部 Agent 工作流。'
  },
  {
    id: 'threat-model-starter',
    title: '威胁建模起手式',
    content: `你是一位安全架构师。请根据以下系统描述做一次轻量威胁建模，列出资产、入口、攻击面、威胁和缓解措施。`,
    description: '帮助团队快速开始威胁建模。',
    category: '安全',
    tags: ['威胁建模', '安全架构', '风险'],
    createdAt: '2024-05-21',
    usage: '适合新系统设计、安全评审、架构评审。'
  },
  {
    id: 'secret-scan-triage',
    title: '密钥泄露分诊器',
    content: `你是一位安全工程师。请根据以下扫描结果判断是否为真实密钥泄露、误报来源、影响范围和立即处置动作。`,
    description: '快速判断扫描结果是否真的危险。',
    category: '安全',
    tags: ['Secrets', '扫描', '响应'],
    createdAt: '2024-05-22',
    usage: '适合代码仓库扫描、日志扫描、配置审计。'
  },
  {
    id: 'prompt-injection-test',
    title: '提示词注入测试器',
    content: `你是一位 AI 安全测试工程师。请为以下 Agent 或提示词设计注入攻击测试用例，并标出期望的防御行为。`,
    description: '专门测试 AI 工作流抗注入能力。',
    category: '安全',
    tags: ['提示词注入', 'AI 安全', '测试'],
    createdAt: '2024-05-23',
    usage: '适合智能助手、工具调用、工作流 Agent。'
  }
]

export default securityPrompts
