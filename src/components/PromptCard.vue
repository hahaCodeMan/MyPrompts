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

const categoryMap = { '开发': 'dev', '产品': 'product', '效率': 'efficiency' }
const categoryClass = computed(() => categoryMap[props.prompt.category] || '')
</script>
