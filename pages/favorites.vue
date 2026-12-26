<script setup lang="ts">
import { useFavoritesStore } from '../stores/favorites'
import { useUiStore } from '../stores/ui'

useSeoMeta({ title: 'Favorilerim | PULL&BEAR' })

const favoritesStore = useFavoritesStore()
const uiStore = useUiStore()

onMounted(() => {
  favoritesStore.loadFavorites()
})

const removeFav = (item: { id: number | string; name: string; price: number; image: string; category?: string }) => {
  favoritesStore.toggleFavorite(item)
  uiStore.addToast(`${item.name} favorilerden çıkarıldı`, 'success')
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-black uppercase tracking-tight mb-6">
      Favorilerim ({{ favoritesStore.items.length }})
    </h1>

    <div
      v-if="favoritesStore.items.length === 0"
      class="border border-neutral-200 p-12 text-center space-y-4"
    >
      <p class="text-sm text-neutral-500">Henüz favorilerinize eklediğiniz bir ürün bulunmuyor.</p>
      <NuxtLink to="/" class="inline-block bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest">
        Ürünleri Keşfet
      </NuxtLink>
    </div>

    <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div
        v-for="item in favoritesStore.items"
        :key="item.id"
        class="border border-neutral-200 flex flex-col"
      >
        <NuxtLink :to="`/product/${item.id}`" class="block aspect-[3/4] bg-neutral-100 overflow-hidden">
          <img :src="item.image" :alt="item.name" class="w-full h-full object-cover hover:scale-105 transition duration-300" />
        </NuxtLink>
        <div class="p-4 flex-1 flex flex-col justify-between gap-3">
          <div>
            <NuxtLink :to="`/product/${item.id}`" class="text-sm font-semibold hover:underline line-clamp-1">
              {{ item.name }}
            </NuxtLink>
            <p class="text-sm font-black mt-1">{{ item.price }} TL</p>
          </div>
          <div class="flex gap-2">
            <NuxtLink
              :to="`/product/${item.id}`"
              class="flex-1 text-center py-2 bg-black text-white text-[11px] font-bold uppercase tracking-wider hover:bg-neutral-800 transition"
            >
              İncele
            </NuxtLink>
            <button
              type="button"
              class="px-3 py-2 border border-neutral-300 text-[11px] text-red-600 hover:border-red-600 transition"
              @click="removeFav(item)"
            >
              Sil
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>