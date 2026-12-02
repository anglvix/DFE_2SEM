<template>
    <div>
        <h3>Os meus livros</h3>
        <table>
            <thead>
                <tr>
                    <th>Título</th>
                    <th>Autor</th>
                    <th>Observações</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="livro in getLivros" :key="livro.id">
                    <td>{{ livro.titulo }}</td>
                    <td>{{ livro.autor }}</td>
                    <td><button @click="verLivro(livro.id)">Ver</button></td>
                    <td><button @click="alterarLivro(livro.id, livro)">Alterar</button></td>
                    <td><button @click="alterarTitulo(livro.id, livro)">Alterar título</button></td>
                    <td><button @click="removerLivro(livro.id)">Remover</button></td>
                </tr>
            </tbody>
        </table>
        <h3>Adicionar livros</h3>
        <form @submit.prevent="adicionarLivro()">
            <label for="titulo">Título:</label>
            <input type="text" id="titulo" v-model="livro.titulo" required>
            <br>
            <label for="autor">Autor:</label>
            <input type="text" id="autor" v-model="livro.autor" required>
            <br>
            <label for="obs">Observações:</label>
            <input type="text" id="obs" v-model="livro.obs">
            <br>
            <button type="submit">Adicionar</button>
        </form>

    </div>
</template>

<script>
import { useLivrosStore } from "@/stores/livros"
import { mapState ,mapActions } from "pinia";
export default {
    name: "library",
    data() {
        return {
            livro: {
                titulo: "",
                autor: "",
                obs: ""
            }
        }
    },
    computed: {
        ...mapState(useLivrosStore, ["getLivros"])
    },
    methods: {
        ...mapActions(useLivrosStore, ["addLivro", "removeLivro", "changeTitulo", "changeLivro", "seeLivro"]),
        async adicionarLivro() {
            try {
                await this.addLivro(this.livro);
            } catch (error) {
                alert(`Erro ao adicionar livro: ${error.message}`);
                console.log(error.message)
            }
        },
        async removerLivro(id) {
            try {
                if (!confirm("Tem a certeza que deseja remover este livro?")) {
                    return;
                }
                await this.removeLivro(id);
            } catch (error) {
                alert(`Erro ao remover livro: ${error.message}`);
                console.log(error.message)
            }
        },
        async alterarTitulo(id,livro) {
            try {
                const novoTitulo = prompt("Digite o novo título:", livro.titulo);
                if (novoTitulo) {
                    await this.changeTitulo(id, novoTitulo);
                }
            } catch (error) {
                alert(`Erro ao alterar livro: ${error.message}`);
                console.log(error.message)
            }
        },
        async alterarLivro(id,livro) {
            try{
                const novoTitulo = prompt("Digite o novo título:", livro.titulo);
                const novoAutor = prompt("Digite o novo autor:", livro.autor);
                const novasObs = prompt("Digite as novas observações:", livro.obs);
                if (novoTitulo && novoAutor) {
                    await this.changeLivro(id, { titulo: novoTitulo, autor: novoAutor, obs: novasObs });
                }
            } catch (error) {
                alert(`Erro ao alterar livro: ${error.message}`);
            }
        },
        async verLivro(id) {
            try {
                const livro = await this.seeLivro(id);
                alert(`Título: ${livro.titulo}\nAutor: ${livro.autor}\nObservações: ${livro.obs}`);
            } catch (error) {
                alert(`Erro ao ver livro: ${error.message}`);
            }
        }
    },

}
</script>

<style>
table {
    border-collapse: collapse;
}

th,
td {
    border: 1px solid black;
    padding: 8px;
}
</style>