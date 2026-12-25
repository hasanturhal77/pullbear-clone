<template>
  <div class="min-h-screen flex flex-col bg-white">
    <AppHeader />
    <div class="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
      <aside class="md:col-span-3 space-y-2 border-b md:border-b-0 md:border-r border-neutral-200 pb-6 md:pb-0 md:pr-6">
        <p class="text-[11px] font-bold uppercase tracking-widest mb-4">Hesabım</p>
        <NuxtLink to="/account" class="block text-xs py-1.5 hover:underline">Profilim</NuxtLink>
        <NuxtLink to="/account/orders" class="block text-xs py-1.5 hover:underline">Siparişlerim</NuxtLink>
        <NuxtLink to="/favorites" class="block text-xs py-1.5 hover:underline">Favorilerim</NuxtLink>
        <NuxtLink to="/account/addresses" class="block text-xs py-1.5 hover:underline">Adreslerim</NuxtLink>
      </aside>
      <main class="md:col-span-9">
        <slot />
      </main>
    </div>
    <AppFooter />
  </div>
</template>