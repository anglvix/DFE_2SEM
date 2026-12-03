<template>
  <main v-if="curta" class="detalhe">
    <p>ID: {{ curta.id }}</p>
    <h1>{{ curta.nome }}</h1>
    <p>Realizador: {{ curta.realizador }}</p>
    <p>Duração: {{ curta.duracao }} min</p>
    <p>Géneros: {{ curta.generos.join(', ') }}</p>
    <p>Sinopse: {{ curta.sinopse }}</p>
    <p>Votos: {{ curta.votos }}</p>
    <p>Estado da votação: {{ curta.votada ? 'Votada' : 'Por votar' }}</p>

    <!-- O botão desaparece depois de o voto ser confirmado na store. -->
    <button v-if="!curta.votada" type="button" :disabled="votando" @click="votar">
      Votar
    </button>
    <p v-else>Já votaste nesta curta</p>
    <p v-if="erroVoto" role="alert">{{ erroVoto }}</p>

    <RouterLink :to="{ name: 'curtas' }">Voltar ao catálogo</RouterLink>
  </main>
  <p v-else>Curta não encontrada.</p>
</template>

<script>
import { useCurtasStore } from '../stores/StoreCurtas.js'

export default {
  name: 'CurtaDetalhes',
  data() {
    return {
      store: useCurtasStore(),
      votando: false,
      erroVoto: '',
    }
  },
  computed: {
    // Procura na store a curta cujo ID corresponde ao parâmetro da rota.
    curta() {
      return this.store.curtas.find(
        (item) => String(item.id) === this.$route.params.id,
      )
    },
  },
  methods: {
    // Evita submissões repetidas e apresenta falhas do pedido ao utilizador.
    async votar() {
      if (!this.curta || this.curta.votada || this.votando) {
        return
      }

      this.votando = true
      this.erroVoto = ''

      try {
        await this.store.votarCurta(this.curta.id)
      } catch (error) {
        this.erroVoto = `Não foi possível registar o voto: ${error.message}`
      } finally {
        this.votando = false
      }
    },
  },
}
</script>