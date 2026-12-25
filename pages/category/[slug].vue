<script setup lang="ts">
import type { ApiResponse, Product } from '../../types'
import { useCartStore } from '../../stores/cart'
import { useUiStore } from '../../stores/ui'

const route = useRoute()
const config = useRuntimeConfig()
const cartStore = useCartStore()
const uiStore = useUiStore()

const slug = computed(() => String(route.params.slug || ''))
const sort = ref('')

const { data: productsRes, pending } = await useFetch<ApiResponse<Product[]>>(
  () => `${config.public.apiBase}/products`,
  {
    query: computed(() => ({
      category: slug.value === 'indirim' ? undefined : slug.value,
      sort: sort.value || undefined
    }))
  }
)

useSeoMeta({
  title: () => `${slug.value.toUpperCase()} | PULL&BEAR`
})

const addQuick = (product: Product) => {
  cartStore.addToCart(product, product.sizes[0] || 'M', product.colors[0] || 'Siyah', 1)
  uiStore.addToast(`${product.name} sepete eklendi`, 'success')
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 py-10">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-4 mb-8">
      <div>
        <p class="text-xs text-neutral-500 uppercase tracking-wider mb-1">
          <NuxtLink to="/" class="hover:underline">Ana Sayfa</NuxtLink> / {{ slug }}
        </p>
        <h1 class="text-2xl font-black uppercase tracking-tight">{{ slug.replace('-', ' ') }}</h1>
      </div>

      <select
        v-model="sort"
        class="border border-neutral-300 px-3 py-2 text-xs uppercase tracking-wider bg-white"
      >
        <option value="">Sıralama: Önerilen</option>
        <option value="price_asc">Fiyat: Artan</option>
        <option value="price_desc">Fiyat: Azalan</option>
      </select>
    </div>

    <div v-if="pending" class="text-sm text-neutral-500 py-12">Ürünler yükleniyor...</div>
    <div v-else-if="!productsRes?.data?.length" class="text-sm text-neutral-500 py-12">
      Bu kategoride henüz ürün bulunmuyor.
    </div>
    <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      <article v-for="product in productsRes.data" :key="product.id" class="group flex flex-col">
        <NuxtLink :to="`/product/${product.id}`" class="block aspect-[3/4] bg-neutral-100 overflow-hidden mb-3">
          <img
            :src="product.images[0]"
            :alt="product.name"
            class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
        </NuxtLink>
        <div class="flex flex-col flex-1 justify-between gap-2">
          <div>
            <NuxtLink :to="`/product/${product.id}`" class="text-sm font-medium hover:underline">
              {{ product.name }}
            </NuxtLink>
            <p class="text-sm font-bold mt-1">{{ product.price }} TL</p>
          </div>
          <button
            type="button"
            class="w-full py-2 border border-black text-xs font-semibold uppercase tracking-wider hover:bg-black hover:text-white transition"
            @click="addQuick(product)"
          >
            Sepete Ekle
          </button>
        </div>
      </article>
    </div>
  </div>
</template>