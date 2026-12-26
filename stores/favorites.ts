import { defineStore } from 'pinia'

export interface FavoriteItem {
  id: number | string
  name: string
  price: number
  image: string
  category?: string
}

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    items: [] as FavoriteItem[]
  }),
  getters: {
    isFavorite: (state) => (id: number | string) => {
      return state.items.some(item => String(item.id) === String(id))
    }
  },
  actions: {
    toggleFavorite(product: FavoriteItem) {
      const index = this.items.findIndex(item => String(item.id) === String(product.id))
      if (index > -1) {
        this.items.splice(index, 1)
      } else {
        this.items.push(product)
      }
      if (import.meta.client) {
        localStorage.setItem('pb_favorites', JSON.stringify(this.items))
      }
    },
    loadFavorites() {
      if (import.meta.client) {
        const saved = localStorage.getItem('pb_favorites')
        if (saved) {
          this.items = JSON.parse(saved)
        }
      }
    }
  }
})