<script setup lang="ts">
import type { Product } from '../../types'

defineProps<{
  products: Product[]
  title?: string
  loading?: boolean
}>()

const emit = defineEmits<{ (e: 'quick-add', product: Product): void }>()
</script>

<template>
  <section class="w-full">
    <BaseHeading v-if="title" :level="2" class="mb-6">{{ title }}</BaseHeading>

    <div v-if="loading" class="grid grid-cols-2 md:grid-cols-4 gap-3">
      <BaseSkeleton v-for="n in 4" :key="n" class="aspect-[3/4]" />
    </div>

    <div v-else-if="products.length === 0">
      <EmptyState
        title="Ürün Bulunamadı"
        description="Seçili kriterlere uygun ürün mevcut değil."
        action-text="Ana Sayfaya Dön"
        action-to="/"
      />
    </div>

    <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-x-2 gap-y-8 md:gap-x-3">
      <article v-for="product in products" :key="product.id" class="group flex flex-col">
        <div class="relative mb-2">
          <NuxtLink :to="`/product/${product.id}`" class="block">
            <BaseImage :src="product.images[0] || ''" :alt="product.name" ratio="portrait" />
          </NuxtLink>
          <button
            type="button"
            class="absolute bottom-2 left-2 right-2 py-2.5 bg-white/95 text-black text-[10px] font-bold uppercase tracking-[0.15em] opacity-0 group-hover:opacity-100 transition hover:bg-black hover:text-white"
            @click="emit('quick-add', product)"
          >
            + Hızlı Ekle
          </button>
        </div>
        <div class="flex items-start justify-between gap-2 px-0.5">
          <NuxtLink :to="`/product/${product.id}`" class="text-xs text-neutral-800 hover:underline leading-snug">
            {{ product.name }}
          </NuxtLink>
          <PriceTag :price="product.price" :original-price="product.originalPrice" />
        </div>
      </article>
    </div>
  </section>
</template>