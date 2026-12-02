<template>
  <section class="space-y-6">
    <div><p class="text-sm font-extrabold text-ink/55">Look how far you’ve come!</p><h1 class="text-3xl font-black">My progress 🌱</h1></div>
    <div class="grid grid-cols-2 gap-3">
      <div class="rounded-3xl bg-sunny p-5 shadow-playful"><span class="text-4xl">⭐</span><p class="mt-3 text-4xl font-black">{{ progress.stars }}</p><p class="font-bold text-ink/65">Stars earned</p></div>
      <div class="rounded-3xl bg-sky p-5 shadow-playful"><span class="text-4xl">📚</span><p class="mt-3 text-4xl font-black">{{ progress.learnedWords.length }}<span class="text-xl"> / 20</span></p><p class="font-bold text-ink/65">Words learned</p></div>
    </div>
    <div class="rounded-3xl bg-white p-5 shadow-playful">
      <div class="mb-3 flex justify-between font-black"><span>Animal friends</span><span>{{ completion }}%</span></div>
      <div class="h-5 overflow-hidden rounded-full bg-butter"><div class="h-full rounded-full bg-mint transition-all" :style="{ width: `${completion}%` }"></div></div>
      <p class="mt-3 text-sm font-bold text-ink/60">Every little step is a big adventure!</p>
    </div>
    <div class="rounded-3xl p-5 shadow-playful" :class="hasBadge ? 'bg-lilac' : 'bg-white'">
      <div class="flex items-center gap-4"><span class="text-5xl">{{ hasBadge ? '🏅' : '🔒' }}</span><div><h2 class="text-xl font-black">Animal Explorer</h2><p class="text-sm font-bold text-ink/65">{{ hasBadge ? 'You learned all 20 animal words!' : `${20 - progress.learnedWords.length} more words to unlock your badge` }}</p></div></div>
    </div>
    <div>
      <h2 class="mb-3 text-xl font-black">Animal words</h2>
      <div class="grid grid-cols-2 gap-2 sm:grid-cols-3">
        <div v-for="animal in animals" :key="animal.id" class="flex items-center gap-2 rounded-2xl p-3 font-extrabold" :class="progress.learnedWords.includes(animal.id) ? 'bg-mint/50' : 'bg-white text-ink/45'"><span class="text-2xl">{{ animal.emoji }}</span><span class="truncate">{{ animal.word }}</span><span class="ml-auto">{{ progress.learnedWords.includes(animal.id) ? '✓' : '·' }}</span></div>
      </div>
    </div>
    <button v-if="progress.stars || progress.learnedWords.length" class="mx-auto block rounded-xl px-4 py-2 text-sm font-bold text-ink/45 underline" @click="resetProgress">Reset my progress</button>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { animals } from '../src/data/animals'
import { progress, resetProgress } from '../src/composables/useProgress'
const completion = computed(() => Math.round((progress.learnedWords.length / animals.length) * 100))
const hasBadge = computed(() => progress.completedCategories.includes('animals'))
</script>
