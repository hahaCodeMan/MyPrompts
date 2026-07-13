<template>
  <div class="prompt-detail">
    <div class="breadcrumb">
      <router-link to="/">全部提示词</router-link> /
      <router-link :to="`/category/${prompt.category}`">{{ prompt.category }}</router-link>
      / {{ prompt.title }}
    </div>

    <div v-if="prompt">
      <div class="page-header">
        <h2>{{ prompt.title }}</h2>
        <div class="prompt-meta">
          <span>📂 {{ prompt.category }}</span>
          <span>🏷️ {{ prompt.tags.join(' · ') }}</span>
          <span>📅 {{ prompt.createdAt }}</span>
        </div>
      </div>

      <div class="prompt-content-box">{{ prompt.content }}</div>

      <button
        class="copy-btn"
        :class="{ copied: copied }"
        @click="copyContent"
      >
        {{ copied ? '✅ 已复制' : '📋 复制提示词' }}
      </button>

      <div class="prompt-usage-box">
        <h4>💡 使用场景</h4>
        <p>{{ prompt.usage }}</p>
      </div>
    </div>
    <div v-else class="empty-state">
      <div class="icon">⚠️</div>
      <h3>提示词未找到</h3>
      <router-link to="/">返回全部提示词</router-link>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import prompts from '../data/prompts.js'

const props = defineProps({
  id: { type: String, required: true }
})

const router = useRouter()
const copied = ref(false)

const prompt = computed(() => prompts.find(p => p.id === props.id))

async function copyContent() {
  if (!prompt.value) return
  try {
    await navigator.clipboard.writeText(prompt.value.content)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  } catch {
    // Fallback for non-HTTPS environments
    const textarea = document.createElement('textarea')
    textarea.value = prompt.value.content
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  }
}
</script>
