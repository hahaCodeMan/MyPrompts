#!/bin/bash
# ============================================================
# 一键推送到 GitHub Pages
# 使用前请先在 GitHub 创建仓库：
#   1. 打开 https://github.com/new
#   2. 仓库名: MyPrompts
#   3. 公开仓库，不要初始化任何文件
#   4. 点击 "Create repository"
#
# 创建后运行此脚本即可推送并自动部署。
# ============================================================

set -e

echo "🚀 配置远程仓库..."
git remote add origin https://github.com/hahaCodeMan/MyPrompts.git 2>/dev/null || git remote set-url origin https://github.com/hahaCodeMan/MyPrompts.git

echo "📤 推送到 GitHub..."
git push -u origin main

echo ""
echo "✅ 推送完成！"
echo "   GitHub Pages 将在几分钟后自动部署"
echo "   访问地址: https://hahaCodeMan.github.io/MyPrompts/"
echo ""
echo "   部署进度查看: https://github.com/hahaCodeMan/MyPrompts/actions"
