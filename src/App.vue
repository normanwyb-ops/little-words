<template>
  <div class="min-h-screen bg-butter text-ink">
    <div class="mx-auto min-h-screen max-w-2xl px-4 pb-28 pt-5 sm:px-6 sm:pt-7">
      <AppHeader :stars="progress.stars" />
      <main class="pt-7"><RouterView /></main>
    </div>
    <BottomNav />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import BottomNav from './components/BottomNav.vue'
import { progress } from './composables/useProgress'
</script>
