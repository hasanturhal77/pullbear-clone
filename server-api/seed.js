import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// DummyJSON sadece gerçek moda & aksesuar kategorileri (market/fırın/biber yok!)
const categoryMap = [
  { remote: 'womens-dresses', local: 'kadin-elbise', label: 'Kadın Elbise' },
  { remote: 'tops', local: 'kadin-ust', label: 'Kadın T-shirt & Üst' },
  { remote: 'mens-shirts', local: 'erkek-giyim', label: 'Erkek Gömlek & Üst' },
  { remote: 'womens-shoes', local: 'kadin-ayakkabi', label: 'Kadın Ayakkabı' },
  { remote: 'mens-shoes', local: 'erkek-ayakkabi', label: 'Erkek Ayakkabı' },
  { remote: 'womens-bags', local: 'kadin-canta', label: 'Kadın Çanta' },
  { remote: 'sunglasses', local: 'gozluk', label: 'Güneş Gözlüğü' },
  { remote: 'mens-watches', local: 'erkek-saat', label: 'Erkek Saat' },
  { remote: 'womens-watches', local: 'kadin-saat', label: 'Kadın Saat' },
  { remote: 'womens-jewellery', local: 'taki', label: 'Takı & Aksesuar' }
];

const brands = [
  { id: 1, name: 'STWD', slug: 'stwd', description: 'Sokak modası ve oversize koleksiyonu.' },
  { id: 2, name: 'PB Basics', slug: 'pb-basics', description: 'Günlük temel parçalar.' },
  { id: 3, name: 'Pacific Girls', slug: 'pacific-girls', description: 'Genç ve dinamik kadın koleksiyonu.' },
  { id: 4, name: 'Join Life', slug: 'join-life', description: 'Sürdürülebilir pamuklu ürünler.' },
  { id: 5, name: 'Urban Denim', slug: 'urban-denim', description: 'Baggy, wide leg ve straight jeanler.' },
  { id: 6, name: 'PB Sport', slug: 'pb-sport', description: 'Rahat ve sportif kesimler.' },
  { id: 7, name: 'Night Out', slug: 'night-out', description: 'Akşam ve parti koleksiyonu.' },
  { id: 8, name: 'PB Footwear', slug: 'pb-footwear', description: 'Sneaker, bot ve günlük ayakkabılar.' }
];

