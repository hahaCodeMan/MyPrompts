<template>
  <div>
    <div class="breadcrumb">
      <router-link to="/">全部提示词</router-link> / {{ category }}
    </div>
    <div class="page-header">
      <h2>{{ category }}</h2>
      <p>{{ filteredPrompts.length }} 条提示词</p>
    </div>

    <TagFilter v-model="activeTag" />

    <div v-if="filteredPrompts.length" class="prompt-grid">
      <PromptCard v-for="prompt in filteredPrompts" :key="prompt.id" :prompt="prompt" />
    </div>
    <div v-else class="empty-state">
      <div class="icon">📂</div>
      <h3>该分类下暂无提示词</h3>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import prompts from '../data/prompt-catalog/index.js'
import PromptCard from '../components/PromptCard.vue'
import TagFilter from '../components/TagFilter.vue'

const props = defineProps({
  category: { type: String, required: true }
})

const activeTag = ref('')

const filteredPrompts = computed(() => {
  let result = prompts.filter(p => p.category === props.category)

  if (activeTag.value) {
    result = result.filter(p => p.tags.includes(activeTag.value))
  }

  return result
})
</script>
