<script setup lang="ts">
import type { ApiResponse, Product } from '../types'

useSeoMeta({ title: 'Arama | PULL&BEAR' })

const config = useRuntimeConfig()
const query = ref('')
const results = ref<Product[]>([])
const searched = ref(false)

const doSearch = async () => {
  if (!query.value.trim()) return
  const res = await $fetch<ApiResponse<Product[]>>(`${config.public.apiBase}/products`, {
    query: { search: query.value.trim(), limit: 24 }
  })
  results.value = res.data
  searched.value = true
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-black uppercase tracking-tight mb-6">Ürün Ara</h1>
    <form class="flex gap-2 max-w-xl mb-10" @submit.prevent="doSearch">
      <input
        v-model="query"
        type="text"
        placeholder="Örn: Hoodie, Jean, Ceket..."
        class="flex-1 border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-black"
      />
      <button type="submit" class="bg-black text-white px-6 py-3 text-xs font-bold uppercase tracking-widest">
        Ara
      </button>
    </form>

    <p v-if="searched && results.length === 0" class="text-sm text-neutral-500">
      "{{ query }}" için sonuç bulunamadı.
    </p>
    <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      <article v-for="product in results" :key="product.id" class="group">
        <NuxtLink :to="`/product/${product.id}`" class="block aspect-[3/4] bg-neutral-100 overflow-hidden mb-2">
          <img :src="product.images[0]" :alt="product.name" class="w-full h-full object-cover" />
        </NuxtLink>
        <NuxtLink :to="`/product/${product.id}`" class="text-sm font-medium hover:underline">
          {{ product.name }}
        </NuxtLink>
        <p class="text-sm font-bold mt-0.5">{{ product.price }} TL</p>
      </article>
    </div>
  </div>
</template>