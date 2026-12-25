<script setup lang="ts">
useSeoMeta({ title: 'Favorilerim | PULL&BEAR' })
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-black uppercase tracking-tight mb-6">Favorilerim</h1>
    <div class="border border-neutral-200 p-12 text-center space-y-4">
      <p class="text-sm text-neutral-500">Henüz favorilerinize eklediğiniz bir ürün bulunmuyor.</p>
      <NuxtLink to="/" class="inline-block bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest">
        Ürünleri Keşfet
      </NuxtLink>
    </div>
  </div>
</template>