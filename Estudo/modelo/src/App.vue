<script setup></script>

<template>
  <header>
    <h1>Escape Room 404</h1>
    <nav>
      <RouterLink to="/">Challenges</RouterLink>
      <RouterLink to="/results">Results</RouterLink>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>

<style scoped></style>
