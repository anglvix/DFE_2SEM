import { defineStore } from 'pinia'
import * as api from "@/api/api"
const LIVROS_BASE_URL = "http://localhost:3000"

export const useLivrosStore = defineStore('livros', {

  state: () => ({
    livros: []
  }),

  getters: {
    getLivros: (state)=> state.livros
  },
  actions: {
    async loadLivros() {
      try {
        this.livros = await api.get(LIVROS_BASE_URL, "livros")
      } catch (error) {
        throw (error)
      }
    },
    async addLivro(livro){
      try {
        let novoLivro = await api.post(LIVROS_BASE_URL, "livros", livro)
        this.livros.push(novoLivro)
      } catch (error) {
        throw error
      }
    },
    async removeLivro(id){
      try {
        await api.del(LIVROS_BASE_URL,`livros/${id}`)
        this.livros = this.livros.filter(livro => livro.id !== id)
      } catch (error) {
        throw error
      }
    },
    async changeTitulo(id, novoTitulo){
      try {
        await api.patch(LIVROS_BASE_URL, `livros/${id}`, { titulo: novoTitulo })
        let livro = this.livros.find(livro => livro.id === id)
        if (livro) {
          livro.titulo = novoTitulo
        }
      } catch (error) {
        throw error
      }
    },
    async changeLivro(id, novoLivro) {
      try {
        await api.put(LIVROS_BASE_URL, `livros/${id}`, novoLivro)
        let livro = this.livros.find(livro => livro.id === id)
        if (livro) {
          livro.titulo = novoLivro.titulo
          livro.autor = novoLivro.autor
          livro.obs = novoLivro.obs
        }
      } catch (error) {
        throw error
      }
  },
  async seeLivro(id) {
    try {
      let livro = await api.get(LIVROS_BASE_URL, `livros/${id}`)
      return livro
    } catch (error) {
      throw error
    }
  }
}})