// 49 DummyJSON moda ürününü 105+ benzersiz ürüne tamamlamak için %100 giyim/aksesuar kataloğu
const extraFashionProducts = [
  // Kadın Elbise
  { name: 'Saten Midi Kayık Yaka Elbise', categorySlug: 'kadin-elbise', price: 1490, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80' },
  { name: 'Fitilli Triko Uzun Elbise', categorySlug: 'kadin-elbise', price: 1290, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80' },
  { name: 'Büzgülü Mini Poplin Elbise', categorySlug: 'kadin-elbise', price: 990, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80' },
  { name: 'Yırtmaçlı Askılı Siyah Elbise', categorySlug: 'kadin-elbise', price: 1390, image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80' },
  { name: 'Kruvaze Kemerli Blazer Elbise', categorySlug: 'kadin-elbise', price: 1790, image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=80' },
  { name: 'Çiçek Desenli Şifon Maxi Elbise', categorySlug: 'kadin-elbise', price: 1590, image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80' },

  // Kadın T-shirt & Üst
  { name: 'Oversize Grafik Baskılı T-shirt', categorySlug: 'kadin-ust', price: 590, image: 'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?auto=format&fit=crop&w=800&q=80' },
  { name: 'Basic Fitilli Crop Top', categorySlug: 'kadin-ust', price: 390, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80' },
  { name: 'Balıkçı Yaka Yünlü Kazak', categorySlug: 'kadin-ust', price: 1190, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80' },
  { name: 'Kısa Kollu Keten Gömlek', categorySlug: 'kadin-ust', price: 890, image: 'https://images.unsplash.com/photo-1551163943-3f6a29e39426?auto=format&fit=crop&w=800&q=80' },
  { name: 'Fermuarlı Polo Yaka Sweatshirt', categorySlug: 'kadin-ust', price: 1090, image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80' },
  { name: 'Dantel Detaylı Saten Büstiyer', categorySlug: 'kadin-ust', price: 690, image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=800&q=80' },

  // Erkek Gömlek & Üst
  { name: 'STWD Heavyweight Oversize Hoodie', categorySlug: 'erkek-giyim', price: 1290, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80' },
  { name: 'Relaxed Fit Oduncu Gömlek', categorySlug: 'erkek-giyim', price: 990, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80' },
  { name: 'Suni Deri Bomber Ceket', categorySlug: 'erkek-giyim', price: 2190, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80' },
  { name: 'Yıkamalı Boxy Fit T-shirt', categorySlug: 'erkek-giyim', price: 490, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80' },
  { name: 'Örgü Dokulu Crewneck Kazak', categorySlug: 'erkek-giyim', price: 1190, image: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&w=800&q=80' },
  { name: 'Paraşüt Kumaş Windbreaker Mont', categorySlug: 'erkek-giyim', price: 1690, image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80' },
  { name: 'Kolej Tipi Varsity Ceket', categorySlug: 'erkek-giyim', price: 1990, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80' },
  { name: 'Basic Pamuklu Uzun Kollu Üst', categorySlug: 'erkek-giyim', price: 590, image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80' },

  // Kadın Ayakkabı
  { name: 'Kalın Tabanlı Platform Sneaker', categorySlug: 'kadin-ayakkabi', price: 1490, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80' },
  { name: 'Rugan Loafer Günlük Ayakkabı', categorySlug: 'kadin-ayakkabi', price: 1390, image: 'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=800&q=80' },
  { name: 'Süet Bilekte Chelsea Bot', categorySlug: 'kadin-ayakkabi', price: 1890, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80' },
  { name: 'Minimalist Beyaz Tenis Ayakkabısı', categorySlug: 'kadin-ayakkabi', price: 1190, image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80' },
  { name: 'Tokalı Mary Jane Babet', categorySlug: 'kadin-ayakkabi', price: 990, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80' },

  // Erkek Ayakkabı
  { name: 'Retro Koşu Stili Sneaker', categorySlug: 'erkek-ayakkabi', price: 1690, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80' },
  { name: 'High-Top Kanvas Bilekli Sneaker', categorySlug: 'erkek-ayakkabi', price: 1290, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80' },
  { name: 'Klasik Siyah Deri Sneaker', categorySlug: 'erkek-ayakkabi', price: 1590, image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Kalın Dişli Taban Erkek Bot', categorySlug: 'erkek-ayakkabi', price: 2190, image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=800&q=80' },
  { name: 'Süet Günlük Casual Ayakkabı', categorySlug: 'erkek-ayakkabi', price: 1490, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80' },

  // Kadın Çanta
  { name: 'Kapitone Zincir Askılı Omuz Çantası', categorySlug: 'kadin-canta', price: 990, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80' },
  { name: 'Minimalist Tote Alışveriş Çantası', categorySlug: 'kadin-canta', price: 890, image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Yarım Ay Formlu Baget Çanta', categorySlug: 'kadin-canta', price: 790, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80' },
  { name: 'Süet Dokulu Çapraz Çanta', categorySlug: 'kadin-canta', price: 1090, image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Büzgülü Mini Kova Çanta', categorySlug: 'kadin-canta', price: 840, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80' },

  // Güneş Gözlüğü
  { name: 'Dikdörtgen Asetat Güneş Gözlüğü', categorySlug: 'gozluk', price: 590, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80' },
  { name: 'Metal Çerçeve Pilot Gözlük', categorySlug: 'gozluk', price: 690, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80' },
  { name: 'Retro Cat-Eye Siyah Gözlük', categorySlug: 'gozluk', price: 550, image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80' },
  { name: 'Şeffaf Çerçeve Polarize Gözlük', categorySlug: 'gozluk', price: 640, image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=800&q=80' },

  // Erkek Saat
  { name: 'Mat Siyah Çelik Kordon Saat', categorySlug: 'erkek-saat', price: 1890, image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Klasik Deri Kayış Kronograf Saat', categorySlug: 'erkek-saat', price: 2190, image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=800&q=80' },
  { name: 'Gümüş Minimalist Kadran Saat', categorySlug: 'erkek-saat', price: 1690, image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=800&q=80' },
  { name: 'Sportif Silikon Kordon Saat', categorySlug: 'erkek-saat', price: 1290, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80' },

  // Kadın Saat
  { name: 'Rose Gold Hasır Kordon Saat', categorySlug: 'kadin-saat', price: 1590, image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80' },
  { name: 'İnce Çelik Bilezikli Mini Saat', categorySlug: 'kadin-saat', price: 1490, image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=800&q=80' },
  { name: 'Sedef Kadranlı Beyaz Deri Saat', categorySlug: 'kadin-saat', price: 1390, image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=800&q=80' },
  { name: 'Kare Kasa Vintage Altın Saat', categorySlug: 'kadin-saat', price: 1690, image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80' },

  // Takı & Aksesuar
  { name: 'Kalın Zincir Altın Kaplama Kolye', categorySlug: 'taki', price: 450, image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80' },
  { name: 'Minimalist Gümüş Halka Küpe Seti', categorySlug: 'taki', price: 390, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80' },
  { name: 'İnci Detaylı Zarif Bileklik', categorySlug: 'taki', price: 420, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80' },
  { name: 'Çoklu Geometrik Yüzük Seti', categorySlug: 'taki', price: 390, image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Doğal Taşlı Katmanlı Kolye', categorySlug: 'taki', price: 490, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80' },
  { name: 'Vintage Eskitme Erkek Zincir Bileklik', categorySlug: 'taki', price: 440, image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80' },
  { name: 'Saten Kurdele Saç Tokası', categorySlug: 'taki', price: 290, image: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=800&q=80' },
  { name: 'Paslanmaz Çelik Mühür Yüzük', categorySlug: 'taki', price: 420, image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80' }
];

const colorsPool = ['Siyah', 'Beyaz', 'Gri', 'Bej', 'Lacivert', 'Haki', 'Açık Mavi', 'Antrasit'];
const sizesPool = ['XS', 'S', 'M', 'L', 'XL'];

async function runSeed() {
  console.log('DummyJSON API üzerinden sadece moda ve aksesuar ürünleri çekiliyor...');

  const collected = [];
  const seenIds = new Set();

  for (const mapping of categoryMap) {
    const res = await fetch(`https://dummyjson.com/products/category/${mapping.remote}`);
    if (!res.ok) {
      console.warn(`Atlandı (${mapping.remote}): HTTP ${res.status}`);
      continue;
    }
    const json = await res.json();
    for (const item of json.products || []) {
      if (!seenIds.has(item.id)) {
        seenIds.add(item.id);
        collected.push({ item, localSlug: mapping.local });
      }
    }
  }

  // 1) DummyJSON'dan gelen 49 gerçek moda ürünü
  const products = collected.map((entry, i) => {
    const { item, localSlug } = entry;
    const id = i + 1;
    const brand = brands[i % brands.length];
    const tryPrice = Math.max(390, Math.round((item.price || 35) * 35));
    const isCampaign = id % 3 === 0;
    const imgs = (item.images && item.images.length > 0 ? item.images : [item.thumbnail]).filter(Boolean);

    return {
      id,
      name: item.title,
      slug: `urun-${id}`,
      price: tryPrice,
      originalPrice: isCampaign ? Math.round(tryPrice * 1.3) : undefined,
      description: item.description || `${brand.name} koleksiyonundan günlük kullanıma uygun parça.`,
      categorySlug: localSlug,
      brandSlug: brand.slug,
      images: imgs,
      sizes: localSlug.includes('ayakkabi') ? ['38', '39', '40', '41', '42', '43'] : sizesPool,
      colors: [colorsPool[i % colorsPool.length], colorsPool[(i + 2) % colorsPool.length]],
      inStock: (item.stock ?? 10) > 0,
      rating: Number((item.rating || 4.2).toFixed(1)),
      reviewCount: (item.reviews && item.reviews.length) || (5 + (id % 30)),
      isNew: id % 4 === 0,
      isCampaign
    };
  });

  // 2) Üstüne eklenen 55 adet benzersiz Pull&Bear tarzı giyim/aksesuar ürünü (Toplam 104+)
  extraFashionProducts.forEach((extra, idx) => {
    const id = products.length + 1;
    const brand = brands[id % brands.length];
    const isCampaign = id % 3 === 0;

    products.push({
      id,
      name: extra.name,
      slug: `urun-${id}`,
      price: extra.price,
      originalPrice: isCampaign ? Math.round(extra.price * 1.25) : undefined,
      description: `${brand.name} 2026 kış koleksiyonundan modern ve rahat kalıplı ${extra.name.toLowerCase()}.`,
      categorySlug: extra.categorySlug,
      brandSlug: brand.slug,
      images: [extra.image],
      sizes: extra.categorySlug.includes('ayakkabi') ? ['38', '39', '40', '41', '42', '43'] : sizesPool,
      colors: [colorsPool[idx % colorsPool.length], colorsPool[(idx + 3) % colorsPool.length]],
      inStock: true,
      rating: Number((4.1 + (idx % 9) * 0.1).toFixed(1)),
      reviewCount: 8 + (id % 35),
      isNew: id % 4 === 0,
      isCampaign
    });
  });

  const getFirstImage = (slug) => products.find(p => p.categorySlug === slug)?.images[0] || products[0].images[0];

  const categories = [
    { id: 1, name: 'Kadın Elbise', slug: 'kadin-elbise', image: getFirstImage('kadin-elbise') },
    { id: 2, name: 'Kadın T-shirt & Üst', slug: 'kadin-ust', image: getFirstImage('kadin-ust') },
    { id: 3, name: 'Erkek Giyim', slug: 'erkek-giyim', image: getFirstImage('erkek-giyim') },
    { id: 4, name: 'Kadın Ayakkabı', slug: 'kadin-ayakkabi', image: getFirstImage('kadin-ayakkabi') },
    { id: 5, name: 'Erkek Ayakkabı', slug: 'erkek-ayakkabi', image: getFirstImage('erkek-ayakkabi') },
    { id: 6, name: 'Kadın Çanta', slug: 'kadin-canta', image: getFirstImage('kadin-canta') },
    { id: 7, name: 'Güneş Gözlüğü', slug: 'gozluk', image: getFirstImage('gozluk') },
    { id: 8, name: 'Erkek Saat', slug: 'erkek-saat', image: getFirstImage('erkek-saat') },
    { id: 9, name: 'Kadın Saat', slug: 'kadin-saat', image: getFirstImage('kadin-saat') },
    { id: 10, name: 'Takı & Aksesuar', slug: 'taki', image: getFirstImage('taki') }
  ];

  const campaigns = [
    { id: 1, title: 'Kış Sezonu İndirimi', slug: 'kis-indirimi', discountRate: 40, description: 'Seçili ürünlerde %40’a varan indirim.', image: getFirstImage('kadin-elbise'), validUntil: '2027-01-31' },
    { id: 2, title: 'Erkek Koleksiyon Fırsatı', slug: 'erkek-firsat', discountRate: 25, description: 'Tüm gömlek ve üst giyimlerde %25 fırsat.', image: getFirstImage('erkek-giyim'), validUntil: '2027-01-15' },
    { id: 3, title: 'Ayakkabı & Sneaker Günleri', slug: 'ayakkabi-gunleri', discountRate: 20, description: 'İkinci ürüne net %20 indirim.', image: getFirstImage('erkek-ayakkabi'), validUntil: '2027-01-20' },
    { id: 4, title: 'Çanta & Aksesuar Özel', slug: 'aksesuar-ozel', discountRate: 30, description: 'Seçili çanta ve aksesuarlarda %30 indirim.', image: getFirstImage('kadin-canta'), validUntil: '2027-01-05' }
  ];

  const banners = [
    { id: 1, title: 'NEW ARRIVALS', subtitle: 'Kış Koleksiyonu 2026', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=85', link: '/category/kadin-elbise', buttonText: 'Kadın Keşfet' },
    { id: 2, title: 'STWD EDITION', subtitle: 'Sokak Stili Yeniden Yorumlandı', image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1800&q=85', link: '/category/erkek-giyim', buttonText: 'Erkek Keşfet' },
    { id: 3, title: 'WINTER SALE', subtitle: '%40’a Varan İndirimler', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1800&q=85', link: '/campaigns', buttonText: 'Kampanyalar' }
  ];

  fs.writeFileSync(path.join(dataDir, 'categories.json'), JSON.stringify(categories, null, 2));
  fs.writeFileSync(path.join(dataDir, 'brands.json'), JSON.stringify(brands, null, 2));
  fs.writeFileSync(path.join(dataDir, 'campaigns.json'), JSON.stringify(campaigns, null, 2));
  fs.writeFileSync(path.join(dataDir, 'banners.json'), JSON.stringify(banners, null, 2));
  fs.writeFileSync(path.join(dataDir, 'products.json'), JSON.stringify(products, null, 2));

  console.log(`Seed tamamlandı: ${collected.length} DummyJSON + ${extraFashionProducts.length} ek moda ürünü = TOPLAM ${products.length} adet %100 giyim/aksesuar ürünü oluşturuldu.`);
}

runSeed().catch(err => {
  console.error('Seed hatası:', err.message);
  process.exit(1);
});