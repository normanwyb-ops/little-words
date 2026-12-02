<template>
  <section class="space-y-5">
    <div class="text-center"><p class="text-sm font-extrabold text-ink/55">Look carefully!</p><h1 class="text-3xl font-black">Where is the {{ target.word }}?</h1></div>
    <div class="rounded-[2rem] bg-sunny px-5 py-6 text-center shadow-playful">
      <p class="text-sm font-black uppercase tracking-wider text-ink/60">Find this animal</p>
      <button class="mt-2 rounded-2xl bg-white/70 px-5 py-2 text-3xl font-black text-ink" @click="speak(target.word)" :aria-label="`Hear ${target.word}`">{{ target.emoji }} <span class="text-xl">🔊</span></button>
    </div>
    <div class="grid grid-cols-1 gap-3">
      <button v-for="choice in choices" :key="choice.id" class="flex min-h-[105px] items-center justify-center gap-4 rounded-3xl border-4 border-transparent bg-white text-6xl shadow-playful transition hover:-translate-y-0.5 active:translate-y-1 focus-visible:outline focus-visible:outline-4 focus-visible:outline-lilac disabled:cursor-default" :class="answerClass(choice)" :disabled="!!feedback" @click="choose(choice)" :aria-label="choice.word">
        <span>{{ choice.emoji }}</span><span v-if="feedback && choice.id === target.id" class="text-xl font-black text-ink">{{ choice.word }}!</span>
      </button>
    </div>
    <p v-if="feedback" class="rounded-2xl p-4 text-center text-xl font-black" :class="correct ? 'bg-mint' : 'bg-coral/40'" role="status">{{ feedback }}</p>
    <div v-if="correct" class="text-center"><BigButton color="lilac" @click="newRound">Next animal ➜</BigButton></div>
    <p v-if="!feedback" class="text-center text-sm font-bold text-ink/50">Tap the picture you think is right!</p>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { animals } from '../src/data/animals'
import { addStar } from '../src/composables/useProgress'
import BigButton from '../src/components/BigButton.vue'

const target = ref(animals[0])
const choices = ref([])
const feedback = ref('')
const correct = ref(false)
const answerClass = (choice) => feedback.value && choice.id === target.value.id ? 'border-mint bg-mint/30' : ''
function shuffled(list) { return [...list].sort(() => Math.random() - 0.5) }
function makeRound() {
  target.value = animals[Math.floor(Math.random() * animals.length)]
  const otherAnimals = animals.filter((animal) => animal.id !== target.value.id)
  choices.value = shuffled([target.value, ...shuffled(otherAnimals).slice(0, 2)])
  feedback.value = ''
  correct.value = false
}
function choose(choice) {
  if (feedback.value) return
  if (choice.id === target.value.id) {
    correct.value = true
    feedback.value = 'Great job! ⭐'
    addStar()
  } else {
    feedback.value = 'Try again! You can do it! 💪'
    setTimeout(() => { feedback.value = ''; correct.value = false }, 1100)
  }
}
function newRound() { makeRound() }
function speak(word) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(word)
  utterance.lang = 'en-US'
  utterance.rate = 0.8
  window.speechSynthesis.speak(utterance)
}
makeRound()
</script>
