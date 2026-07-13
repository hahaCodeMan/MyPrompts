<template>
  <div class="tag-filter">
    <button
      class="tag-btn"
      :class="{ active: modelValue === '' }"
      @click="$emit('update:modelValue', '')"
    >
      全部
    </button>
    <button
      v-for="tag in tags"
      :key="tag"
      class="tag-btn"
      :class="{ active: modelValue === tag }"
      @click="$emit('update:modelValue', modelValue === tag ? '' : tag)"
    >
      {{ tag }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import prompts from '../data/prompt-catalog/index.js'

defineProps({
  modelValue: { type: String, default: '' }
})
defineEmits(['update:modelValue'])

const tags = computed(() => {
  const set = new Set()
  prompts.forEach(p => p.tags.forEach(t => set.add(t)))
  return [...set].sort()
})
</script>
