<template>
    <div>
        <br><h2>Challenges</h2>
        <Challenge
            v-for="challenge in challengeStore.challengeList"
            :key="challenge.id"
            :challenge="challenge"
        />
    </div>
</template>

<script setup>
import Challenge from '../components/Challenge.vue'
import { challenges } from '../stores/challengeStore'

const challengeStore = challenges()
</script>

<style lang="scss" scoped>

</style>