export interface Product {
  id: number
  name: string
  slug: string
  price: number
  originalPrice?: number
  description: string
  categorySlug: string
  brandSlug: string
  images: string[]
  sizes: string[]
  colors: string[]
  inStock: boolean
  rating: number
  reviewCount: number
  isNew?: boolean
  isCampaign?: boolean
}

export interface Category {
  id: number
  name: string
  slug: string
  image: string
  parentSlug?: string
}

export interface Brand {
  id: number
  name: string
  slug: string
  logo?: string
  description: string
}

export interface Banner {
  id: number
  title: string
  subtitle: string
  image: string
  link: string
  buttonText: string
}

export interface Campaign {
  id: number
  title: string
  slug: string
  discountRate: number
  description: string
  image: string
  validUntil: string
}

export interface CartItem {
  productId: number
  name: string
  price: number
  image: string
  size: string
  color: string
  quantity: number
}

export interface User {
  uid: string
  email: string
  displayName: string
  phone?: string
  createdAt?: string
}

export interface Address {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  detail: string
  isDefault?: boolean
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  totalPrice: number
  address: Address
  status: 'hazirlaniyor' | 'kargoda' | 'teslim_edildi' | 'iptal'
  createdAt: string
}

export interface Review {
  id: string
  productId: number
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

export interface ApiResponse<T> {
  data: T
  total?: number
  page?: number
  totalPages?: number
}

export interface ToastMessage {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}