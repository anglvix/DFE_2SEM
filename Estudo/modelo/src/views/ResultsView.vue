<template>
    <div class="results">
        <div class="score">{{ challengeStore.unlockedScore }} pontos</div>
        <p>Desafios desbloqueados: {{ challengeStore.unlockedCount }}</p>
        <p v-if="challengeStore.challengeList.length > 0 && challengeStore.unlockedCount === challengeStore.challengeList.length">
            Parabéns! Conseguiste escapar!
        </p>
        <p v-else>Ainda estás preso na sala!</p>
    </div>
</template>

<script setup>
import { challenges } from '../stores/challengeStore'

const challengeStore = challenges()
</script>

<style lang="scss" scoped>

</style>