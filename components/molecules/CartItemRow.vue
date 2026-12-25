<script setup lang="ts">
defineProps<{
  name: string
  image: string
  size: string
  color: string
  price: number
  quantity: number
}>()
const emit = defineEmits<{ (e: 'remove'): void }>()
</script>

<template>
  <div class="flex gap-4 py-4 border-b border-neutral-100">
    <img :src="image" :alt="name" class="w-16 h-20 object-cover bg-neutral-100 shrink-0" />
    <div class="flex-1 space-y-1">
      <p class="text-xs font-medium text-black">{{ name }}</p>
      <p class="text-[11px] text-neutral-500">Beden: {{ size }} · Renk: {{ color }}</p>
      <p class="text-[11px] text-neutral-500">Adet: {{ quantity }}</p>
      <BasePrice :amount="price * quantity" />
    </div>
    <button type="button" class="text-[10px] uppercase tracking-wider text-neutral-400 hover:text-black self-start" @click="emit('remove')">
      Sil
    </button>
  </div>
</template>