import { reactive, watch } from 'vue'
import { animals } from '../data/animals'

const STORAGE_KEY = 'little-words-progress'
const defaults = { stars: 0, learnedWords: [], completedCategories: [] }

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (!saved || typeof saved !== 'object') return { ...defaults }
    return {
      stars: Number.isFinite(saved.stars) ? saved.stars : 0,
      learnedWords: Array.isArray(saved.learnedWords) ? saved.learnedWords : [],
      completedCategories: Array.isArray(saved.completedCategories) ? saved.completedCategories : [],
    }
  } catch {
    return { ...defaults }
  }
}

export const progress = reactive(readProgress())

watch(progress, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  } catch {
    // The app remains usable if browser storage is unavailable.
  }
}, { deep: true })

export function markLearned(id) {
  if (!progress.learnedWords.includes(id)) progress.learnedWords.push(id)
  if (progress.learnedWords.length >= animals.length && !progress.completedCategories.includes('animals')) {
    progress.completedCategories.push('animals')
  }
}

export function addStar() {
  progress.stars += 1
}

export function resetProgress() {
  progress.stars = 0
  progress.learnedWords.splice(0)
  progress.completedCategories.splice(0)
}
