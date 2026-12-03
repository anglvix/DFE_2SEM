import { createRouter, createWebHistory } from 'vue-router'
//import ViewExample from '../views/ViewExample.vue'
import CatalogoCurtas from '../views/CatalogoCurtas.vue'
import CurtaDetalhes from '../views/CurtaDetalhes.vue'
import { useCurtasStore } from '../stores/StoreCurtas.js'

const router = createRouter({
  // Usa o histórico do navegador e respeita o caminho base configurado pelo Vite.
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    /*{
      path: '/',
      name: 'example',
      component: ViewExample,
    },*/
    {
      // Mostra o catálogo quando o caminho é /curtas.
      path: '/curtas',
      name: 'curtas',
      component: CatalogoCurtas,
    },
    {
      // O segmento :id varia conforme a curta, por exemplo /curtas/1.
      path: '/curtas/:id',
      name: 'curta-detalhes',
      component: CurtaDetalhes,
      meta: { title: 'Curta' },
    },
  ],
})

// Esta guarda também é executada ao abrir diretamente um URL de detalhes.
router.beforeEach((to) => {
  // As restantes rotas não precisam de validar uma curta.
  if (to.name !== 'curta-detalhes') {
    return true
  }

  const store = useCurtasStore()
  // Compara como texto porque os parâmetros do URL são strings.
  const curtaExiste = store.curtas.some(
    (curta) => String(curta.id) === to.params.id,
  )

  // Permite a navegação se existir; caso contrário, volta ao catálogo.
  return curtaExiste ? true : { name: 'curtas' }
})

// Exporta o router para ser instalado no arranque da aplicação.
export default router
