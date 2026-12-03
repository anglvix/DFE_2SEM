import { defineStore } from 'pinia'
import * as api from '../api/api.js'
const API_BASE_URL = 'http://localhost:3000'

export const useLivrosStore = defineStore('livros', {
   state: () => ({
    livros: []
  }),
  
  getters: {
    getLivros: (state) => state.livros,
  },

  actions: {
    async laodLivros() {
      const data = await api.get(API_BASE_URL, 'livros')
      this.livros = data
    },
    async addLivro(livro) {
      const data = await api.post(API_BASE_URL, 'livros', livro)
      this.livros.push(data)
    },
  },
})