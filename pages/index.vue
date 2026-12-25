<script setup lang="ts">
import type { ApiResponse, Product } from '../types'
import { useCartStore } from '../stores/cart'
import { useUiStore } from '../stores/ui'

useSeoMeta({
  title: 'PULL&BEAR | Yeni Koleksiyon & E-Ticaret Klonu',
  description: 'En yeni sokak modası, sweatshirt, denim ve dış giyim ürünleri.'
})

const config = useRuntimeConfig()
const cartStore = useCartStore()
const uiStore = useUiStore()

const { data: productsRes, pending, error } = await useFetch<ApiResponse<Product[]>>(
  `${config.public.apiBase}/products`,
  { query: { limit: 12 } }
)

const addQuick = (product: Product) => {
  cartStore.addToCart(product, product.sizes[0] || 'M', product.colors[0] || 'Siyah', 1)
  uiStore.addToast(`${product.name} sepete eklendi`, 'success')
  uiStore.toggleMiniCart(true)
}
</script>

<template>
  <div class="w-full">
    <!-- Tam Ekran İkiye Bölünmüş Hero (KADIN / ERKEK) -->
    <section class="grid grid-cols-1 md:grid-cols-2 w-full h-screen min-h-[600px]">
      <!-- Sol: KADIN -->
      <NuxtLink
        to="/category/kadin-giyim"
        class="relative w-full h-full overflow-hidden group block"
      >
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85"
          alt="Kadın Koleksiyonu"
          class="w-full h-full object-cover object-top group-hover:scale-105 transition duration-700"
        />
        <div class="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition duration-500 flex items-center justify-center">
          <span class="text-white text-3xl md:text-4xl font-black uppercase tracking-[0.12em]">
            KADIN
          </span>
        </div>
      </NuxtLink>

      <!-- Sağ: ERKEK -->
      <NuxtLink
        to="/category/erkek-giyim"
        class="relative w-full h-full overflow-hidden group block"
      >
        <img
          src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1400&q=85"
          alt="Erkek Koleksiyonu"
          class="w-full h-full object-cover object-top group-hover:scale-105 transition duration-700"
        />
        <div class="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition duration-500 flex items-center justify-center">
          <span class="text-white text-3xl md:text-4xl font-black uppercase tracking-[0.12em]">
            ERKEK
          </span>
        </div>
      </NuxtLink>
    </section>

    <!-- Alt Bölüm: Minimalist Ürün Izgarası -->
    <section class="w-full px-3 md:px-6 py-12">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xs font-bold uppercase tracking-[0.2em]">Öne Çıkan Ürünler</h2>
        <NuxtLink to="/category/indirim" class="text-[11px] uppercase tracking-widest underline hover:opacity-60">
          Tümünü Gör
        </NuxtLink>
      </div>

      <div v-if="pending" class="text-xs text-neutral-500 py-10">Ürünler yükleniyor...</div>
      <div v-else-if="error" class="text-xs text-red-600 py-10">
        Ürünler alınamadı. Express API (port 3001) çalışıyor mu kontrol et.
      </div>
      <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-x-2 gap-y-8 md:gap-x-3">
        <article
          v-for="product in productsRes?.data"
          :key="product.id"
          class="group flex flex-col"
        >
          <div class="relative aspect-[3/4] bg-neutral-100 overflow-hidden mb-2">
            <NuxtLink :to="`/product/${product.id}`" class="block w-full h-full">
              <img
                :src="product.images[0]"
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
            </NuxtLink>
            <button
              type="button"
              class="absolute bottom-2 left-2 right-2 py-2.5 bg-white/95 text-black text-[10px] font-bold uppercase tracking-[0.15em] opacity-0 group-hover:opacity-100 transition duration-200 hover:bg-black hover:text-white"
              @click="addQuick(product)"
            >
              + Hızlı Ekle
            </button>
          </div>
          <div class="flex items-start justify-between gap-2 px-0.5">
            <NuxtLink :to="`/product/${product.id}`" class="text-xs text-neutral-800 hover:underline leading-snug">
              {{ product.name }}
            </NuxtLink>
            <div class="text-right shrink-0">
              <p class="text-xs font-semibold">{{ product.price }} TL</p>
              <p v-if="product.originalPrice" class="text-[10px] text-neutral-400 line-through">
                {{ product.originalPrice }} TL
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>