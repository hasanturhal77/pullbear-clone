<script setup lang="ts">
import { useCartStore } from '../../stores/cart'
import { useUiStore } from '../../stores/ui'

const cartStore = useCartStore()
const uiStore = useUiStore()
const router = useRouter()
const route = useRoute()

const isMegaMenuOpen = ref(false)
const activeTab = ref<'KADIN' | 'ERKEK' | 'STWD'>('ERKEK')
const searchQuery = ref('')

const isTransparent = computed(() => route.path === '/' && !isMegaMenuOpen.value)

const goSearch = () => {
  if (!searchQuery.value.trim()) {
    router.push('/search')
    return
  }
  isMegaMenuOpen.value = false
  router.push(`/search?q=${encodeURIComponent(searchQuery.value.trim())}`)
}

const closeMenu = () => {
  isMegaMenuOpen.value = false
}

const menuData = {
  KADIN: {
    featured: [
      { label: 'Yeni Ürünler', to: '/category/kadin-yeni' },
      { label: 'Party', to: '/campaigns' },
      { label: 'Öne Çıkan Üstler', to: '/category/kadin-ust' }
    ],
    collection: [
      { label: 'Promotions', to: '/category/indirim', blue: true },
      { label: 'Elbiseler', to: '/category/kadin-elbise' },
      { label: 'T-shirt | Üst', to: '/category/kadin-ust' },
      { label: 'Kampanyalar', to: '/campaigns' }
    ],
    extra: [
      { label: 'Ayakkabı', to: '/category/kadin-ayakkabi' },
      { label: 'Çanta', to: '/category/kadin-canta' },
      { label: 'Saat', to: '/category/kadin-saat' },
      { label: 'Takı & Aksesuar', to: '/category/taki' },
      { label: 'Güneş Gözlüğü', to: '/category/gozluk' }
    ]
  },
  ERKEK: {
    featured: [
      { label: 'Yeni Ürünler', to: '/category/erkek-yeni' },
      { label: 'Party', to: '/campaigns' },
      { label: 'Sizin için seçildi', to: '/category/erkek-giyim' }
    ],
    collection: [
      { label: 'Promotions', to: '/category/indirim', blue: true },
      { label: 'Gömlekler', to: '/category/erkek-gomlek' },
      { label: 'Kampanyalar', to: '/campaigns' }
    ],
    extra: [
      { label: 'Ayakkabı', to: '/category/erkek-ayakkabi' },
      { label: 'Saat', to: '/category/erkek-saat' },
      { label: 'Güneş Gözlüğü', to: '/category/gozluk' }
    ]
  },
  STWD: {
    featured: [
      { label: 'Erkek Koleksiyon', to: '/category/erkek-giyim' },
      { label: 'Kadın Üst', to: '/category/kadin-ust' }
    ],
    collection: [
      { label: 'Promotions', to: '/category/indirim', blue: true },
      { label: 'Kampanyalar', to: '/campaigns' }
    ],
    extra: [
      { label: 'Sneaker (Erkek)', to: '/category/erkek-ayakkabi' },
      { label: 'Güneş Gözlüğü', to: '/category/gozluk' }
    ]
  }
}
const currentMenu = computed(() => menuData[activeTab.value])
</script>

