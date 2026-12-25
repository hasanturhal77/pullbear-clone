<script setup lang="ts">
import type { ApiResponse, Product } from '../../types'
import { useCartStore } from '../../stores/cart'
import { useUiStore } from '../../stores/ui'

const route = useRoute()
const config = useRuntimeConfig()
const cartStore = useCartStore()
const uiStore = useUiStore()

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

const handleAddToCart = () => {
  if (!product.value) return
  cartStore.addToCart(product.value, selectedSize.value, selectedColor.value, 1)
  uiStore.addToast(`${product.value.name} sepete eklendi`, 'success')
  uiStore.toggleMiniCart(true)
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

        <button
          type="button"
          class="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition"
          @click="handleAddToCart"
        >
          Sepete Ekle
        </button>
      </div>
    </div>
  </div>
</template>