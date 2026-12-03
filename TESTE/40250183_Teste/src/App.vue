<script>
export default {
  name: 'App',
}
</script>

<template>
  <!-- Cabeçalho comum às páginas da aplicação. -->
  <header>
    <nav>
      <router-link to="/curtas">Catálogo de curtas</router-link>
    </nav>
  </header>

  <!-- O router apresenta aqui a página correspondente ao URL atual. -->
  <RouterView />
</template>
