<script setup lang="ts">
defineProps<{
  to: string
  underline?: boolean
}>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="text-xs text-black hover:opacity-60 transition"
    :class="underline ? 'underline underline-offset-4' : ''"
  >
    <slot />
  </NuxtLink>
</template>