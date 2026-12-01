<template>
  <div class="challenge">
    {{ challenge.name }}
    <p>{{ challenge.points }} pontos</p>
    <div v-if="challenge.unlocked" class="unlocked">Desbloqueado</div>
    <form v-else @submit.prevent="submitAnswer">
      <input v-model="enteredCode" type="text" placeholder="Introduza o código" />
      <button type="submit">Desbloquear</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { challenges } from '../stores/challengeStore'

const { challenge } = defineProps({
  challenge: {
    type: Object,
    required: true
  }
})

const challengeStore = challenges()
const enteredCode = ref('')

function submitAnswer() {
  if (enteredCode.value !== String(challenge.code)) {
    window.alert('Código incorreto.')
    return
  }

  challengeStore.unlockChallenge(challenge.id)
}
</script>
