import { defineStore } from 'pinia'
import * as api from '../api/api'

const CHALLENGE_API_BASE_URL = 'http://localhost:3000'

// Guarda os desafios e centraliza a lógica da API e dos valores calculados.
export const useChallengeStore = defineStore('challengeStore', {
  // Estado partilhado entre as vistas e os componentes.
  state: () => ({
    challenges: []
  }),

  // Valores derivados do estado dos desafios.
  getters: {
    getChallenges() {
      return this.challenges
    },
    getPoints() {
      return this.challenges
        .filter((challenge) => challenge.unlocked)
        .reduce((total, challenge) => total + challenge.points, 0)
    },
    getUnlocked() {
      return this.challenges.filter((challenge) => challenge.unlocked).length
    }
  },

  // Operações que carregam desafios ou os desbloqueiam.
  actions: {
    async fetchChallenges() {
      // Obtém a lista inicial do JSON Server.
      this.challenges = await api.get(CHALLENGE_API_BASE_URL, 'challenges')
    },

    async unlockChallenge(challengeId) {
      // Atualiza primeiro o servidor e depois o state local do Pinia.
      await api.patch(CHALLENGE_API_BASE_URL, `challenges/${challengeId}`, { unlocked: true })

      const challenge = this.challenges.find((item) => item.id === challengeId)
      if (challenge) challenge.unlocked = true
    }
  }
})
