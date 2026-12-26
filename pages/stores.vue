<script setup lang="ts">
import { ref, computed } from 'vue'

useSeoMeta({ title: 'Mağazalar & Marka | PULL&BEAR' })

interface Store {
  id: number
  name: string
  city: string
  address: string
  hours: string
  phone: string
}

const searchQuery = ref('')
const selectedCity = ref('Tümü')

const stores: Store[] = [
  {
    id: 1,
    name: 'Pull&Bear İstiklal Caddesi',
    city: 'İstanbul',
    address: 'İstiklal Cad. No: 120, Beyoğlu / İstanbul',
    hours: '10:00 - 22:00',
    phone: '0212 000 00 01'
  },
  {
    id: 2,
    name: 'Pull&Bear Kadıköy Nautilus',
    city: 'İstanbul',
    address: 'Fatih Cad. No: 1, Acıbadem, Kadıköy / İstanbul',
    hours: '10:00 - 22:00',
    phone: '0216 000 00 02'
  },
  {
    id: 3,
    name: 'Pull&Bear Ankamall',
    city: 'Ankara',
    address: 'Mevlana Bulvarı No: 2, Akköprü, Yenimahalle / Ankara',
    hours: '10:00 - 22:00',
    phone: '0312 000 00 03'
  },
  {
    id: 4,
    name: 'Pull&Bear Alsancak',
    city: 'İzmir',
    address: 'Kıbrıs Şehitleri Cad. No: 45, Konak / İzmir',
    hours: '10:00 - 22:00',
    phone: '0232 000 00 04'
  },
  {
    id: 5,
    name: 'Pull&Bear Bursa Korupark',
    city: 'Bursa',
    address: 'Adnan Menderes Mah. Turgut Özal Cad. No: 2, Osmangazi / Bursa',
    hours: '10:00 - 22:00',
    phone: '0224 000 00 05'
  },
  {
    id: 6,
    name: 'Pull&Bear Yalova Star AVM',
    city: 'Yalova',
    address: 'Bursa Yolu 2. Km, Merkez / Yalova',
    hours: '10:00 - 22:00',
    phone: '0226 000 00 06'
  }
]

const cities = computed(() => ['Tümü', ...Array.from(new Set(stores.map(s => s.city)))])

const filteredStores = computed(() => {
  return stores.filter((store) => {
    const matchesCity = selectedCity.value === 'Tümü' || store.city === selectedCity.value
    const q = searchQuery.value.trim().toLowerCase()
    const matchesSearch =
      !q ||
      store.name.toLowerCase().includes(q) ||
      store.city.toLowerCase().includes(q) ||
      store.address.toLowerCase().includes(q)
    return matchesCity && matchesSearch
  })
})
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-12 space-y-12">
    <!-- Marka Başlık & Hikaye -->
    <div class="border-b border-neutral-200 pb-8 space-y-4">
      <p class="text-xs font-bold uppercase tracking-widest text-neutral-500">
        Marka &amp; Mağazalar
      </p>
      <h1 class="text-3xl font-black uppercase tracking-tight">
        Pull&amp;Bear Mağazaları
      </h1>
      <p class="text-sm text-neutral-600 max-w-2xl leading-relaxed">
        1991 yılında kurulan Pull&amp;Bear, rahat, şehirli ve güncel sokak modasını genç kitleyle buluşturur.
        Aşağıdan sana en yakın mağazamızı şehir veya adres bilgisine göre bulabilirsin.
      </p>
    </div>

    <!-- Arama ve Şehir Filtresi -->
    <div class="flex flex-col md:flex-row gap-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Mağaza adı, şehir veya adres ara..."
        class="flex-1 border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-black"
      />
      <div class="flex flex-wrap gap-2">
        <button
          v-for="city in cities"
          :key="city"
          type="button"
          class="px-4 py-2 text-xs font-bold uppercase tracking-wider border transition"
          :class="selectedCity === city ? 'border-black bg-black text-white' : 'border-neutral-300 hover:border-black'"
          @click="selectedCity = city"
        >
          {{ city }}
        </button>
      </div>
    </div>

    <!-- Mağaza Listesi -->
    <div v-if="filteredStores.length === 0" class="border border-dashed border-neutral-300 p-12 text-center">
      <p class="text-sm text-neutral-500">Aramanıza uygun mağaza bulunamadı.</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="store in filteredStores"
        :key="store.id"
        class="border border-neutral-200 p-6 flex flex-col justify-between gap-4 hover:border-black transition"
      >
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-sm font-bold uppercase tracking-wide">{{ store.name }}</h2>
            <span class="text-[10px] font-bold uppercase px-2 py-0.5 bg-neutral-100 text-neutral-700">
              {{ store.city }}
            </span>
          </div>
          <p class="text-xs text-neutral-600 leading-relaxed">{{ store.address }}</p>
        </div>

        <div class="pt-4 border-t border-neutral-100 space-y-1 text-xs text-neutral-500">
          <p><strong class="text-black">Çalışma Saatleri:</strong> {{ store.hours }}</p>
          <p><strong class="text-black">Telefon:</strong> {{ store.phone }}</p>
        </div>
      </div>
    </div>
  </div>
</template>