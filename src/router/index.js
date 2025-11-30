import { createRouter, createWebHistory } from 'vue-router'

// import.meta.env.BASE_URL 就是vite.config.js 的base
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: []
})

export default router
