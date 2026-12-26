<script setup lang="ts">
import type { Product } from '../../types'
import { useCartStore } from '../../stores/cart'
import { useUiStore } from '../../stores/ui'
import { useFavoritesStore } from '../../stores/favorites'

const props = defineProps<{
  isOpen: boolean
  product: Product | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const cartStore = useCartStore()
const uiStore = useUiStore()
const favoritesStore = useFavoritesStore()

const selectedSize = ref('')
const selectedColor = ref('')

watch(
  () => props.product,
  (newProduct) => {
    if (newProduct) {
      selectedSize.value = newProduct.sizes?.[0] || ''
      selectedColor.value = newProduct.colors?.[0] || ''
    }
  },
  { immediate: true }
)

onMounted(() => {
  favoritesStore.loadFavorites()
})

const isFav = computed(() => {
  return props.product ? favoritesStore.isFavorite(props.product.id) : false
})

const handleAddToCart = () => {
  if (!props.product) return
  cartStore.addToCart(props.product, selectedSize.value, selectedColor.value, 1)
  uiStore.addToast(`${props.product.name} sepete eklendi`, 'success')
  emit('close')
  uiStore.toggleMiniCart(true)
}

const handleToggleFavorite = () => {
  if (!props.product) return
  const wasFav = isFav.value
  favoritesStore.toggleFavorite({
    id: props.product.id,
    name: props.product.name,
    price: props.product.price,
    image: props.product.images?.[0] || '',
    category: props.product.categorySlug
  })
  uiStore.addToast(
    wasFav ? `${props.product.name} favorilerden çıkarıldı` : `${props.product.name} favorilere eklendi`,
    'success'
  )
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen && product"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      @click.self="emit('close')"
    >
      <div class="relative w-full max-w-3xl bg-white shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh]">
        <!-- Kapat Butonu -->
        <button
          type="button"
          class="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-white/90 hover:bg-black hover:text-white transition"
          aria-label="Kapat"
          @click="emit('close')"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Ürün Görseli -->
        <div class="bg-neutral-100 aspect-[3/4] md:aspect-auto md:h-full overflow-hidden">
          <img
            :src="product.images?.[0]"
            :alt="product.name"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- Ürün Bilgileri ve Seçimler -->
        <div class="p-6 md:p-8 flex flex-col justify-between overflow-y-auto space-y-5">
          <div class="space-y-4">
            <div>
              <p class="text-[11px] text-neutral-500 uppercase tracking-wider">
                {{ product.brandSlug }} / {{ product.categorySlug }}
              </p>
              <h2 class="text-xl font-bold tracking-tight mt-1">{{ product.name }}</h2>
              <div class="flex items-center gap-2 mt-2">
                <span class="text-lg font-black">{{ product.price }} TL</span>
                <span v-if="product.originalPrice" class="text-xs text-neutral-400 line-through">
                  {{ product.originalPrice }} TL
                </span>
              </div>
            </div>

            <p class="text-xs text-neutral-600 leading-relaxed line-clamp-3">
              {{ product.description }}
            </p>

            <!-- Renk -->
            <div v-if="product.colors?.length">
              <p class="text-[11px] font-bold uppercase tracking-wider mb-1.5">
                Renk: {{ selectedColor }}
              </p>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="color in product.colors"
                  :key="color"
                  type="button"
                  class="px-3 py-1.5 text-xs border transition"
                  :class="selectedColor === color ? 'border-black bg-black text-white' : 'border-neutral-300 hover:border-black'"
                  @click="selectedColor = color"
                >
                  {{ color }}
                </button>
              </div>
            </div>

            <!-- Beden -->
            <div v-if="product.sizes?.length">
              <p class="text-[11px] font-bold uppercase tracking-wider mb-1.5">
                Beden: {{ selectedSize }}
              </p>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="size in product.sizes"
                  :key="size"
                  type="button"
                  class="w-10 h-9 text-xs font-semibold border transition"
                  :class="selectedSize === size ? 'border-black bg-black text-white' : 'border-neutral-300 hover:border-black'"
                  @click="selectedSize = size"
                >
                  {{ size }}
                </button>
              </div>
            </div>
          </div>

          <!-- Aksiyon Butonları -->
          <div class="space-y-2.5 pt-2">
            <div class="flex gap-2">
              <button
                type="button"
                class="flex-1 py-3.5 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition"
                @click="handleAddToCart"
              >
                Sepete Ekle
              </button>
              <button
                type="button"
                class="px-4 py-3.5 border border-neutral-300 hover:border-black flex items-center justify-center transition"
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

            <NuxtLink
              :to="`/product/${product.id}`"
              class="block text-center text-xs underline text-neutral-600 hover:text-black pt-1"
              @click="emit('close')"
            >
              Ürün detayına git
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>