<template>
    <!-- Apresenta os resultados e a mensagem conforme o progresso. -->
    <div class="results">
        <div class="score">{{ points }} pontos</div>
        <p>Desafios desbloqueados: {{ unlocked }}</p>
        <p v-if="total > 0 && unlocked === total">
            Parabéns! Conseguiste escapar!
        </p>
        <p v-else>Ainda estás preso na sala!</p>
    </div>
</template>

<script>
import { useChallengeStore } from '../stores/challengeStore'

export default {
    // Obtém os totais através dos getters do store.
    computed: {
        points() {
            return useChallengeStore().getPoints
        },
        unlocked() {
            return useChallengeStore().getUnlocked
        },
        total() {
            // O total de desafios é o tamanho da lista devolvida pelo getter.
            return useChallengeStore().getChallenges.length
        }
    }
}
</script>

<style lang="scss" scoped>

</style>