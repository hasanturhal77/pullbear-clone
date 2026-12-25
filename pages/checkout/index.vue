<script setup lang="ts">
import { useCartStore } from '../../stores/cart'
import { useUiStore } from '../../stores/ui'

const cartStore = useCartStore()
const uiStore = useUiStore()
const step = ref(1)
const orderDone = ref(false)

const form = reactive({
  fullName: '',
  phone: '',
  city: '',
  address: '',
  cardName: '',
  cardNumber: ''
})

const completeOrder = () => {
  if (!form.fullName || !form.city || !form.address) {
    uiStore.addToast('Lütfen adres bilgilerini doldurun', 'error')
    step.value = 1
    return
  }
  orderDone.value = true
  cartStore.clearCart()
  uiStore.addToast('Siparişiniz başarıyla oluşturuldu!', 'success')
}
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-10">
    <div v-if="orderDone" class="text-center py-16 border border-neutral-200 space-y-4">
      <h1 class="text-2xl font-black uppercase">Siparişiniz Alındı!</h1>
      <p class="text-sm text-neutral-600">Eğitim amaçlı simülasyon siparişi başarıyla tamamlandı.</p>
      <NuxtLink to="/" class="inline-block bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest">
        Ana Sayfaya Dön
      </NuxtLink>
    </div>

    <div v-else class="space-y-8">
      <h1 class="text-2xl font-black uppercase tracking-tight">Ödeme Adımları</h1>
      <div class="flex gap-4 text-xs font-bold uppercase tracking-wider border-b border-neutral-200 pb-3">
        <span :class="step === 1 ? 'text-black' : 'text-neutral-400'">1. Teslimat Adresi</span>
        <span :class="step === 2 ? 'text-black' : 'text-neutral-400'">2. Ödeme Bilgileri</span>
      </div>

      <div v-if="step === 1" class="space-y-4">
        <input v-model="form.fullName" type="text" placeholder="Ad Soyad" class="w-full border border-neutral-300 px-4 py-3 text-sm" />
        <input v-model="form.phone" type="text" placeholder="Telefon" class="w-full border border-neutral-300 px-4 py-3 text-sm" />
        <input v-model="form.city" type="text" placeholder="İl / İlçe" class="w-full border border-neutral-300 px-4 py-3 text-sm" />
        <textarea v-model="form.address" placeholder="Açık Adres" rows="3" class="w-full border border-neutral-300 px-4 py-3 text-sm" />
        <button type="button" class="w-full py-3 bg-black text-white text-xs font-bold uppercase tracking-widest" @click="step = 2">
          Devam Et
        </button>
      </div>

      <div v-else class="space-y-4">
        <input v-model="form.cardName" type="text" placeholder="Kart Üzerindeki İsim (Simülasyon)" class="w-full border border-neutral-300 px-4 py-3 text-sm" />
        <input v-model="form.cardNumber" type="text" placeholder="0000 0000 0000 0000" class="w-full border border-neutral-300 px-4 py-3 text-sm" />
        <div class="flex justify-between text-sm font-bold py-2">
          <span>Ödenecek Tutar:</span>
          <span>{{ cartStore.totalPrice }} TL</span>
        </div>
        <div class="flex gap-3">
          <button type="button" class="flex-1 py-3 border border-black text-xs font-bold uppercase tracking-widest" @click="step = 1">
            Geri
          </button>
          <button type="button" class="flex-1 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest" @click="completeOrder">
            Siparişi Tamamla
          </button>
        </div>
      </div>
    </div>
  </div>
</template>