<template>
    <div class="results">
        <div class="score">{{ points }} pontos</div>
        <p>Desafios desbloqueados: {{ unlocked }} de {{ total }}</p>
        <p v-if="total > 0 && unlocked === total">
            Parabéns! Conseguiste escapar!
        </p>
        <p v-else>Ainda estás preso na sala!</p>
    </div>
</template>


<script>
    import { useChallengeStore } from '../stores/ChallengeStore'

    export default {
        data() {
            return {
                challengestore: useChallengeStore()
            }
        },
        computed: {
            points() {
                return this.challengestore.getUnlockedChallengesPoints
            },
            unlocked() {
                return this.challengestore.getUnlockedChallenges
            },
            total() {
                return this.challengestore.getTotalChallenges
            }
        }
    }
</script>

<style lang="scss" scoped>

</style>