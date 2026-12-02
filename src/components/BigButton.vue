<template>
  <button
    :type="type"
    class="flex min-h-[58px] items-center justify-center gap-2 rounded-2xl px-5 py-3 text-lg font-black text-ink shadow-playful transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-lilac disabled:cursor-not-allowed disabled:opacity-50"
    :class="colorClass"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  color: { type: String, default: 'sunny' },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false },
})

const colors = {
  sunny: 'bg-sunny',
  coral: 'bg-coral',
  mint: 'bg-mint',
  sky: 'bg-sky',
  lilac: 'bg-lilac',
  white: 'bg-white',
}

const colorClass = computed(() => colors[props.color] || colors.sunny)
</script>
