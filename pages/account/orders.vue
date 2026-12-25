<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const sampleOrders = [
  { id: 'PB-2026-1042', date: '18 Aralık 2026', total: 1490, status: 'Teslim Edildi', items: 2 },
  { id: 'PB-2026-0987', date: '04 Aralık 2026', total: 890, status: 'Kargoda', items: 1 }
]
</script>

<template>
  <div class="space-y-6">
    <BaseHeading :level="2">Siparişlerim</BaseHeading>

    <div v-if="sampleOrders.length === 0">
      <EmptyState
        title="Henüz siparişiniz yok"
        description="Alışverişe başlayarak ilk siparişinizi oluşturabilirsiniz."
        action-text="Alışverişe Başla"
        action-to="/"
      />
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="order in sampleOrders"
        :key="order.id"
        class="border border-neutral-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div class="space-y-1">
          <p class="text-xs font-bold uppercase tracking-wider">Sipariş #{{ order.id }}</p>
          <p class="text-[11px] text-neutral-500">{{ order.date }} · {{ order.items }} ürün</p>
        </div>
        <div class="flex items-center gap-4">
          <BaseBadge :color="order.status === 'Teslim Edildi' ? 'dark' : 'blue'">
            {{ order.status }}
          </BaseBadge>
          <BasePrice :amount="order.total" />
        </div>
      </div>
    </div>
  </div>
</template>