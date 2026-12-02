<script setup>
import { RouterLink, RouterView } from 'vue-router'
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

