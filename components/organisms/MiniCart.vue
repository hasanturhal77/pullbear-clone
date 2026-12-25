<script setup lang="ts">
import { useCartStore } from '../../stores/cart'
import { useUiStore } from '../../stores/ui'

const cartStore = useCartStore()
const uiStore = useUiStore()
</script>

<template>
  <div v-if="uiStore.isMiniCartOpen" class="fixed inset-0 z-50 flex justify-end">
    <!-- Arka plan karartma -->
    <div
      class="fixed inset-0 bg-black/40"
      @click="uiStore.toggleMiniCart(false)"
    />

    <!-- Çekmece paneli -->
    <aside class="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
      <div class="p-4 border-b border-neutral-200 flex items-center justify-between">
        <h2 class="text-sm font-bold uppercase tracking-wider">
          Sepetim ({{ cartStore.totalItems }})
        </h2>
        <button
          type="button"
          class="text-xs uppercase hover:opacity-60"
          @click="uiStore.toggleMiniCart(false)"
        >
          Kapat ✕
        </button>
      </div>

      <div class="flex-1 overflow-y-auto p-4 space-y-4">
        <p v-if="cartStore.items.length === 0" class="text-sm text-neutral-500 text-center py-12">
          Sepetiniz şu an boş.
        </p>

        <div
          v-for="item in cartStore.items"
          :key="`${item.productId}-${item.size}-${item.color}`"
          class="flex gap-3 border-b border-neutral-100 pb-4"
        >
          <img
            :src="item.image"
            :alt="item.name"
            class="w-20 h-24 object-cover bg-neutral-100"
          />
          <div class="flex-1 flex flex-col justify-between text-xs">
            <div>
              <p class="font-semibold">{{ item.name }}</p>
              <p class="text-neutral-500 mt-0.5">{{ item.size }} / {{ item.color }}</p>
              <p class="font-bold mt-1">{{ item.price }} TL</p>
            </div>

            <div class="flex items-center justify-between mt-2">
              <div class="flex items-center border border-neutral-300">
                <button
                  type="button"
                  class="px-2 py-1 hover:bg-neutral-100"
                  @click="cartStore.updateQuantity(item.productId, item.size, item.color, item.quantity - 1)"
                >
                  -
                </button>
                <span class="px-2">{{ item.quantity }}</span>
                <button
                  type="button"
                  class="px-2 py-1 hover:bg-neutral-100"
                  @click="cartStore.updateQuantity(item.productId, item.size, item.color, item.quantity + 1)"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                class="text-neutral-400 hover:text-red-600 underline"
                @click="cartStore.removeFromCart(item.productId, item.size, item.color)"
              >
                Sil
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="cartStore.items.length > 0" class="p-4 border-t border-neutral-200 space-y-3">
        <div class="flex items-center justify-between text-sm font-bold">
          <span>Toplam</span>
          <span>{{ cartStore.totalPrice }} TL</span>
        </div>
        <NuxtLink
          to="/cart"
          class="block w-full text-center py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition"
          @click="uiStore.toggleMiniCart(false)"
        >
          Sepete Git
        </NuxtLink>
      </div>
    </aside>
  </div>
</template>