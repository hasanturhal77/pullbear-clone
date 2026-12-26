<script setup lang="ts">
import { useUiStore } from '../stores/ui'

useSeoMeta({ title: 'Giriş Yap | PULL&BEAR' })

const uiStore = useUiStore()
const form = reactive({ email: '', password: '' })

const handleLogin = () => {
  if (!form.email || !form.password) {
    uiStore.addToast('E-posta ve şifre alanları zorunludur', 'error')
    return
  }
  uiStore.addToast('Giriş yapıldı (Demo)', 'success')
  navigateTo('/account')
}
</script>

<template>
  <div class="max-w-md mx-auto px-4 py-16">
    <h1 class="text-2xl font-black uppercase tracking-tight mb-6 text-center">Giriş Yap</h1>
    <form class="space-y-4" @submit.prevent="handleLogin">
      <input
        v-model="form.email"
        type="email"
        placeholder="E-posta adresiniz"
        class="w-full border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-black"
      />
      <input
        v-model="form.password"
        type="password"
        placeholder="Şifreniz"
        class="w-full border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-black"
      />

      <div class="flex justify-end">
        <NuxtLink
          to="/forgot-password"
          class="text-xs text-neutral-600 underline hover:text-black transition"
        >
          Şifremi unuttum
        </NuxtLink>
      </div>

      <button type="submit" class="w-full py-3 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition">
        Giriş Yap
      </button>
    </form>
  </div>
</template>