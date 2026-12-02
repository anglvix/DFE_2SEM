<template>
    <div>
        <Challenge
            v-for="challenge in challenges.getChallenges"
            :key="challenge.id"
            :challenge="challenge"
        />
    </div>
</template>

<script>
import Challenge from '../components/Challenge.vue'
import { useChallengeStore } from '../stores/ChallengeStore'

export default {
  components: { Challenge },
  data() {
    return { challenges: useChallengeStore() }
  }
}
</script>
