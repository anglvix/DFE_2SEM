<template>
    <div>

    </div>
</template>

<script>
    import * as api from "../api/api.js"
    import { useLivrosStore } from "../stores/livros"
    import { mapState ,mapActions } from "pinia";
    export default {
        name:"livros",
        data() {
             data() {
                return {
                    livro: {
                        titulo: "",
                        autor: "",
                        obs: ""
                    }
                }
            },
        },
        computed: {
        ...mapState(useLivrosStore, ["getLivros"])
        },
        async mounted(){
            try {
                const data = await api.get("", "")
                this.livros = data
            } catch (error) {
                alert(error.message)
            }
        }
    }
</script>