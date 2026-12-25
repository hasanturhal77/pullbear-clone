<script setup lang="ts">
defineProps<{
  label: string
  forId?: string
  error?: string
}>()
</script>

<template>
  <div class="space-y-1">
    <BaseLabel :for-id="forId">{{ label }}</BaseLabel>
    <slot />
    <p v-if="error" class="text-[10px] text-red-600">{{ error }}</p>
  </div>
</template>