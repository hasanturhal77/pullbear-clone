<script setup lang="ts">
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 py-10">
    <h1 class="text-2xl font-black uppercase tracking-tight mb-8">
      Alışveriş Sepeti ({{ cartStore.totalItems }})
    </h1>

    <div v-if="cartStore.items.length === 0" class="text-center py-16 border border-neutral-200">
      <p class="text-neutral-500 mb-4">Sepetinizde henüz ürün yok.</p>
      <NuxtLink to="/" class="inline-block bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest">
        Alışverişe Dön
      </NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="md:col-span-2 space-y-4">
        <div
          v-for="item in cartStore.items"
          :key="`${item.productId}-${item.size}-${item.color}`"
          class="flex gap-4 border-b border-neutral-200 pb-4"
        >
          <img :src="item.image" :alt="item.name" class="w-24 h-32 object-cover bg-neutral-100" />
          <div class="flex-1 flex flex-col justify-between text-sm">
            <div>
              <p class="font-bold">{{ item.name }}</p>
              <p class="text-xs text-neutral-500 mt-1">{{ item.size }} / {{ item.color }}</p>
              <p class="font-bold mt-2">{{ item.price }} TL</p>
            </div>
            <div class="flex items-center justify-between">
              <div class="flex items-center border border-neutral-300 text-xs">
                <button
                  type="button"
                  class="px-3 py-1 hover:bg-neutral-100"
                  @click="cartStore.updateQuantity(item.productId, item.size, item.color, item.quantity - 1)"
                >
                  -
                </button>
                <span class="px-3">{{ item.quantity }}</span>
                <button
                  type="button"
                  class="px-3 py-1 hover:bg-neutral-100"
                  @click="cartStore.updateQuantity(item.productId, item.size, item.color, item.quantity + 1)"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                class="text-xs text-neutral-500 hover:text-red-600 underline"
                @click="cartStore.removeFromCart(item.productId, item.size, item.color)"
              >
                Kaldır
              </button>
            </div>
          </div>
        </div>
      </div>

      <aside class="bg-neutral-50 p-6 h-fit border border-neutral-200 space-y-4">
        <h2 class="text-sm font-bold uppercase tracking-wider">Sipariş Özeti</h2>
        <div class="flex justify-between text-sm">
          <span>Ara Toplam</span>
          <span>{{ cartStore.totalPrice }} TL</span>
        </div>
        <div class="flex justify-between text-sm">
          <span>Kargo</span>
          <span class="text-green-700 font-semibold">Ücretsiz</span>
        </div>
        <div class="flex justify-between text-base font-black border-t border-neutral-200 pt-4">
          <span>Toplam</span>
          <span>{{ cartStore.totalPrice }} TL</span>
        </div>
        <NuxtLink
          to="/checkout"
          class="block w-full text-center py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition"
        >
          Ödemeye Geç
        </NuxtLink>
      </aside>
    </div>
  </div>
</template>