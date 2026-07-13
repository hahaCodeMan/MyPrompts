<template>
  <div class="prompt-card" @click="$router.push(`/prompt/${prompt.id}`)">
    <div class="prompt-card-header">
      <div class="prompt-card-title">{{ prompt.title }}</div>
      <span class="category-badge" :class="categoryClass">{{ prompt.category }}</span>
    </div>
    <p class="prompt-card-desc">{{ prompt.description }}</p>
    <div class="prompt-card-tags">
      <span v-for="tag in prompt.tags" :key="tag" class="tag">{{ tag }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  prompt: { type: Object, required: true }
})

const categoryMap = {
  '开发': 'dev',
  '产品': 'product',
  '效率': 'efficiency',
  '写作': 'writing',
  '营销': 'marketing',
  '研究': 'research',
  '安全': 'security',
  '客户端': 'client',
  '服务端': 'server',
  '移动端': 'mobile'
  ,
  '语言': 'language',
  '数据工程': 'data-engineering',
  '工程实践': 'engineering-practice'
}
const categoryClass = computed(() => categoryMap[props.prompt.category] || '')
</script>
