<template>
  <!-- Mostra os dados do desafio e alterna o formulário pelo seu estado. -->
  <div class="challenge">
    {{ challenge.name }}
    <p>{{ challenge.points }} pontos</p>
    <div v-if="challenge.unlocked" class="unlocked">Desbloqueado</div>
    <div v-else>
      <input v-model="code" type="text" placeholder="Introduzir código" />
      <button @click="validateCode">Validar</button>
    </div>
  </div>
</template>

<script>
import { useChallengeStore } from '../stores/challengeStore'

export default {
  // Recebe o objeto completo enviado pela vista de desafios.
  props: {
    challenge: {
      type: Object,
      required: true
    }
  },
  // Mantém o código digitado local a este cartão.
  data() {
    return {
      code: ''
    }
  },
  // Compara o código e pede ao store para desbloquear o desafio.
  methods: {
    validateCode() {
      if (this.code === String(this.challenge.code)) {
        useChallengeStore().unlockChallenge(this.challenge.id)
      } else {
        alert('Código incorreto.')
      }
    }
  }
}
</script>
