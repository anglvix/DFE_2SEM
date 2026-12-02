<script>
import { useChallengeStore } from './stores/challengeStore'

export default {
  // Carrega os desafios assim que a aplicação principal é criada.
  created() {
    useChallengeStore().fetchChallenges()
  }
}
</script>

<template>
  <!-- Cabeçalho e navegação entre as duas vistas. -->
  <header>
    <h1>Escape Room 404</h1>
    <nav>
      <RouterLink to="/">Challenges</RouterLink>
      <RouterLink to="/results">Results</RouterLink>
    </nav>
  </header>

  <!-- O Vue Router apresenta aqui a vista da rota ativa. -->
  <main>
    <RouterView />
  </main>
</template>

<style scoped></style>
