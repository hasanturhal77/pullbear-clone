export default defineNuxtRouteMiddleware((to, from) => {
  if (import.meta.client) {
    console.info(`[Route] ${from.fullPath} -> ${to.fullPath}`)
  }
})