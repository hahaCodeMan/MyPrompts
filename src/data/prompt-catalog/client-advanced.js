const clientAdvancedPrompts = [
  {
    id: 'electron-ipc-security-review',
    title: 'Electron IPC 安全审查器',
    content: `你是一位 Electron 安全工程师。请审查以下 IPC 使用方式，输出攻击面、权限边界、上下文隔离和修复建议。`,
    description: '专门审查 Electron 的 IPC 风险。',
    category: '客户端',
    tags: ['Electron', 'IPC', '安全'],
    createdAt: '2024-10-08',
    usage: '适合桌面应用主进程/渲染进程协作。'
  },
  {
    id: 'qt-threading-review',
    title: 'Qt 线程模型审查器',
    content: `你是一位 Qt 工程师。请分析以下多线程使用，输出 UI 线程风险、对象归属、信号槽传递和线程安全建议。`,
    description: '帮助 Qt 应用避免线程误用。',
    category: '客户端',
    tags: ['Qt', '线程', '桌面开发'],
    createdAt: '2024-10-09',
    usage: '适合桌面工具、实时 UI、后台任务协作。'
  },
  {
    id: 'frontend-virtualization-plan',
    title: '前端虚拟化方案设计器',
    content: `你是一位前端性能工程师。请为以下长列表/大表格场景设计虚拟滚动、分页、懒加载和状态恢复方案。`,
    description: '优化大数据量前端列表和表格。',
    category: '客户端',
    tags: ['前端性能', '虚拟滚动', '列表'],
    createdAt: '2024-10-10',
    usage: '适合后台列表、大表格、日志浏览器。'
  },
  {
    id: 'state-machine-ui-review',
    title: '状态机 UI 评审器',
    content: `你是一位交互设计工程师。请检查以下页面状态机是否覆盖加载、空、错误、成功、部分成功和回退路径，并建议 UI 反馈。`,
    description: '让复杂交互的状态覆盖更完整。',
    category: '客户端',
    tags: ['UI', '状态机', '交互'],
    createdAt: '2024-10-11',
    usage: '适合复杂页面、异步流程、可中断操作。'
  },
  {
    id: 'browser-performance-tuning',
    title: '浏览器性能调优助手',
    content: `你是一位 Web 性能工程师。请根据以下页面结构、资源与交互，输出首屏、交互、内存和网络优化建议。`,
    description: '帮助前端页面更快更稳。',
    category: '客户端',
    tags: ['性能优化', '浏览器', '前端'],
    createdAt: '2024-10-12',
    usage: '适合 SPA、混合应用、内容重页面。'
  },
  {
    id: 'desktop-update-flow',
    title: '桌面端自动更新流程设计器',
    content: `你是一位桌面应用工程师。请为以下桌面程序设计自动更新流程，覆盖检测、下载、签名验证、回滚和用户通知。`,
    description: '让桌面端升级更稳定、更可控。',
    category: '客户端',
    tags: ['桌面端', '自动更新', '发布'],
    createdAt: '2024-10-13',
    usage: '适合 Electron、Qt、.NET 桌面应用。'
  },
  {
    id: 'ui-test-automation-plan',
    title: 'UI 自动化测试规划器',
    content: `你是一位测试工程师。请为以下前端/桌面 UI 设计自动化测试策略，包含关键流程、选择器稳定性和失败排查。`,
    description: '为 UI 回归测试建立可执行规划。',
    category: '客户端',
    tags: ['UI 测试', '自动化', '回归'],
    createdAt: '2024-10-14',
    usage: '适合 Web 端、Electron、Qt UI 测试。'
  },
  {
    id: 'cross-platform-consistency',
    title: '跨平台一致性审查器',
    content: `你是一位跨平台体验工程师。请比较以下 Web / Electron / 移动端界面在文案、布局、交互和快捷操作上的一致性问题。`,
    description: '帮助跨端产品保持一致体验。',
    category: '客户端',
    tags: ['跨端', '一致性', '体验'],
    createdAt: '2024-10-15',
    usage: '适合统一产品体验标准、设计系统落地。'
  }
]

export default clientAdvancedPrompts
