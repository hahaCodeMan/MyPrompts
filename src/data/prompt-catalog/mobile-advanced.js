const mobileAdvancedPrompts = [
  {
    id: 'ios-architecture-pitfalls',
    title: 'iOS 架构陷阱审查器',
    content: `你是一位 iOS 架构师。请审查以下设计中的单例、耦合、线程和生命周期问题，并给出更稳妥的替代方案。`,
    description: '专门找 iOS 项目架构风险。',
    category: '移动端',
    tags: ['iOS', '架构', '审查'],
    createdAt: '2024-10-24',
    usage: '适合 SwiftUI、UIKit、混合工程。'
  },
  {
    id: 'android-gradle-tuning',
    title: 'Android Gradle 调优助手',
    content: `你是一位 Android 构建工程师。请分析以下 Gradle 配置，输出构建速度、依赖管理、模块划分和缓存建议。`,
    description: '提升 Android 构建效率。',
    category: '移动端',
    tags: ['Android', 'Gradle', '构建'],
    createdAt: '2024-10-25',
    usage: '适合多模块 Android 项目。'
  },
  {
    id: 'mobile-api-contract',
    title: '移动端接口契约审查器',
    content: `你是一位移动端工程师。请审查以下接口是否适合移动网络环境，输出字段冗余、失败重试、弱网策略和缓存建议。`,
    description: '让移动端接口更适合弱网和低电量环境。',
    category: '移动端',
    tags: ['移动端', '接口', '弱网'],
    createdAt: '2024-10-26',
    usage: '适合 App 后端接口评审。'
  },
  {
    id: 'flutter-release-checklist',
    title: 'Flutter 发布检查清单',
    content: `你是一位 Flutter 工程师。请为以下版本生成发布检查清单，覆盖构建、资源、平台差异、性能和回滚。`,
    description: '让 Flutter 发布更稳。',
    category: '移动端',
    tags: ['Flutter', '发布', '检查清单'],
    createdAt: '2024-10-27',
    usage: '适合 App 商店发布、灰度、热修复。'
  },
  {
    id: 'react-native-performance-plan',
    title: 'React Native 性能规划器',
    content: `你是一位 React Native 工程师。请根据以下性能问题设计优化顺序，覆盖 JS 线程、原生桥、列表渲染和资源加载。`,
    description: '专注 RN 性能优化路径。',
    category: '移动端',
    tags: ['React Native', '性能', '优化'],
    createdAt: '2024-10-28',
    usage: '适合卡顿、白屏、首屏慢、动画抖动。'
  },
  {
    id: 'mobile-analytics-instrumentation',
    title: '移动埋点设计器',
    content: `你是一位移动增长工程师。请为以下 App 页面设计埋点方案，包含事件、属性、时机和漏斗验证方式。`,
    description: '让移动端埋点更可验证。',
    category: '移动端',
    tags: ['埋点', '移动端', '分析'],
    createdAt: '2024-10-29',
    usage: '适合 iOS、Android、Flutter、RN。'
  },
  {
    id: 'mobile-crash-hotfix',
    title: '移动崩溃热修复助手',
    content: `你是一位移动稳定性工程师。请根据以下崩溃或 ANR 线索，输出热修复优先级、回滚风险和验证步骤。`,
    description: '帮助快速判断移动端事故处理方式。',
    category: '移动端',
    tags: ['崩溃', '热修复', '稳定性'],
    createdAt: '2024-10-30',
    usage: '适合线上移动事故、紧急修复、版本回滚。'
  },
  {
    id: 'mobile-offline-first',
    title: '离线优先移动设计器',
    content: `你是一位移动架构师。请为以下业务设计离线优先的数据模型、同步冲突解决、用户提示和容错策略。`,
    description: '适合弱网场景的移动端方案设计。',
    category: '移动端',
    tags: ['离线优先', '同步', '移动端'],
    createdAt: '2024-10-31',
    usage: '适合外勤、巡检、旅行、低网环境。'
  }
]

export default mobileAdvancedPrompts
