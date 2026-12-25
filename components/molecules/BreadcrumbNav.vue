<script setup lang="ts">
defineProps<{
  items: { label: string; to?: string }[]
}>()
</script>

<template>
  <nav class="flex items-center flex-wrap gap-1.5 text-[11px] uppercase tracking-wider text-neutral-500">
    <template v-for="(item, idx) in items" :key="idx">
      <NuxtLink v-if="item.to" :to="item.to" class="hover:text-black hover:underline">{{ item.label }}</NuxtLink>
      <span v-else class="text-black font-medium">{{ item.label }}</span>
      <span v-if="idx < items.length - 1">/</span>
    </template>
  </nav>
</template>