import { defineStore } from 'pinia'
import * as api from '../api/api.js'
const API_BASE_URL = 'http://localhost:3000'

export const useChallengeStore = defineStore('ChallengeStore', {
  state: () => ({
    challenges: []
  }),
  
  getters: {
    getChallenges: (state) => state.challenges,
    getUnlockedChallengesPoints: (state) => state.challenges
        .filter(c => c.unlocked)
        .reduce((acc, c) => acc + c.points, 0),
    getUnlockedChallenges: (state) => state.challenges
        .filter(c => c.unlocked).length,
    getTotalChallenges: (state) => state.challenges.length,
  },

  actions: {
    async fetchChallenges() {
      const data = await api.get(API_BASE_URL, 'challenges')
      this.challenges = data
    },
    async unlockChallenge(challengeId) {
      await api.patch(API_BASE_URL, `challenges/${challengeId}`, { unlocked: true })
      const challenge = this.challenges.find(c => c.id === challengeId)
      challenge.unlocked = true
    }
  },
})
