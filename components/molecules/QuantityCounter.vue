<script setup lang="ts">
const props = defineProps<{
  modelValue: number
  min?: number
  max?: number
}>()
const emit = defineEmits<{ (e: 'update:modelValue', value: number): void }>()
const dec = () => emit('update:modelValue', Math.max(props.min ?? 1, props.modelValue - 1))
const inc = () => emit('update:modelValue', Math.min(props.max ?? 99, props.modelValue + 1))
</script>

<template>
  <div class="inline-flex items-center border border-neutral-300">
    <button type="button" class="w-8 h-8 text-xs hover:bg-neutral-100" @click="dec">-</button>
    <span class="w-8 text-center text-xs font-medium">{{ modelValue }}</span>
    <button type="button" class="w-8 h-8 text-xs hover:bg-neutral-100" @click="inc">+</button>
  </div>
</template>