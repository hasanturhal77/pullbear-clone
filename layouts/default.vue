<script setup lang="ts">
import AppHeader from '../components/organisms/AppHeader.vue'
import AppFooter from '../components/organisms/AppFooter.vue'
import MiniCart from '../components/organisms/MiniCart.vue'
import AppToast from '../components/organisms/AppToast.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-neutral-900">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <MiniCart />
    <AppToast />
  </div>
</template>