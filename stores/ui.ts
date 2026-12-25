import { defineStore } from 'pinia'
import type { ToastMessage } from '../types'
export const useUiStore = defineStore('ui', {
  state: () => ({
    isMiniCartOpen: false,
    isMobileMenuOpen: false,
    isFilterOpen: false,
    isLoginModalOpen: false,
    toasts: [] as ToastMessage[]
  }),
  actions: {
    toggleMiniCart(value?: boolean) {
      this.isMiniCartOpen = value ?? !this.isMiniCartOpen
    },
    toggleMobileMenu(value?: boolean) {
      this.isMobileMenuOpen = value ?? !this.isMobileMenuOpen
    },
    toggleFilter(value?: boolean) {
      this.isFilterOpen = value ?? !this.isFilterOpen
    },
    addToast(message: string, type: 'success' | 'error' | 'info' = 'info') {
      const id = Date.now()
      this.toasts.push({ id, message, type })
      setTimeout(() => {
        this.toasts = this.toasts.filter(t => t.id !== id)
      }, 3000)
    }
  }
})