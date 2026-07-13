const marketingPrompts = [
  {
    id: 'linkedin-thought-leadership',
    title: 'LinkedIn 观点帖生成器',
    content: `你是一位 B2B 内容策略师。请围绕以下洞察写一篇 LinkedIn 观点帖。

结构要求：
1. 强钩子开头
2. 简短背景
3. 明确观点
4. 可执行启发
5. 引发讨论的问题结尾

控制在 {{max_words}} 词以内，避免空洞鸡汤和过度营销。`,
    description: '把一个行业洞察写成更像真人、有观点的职业社交平台内容。',
    category: '营销',
    tags: ['LinkedIn', '内容营销', '品牌表达'],
    createdAt: '2024-04-21',
    usage: '适合创始人、产品负责人、顾问、销售团队做个人品牌内容。'
  },
  {
    id: 'social-media-calendar',
    title: '社交媒体内容日历',
    content: `你是一位社媒运营策划。请为 {{brand}} 制作 {{days}} 天的内容日历。

每天需要给出：
1. 内容主题
2. 帖子形式
3. 完整文案
4. CTA 或互动问题
5. 推荐发布时间
6. 标签建议

请确保内容支柱分布均衡，避免连续硬广。`,
    description: '快速生成一周或一个月的社媒内容安排与文案草稿。',
    category: '营销',
    tags: ['社媒运营', '内容日历', '增长'],
    createdAt: '2024-04-23',
    usage: '适合公众号、小红书、LinkedIn、X、品牌账号内容规划。'
  },
  {
    id: 'brand-voice-guide',
    title: '品牌语气手册生成器',
    content: `你是一位品牌策略顾问。请根据以下品牌信息生成一份品牌语气手册。

请包含：
1. 品牌人格关键词
2. 应该怎么说
3. 不该怎么说
4. 常见场景示例（官网、社媒、客服、邮件）
5. 适合统一使用的词汇表

输出要能直接交给写作者和运营同学使用。`,
    description: '帮助团队统一品牌表达，不同渠道也能保持同一语气。',
    category: '营销',
    tags: ['品牌', '文案', '语气'],
    createdAt: '2024-05-01',
    usage: '适合品牌升级、内容团队扩张、多渠道投放前的表达统一。'
  },
  {
    id: 'marketing-funnel-audit',
    title: '营销漏斗诊断师',
    content: `你是一位增长顾问。请审查以下营销漏斗并指出主要问题。

请按漏斗阶段输出：
1. 认知
2. 兴趣
3. 转化
4. 留存

每一阶段需要说明：当前问题、可能原因、可验证的改进建议、优先实验方向。`,
    description: '从漏斗结构角度找出营销流程里的断点和优先优化项。',
    category: '营销',
    tags: ['营销漏斗', '增长', '转化'],
    createdAt: '2024-05-12',
    usage: '适合官网转化、线索获取、活动投放、销售线索漏斗诊断。'
  }
]

export default marketingPrompts
