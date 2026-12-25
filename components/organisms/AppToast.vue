<script setup lang="ts">
import { useUiStore } from '../../stores/ui'

const uiStore = useUiStore()
</script>

<template>
  <div class="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
    <div
      v-for="toast in uiStore.toasts"
      :key="toast.id"
      class="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-lg"
      :class="{
        'bg-black': toast.type === 'success' || toast.type === 'info',
        'bg-red-600': toast.type === 'error'
      }"
    >
      {{ toast.message }}
    </div>
  </div>
</template>