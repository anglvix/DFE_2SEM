<script>
  import dog from "@/components/Ex1.vue"
  import pokemon from "@/components/Ex2.vue"
  import shows from "@/components/Ex3.vue"
  import library from "@/components/Ex4.vue"
  import { mapActions } from "pinia"
  import { useLivrosStore } from "./stores/livros"

  export default{
    name:"app",
    components:{
      dog,
      pokemon,
      shows,
      library
    },
    methods:{
      ...mapActions(useLivrosStore, ["loadLivros"])
    },
    created(){
      this.loadLivros()
    }
  }
</script>

<template>
  <h1>Ficha 12 - Ex4 - Biblioteca</h1>
  <library></library>
</template>

<style scoped></style>
