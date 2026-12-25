<script setup lang="ts">
import type { ApiResponse, Campaign } from '../../types'

useSeoMeta({ title: 'Kampanyalar | PULL&BEAR' })

const config = useRuntimeConfig()
const { data: res } = await useFetch<ApiResponse<Campaign[]>>(`${config.public.apiBase}/campaigns`)
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-black uppercase tracking-tight mb-8">Aktif Kampanyalar</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="camp in res?.data"
        :key="camp.id"
        class="border border-neutral-200 overflow-hidden group"
      >
        <img :src="camp.image" :alt="camp.title" class="w-full h-56 object-cover group-hover:scale-105 transition duration-500" />
        <div class="p-6 space-y-2">
          <span class="inline-block bg-red-600 text-white text-[11px] font-bold px-2 py-1 uppercase">
            %{{ camp.discountRate }} İndirim
          </span>
          <h2 class="text-lg font-bold">{{ camp.title }}</h2>
          <p class="text-sm text-neutral-600">{{ camp.description }}</p>
          <p class="text-xs text-neutral-400">Son tarih: {{ camp.validUntil }}</p>
        </div>
      </div>
    </div>
  </div>
</template>