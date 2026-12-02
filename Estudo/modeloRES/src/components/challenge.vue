<template>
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
    import { useChallengeStore } from '../stores/ChallengeStore'
    export default {
        props: {
            challenge: {
                type: Object,
                required: true
            }
        },
        data() {
            return {
                code: ''
            }
        },
        methods: {
            validateCode() {
                if (this.code === this.challenge.code) {
                    useChallengeStore().unlockChallenge(this.challenge.id)
                    alert('Desafio desbloqueado!')
                } else {
                    alert('Código incorreto.')
                }
            }
        }
    }
</script>
