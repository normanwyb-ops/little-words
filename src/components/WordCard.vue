<template>
  <article class="overflow-hidden rounded-[2rem] bg-white shadow-playful">
    <div class="relative grid min-h-[245px] place-items-center" :class="animal.color">
      <span class="absolute left-5 top-4 rounded-full bg-white/80 px-3 py-1 text-sm font-black text-ink">{{ index + 1 }} / {{ total }}</span>
      <span v-if="learned" class="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-sm font-black text-ink">✓ Learned</span>
      <span class="select-none text-[8rem] leading-none drop-shadow-sm" role="img" :aria-label="animal.word">{{ animal.emoji }}</span>
    </div>
    <div class="px-5 pb-6 pt-5 text-center">
      <h2 class="text-4xl font-black text-ink">{{ animal.word }}</h2>
      <p class="mt-1 text-lg font-bold tracking-wide text-ink/55">{{ animal.phonics }}</p>
      <p class="mt-2 text-base font-extrabold text-ink/75">{{ animal.sound }}</p>
    </div>
  </article>
</template>

<script setup>
defineProps({ animal: { type: Object, required: true }, index: { type: Number, required: true }, total: { type: Number, required: true }, learned: { type: Boolean, default: false } })
</script>
