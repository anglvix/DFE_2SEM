import { defineStore } from 'pinia'
import * as api from '../api/api.js'
const API_BASE_URL = 'http://localhost:3000'

// Store de exemplo mantida como referência para chamadas à API.
export const useExampleStore = defineStore('ExampleStore', {
  state: () => ({
    data: []
  }),
  
  getters: {
    // Expõe os dados guardados no state.
    getData: (state) => state.data,
  },

  actions: {
    // Carrega o recurso de exemplo e guarda-o na store.
    async fetchExample() {
      const data = await api.get(API_BASE_URL, 'data')
      this.data = data
    }
  },
})
