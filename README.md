# Pull&Bear E-Ticaret Klonu

Bu proje, Nuxt 4, Tailwind CSS ve Express REST API kullanılarak geliştirilmiş bir Pull&Bear e-ticaret klonudur.

## Kurulum

Proje klasörüne (`pullbear-clone`) girip bağımlılıkları yükleyin:

```bash
npm install
```

## Çalıştırma

### Seçenek 1: Tek Komutla Çalıştırma (Önerilen)
Hem Express API (`http://localhost:3001`) hem de Nuxt arayüzünü (`http://localhost:3000`) aynı anda başlatmak için:

```bash
npm run dev:all
```

### Seçenek 2: İki Ayrı Komutla Çalıştırma
İki ayrı terminal açarak çalıştırmak için:

1. **Backend (Express API - Port 3001):**
   ```bash
   npm run api
   ```

2. **Frontend (Nuxt - Port 3000):**
   ```bash
   npm run dev
   ```

## Erişim Adresleri
- **Arayüz (Frontend):** http://localhost:3000
- **API (Backend):** http://localhost:3001/api/products