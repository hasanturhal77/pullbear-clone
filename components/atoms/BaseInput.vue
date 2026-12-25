<script setup lang="ts">
defineProps<{
  modelValue: string | number
  type?: string
  placeholder?: string
  disabled?: boolean
}>()
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()
</script>

<template>
  <input
    :type="type || 'text'"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    class="w-full border-b border-neutral-300 focus:border-black bg-transparent py-2 text-xs text-black placeholder:text-neutral-400 focus:outline-none transition"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>