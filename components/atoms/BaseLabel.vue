<script setup lang="ts">
defineProps<{
  forId?: string
}>()
</script>

<template>
  <label :for="forId" class="block text-[10px] font-bold uppercase tracking-[0.15em] text-neutral-700 mb-1">
    <slot />
  </label>
</template>