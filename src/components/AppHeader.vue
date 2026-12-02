<template>
  <header class="flex items-center justify-between gap-3">
    <RouterLink to="/" class="flex min-w-0 items-center gap-2.5 rounded-2xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-lilac" aria-label="Little Words home">
      <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sunny text-3xl shadow-playful" aria-hidden="true">🌈</span>
      <span class="min-w-0">
        <span class="block truncate text-xl font-black leading-tight text-ink">Little Words</span>
        <span class="block text-xs font-bold text-ink/55">Learn, play, remember!</span>
      </span>
    </RouterLink>
    <div class="flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-2 font-black text-ink shadow-playful" aria-label="Total stars">
      <span aria-hidden="true">⭐</span><span>{{ stars }}</span>
    </div>
  </header>
</template>

<script setup>
defineProps({ stars: { type: Number, default: 0 } })
</script>
