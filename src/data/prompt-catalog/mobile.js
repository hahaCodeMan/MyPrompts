const mobilePrompts = [
  {
    id: 'ios-swift-architecture',
    title: 'iOS Swift 架构助手',
    content: `你是一位 iOS 工程师。请根据以下需求设计模块划分、页面路由、状态管理、网络层和测试策略。`,
    description: '帮助 iOS 项目建立更稳定的代码结构。',
    category: '移动端',
    tags: ['iOS', 'Swift', '架构'],
    createdAt: '2024-07-20',
    usage: '适合新模块设计、旧项目重构、多人协作。'
  },
  {
    id: 'ios-crash-log-analyzer',
    title: 'iOS 崩溃日志分析器',
    content: `你是一位移动端稳定性工程师。请分析以下 iOS 崩溃日志，输出可能原因、复现路径、符号化建议和修复优先级。`,
    description: '把崩溃日志转成有方向的修复方案。',
    category: '移动端',
    tags: ['iOS', 'Crash', '调试'],
    createdAt: '2024-07-21',
    usage: '适合线上崩溃、启动闪退、页面崩溃分析。'
  },
  {
    id: 'android-kotlin-architecture',
    title: 'Android Kotlin 架构顾问',
    content: `你是一位 Android 工程师。请设计以下功能的 Activity/Fragment、ViewModel、数据层、依赖注入和测试边界。`,
    description: '帮助 Android 模块设计更清晰。',
    category: '移动端',
    tags: ['Android', 'Kotlin', '架构'],
    createdAt: '2024-07-22',
    usage: '适合业务模块、新页面、多人维护模块。'
  },
  {
    id: 'android-anr-debugger',
    title: 'Android ANR 排查助手',
    content: `你是一位 Android 性能工程师。请根据以下 ANR 线索，输出主线程阻塞路径、排查步骤、监控点和优化建议。`,
    description: '定位 Android 卡死和响应慢问题。',
    category: '移动端',
    tags: ['Android', 'ANR', '性能'],
    createdAt: '2024-07-23',
    usage: '适合启动卡顿、页面假死、输入延迟分析。'
  },
  {
    id: 'flutter-state-management',
    title: 'Flutter 状态管理顾问',
    content: `你是一位 Flutter 工程师。请根据以下页面和交互复杂度，建议状态管理方案，并输出模块边界与调试策略。`,
    description: '为 Flutter 项目选择合适的状态管理模式。',
    category: '移动端',
    tags: ['Flutter', '状态管理', 'Dart'],
    createdAt: '2024-07-24',
    usage: '适合 Provider、Bloc、Riverpod 等方案选择。'
  },
  {
    id: 'flutter-performance-profiler',
    title: 'Flutter 性能剖析助手',
    content: `你是一位 Flutter 性能工程师。请分析以下帧率、重建、布局和绘制问题，输出优化顺序和验证方法。`,
    description: '专门用于排查 Flutter 卡顿和重建问题。',
    category: '移动端',
    tags: ['Flutter', '性能', '渲染'],
    createdAt: '2024-07-25',
    usage: '适合复杂列表、动画、图表、混合页面。'
  },
  {
    id: 'react-native-bridge-design',
    title: 'React Native Bridge 设计器',
    content: `你是一位跨端工程师。请为以下 React Native 功能设计原生桥接方案，包含线程、数据传输、错误处理和调试建议。`,
    description: '帮助 React Native 和原生能力更稳定地协作。',
    category: '移动端',
    tags: ['React Native', 'Bridge', '跨端'],
    createdAt: '2024-07-26',
    usage: '适合原生相机、推送、蓝牙、地图等桥接能力。'
  },
  {
    id: 'react-native-release-debugger',
    title: 'React Native 线上问题排查器',
    content: `你是一位移动端发布工程师。请分析以下 React Native 线上问题，输出 JS 包、原生层、依赖版本和发布流程排查建议。`,
    description: '针对 RN 发布后才出现的问题进行定位。',
    category: '移动端',
    tags: ['React Native', '发布', '调试'],
    createdAt: '2024-07-27',
    usage: '适合线上白屏、热更新异常、平台差异问题。'
  },
  {
    id: 'mobile-offline-sync',
    title: '移动端离线同步规划器',
    content: `你是一位移动端架构师。请为以下场景设计离线缓存、冲突解决、同步时机、失败重试和用户提示策略。`,
    description: '帮助移动端设计更可靠的离线能力。',
    category: '移动端',
    tags: ['离线同步', '移动端', '缓存'],
    createdAt: '2024-07-28',
    usage: '适合表单、巡检、外勤、弱网业务。'
  },
  {
    id: 'push-notification-flow',
    title: '推送通知链路设计助手',
    content: `你是一位移动增长工程师。请设计以下推送通知链路，覆盖权限申请、消息分类、点击跳转、埋点和频控策略。`,
    description: '把推送做成完整闭环而不只是“能收到消息”。',
    category: '移动端',
    tags: ['推送', '移动端', '增长'],
    createdAt: '2024-07-29',
    usage: '适合 App 增长、活动触达、消息中心建设。'
  }
]

export default mobilePrompts
