<script setup lang="ts">
definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const addresses = ref([
  { id: 1, title: 'Ev', fullName: 'Örnek Kullanıcı', city: 'Yalova', district: 'Merkez', detail: 'Örnek Mah. Test Sk. No:1' }
])

const showForm = ref(false)
const title = ref('')
const city = ref('')
const detail = ref('')
const { success } = useToast()

const addAddress = () => {
  if (!title.value.trim() || !city.value.trim() || !detail.value.trim()) return
  addresses.value.push({
    id: Date.now(),
    title: title.value,
    fullName: 'Örnek Kullanıcı',
    city: city.value,
    district: 'Merkez',
    detail: detail.value
  })
  title.value = ''
  city.value = ''
  detail.value = ''
  showForm.value = false
  success('Adres eklendi')
}

const removeAddress = (id: number) => {
  addresses.value = addresses.value.filter(a => a.id !== id)
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <BaseHeading :level="2">Adreslerim</BaseHeading>
      <BaseButton size="sm" variant="outline" @click="showForm = !showForm">
        {{ showForm ? 'İptal' : '+ Yeni Adres' }}
      </BaseButton>
    </div>

    <form v-if="showForm" class="border border-neutral-200 p-5 space-y-4 bg-neutral-50" @submit.prevent="addAddress">
      <FormField label="Adres Başlığı">
        <BaseInput v-model="title" placeholder="Ev, İş vb." />
      </FormField>
      <FormField label="Şehir">
        <BaseInput v-model="city" placeholder="Şehir" />
      </FormField>
      <FormField label="Açık Adres">
        <BaseInput v-model="detail" placeholder="Mahalle, sokak, bina no" />
      </FormField>
      <BaseButton type="submit" size="sm">Kaydet</BaseButton>
    </form>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div v-for="addr in addresses" :key="addr.id" class="border border-neutral-200 p-5 space-y-2">
        <div class="flex items-center justify-between">
          <p class="text-xs font-bold uppercase tracking-wider">{{ addr.title }}</p>
          <button type="button" class="text-[10px] text-neutral-400 hover:text-black underline" @click="removeAddress(addr.id)">
            Sil
          </button>
        </div>
        <p class="text-xs text-neutral-700">{{ addr.fullName }}</p>
        <p class="text-xs text-neutral-500">{{ addr.detail }}, {{ addr.district }} / {{ addr.city }}</p>
      </div>
    </div>
  </div>
</template>