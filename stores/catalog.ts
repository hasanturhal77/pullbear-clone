import { defineStore } from 'pinia'
import type { Product, Category } from '../types'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    products: [] as Product[],
    categories: [] as Category[],
    loading: false,
    error: null as string | null
  }),
  getters: {
    productById: (state) => (id: number) => state.products.find(p => p.id === id),
    productsByCategory: (state) => (slug: string) => state.products.filter(p => p.categorySlug === slug)
  },
  actions: {
    setProducts(items: Product[]) {
      this.products = items
    },
    setCategories(items: Category[]) {
      this.categories = items
    },
    setLoading(val: boolean) {
      this.loading = val
    },
    setError(msg: string | null) {
      this.error = msg
    }
  }
})