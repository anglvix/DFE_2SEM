<template>
    <div>
        <br><h2>Challenges</h2>
        <!-- Cria um cartão para cada desafio da store. -->
        <Challenge
            v-for="challenge in challenges"
            :key="challenge.id"
            :challenge="challenge"
        />
    </div>
</template>

<script>
import Challenge from '../components/Challenge.vue'
import { useChallengeStore } from '../stores/challengeStore'

export default {
    // Regista o componente usado para apresentar cada desafio.
    components: {
        Challenge
    },
    // Mantém a lista sincronizada com o state partilhado do Pinia.
    computed: {
        challenges() {
            return useChallengeStore().getChallenges
        }
    }
}
</script>

<style lang="scss" scoped>

</style>