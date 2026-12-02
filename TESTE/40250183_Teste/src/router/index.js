import { createRouter, createWebHistory } from 'vue-router'
import ViewExample from '../views/ViewExample.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'example',
      component: ViewExample,
    },
  ],
})

export default router
