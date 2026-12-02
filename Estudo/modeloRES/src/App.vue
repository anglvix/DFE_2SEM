<script>
import { RouterLink, RouterView } from 'vue-router'
import { useChallengeStore } from './stores/ChallengeStore'

export default {
  components: { RouterLink, RouterView },

  created() {
    const challengeStore = useChallengeStore()
    challengeStore.fetchChallenges()
  }
}
</script>

<template>
  <header>
    <div>
      <nav>
        <RouterLink to="/">Challenges</RouterLink>
        <RouterLink to="/results">Results</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

