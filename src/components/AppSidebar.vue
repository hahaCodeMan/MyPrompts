<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <h1>✨ 提示词收藏</h1>
      <p>{{ totalCount }} 条精选提示词</p>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-title">分类</div>
      <router-link to="/" class="nav-item" :class="{ active: $route.name === 'home' }">
        <span>📋</span> 全部提示词
        <span class="count">{{ totalCount }}</span>
      </router-link>
      <router-link
        v-for="cat in categories"
        :key="cat.name"
        :to="`/category/${cat.name}`"
        class="nav-item"
        :class="{ active: $route.name === 'category' && $route.params.category === cat.name }"
      >
        <span class="dot" :style="{ background: cat.color }"></span>
        {{ cat.name }}
        <span class="count">{{ cat.count }}</span>
      </router-link>
    </nav>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import prompts from '../data/prompt-catalog/index.js'

const categoryColors = {
  '开发': 'var(--color-category-dev)',
  '产品': 'var(--color-category-product)',
  '效率': 'var(--color-category-efficiency)',
  '写作': 'var(--color-category-writing)',
  '营销': 'var(--color-category-marketing)',
  '研究': 'var(--color-category-research)',
  '安全': 'var(--color-category-security)',
  '客户端': 'var(--color-category-client)',
  '服务端': 'var(--color-category-server)',
  '移动端': 'var(--color-category-mobile)'
}

const categories = computed(() => {
  const map = {}
  prompts.forEach(p => {
    if (!map[p.category]) map[p.category] = 0
    map[p.category]++
  })
  return Object.entries(map).map(([name, count]) => ({
    name,
    count,
    color: categoryColors[name] || '#6b7280'
  }))
})

const totalCount = computed(() => prompts.length)
</script>
