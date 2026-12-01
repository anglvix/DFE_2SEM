import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const challenges = defineStore('challenge', () => {
  const challenges = ref([])

  const challengeList = computed(() => challenges.value)
  const unlockedScore = computed(() =>
    challenges.value
      .filter((challenge) => challenge.unlocked)
      .reduce((total, challenge) => total + challenge.points, 0)
  )
  const unlockedCount = computed(() =>
    challenges.value.filter((challenge) => challenge.unlocked).length
  )

  async function fetchChallenges() {
    const response = await fetch('http://localhost:3000/challenges')
    challenges.value = await response.json()
  }

  async function unlockChallenge(challengeId) {
    const response = await fetch(`http://localhost:3000/challenges/${challengeId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ unlocked: true })
    })

    if (!response.ok) {
      throw new Error(`Erro ao desbloquear desafio: ${response.status}`)
    }

    const challenge = challenges.value.find((item) => item.id === challengeId)
    if (challenge) challenge.unlocked = true
  }

  return {
    challenges,
    challengeList,
    unlockedScore,
    unlockedCount,
    fetchChallenges,
    unlockChallenge
  }
})
