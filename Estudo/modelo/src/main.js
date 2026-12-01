import { createApp } from 'vue'
import { createPinia } from 'pinia'

import './assets/style.css'
import App from './App.vue'
import router from './router'
import { challenges } from './stores/challengeStore'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

const challengeStore = challenges(pinia)
challengeStore.fetchChallenges()

app.mount('#app')