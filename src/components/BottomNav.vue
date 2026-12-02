<template>
  <nav class="fixed inset-x-0 bottom-0 z-20 border-t-2 border-ink/5 bg-white/95 px-2 pb-[max(0.55rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur" aria-label="Main navigation">
    <div class="mx-auto grid max-w-lg grid-cols-4 gap-1">
      <RouterLink v-for="item in items" :key="item.to" :to="item.to" class="flex min-h-[58px] flex-col items-center justify-center gap-0.5 rounded-2xl text-xs font-extrabold transition active:scale-95" :class="route.path === item.to ? 'bg-sunny/35 text-ink' : 'text-ink/55 hover:bg-butter'">
        <span class="text-2xl leading-none" aria-hidden="true">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
const items = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/learn', label: 'Learn', icon: '📚' },
  { to: '/quiz', label: 'Play', icon: '🎮' },
  { to: '/progress', label: 'My stars', icon: '⭐' },
]
</script>
