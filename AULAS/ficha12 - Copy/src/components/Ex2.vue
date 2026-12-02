<template>
    <div>
        <input type="text" placeholder="Type your pokemon name" v-model="input">
        <button @click="mostrar()">Get that pokemon</button>
        <br>
        <div v-if="error == null">
            <div>
                <img :src="pokemon.image">
                <p>{{ pokemon.name }} - id: {{ pokemon.id }}</p>
                <p>height: {{ pokemon.height }}</p>
            </div>
        </div>
        <div v-else-if="error == 'none' ">
            <p>Get a pokemon</p>
        </div>
        <div v-else>
            <p>Erro a encontrar pokemon:</p>
            <p>{{ error }}</p>
        </div>
    </div>
</template>

<script>
    import * as api from "@/api/api"

    export default {
        name:"pokemon",
        data() {
            return {
                input: "pikachu",
                pokemon:{
                    id: null,
                    image: null,
                    name: "",
                    height: null
                },
                error: "none",
            }
        },
        methods:{
            async mostrar(){
                try {
                    this.error = null
                    const endpoit = this.input.toLowerCase().trim()
                    const data = await api.get(" https://pokeapi.co/api/v2",`pokemon/${endpoit}`)
                    this.pokemon.name = data.name
                    this.pokemon.height = data.height / 10
                    this.pokemon.id = data.id
                    this.pokemon.image = data.sprites.front_shiny
                    
                } catch (err) {
                    this.error = err.message
                }
            }
        }
    }
</script>

<style lang="scss" scoped>

</style>