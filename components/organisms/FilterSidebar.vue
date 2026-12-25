<script setup lang="ts">
const emit = defineEmits<{
  (e: 'update:sort', value: string): void
  (e: 'update:onlyInStock', value: boolean): void
}>()

const sort = ref('default')
const onlyInStock = ref(false)

watch(sort, val => emit('update:sort', val))
watch(onlyInStock, val => emit('update:onlyInStock', val))

const sortOptions = [
  { label: 'Önerilen Sıralama', value: 'default' },
  { label: 'Fiyat: Düşükten Yükseğe', value: 'price_asc' },
  { label: 'Fiyat: Yüksekten Düşüğe', value: 'price_desc' },
  { label: 'En Yeniler', value: 'newest' }
]
</script>

<template>
  <aside class="w-full space-y-6 border-b md:border-b-0 md:border-r border-neutral-200 pb-6 md:pb-0 md:pr-6">
    <div>
      <BaseLabel for-id="sort-select">Sıralama</BaseLabel>
      <BaseSelect id="sort-select" v-model="sort" :options="sortOptions" class="w-full" />
    </div>

    <BaseDivider />

    <div class="space-y-2">
      <BaseLabel>Stok Durumu</BaseLabel>
      <BaseCheckbox v-model="onlyInStock" label="Sadece stokta olanlar" />
    </div>
  </aside>
</template>