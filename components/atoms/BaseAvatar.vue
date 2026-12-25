<script setup lang="ts">
defineProps<{
  initials: string
  src?: string
}>()
</script>

<template>
  <div class="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold overflow-hidden">
    <img v-if="src" :src="src" alt="Avatar" class="w-full h-full object-cover" />
    <span v-else>{{ initials }}</span>
  </div>
</template>