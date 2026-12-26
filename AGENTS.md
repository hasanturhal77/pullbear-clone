# Proje Kuralları (Pull&Bear E-Ticaret Klonu)

## Teknoloji Yığını
- Framework: Nuxt 4 (Vue 3, <script setup lang="ts"> zorunlu, Options API YASAK)
- Dil: TypeScript (`strict: true`, açık `any` kullanımı YASAK)
- State Yönetimi: Pinia (`stores/` altında)
- Stil: Tailwind CSS (Mobile-first responsive: mobil, tablet, masaüstü)
- Veri Kaynakları:
  1. Katalog verisi: Yerel Express REST API (`server-api/`, port 3001, `data/*.json`). `json-server` kullanılmaz.
  2. Kullanıcı verisi: Firebase Auth + Cloud Firestore (`plugins/firebase.client.ts`).

## Mimari: Atomic Design Kuralları
Bileşenler `components/` altında katmanlara ayrılır ve bağımlılık yönü YALNIZCA yukarı doğrudur:
- `components/atoms/`: En küçük, tek sorumlu parçalar. Store veya API çağrısı içeremez, molecule import edemez.
- `components/molecules/`: Atomların birleşimi. Yalnızca props/emit ile çalışır, store'a doğrudan erişemez.
- `components/organisms/`: Bağımsız arayüz bölümleri. Composable veya store kullanabilir.
- `layouts/` (Templates): Sayfa iskeletleri (`default`, `auth`, `checkout`, `account`). Veri çekmez, sadece slot ve yerleşim sağlar.
- `pages/`: Rotalar. Veriyi `useAsyncData` / `useFetch` ile çeker ve organism'leri bir araya getirir.

## Render Stratejisi (`nuxt.config.ts` -> `routeRules`)
- SSR: `/`, `/category/**`, `/product/**`, `/search`, `/brand/**`, `/campaigns/**`
- SSG (prerender): `/about`, `/faq`, `/contact`, `/privacy`, `/returns`, `/terms`
- CSR (`ssr: false`): `/cart`, `/checkout/**`, `/account/**`, `/favorites`

## Yapılmaması Gerekenler
- `any` tipi kullanma, tüm tipleri `types/` altında tanımla.
- Options API (`data()`, `methods:`, `mounted()`) kullanma.
- Gizli anahtarları (Firebase config vb.) koda gömme, `.env` ve `runtimeConfig` kullan.
- Tek seferde dev commit atma; her anlamlı özellik için ayrı commit at.
- node_modules, .nuxt ve .output klasörlerini repoya veya teslim paketine dahil etme.