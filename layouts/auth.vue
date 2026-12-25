<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-white px-4 py-12">
    <NuxtLink to="/" class="text-2xl font-black tracking-[0.14em] uppercase mb-10">
      PULL&amp;BEAR
    </NuxtLink>
    <main class="w-full max-w-md border border-neutral-200 p-8">
      <slot />
    </main>
    <NuxtLink to="/" class="mt-6 text-xs text-neutral-500 hover:text-black underline">
      Ana Sayfaya Dön
    </NuxtLink>
  </div>
</template>