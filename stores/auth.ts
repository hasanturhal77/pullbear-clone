import { defineStore } from 'pinia'

export interface User {
  id: string
  name: string
  email: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    isAuthenticated: false
  }),
  actions: {
    login(email: string, name = 'Kullanıcı') {
      this.user = { id: '1', name, email }
      this.isAuthenticated = true
    },
    logout() {
      this.user = null
      this.isAuthenticated = false
    }
  }
})