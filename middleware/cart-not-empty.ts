import { useCartStore } from '../stores/cart'

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cartStore = useCartStore()
  if (cartStore.items.length === 0) {
    return navigateTo('/cart')
  }
})