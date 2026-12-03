import { createApp } from 'vue'
import { createPinia } from 'pinia'

// Carrega os estilos globais antes de montar a aplicação.
import './assets/style.css'

import App from './App.vue'
import router from './router'
import { useCurtasStore } from './stores/StoreCurtas.js'

const app = createApp(App)
const pinia = createPinia()

async function startApp() {
  // Regista a store antes de a usar para carregar os dados iniciais.
  app.use(pinia)
  await useCurtasStore().carregarCurtas()

  // Inicia a navegação depois do carregamento para a guarda poder validar os IDs.
  app.use(router)
  await router.isReady()
  app.mount('#app')
}

// Apresenta no console qualquer falha que impeça o arranque da aplicação.
startApp().catch((error) => {
  console.error('Não foi possível iniciar a aplicação:', error)
})
