<template>
  <main>
    <h1>Catálogo de curtas</h1>
    <!-- O v-model mantém o filtro sincronizado com o state da store. -->
    <label for="filtro-genero">Filtrar por género:</label>
    <input id="filtro-genero" v-model="store.filtroGenero" type="text" />

    <!-- A contagem e os cartões usam a mesma lista filtrada. -->
    <p>Curtas encontradas: {{ curtasFiltradas.length }}</p>

    <div>
      <Curta
        v-for="curta in curtasFiltradas"
        :key="curta.id"
        :curta="curta"
        @ver-detalhe="verDetalhe"
      />
    </div>
  </main>
</template>

<script>
import Curta from '../components/Curta.vue'
import { useCurtasStore } from '../stores/StoreCurtas.js'

export default {
  name: 'CatalogoCurtas',
  components: {
    Curta,
  },
  data() {
    return {
      store: useCurtasStore(),
    }
  },
  computed: {
    // Mantém a lista ligada ao getter para refletir alterações no filtro.
    curtasFiltradas() {
      return this.store.curtasFiltradas
    },
  },
  methods: {
    // Abre a ficha correspondente ao ID emitido pelo cartão.
    verDetalhe(id) {
      this.$router.push({ name: 'curta-detalhes', params: { id } })
    },
  },
}
</script>