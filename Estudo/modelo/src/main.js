import { createApp } from 'vue'
import { createPinia } from 'pinia'

import './assets/style.css'
import App from './App.vue'
import router from './router'

// Cria a aplicação Vue e instala Pinia e Vue Router antes da montagem.
const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')