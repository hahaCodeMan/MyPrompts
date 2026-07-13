<template>
  <div class="search-wrapper">
    <span class="search-icon">🔍</span>
    <input
      type="text"
      class="search-input"
      placeholder="搜索提示词..."
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: String, default: '' }
})
defineEmits(['update:modelValue'])
</script>
