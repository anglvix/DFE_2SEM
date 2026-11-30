<template>
  <header>
    <div class="wrapper">
      <nav>
        <h2> Gestão de Séries </h2>
        <RouterLink to="/">Inicio</RouterLink> /
        <RouterLink to="/registo">Registo</RouterLink> /
        <RouterLink to="/login">Login</RouterLink> /
        <RouterLink to="/catalogo">Catalogo</RouterLink> /
        <RouterLink to="/detalhe">Detalhe</RouterLink> /
        <RouterLink to="/admin">Admin</RouterLink> /
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<script>
  import { guardar, ler } from './services/storage';

  export default {
    mounted() {
      guardar();
      ler();
    }
  }
</script>