<script setup lang="ts">
const query = ref('')
const emit = defineEmits<{ (e: 'search', value: string): void }>()
const submit = () => emit('search', query.value.trim())
</script>

<template>
  <form class="flex items-center gap-2 border-b border-neutral-300 focus-within:border-black" @submit.prevent="submit">
    <input
      v-model="query"
      type="text"
      placeholder="Ürün ara..."
      class="flex-1 bg-transparent py-2 text-xs focus:outline-none"
    />
    <button type="submit" class="text-[10px] font-bold uppercase tracking-widest hover:opacity-60">
      Ara
    </button>
  </form>
</template>