<script setup lang="ts">
defineProps<{
  colors: string[]
  modelValue: string
}>()
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <button
      v-for="color in colors"
      :key="color"
      type="button"
      class="px-3 py-1.5 text-[11px] border transition"
      :class="modelValue === color ? 'bg-black text-white border-black' : 'border-neutral-300 text-neutral-700 hover:border-black'"
      @click="emit('update:modelValue', color)"
    >
      {{ color }}
    </button>
  </div>
</template>