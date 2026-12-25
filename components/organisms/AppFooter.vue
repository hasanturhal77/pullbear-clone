<template>
  <footer class="bg-neutral-100 border-t border-neutral-200 mt-16 py-12 text-xs text-neutral-600">
    <div class="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
      <div>
        <h3 class="font-bold text-black uppercase tracking-wider mb-3">Yardım</h3>
        <ul class="space-y-2">
          <li><NuxtLink to="/faq" class="hover:text-black">Sıkça Sorulan Sorular</NuxtLink></li>
          <li><NuxtLink to="/returns" class="hover:text-black">İade ve Değişim</NuxtLink></li>
          <li><NuxtLink to="/contact" class="hover:text-black">İletişim</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="font-bold text-black uppercase tracking-wider mb-3">Kurumsal</h3>
        <ul class="space-y-2">
          <li><NuxtLink to="/about" class="hover:text-black">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/privacy" class="hover:text-black">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/terms" class="hover:text-black">Kullanım Koşulları</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="font-bold text-black uppercase tracking-wider mb-3">Kategoriler</h3>
        <ul class="space-y-2">
          <li><NuxtLink to="/category/kadin-giyim" class="hover:text-black">Kadın Giyim</NuxtLink></li>
          <li><NuxtLink to="/category/erkek-giyim" class="hover:text-black">Erkek Giyim</NuxtLink></li>
          <li><NuxtLink to="/category/ayakkabi" class="hover:text-black">Ayakkabı</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="font-bold text-black uppercase tracking-wider mb-3">Pull&amp;Bear Klonu</h3>
        <p class="leading-relaxed">
          Bu proje Web Programlama dersi için eğitim amaçlı geliştirilmiştir. Gerçek satış veya ödeme yapılmaz.
        </p>
      </div>
    </div>
  </footer>
</template>