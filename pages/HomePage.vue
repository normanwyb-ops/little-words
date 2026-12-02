<template>
  <section class="space-y-6">
    <div class="relative overflow-hidden rounded-[2rem] bg-lilac px-6 py-7 shadow-playful sm:px-8 sm:py-9">
      <span class="absolute -right-2 -top-3 rotate-12 text-7xl" aria-hidden="true">✨</span>
      <p class="text-sm font-black uppercase tracking-widest text-ink/60">Hello, little learner!</p>
      <h1 class="mt-2 max-w-sm text-4xl font-black leading-tight text-ink sm:text-5xl">Let’s learn a new word!</h1>
      <p class="mt-3 max-w-xs font-bold text-ink/70">Look, listen, and play your way to something wonderful.</p>
      <RouterLink to="/learn" class="mt-6 inline-flex min-h-[58px] items-center justify-center gap-2 rounded-2xl bg-sunny px-6 py-3 text-lg font-black text-ink shadow-playful transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-none">📚 Let’s learn!</RouterLink>
      <span class="absolute bottom-1 right-5 text-6xl" aria-hidden="true">🐶</span>
    </div>

    <section aria-labelledby="animals-heading">
      <div class="mb-3 flex items-end justify-between gap-2">
        <div><p class="text-sm font-extrabold text-ink/55">Your first collection</p><h2 id="animals-heading" class="text-2xl font-black">Animal friends</h2></div>
        <span class="rounded-full bg-white px-3 py-1.5 text-sm font-black shadow-playful">{{ progress.learnedWords.length }} / {{ animals.length }} 🐾</span>
      </div>
      <RouterLink to="/learn" class="flex items-center gap-4 rounded-3xl bg-mint p-4 shadow-playful transition hover:-translate-y-0.5">
        <span class="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white text-4xl">🐯</span>
        <span class="min-w-0 flex-1"><span class="block text-xl font-black">Animal world</span><span class="block text-sm font-bold text-ink/65">20 lovely animal words</span><span class="mt-2 block h-3 overflow-hidden rounded-full bg-white/70"><span class="block h-full rounded-full bg-coral transition-all" :style="{ width: `${completion}%` }"></span></span></span>
        <span class="text-2xl font-black" aria-hidden="true">›</span>
      </RouterLink>
    </section>

    <section class="grid grid-cols-2 gap-3" aria-label="Your learning summary">
      <div class="rounded-3xl bg-white p-4 shadow-playful"><span class="text-3xl" aria-hidden="true">⭐</span><p class="mt-2 text-2xl font-black">{{ progress.stars }}</p><p class="text-sm font-bold text-ink/55">Total stars</p></div>
      <div class="rounded-3xl bg-white p-4 shadow-playful"><span class="text-3xl" aria-hidden="true">🏅</span><p class="mt-2 text-lg font-black">{{ hasBadge ? 'Explorer!' : 'Coming soon' }}</p><p class="text-sm font-bold text-ink/55">Animal badge</p></div>
    </section>

    <RouterLink to="/quiz" class="flex min-h-[82px] items-center justify-between rounded-3xl bg-coral px-5 py-4 shadow-playful transition hover:-translate-y-0.5">
      <span><span class="block text-xl font-black">Ready to play?</span><span class="text-sm font-bold text-ink/70">Try a fun picture quiz!</span></span><span class="text-4xl" aria-hidden="true">🎮</span>
    </RouterLink>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { animals } from '../src/data/animals'
import { progress } from '../src/composables/useProgress'
const completion = computed(() => Math.round((progress.learnedWords.length / animals.length) * 100))
const hasBadge = computed(() => progress.completedCategories.includes('animals'))
</script>
