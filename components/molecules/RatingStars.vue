<script setup lang="ts">
defineProps<{
  rating: number
  reviewCount?: number
}>()
</script>

<template>
  <div class="inline-flex items-center gap-1.5 text-xs">
    <span class="tracking-tighter text-black">
      {{ '★'.repeat(Math.round(rating)) }}{{ '☆'.repeat(5 - Math.round(rating)) }}
    </span>
    <span class="text-neutral-500 text-[11px]">{{ rating.toFixed(1) }}</span>
    <span v-if="reviewCount !== undefined" class="text-neutral-400 text-[11px]">({{ reviewCount }})</span>
  </div>
</template>