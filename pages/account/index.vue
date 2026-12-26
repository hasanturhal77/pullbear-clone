<script setup lang="ts">
useSeoMeta({ title: 'Hesabım | PULL&BEAR' })
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-black uppercase tracking-tight mb-8">Hesabım</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div class="border border-neutral-200 p-6 space-y-2">
        <h2 class="text-sm font-bold uppercase tracking-wider">Profil Bilgileri</h2>
        <p class="text-xs text-neutral-500">Test Kullanıcısı</p>
        <p class="text-xs text-neutral-500">test@example.com</p>
      </div>

      <NuxtLink
        to="/account/orders"
        class="block border border-neutral-200 p-6 space-y-2 hover:border-black transition"
      >
        <h2 class="text-sm font-bold uppercase tracking-wider">Siparişlerim</h2>
        <p class="text-xs text-neutral-500">Geçmiş ve aktif siparişlerinizi görüntüleyin.</p>
      </NuxtLink>

      <NuxtLink
        to="/account/addresses"
        class="block border border-neutral-200 p-6 space-y-2 hover:border-black transition"
      >
        <h2 class="text-sm font-bold uppercase tracking-wider">Adreslerim</h2>
        <p class="text-xs text-neutral-500">Kayıtlı teslimat adreslerinizi yönetin.</p>
      </NuxtLink>

      <NuxtLink
        to="/favorites"
        class="block border border-neutral-200 p-6 space-y-2 hover:border-black transition"
      >
        <h2 class="text-sm font-bold uppercase tracking-wider">Favorilerim</h2>
        <p class="text-xs text-neutral-500">Beğendiğiniz ürünleri inceleyin.</p>
      </NuxtLink>

      <NuxtLink
        to="/account/reviews"
        class="block border border-neutral-200 p-6 space-y-2 hover:border-black transition"
      >
        <h2 class="text-sm font-bold uppercase tracking-wider">Yorumlarım</h2>
        <p class="text-xs text-neutral-500">Ürün değerlendirmelerinizi görüntüleyin.</p>
      </NuxtLink>
    </div>
  </div>
</template>