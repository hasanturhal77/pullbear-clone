<script setup lang="ts">
import { ref } from 'vue'
import { useUiStore } from '../../stores/ui'

useSeoMeta({ title: 'Yorumlarım | PULL&BEAR' })

const uiStore = useUiStore()

interface Review {
  id: number
  productName: string
  productId: number
  rating: number
  date: string
  comment: string
  status: string
}

const reviews = ref<Review[]>([
  {
    id: 1,
    productName: 'Oversize Denim Ceket',
    productId: 101,
    rating: 5,
    date: '15 Aralık 2026',
    comment: 'Kalıbı tam istediğim gibi oversize duruyor, kumaşı oldukça kaliteli.',
    status: 'Yayınlandı'
  },
  {
    id: 2,
    productName: 'Basic Pamuklu Tişört',
    productId: 102,
    rating: 4,
    date: '02 Aralık 2026',
    comment: 'Rengi görseldekiyle birebir aynı. Bir beden küçük alınabilir.',
    status: 'Yayınlandı'
  }
])

const deleteReview = (id: number) => {
  reviews.value = reviews.value.filter(item => item.id !== id)
  uiStore.addToast('Yorum silindi', 'success')
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 py-12">
    <div class="flex items-center justify-between border-b border-neutral-200 pb-4 mb-8">
      <h1 class="text-2xl font-black uppercase tracking-tight">Yorumlarım & Değerlendirmelerim</h1>
      <NuxtLink to="/account" class="text-xs underline text-neutral-600 hover:text-black">
        Hesabıma Dön
      </NuxtLink>
    </div>

    <div v-if="reviews.length === 0" class="text-center py-16 border border-dashed border-neutral-300">
      <p class="text-sm text-neutral-500 mb-4">Henüz bir ürün değerlendirmeniz bulunmuyor.</p>
      <NuxtLink
        to="/"
        class="inline-block bg-black text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition"
      >
        Alışverişe Başla
      </NuxtLink>
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="review in reviews"
        :key="review.id"
        class="border border-neutral-200 p-5 space-y-3"
      >
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <NuxtLink
              :to="`/product/${review.productId}`"
              class="text-sm font-bold hover:underline"
            >
              {{ review.productName }}
            </NuxtLink>
            <p class="text-xs text-neutral-500 mt-0.5">{{ review.date }}</p>
          </div>
          <span class="text-[11px] font-semibold uppercase px-2.5 py-1 bg-neutral-100 text-neutral-800">
            {{ review.status }}
          </span>
        </div>

        <div class="flex items-center gap-1 text-sm text-black">
          <span v-for="star in 5" :key="star">
            {{ star <= review.rating ? '★' : '☆' }}
          </span>
        </div>

        <p class="text-sm text-neutral-700 leading-relaxed">
          {{ review.comment }}
        </p>

        <div class="pt-2 flex justify-end">
          <button
            @click="deleteReview(review.id)"
            class="text-xs text-red-600 hover:underline transition"
          >
            Yorumu Sil
          </button>
        </div>
      </div>
    </div>
  </div>
</template>