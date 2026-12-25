<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  actionText?: string
  actionTo?: string
}>()
</script>

<template>
  <div class="py-16 text-center space-y-3">
    <p class="text-sm font-bold uppercase tracking-widest">{{ title }}</p>
    <p v-if="description" class="text-xs text-neutral-500 max-w-md mx-auto">{{ description }}</p>
    <div v-if="actionText && actionTo" class="pt-2">
      <NuxtLink :to="actionTo">
        <BaseButton variant="outline" size="sm">{{ actionText }}</BaseButton>
      </NuxtLink>
    </div>
  </div>
</template>