<template>
  <header>
    <div class="wrapper">
      <nav>
        <h2> FICHA 12 </h2>
        <RouterLink to="/">EX1</RouterLink> /
        <RouterLink to="/EX2">EX2</RouterLink> /
        <RouterLink to="/EX3">EX3</RouterLink> /
        <RouterLink to="/EX4">EX4</RouterLink> /
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<script>
  import { mapActions } from "pinia"
  import { useLivrosStore } from "./stores/livros"

  export default{
    name:"app",
    methods:{
      ...mapActions(useLivrosStore, ["loadLivros"])
    },
    created(){
      this.loadLivros()
    }
  }
</script>