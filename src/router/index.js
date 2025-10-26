import { defineRouter } from '#q-app/wrappers'
import {
  createRouter,
  createMemoryHistory,
  createWebHistory,
  createWebHashHistory,
} from 'vue-router'
import routes from './routes'
import { useAuthStore } from 'src/stores/auth'

// Флаг: проверяли ли мы сессию при старте
let authChecked = false

export default defineRouter(async function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE),
  })

  // Попытка восстановить сессию один раз при старте приложения
  if (!authChecked) {
    const authStore = useAuthStore()
    if (!authStore.isAuthenticated) {
      try {
        await authStore.fetchUser()
      } catch (error) {
        console.log(error)
        // Не авторизован — оставляем isAuthenticated = false
      }
    }
    authChecked = true
  }

  Router.beforeEach((to, from, next) => {
    const authStore = useAuthStore()

    if (to.path === '/home') {
      if (authStore.isAuthenticated) {
        next()
      } else {
        // После инициализации мы уже знаем, авторизован ли пользователь
        next('/')
      }
    } else if (to.path === '/') {
      if (authStore.isAuthenticated) {
        next('/home')
      } else {
        next()
      }
    } else {
      next()
    }
  })

  return Router
})
