<template>
  <section class="space-y-5">
    <div class="flex items-center justify-between gap-3">
      <div><p class="text-sm font-extrabold text-ink/55">See · Hear · Say</p><h1 class="text-3xl font-black">Animal friends</h1></div>
      <span class="rounded-full bg-white px-3 py-2 text-sm font-black shadow-playful">{{ progress.learnedWords.length }} / 20 🌟</span>
    </div>

    <WordCard :animal="animal" :index="index" :total="animals.length" :learned="progress.learnedWords.includes(animal.id)" />

    <p class="rounded-2xl bg-white px-4 py-3 text-center text-lg font-extrabold text-ink/75">{{ animal.sentence }}</p>
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <BigButton color="sky" @click="speak(animal.word)">🔊 Listen</BigButton>
      <BigButton color="lilac" @click="speak(animal.sentence)">📖 Sentence</BigButton>
      <BigButton color="coral" @click="playAnimalSound">🐾 Animal sound</BigButton>
    </div>
    <div class="grid grid-cols-[auto_1fr_auto] items-center gap-3">
      <BigButton color="white" aria-label="Previous animal" @click="move(-1)">←</BigButton>
      <BigButton color="mint" @click="learnAndNext">{{ isLast ? '✓ I learned it!' : '✓ Got it! Next' }}</BigButton>
      <BigButton color="white" aria-label="Next animal" @click="move(1)">→</BigButton>
    </div>
    <p v-if="toast" class="rounded-2xl bg-sunny/60 p-3 text-center font-black" role="status">{{ toast }}</p>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { animals } from '../data/animals'
import { markLearned, progress } from '../composables/useProgress'
import BigButton from '../components/BigButton.vue'
import WordCard from '../components/WordCard.vue'

const index = ref(0)
const animal = computed(() => animals[index.value])
const isLast = computed(() => index.value === animals.length - 1)
const toast = ref('')
let toastTimer
let currentAudio

watch(toast, (message) => {
  if (!message) return
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = '' }, 2200)
})

function stopAudio() {
  if (currentAudio) {
    currentAudio.pause()
    currentAudio.currentTime = 0
    currentAudio = undefined
  }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

function speak(text) {
  stopAudio()
  if (!('speechSynthesis' in window)) {
    toast.value = 'Audio is not available on this device.'
    return
  }
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.8
  window.speechSynthesis.speak(utterance)
}

function playAnimalSound() {
  stopAudio()
  currentAudio = new Audio(animal.value.soundFile)
  currentAudio.play().catch(() => {
    currentAudio = undefined
    speak(animal.value.sound)
    toast.value = 'Spoken sound — add the licensed recording to public/audio to hear the real animal.'
  })
}

function move(amount) {
  stopAudio()
  index.value = (index.value + amount + animals.length) % animals.length
}

function learnAndNext() {
  const alreadyLearned = progress.learnedWords.includes(animal.value.id)
  markLearned(animal.value.id)
  toast.value = alreadyLearned
    ? `You remember ${animal.value.word}!`
    : `Great learning! ${animal.value.word} is a new friend! ⭐`
  if (!isLast.value) move(1)
}

onBeforeUnmount(() => {
  clearTimeout(toastTimer)
  stopAudio()
})
</script>
