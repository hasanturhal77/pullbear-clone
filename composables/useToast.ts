import { useUiStore } from '../stores/ui'

export function useToast() {
  const uiStore = useUiStore()
  const success = (msg: string) => uiStore.addToast(msg, 'success')
  const error = (msg: string) => uiStore.addToast(msg, 'error')
  const info = (msg: string) => uiStore.addToast(msg, 'info')
  return { success, error, info }
}