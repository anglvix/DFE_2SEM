import { createRouter, createWebHistory } from 'vue-router'
import EX1 from '../views/EX1.vue'
import EX2 from '../views/EX2.vue'
import EX3 from '../views/EX3.vue'
import EX4 from '../views/EX4.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'EX1',
      component: EX1
    },
    {
      path: '/EX2',
      name: 'EX2',
      component: EX2
    },
    {
      path: '/EX3',
      name: 'EX3',
      component: EX3
    },
    {
      path: '/EX4',
      name: 'EX4',
      component: EX4
    }
  ]
})

export default router
