import { defineStore } from 'pinia'
import * as api from '../api/api.js'
const API_BASE_URL = 'http://localhost:3000'

export const useExampleStore = defineStore('ExampleStore', {
  state: () => ({
    data: []
  }),
  
  getters: {
    getData: (state) => state.data,
  },

  actions: {
    async fetchExample() {
      const data = await api.get(API_BASE_URL, 'data')
      this.data = data
    }
  },
})
