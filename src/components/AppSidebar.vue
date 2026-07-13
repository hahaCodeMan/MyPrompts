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
import prompts from '../data/prompts.js'

const categoryColors = {
  '开发': 'var(--color-category-dev)',
  '产品': 'var(--color-category-product)',
  '效率': 'var(--color-category-efficiency)'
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
