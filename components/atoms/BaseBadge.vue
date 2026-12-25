<script setup lang="ts">
defineProps<{
  color?: 'dark' | 'light' | 'red' | 'blue'
}>()
</script>

<template>
  <span
    class="inline-block px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest"
    :class="color === 'red' ? 'bg-red-600 text-white'
      : color === 'blue' ? 'bg-sky-600 text-white'
      : color === 'light' ? 'bg-neutral-100 text-black'
      : 'bg-black text-white'"
  >
    <slot />
  </span>
</template>