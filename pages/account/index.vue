<script setup lang="ts">
useSeoMeta({ title: 'Hesabım | PULL&BEAR' })
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-black uppercase tracking-tight mb-8">Hesabım</h1>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="border border-neutral-200 p-6 space-y-2">
        <h2 class="text-sm font-bold uppercase tracking-wider">Profil Bilgileri</h2>
        <p class="text-xs text-neutral-500">Test Kullanıcısı</p>
        <p class="text-xs text-neutral-500">test@example.com</p>
      </div>
      <div class="border border-neutral-200 p-6 space-y-2">
        <h2 class="text-sm font-bold uppercase tracking-wider">Siparişlerim</h2>
        <p class="text-xs text-neutral-500">Henüz aktif siparişiniz bulunmuyor.</p>
      </div>
      <div class="border border-neutral-200 p-6 space-y-2">
        <h2 class="text-sm font-bold uppercase tracking-wider">Adreslerim</h2>
        <p class="text-xs text-neutral-500">Kayıtlı adres eklemek için ödeme adımını kullanabilirsiniz.</p>
      </div>
    </div>
  </div>
</template>