<template>
  <header
    class="z-40 w-full transition-colors duration-200"
    :class="isTransparent ? 'fixed top-0 left-0 right-0 bg-transparent text-white' : 'sticky top-0 bg-white text-black border-b border-neutral-100'"
  >
    <!-- Üst Bar -->
    <div class="relative w-full px-5 md:px-10 h-16 flex items-center justify-between">
      <!-- Sol: Menü / Kapat Butonu -->
      <button
        type="button"
        class="p-1 -ml-1 hover:opacity-60 transition z-10"
        aria-label="Menü"
        @click="isMegaMenuOpen = !isMegaMenuOpen"
      >
        <svg v-if="!isMegaMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 24 24">
          <path stroke-linecap="round" d="M3 7h18M3 12h18M3 17h18" />
        </svg>
        <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 24 24">
          <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <!-- Orta: Ekranın tam ortasına sabitlenmiş Logo -->
      <NuxtLink
        to="/"
        class="absolute left-1/2 -translate-x-1/2 text-lg md:text-xl font-black tracking-[0.14em] uppercase whitespace-nowrap"
        @click="closeMenu"
      >
        PULL&amp;BEAR
      </NuxtLink>

      <!-- Sağ: Temiz Ara Çubuğu + İkonlar -->
      <div class="flex items-center gap-5 z-10">
        <form class="hidden sm:block" @submit.prevent="goSearch">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Ara"
            class="w-36 md:w-44 bg-transparent text-xs py-1 border-b focus:outline-none transition-colors"
            :class="isTransparent
              ? 'border-white/70 focus:border-white text-white placeholder:text-white/80'
              : 'border-neutral-300 focus:border-black text-black placeholder:text-neutral-500'"
          />
        </form>

        <NuxtLink to="/account" aria-label="Hesabım" class="hover:opacity-60 transition" @click="closeMenu">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4" />
            <path stroke-linecap="round" d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
          </svg>
        </NuxtLink>

        <button
          type="button"
          class="relative hover:opacity-60 transition"
          aria-label="Sepet"
          @click="uiStore.toggleMiniCart(true)"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 8h14l1 12H4L5 8z" />
            <path stroke-linecap="round" d="M9 8V6a3 3 0 016 0v2" />
          </svg>
          <span
            v-if="cartStore.totalItems > 0"
            class="absolute -top-1.5 -right-2 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
            :class="isTransparent ? 'bg-white text-black' : 'bg-black text-white'"
          >
            {{ cartStore.totalItems }}
          </span>
        </button>
      </div>
    </div>

    <!-- Tam Ekran Mega Menü -->
    <div
      v-if="isMegaMenuOpen"
      class="fixed inset-x-0 top-16 bottom-0 z-50 bg-white text-black overflow-y-auto border-t border-neutral-100"
    >
      <div class="w-full px-6 md:px-12 py-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        <!-- 1. Sütun: KADIN / ERKEK / STWD + Mağazalar -->
        <div class="md:col-span-2 space-y-3 text-sm tracking-wide">
          <button
            v-for="tab in (['KADIN', 'ERKEK', 'STWD'] as const)"
            :key="tab"
            type="button"
            class="block text-left uppercase transition"
            :class="activeTab === tab ? 'font-bold text-black' : 'text-neutral-600 hover:text-black'"
            @click="activeTab = tab"
          >
            {{ tab }}
          </button>

          <div class="pt-4 mt-4 border-t border-neutral-200">
            <NuxtLink
              to="/stores"
              class="block text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black hover:underline transition"
              @click="closeMenu"
            >
              Mağazalar
            </NuxtLink>
          </div>
        </div>

        <!-- 2. Sütun: ÖNE ÇIKANLAR -->
        <div class="md:col-span-2 space-y-5">
          <p class="text-[11px] font-bold uppercase tracking-wider text-black">Öne Çıkanlar</p>
          <ul class="space-y-2.5 text-[13px]">
            <li v-for="item in currentMenu.featured" :key="item.label">
              <NuxtLink :to="item.to" class="text-neutral-700 hover:text-black hover:underline" @click="closeMenu">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- 3. Sütun: KOLEKSİYON -->
        <div class="md:col-span-2 space-y-5">
          <p class="text-[11px] font-bold uppercase tracking-wider text-black">Koleksiyon</p>
          <ul class="space-y-2.5 text-[13px]">
            <li v-for="item in currentMenu.collection" :key="item.label">
              <NuxtLink
                :to="item.to"
                class="hover:underline"
                :class="item.blue ? 'text-sky-600 font-medium' : 'text-neutral-700 hover:text-black'"
                @click="closeMenu"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- 4. Sütun: AYAKKABI | ÇANTA -->
        <div class="md:col-span-2 space-y-5">
          <p class="text-[11px] font-bold uppercase tracking-wider text-black">Ayakkabı | Çanta</p>
          <ul class="space-y-2.5 text-[13px]">
            <li v-for="item in currentMenu.extra" :key="item.label">
              <NuxtLink :to="item.to" class="text-neutral-700 hover:text-black hover:underline" @click="closeMenu">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- 5. Sütun: Sağdaki 3 Editoryal Görsel Kartı -->
        <div class="md:col-span-4 grid grid-cols-3 gap-3 items-start">
          <NuxtLink to="/campaigns" class="group space-y-2" @click="closeMenu">
            <div class="aspect-[3/4] bg-neutral-100 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=500&q=80"
                alt="Party"
                class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <p class="text-xs text-neutral-800">Party</p>
          </NuxtLink>

          <NuxtLink to="/category/indirim" class="group space-y-2" @click="closeMenu">
            <div class="aspect-[3/4] bg-neutral-100 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80"
                alt="Promotions"
                class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <p class="text-xs text-neutral-800">Promotions</p>
          </NuxtLink>

          <NuxtLink to="/category/aksesuar" class="group space-y-2" @click="closeMenu">
            <div class="aspect-[3/4] bg-neutral-100 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=500&q=80"
                alt="Hediye kartı"
                class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <p class="text-xs text-neutral-800">Hediye kartı</p>
          </NuxtLink>
        </div>
      </div>
    </div>
  </header>
</template>