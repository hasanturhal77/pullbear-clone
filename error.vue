<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const is404 = computed(() => props.error?.statusCode === 404)

useSeoMeta({
  title: () => is404.value ? 'Sayfa Bulunamadı | PULL&BEAR' : 'Bir Hata Oluştu | PULL&BEAR'
})

const handleGoHome = () => {
  clearError({ redirect: '/' })
}

const handleGoSearch = () => {
  clearError({ redirect: '/search' })
}
</script>

<template>
  <div class="min-h-screen bg-white text-black flex flex-col items-center justify-center px-6 py-20 text-center">
    <div class="max-w-md w-full space-y-6">
      <p class="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
        PULL&amp;BEAR
      </p>

      <h1 class="text-7xl md:text-8xl font-black tracking-tighter">
        {{ error?.statusCode || 500 }}
      </h1>

      <div class="space-y-2">
        <h2 class="text-lg font-bold uppercase tracking-wide">
          {{ is404 ? 'Aradığınız sayfa bulunamadı' : 'Beklenmeyen bir hata oluştu' }}
        </h2>
        <p class="text-sm text-neutral-500 leading-relaxed">
          {{
            is404
              ? 'Ulaşmaya çalıştığınız sayfa taşınmış, silinmiş veya adresi yanlış yazılmış olabilir.'
              : error?.statusMessage || error?.message || 'Lütfen daha sonra tekrar deneyin veya ana sayfaya dönün.'
          }}
        </p>
      </div>

      <div class="flex flex-col sm:flex-row gap-3 pt-4">
        <button
          type="button"
          class="flex-1 bg-black text-white py-3.5 px-6 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition"
          @click="handleGoHome"
        >
          Ana Sayfaya Dön
        </button>
        <button
          type="button"
          class="flex-1 border border-black text-black py-3.5 px-6 text-xs font-bold uppercase tracking-widest hover:bg-neutral-100 transition"
          @click="handleGoSearch"
        >
          Ürün Ara
        </button>
      </div>
    </div>
  </div>
</template>