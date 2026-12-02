<template>
    <div>
        <button @click="mostrar()">Sortear cão</button>
        <br>
        <img :src="image" alt="Imagem aleatório de um cão" >
    </div>
</template>

<script>

    import * as api from "@/api/api"

    export default {
        name: "dog",
        data() {
            return {
                image: ""
            }
        },
        methods:{
            async mostrar(){
                try {
                    const data = await api.get("https://dog.ceo/api", "breeds/image/random")
                    if (data) {
                        this.image = data.message
                    }
                } catch (error) {
                    alert(error.message)
                }
            }
        }
    }
</script>

<style lang="scss" scoped>

</style>