import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import LearningPage from '../pages/LearningPage.vue'
import QuizPage from '../pages/QuizPage.vue'
import ProgressPage from '../pages/ProgressPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/learn', name: 'learn', component: LearningPage },
    { path: '/quiz', name: 'quiz', component: QuizPage },
    { path: '/progress', name: 'progress', component: ProgressPage },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
