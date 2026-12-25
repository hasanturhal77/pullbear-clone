<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}>()
</script>

<template>
  <button
    :type="type || 'button'"
    :disabled="disabled"
    class="inline-flex items-center justify-center uppercase tracking-[0.15em] font-bold transition disabled:opacity-40 disabled:cursor-not-allowed"
    :class="[
      size === 'sm' ? 'px-4 py-2 text-[10px]' : size === 'lg' ? 'px-8 py-3.5 text-xs' : 'px-6 py-2.5 text-[11px]',
      variant === 'secondary' ? 'bg-neutral-100 text-black hover:bg-neutral-200'
        : variant === 'outline' ? 'border border-black text-black hover:bg-black hover:text-white'
        : variant === 'ghost' ? 'text-black hover:opacity-60'
        : 'bg-black text-white hover:bg-neutral-800'
    ]"
  >
    <slot />
  </button>
</template>