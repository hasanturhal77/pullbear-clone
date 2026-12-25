export function useSearchHistory() {
  const history = useState<string[]>('search-history', () => [])

  const add = (term: string) => {
    const clean = term.trim()
    if (!clean) return
    history.value = [clean, ...history.value.filter(t => t !== clean)].slice(0, 6)
  }

  const clear = () => {
    history.value = []
  }

  return { history, add, clear }
}