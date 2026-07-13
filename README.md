# ✨ 提示词收藏 (Prompt Collection)

一个基于 **Vue 3 + Vite** 构建的提示词展示网站，用于展示和管理你收集的 AI 提示词。部署在 **GitHub Pages** 上。

## 功能

- 📋 **浏览所有提示词** — 卡片式布局，一目了然
- 📂 **按分类筛选** — 开发 / 产品 / 效率
- 🏷️ **按标签筛选** — 快速定位特定主题
- 🔍 **全文搜索** — 搜索标题、描述、标签和内容
- 📄 **提示词详情页** — 查看完整内容和使用场景
- 📋 **一键复制** — 方便复制提示词到剪贴板

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 添加提示词

编辑 `src/data/prompts.js`，按照以下格式添加：

```js
{
  id: 'unique-id',
  title: '提示词标题',
  content: '完整的提示词内容...',
  description: '简短描述（列表页展示）',
  category: '分类',        // 开发 / 产品 / 效率
  tags: ['标签1', '标签2'],
  createdAt: '2024-01-01',
  usage: '使用场景说明'
}
```

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。

访问地址：`https://<你的用户名>.github.io/MyPrompts/`
