import { defineStore } from 'pinia'
import type { Product } from '../types'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    items: [] as Product[]
  }),
  getters: {
    isFavorite: (state) => (id: number) => state.items.some(p => p.id === id)
  },
  actions: {
    toggleFavorite(product: Product) {
      const idx = this.items.findIndex(p => p.id === product.id)
      if (idx > -1) {
        this.items.splice(idx, 1)
      } else {
        this.items.push(product)
      }
    }
  }
})