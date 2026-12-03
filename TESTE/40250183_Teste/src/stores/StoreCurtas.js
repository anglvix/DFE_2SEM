import { defineStore } from 'pinia'
import * as api from '../api/api.js'

const API_BASE_URL = 'http://localhost:3000'

export const useCurtasStore = defineStore('CurtasStore', {
  // Guarda os dados, o filtro escolhido e os pedidos de voto em curso.
  state: () => ({
    curtas: [],
    filtroGenero: '',
    votosEmCurso: [],
  }),

  getters: {
    // Sem filtro devolve a lista toda; com filtro compara géneros sem espaços laterais ou distinção de caixa.
    curtasFiltradas: (state) => {
      const filtro = state.filtroGenero.trim().toLowerCase()
      if (!filtro) {
        return state.curtas
      }

      return state.curtas.filter((curta) =>
        curta.generos.some(
          (genero) => genero.trim().toLowerCase() === filtro,
        ),
      )
    },
  },

  actions: {
    // Obtém as curtas da API e valida que a resposta é uma lista.
    async carregarCurtas() {
      const curtas = await api.get(API_BASE_URL, 'curtas')
      if (!Array.isArray(curtas)) {
        throw new TypeError('A resposta da API de curtas tem um formato inválido.')
      }

      this.curtas = curtas
    },

    // Regista o voto na API e só atualiza a store depois de o pedido ter sucesso.
    async votarCurta(id) {
      const curta = this.curtas.find((item) => String(item.id) === String(id))
      if (!curta) {
        throw new Error(`A curta com o id ${id} não foi encontrada.`)
      }

      const idTexto = String(id)
      // O estado persistido impede repetir o voto; a lista também evita pedidos simultâneos.
      if (curta.votada || this.votosEmCurso.includes(idTexto)) {
        return curta
      }

      this.votosEmCurso.push(idTexto)
      // Envia apenas os campos que mudam no registo da curta.
      const atualizacao = {
        votos: curta.votos + 1,
        votada: true,
      }

      try {
        await api.patch(API_BASE_URL, `curtas/${id}`, atualizacao)
        Object.assign(curta, atualizacao)
        return curta
      } finally {
        // Liberta o ID também quando o pedido falha, permitindo uma nova tentativa.
        this.votosEmCurso = this.votosEmCurso.filter(
          (idEmCurso) => idEmCurso !== idTexto,
        )
      }
    },
  },
})
