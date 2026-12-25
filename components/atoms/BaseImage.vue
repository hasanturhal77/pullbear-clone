<script setup lang="ts">
defineProps<{
  src: string
  alt: string
  ratio?: 'square' | 'portrait' | 'wide'
}>()
</script>

<template>
  <div
    class="w-full bg-neutral-100 overflow-hidden"
    :class="ratio === 'square' ? 'aspect-square' : ratio === 'wide' ? 'aspect-video' : 'aspect-[3/4]'"
  >
    <img :src="src" :alt="alt" class="w-full h-full object-cover" loading="lazy" />
  </div>
</template>