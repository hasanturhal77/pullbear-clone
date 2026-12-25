<script setup lang="ts">
const props = defineProps<{
  amount: number
  originalAmount?: number
}>()
const { formatPrice } = usePrice()
</script>

<template>
  <div class="inline-flex items-baseline gap-2">
    <span class="text-xs font-semibold text-black">{{ formatPrice(props.amount) }}</span>
    <span v-if="props.originalAmount" class="text-[10px] text-neutral-400 line-through">
      {{ formatPrice(props.originalAmount) }}
    </span>
  </div>
</template>