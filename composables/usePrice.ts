export function usePrice() {
  const formatPrice = (value: number | undefined): string => {
    if (value === undefined || Number.isNaN(value)) return '0 TL'
    return `${value.toLocaleString('tr-TR')} TL`
  }

  const calcDiscount = (price: number, originalPrice?: number): number => {
    if (!originalPrice || originalPrice <= price) return 0
    return Math.round(((originalPrice - price) / originalPrice) * 100)
  }

  return { formatPrice, calcDiscount }
}