import { useFavoritesStore } from '../stores/favorites'
import type { Product } from '../types'

export function useFavorites() {
  const store = useFavoritesStore()
  const isFav = (id: number) => store.isFavorite(id)
  const toggle = (product: Product) => store.toggleFavorite(product)
  return { isFav, toggle, items: computed(() => store.items) }
}