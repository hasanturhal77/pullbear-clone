<script setup lang="ts">
defineProps<{
  modelValue: boolean
  label?: string
}>()
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>()
</script>

<template>
  <label class="inline-flex items-center gap-2 cursor-pointer text-xs text-neutral-800">
    <input
      type="checkbox"
      :checked="modelValue"
      class="w-3.5 h-3.5 accent-black"
      @change="emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
    />
    <span v-if="label">{{ label }}</span>
    <slot v-else />
  </label>
</template>