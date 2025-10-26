// src/stores/auth.js
import { defineStore } from 'pinia'
import { axios } from 'src/boot/axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  }),

  actions: {
    async login(login, password) {
      this.isLoading = true
      try {
        await axios.get('/sanctum/csrf-cookie')
        await axios.post('/login', { login, password })
        await this.fetchUser()

        return { success: true }
      } catch (error) {
        console.error('Login error:', error)
        this.logout()
        return {
          success: false,
          message: error.response?.data?.message || 'Ошибка авторизации',
        }
      } finally {
        this.isLoading = false
      }
    },

    async fetchUser() {
      try {
        const response = await axios.get('/user')
        this.user = response.data
        this.isAuthenticated = true
      } catch (error) {
        console.error('Fetch user error:', error)
        this.logout()
        throw error // ← пробрасываем ошибку, чтобы login() её поймал
      }
    },

    logout() {
      this.user = null
      this.isAuthenticated = false
      axios.post('/logout').catch(() => {})
    },
  },
})
