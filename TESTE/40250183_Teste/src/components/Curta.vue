<template>
  <!-- Cartão de catálogo com as informações resumidas de uma curta. -->
  <article>
    <h2>{{ curta.nome }}</h2>
    <p>Géneros: {{ curta.generos.join(', ') }}</p>
    <p>Votos: {{ curta.votos }}</p>
    <button type="button" @click="verDetalhe">Ver detalhe</button>
  </article>
</template>

<script>
export default {
  name: 'Curta',
  props: {
    // O cartão precisa de uma curta para apresentar os seus dados.
    curta: {
      type: Object,
      required: true,
    },
  },
  // Comunica ao catálogo que o utilizador pediu para abrir os detalhes.
  emits: ['ver-detalhe'],
  methods: {
    verDetalhe() {
      this.$emit('ver-detalhe', this.curta.id)
    },
  },
}
</script>
