<template>
  <div class="min-h-screen flex flex-col bg-neutral-50">
    <header class="w-full bg-white border-b border-neutral-200 px-6 h-16 flex items-center justify-between">
      <NuxtLink to="/" class="text-lg font-black tracking-[0.14em] uppercase">
        PULL&amp;BEAR
      </NuxtLink>
      <div class="hidden sm:flex items-center gap-4 text-[11px] uppercase tracking-widest text-neutral-500">
        <span class="text-black font-bold">1. Sepet</span>
        <span>→</span>
        <span class="text-black font-bold">2. Adres &amp; Kargo</span>
        <span>→</span>
        <span>3. Ödeme</span>
      </div>
      <NuxtLink to="/cart" class="text-xs underline hover:opacity-60">
        Sepete Dön
      </NuxtLink>
    </header>
    <main class="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 py-10">
      <slot />
    </main>
  </div>
</template>