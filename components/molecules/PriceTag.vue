<script setup lang="ts">
const props = defineProps<{
  price: number
  originalPrice?: number
}>()
const { calcDiscount } = usePrice()
const discount = computed(() => calcDiscount(props.price, props.originalPrice))
</script>

<template>
  <div class="flex items-center gap-2">
    <BasePrice :amount="price" :original-amount="originalPrice" />
    <BaseBadge v-if="discount > 0" color="red">-%{{ discount }}</BaseBadge>
  </div>
</template>