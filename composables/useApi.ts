export function useApi() {
  const config = useRuntimeConfig()
  const baseUrl = config.public.apiBase

  const get = <T>(endpoint: string, query?: Record<string, any>) => {
    return useFetch<T>(`${baseUrl}${endpoint}`, { query })
  }

  return { baseUrl, get }
}