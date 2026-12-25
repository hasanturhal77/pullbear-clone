<script setup lang="ts">
defineProps<{
  level?: 1 | 2 | 3 | 4
}>()
</script>

<template>
  <component
    :is="`h${level || 2}`"
    class="font-black uppercase tracking-[0.1em] text-black"
    :class="level === 1 ? 'text-3xl md:text-5xl' : level === 3 ? 'text-sm' : level === 4 ? 'text-xs' : 'text-xl md:text-2xl'"
  >
    <slot />
  </component>
</template>