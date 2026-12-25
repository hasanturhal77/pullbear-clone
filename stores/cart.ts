import { defineStore } from 'pinia'
import type { CartItem, Product } from '../types'
export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[]
  }),
   getters: {
    totalItems: (state): number => state.items.reduce((sum: number, item: CartItem) => sum + item.quantity, 0),
    totalPrice: (state): number => state.items.reduce((sum: number, item: CartItem) => sum + item.price * item.quantity, 0)
  },
  actions: {
    addToCart(product: Product, size: string, color: string, quantity = 1) {
      const existing = this.items.find(
        i => i.productId === product.id && i.size === size && i.color === color
      )
      if (existing) {
        existing.quantity += quantity
      } else {
        this.items.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0] || '',
          size,
          color,
          quantity
        })
      }
    },
    removeFromCart(productId: number, size: string, color: string) {
      this.items = this.items.filter(
        i => !(i.productId === productId && i.size === size && i.color === color)
      )
    },
    updateQuantity(productId: number, size: string, color: string, quantity: number) {
      const item = this.items.find(
        i => i.productId === productId && i.size === size && i.color === color
      )
      if (!item) return
      if (quantity <= 0) {
        this.removeFromCart(productId, size, color)
      } else {
        item.quantity = quantity
      }
    },
    clearCart() {
      this.items = []
    }
  }
})