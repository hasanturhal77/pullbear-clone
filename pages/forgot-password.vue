<template>
  <div class="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-white">
    <div class="w-full max-w-md space-y-8">
      <!-- Başlık -->
      <div class="text-center space-y-2">
        <h1 class="text-2xl font-bold tracking-wide uppercase text-black">
          Şifre Sıfırlama
        </h1>
        <p class="text-sm text-gray-500">
          Kayıtlı e-posta adresini gir, şifreni yenilemen için sana bir bağlantı gönderelim.
        </p>
      </div>

      <!-- Başarı Mesajı -->
      <div
        v-if="submitted"
        class="border border-black bg-gray-50 p-6 text-center space-y-4"
      >
        <p class="text-sm font-medium text-black">
          Şifre sıfırlama bağlantısı <strong>{{ email }}</strong> adresine gönderildi.
        </p>
        <p class="text-xs text-gray-500">
          Gelen kutunu ve spam klasörünü kontrol etmeyi unutma.
        </p>
        <NuxtLink
          to="/login"
          class="inline-block w-full bg-black text-white py-3 text-sm font-semibold uppercase tracking-wider hover:bg-gray-800 transition"
        >
          Giriş Sayfasına Dön
        </NuxtLink>
      </div>

      <!-- Form -->
      <form v-else @submit.prevent="handleSubmit" class="space-y-5">
        <div>
          <label for="email" class="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-2">
            E-posta Adresi
          </label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            placeholder="ornek@email.com"
            class="w-full border border-gray-300 px-4 py-3 text-sm focus:border-black focus:outline-none transition"
          />
          <p v-if="errorMsg" class="mt-2 text-xs text-red-600">
            {{ errorMsg }}
          </p>
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-black text-white py-3 text-sm font-semibold uppercase tracking-wider hover:bg-gray-800 disabled:opacity-50 transition"
        >
          {{ loading ? 'Gönderiliyor...' : 'Sıfırlama Bağlantısı Gönder' }}
        </button>

        <div class="text-center pt-2">
          <NuxtLink
            to="/login"
            class="text-xs text-gray-600 underline hover:text-black transition"
          >
            Şifreni hatırladın mı? Giriş yap
          </NuxtLink>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

useHead({
  title: 'Şifre Sıfırlama | Pull&Bear Clone'
})

const email = ref('')
const loading = ref(false)
const submitted = ref(false)
const errorMsg = ref('')

const handleSubmit = async () => {
  errorMsg.value = ''

  if (!email.value.trim() || !email.value.includes('@')) {
    errorMsg.value = 'Lütfen geçerli bir e-posta adresi girin.'
    return
  }

  loading.value = true
  try {
    // Firebase Auth kullanıyorsan buraya sendPasswordResetEmail(auth, email.value) bağlanabilir.
    await new Promise(resolve => setTimeout(resolve, 800))
    submitted.value = true
  } catch (err) {
    errorMsg.value = 'Bir hata oluştu, lütfen tekrar deneyin.'
  } finally {
    loading.value = false
  }
}
</script>