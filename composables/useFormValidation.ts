export function useFormValidation() {
  const errors = ref<Record<string, string>>({})

  const validateRequired = (field: string, value: string, label: string) => {
    if (!value || !value.trim()) {
      errors.value[field] = `${label} alanı zorunludur.`
      return false
    }
    delete errors.value[field]
    return true
  }

  const validateEmail = (field: string, value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      errors.value[field] = 'Geçerli bir e-posta adresi giriniz.'
      return false
    }
    delete errors.value[field]
    return true
  }

  const validateMinLength = (field: string, value: string, min: number, label: string) => {
    if (!value || value.trim().length < min) {
      errors.value[field] = `${label} en az ${min} karakter olmalıdır.`
      return false
    }
    delete errors.value[field]
    return true
  }

  const clearErrors = () => {
    errors.value = {}
  }

  return { errors, validateRequired, validateEmail, validateMinLength, clearErrors }
}