<script setup lang="ts">
defineProps<{
  sizes: string[]
  modelValue: string
}>()
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <button
      v-for="size in sizes"
      :key="size"
      type="button"
      class="w-10 h-10 text-xs font-medium border transition"
      :class="modelValue === size ? 'bg-black text-white border-black' : 'border-neutral-300 text-black hover:border-black'"
      @click="emit('update:modelValue', size)"
    >
      {{ size }}
    </button>
  </div>
</template>