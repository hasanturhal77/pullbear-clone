<script setup lang="ts">
import type { ApiResponse, Product } from '../../types'
import { useCartStore } from '../../stores/cart'
import { useUiStore } from '../../stores/ui'
import { useFavoritesStore } from '../../stores/favorites'

const route = useRoute()
const config = useRuntimeConfig()
const cartStore = useCartStore()
const uiStore = useUiStore()
const favoritesStore = useFavoritesStore()

onMounted(() => {
  favoritesStore.loadFavorites()
})

const { data: res, pending, error } = await useFetch<ApiResponse<Product>>(
  `${config.public.apiBase}/products/${route.params.id}`
)

const product = computed(() => res.value?.data)
const selectedSize = ref('')
const selectedColor = ref('')

watchEffect(() => {
  if (product.value) {
    if (!selectedSize.value) selectedSize.value = product.value.sizes[0] || ''
    if (!selectedColor.value) selectedColor.value = product.value.colors[0] || ''
  }
})

useSeoMeta({
  title: () => product.value ? `${product.value.name} | PULL&BEAR` : 'Ürün Detay'
})

const isFav = computed(() => {
  return product.value ? favoritesStore.isFavorite(product.value.id) : false
})

const handleAddToCart = () => {
  if (!product.value) return
  cartStore.addToCart(product.value, selectedSize.value, selectedColor.value, 1)
  uiStore.addToast(`${product.value.name} sepete eklendi`, 'success')
  uiStore.toggleMiniCart(true)
}

const handleToggleFavorite = () => {
  if (!product.value) return
  const wasFav = isFav.value
  favoritesStore.toggleFavorite({
    id: product.value.id,
    name: product.value.name,
    price: product.value.price,
    image: product.value.images[0] || '',
    category: product.value.categorySlug
  })
  uiStore.addToast(
    wasFav ? `${product.value.name} favorilerden çıkarıldı` : `${product.value.name} favorilere eklendi`,
    'success'
  )
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 py-10">
    <div v-if="pending" class="text-sm text-neutral-500">Yükleniyor...</div>
    <div v-else-if="error || !product" class="text-sm text-red-600">Ürün bulunamadı.</div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-10">
      <!-- Görsel Alanı -->
      <div class="space-y-4">
        <img
          v-for="(img, idx) in product.images"
          :key="idx"
          :src="img"
          :alt="product.name"
          class="w-full aspect-[3/4] object-cover bg-neutral-100"
        />
      </div>

      <!-- Ürün Bilgileri -->
      <div class="md:sticky md:top-24 h-fit space-y-6">
        <div>
          <p class="text-xs text-neutral-500 uppercase tracking-wider mb-1">
            {{ product.brandSlug }} / {{ product.categorySlug }}
          </p>
          <h1 class="text-2xl font-bold tracking-tight">{{ product.name }}</h1>
          <div class="flex items-center gap-3 mt-2">
            <span class="text-xl font-black">{{ product.price }} TL</span>
            <span v-if="product.originalPrice" class="text-sm text-neutral-400 line-through">
              {{ product.originalPrice }} TL
            </span>
          </div>
        </div>

        <p class="text-sm text-neutral-600 leading-relaxed">{{ product.description }}</p>

        <!-- Renk Seçimi -->
        <div>
          <p class="text-xs font-bold uppercase tracking-wider mb-2">Renk: {{ selectedColor }}</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="color in product.colors"
              :key="color"
              type="button"
              class="px-4 py-2 text-xs border transition"
              :class="selectedColor === color ? 'border-black bg-black text-white' : 'border-neutral-300 hover:border-black'"
              @click="selectedColor = color"
            >
              {{ color }}
            </button>
          </div>
        </div>

        <!-- Beden Seçimi -->
        <div>
          <p class="text-xs font-bold uppercase tracking-wider mb-2">Beden: {{ selectedSize }}</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="size in product.sizes"
              :key="size"
              type="button"
              class="w-12 h-10 text-xs font-semibold border transition"
              :class="selectedSize === size ? 'border-black bg-black text-white' : 'border-neutral-300 hover:border-black'"
              @click="selectedSize = size"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <!-- Sepete Ekle & Favori -->
        <div class="flex gap-3">
          <button
            type="button"
            class="flex-1 py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition"
            @click="handleAddToCart"
          >
            Sepete Ekle
          </button>
          <button
            type="button"
            class="px-5 py-4 border border-neutral-300 hover:border-black flex items-center justify-center transition"
            :title="isFav ? 'Favorilerden Çıkar' : 'Favorilere Ekle'"
            @click="handleToggleFavorite"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5 transition-colors"
              :class="isFav ? 'fill-red-600 stroke-red-600' : 'fill-none stroke-black'"
              viewBox="0 0 24 24"
              stroke-width="1.8"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>