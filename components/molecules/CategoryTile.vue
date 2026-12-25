<script setup lang="ts">
defineProps<{
  name: string
  slug: string
  image: string
}>()
</script>

<template>
  <NuxtLink :to="`/category/${slug}`" class="group block space-y-2">
    <BaseImage :src="image" :alt="name" ratio="portrait" class="group-hover:opacity-90 transition" />
    <p class="text-xs uppercase tracking-wider text-neutral-900">{{ name }}</p>
  </NuxtLink>
</template>