<template>
  <div class="app-layout">
    <AppSidebar />
    <main class="main-content">
      <div class="top-bar">
        <SearchBar v-model="searchQuery" />
      </div>
      <div class="page-content">
        <router-view :searchQuery="searchQuery" />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppSidebar from './components/AppSidebar.vue'
import SearchBar from './components/SearchBar.vue'

const searchQuery = ref('')
</script>
