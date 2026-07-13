<template>
  <div>
    <div class="page-header">
      <h2>全部提示词</h2>
      <p>浏览你收集的所有精选提示词，共 {{ filteredPrompts.length }} 条</p>
    </div>

    <TagFilter v-model="activeTag" />

    <div v-if="filteredPrompts.length" class="prompt-grid">
      <PromptCard v-for="prompt in filteredPrompts" :key="prompt.id" :prompt="prompt" />
    </div>
    <div v-else class="empty-state">
      <div class="icon">🔍</div>
      <h3>未找到匹配的提示词</h3>
      <p>试试其他搜索关键词或标签</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import prompts from '../data/prompt-catalog/index.js'
import PromptCard from '../components/PromptCard.vue'
import TagFilter from '../components/TagFilter.vue'

const props = defineProps({
  searchQuery: { type: String, default: '' }
})

const activeTag = ref('')

const filteredPrompts = computed(() => {
  let result = prompts

  if (activeTag.value) {
    result = result.filter(p => p.tags.includes(activeTag.value))
  }

  if (props.searchQuery) {
    const q = props.searchQuery.toLowerCase()
    result = result.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.content.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    )
  }

  return result
})
</script>
