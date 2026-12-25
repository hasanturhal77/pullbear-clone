import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// DummyJSON gerçek e-ticaret kategorileri -> Bizim site kategorilerimiz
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

const colorsPool = ['Siyah', 'Beyaz', 'Gri', 'Bej', 'Lacivert', 'Haki', 'Açık Mavi', 'Antrasit'];
const sizesPool = ['XS', 'S', 'M', 'L', 'XL'];

async function runSeed() {
  console.log('DummyJSON API üzerinden gerçek ürün verileri çekiliyor...');

  const collected = [];
  for (const mapping of categoryMap) {
    const res = await fetch(`https://dummyjson.com/products/category/${mapping.remote}`);
    if (!res.ok) {
      console.warn(`Atlandı (${mapping.remote}): HTTP ${res.status}`);
      continue;
    }
    const json = await res.json();
    for (const item of json.products || []) {
      collected.push({ item, localSlug: mapping.local, localLabel: mapping.label });
    }
  }

  if (collected.length === 0) {
    throw new Error('DummyJSON verisi alınamadı. İnternet bağlantını kontrol et.');
  }

  // 120 ürüne tamamlamak için mevcut gerçek ürünleri (birebir kendi foto + ismiyle) döngüyle çoğalt
  const products = [];
  const totalTarget = 120;
  for (let i = 0; i < totalTarget; i++) {
    const entry = collected[i % collected.length];
    const { item, localSlug } = entry;
    const id = i + 1;
    const round = Math.floor(i / collected.length); // 0: ilk tur, 1: 2. tur, 2: 3. tur
    const brand = brands[i % brands.length];
    const color = colorsPool[i % colorsPool.length];
    const colorVariant = colorsPool[(i + 2) % colorsPool.length];

    // Her turda ürünün farklı açı fotoğrafını öne al
    const imgs = (item.images && item.images.length > 0 ? item.images : [item.thumbnail]).filter(Boolean);
    const rotatedImgs = round === 0 ? imgs : [...imgs.slice(round % imgs.length), ...imgs.slice(0, round % imgs.length)];

    // Tekrar eden turlarda ürün adına renk/seri ekleyerek benzersiz yap
    const variantSuffix = round === 0 ? '' : ` - ${color} ${round === 1 ? 'Edition' : 'Series'}`;
    const tryPrice = Math.max(390, Math.round((item.price || 35) * 35) + round * 120);
    const isCampaign = id % 3 === 0;

    products.push({
      id,
      name: `${item.title}${variantSuffix}`,
      slug: `urun-${id}`,
      price: tryPrice,
      originalPrice: isCampaign ? Math.round(tryPrice * 1.3) : undefined,
      description: item.description || `${brand.name} koleksiyonundan günlük kullanıma uygun parça.`,
      categorySlug: localSlug,
      brandSlug: brand.slug, // Kendi 8 markamızla birebir eşleşir
      images: rotatedImgs,
      sizes: localSlug.includes('ayakkabi') ? ['38', '39', '40', '41', '42', '43'] : sizesPool,
      colors: [color, colorVariant],
      inStock: (item.stock ?? 10) > 0,
      rating: Number((item.rating || 4.2).toFixed(1)),
      reviewCount: (item.reviews && item.reviews.length) || (5 + (id % 30)),
      isNew: id % 4 === 0,
      isCampaign
    });
  }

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
    { id: 1, title: 'NEW ARRIVALS', subtitle: 'Kış Koleksiyonu 2026', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=85', link: '/category/kadin-giyim', buttonText: 'Kadın Keşfet' },
    { id: 2, title: 'STWD EDITION', subtitle: 'Sokak Stili Yeniden Yorumlandı', image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1800&q=85', link: '/category/erkek-giyim', buttonText: 'Erkek Keşfet' },
    { id: 3, title: 'WINTER SALE', subtitle: '%40’a Varan İndirimler', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1800&q=85', link: '/campaigns', buttonText: 'Kampanyalar' }
  ];

  fs.writeFileSync(path.join(dataDir, 'categories.json'), JSON.stringify(categories, null, 2));
  fs.writeFileSync(path.join(dataDir, 'brands.json'), JSON.stringify(brands, null, 2));
  fs.writeFileSync(path.join(dataDir, 'campaigns.json'), JSON.stringify(campaigns, null, 2));
  fs.writeFileSync(path.join(dataDir, 'banners.json'), JSON.stringify(banners, null, 2));
  fs.writeFileSync(path.join(dataDir, 'products.json'), JSON.stringify(products, null, 2));

  console.log(`Seed tamamlandı: ${collected.length} benzersiz gerçek ürün çekildi, 120 ürünlü katalog oluşturuldu.`);
}

runSeed().catch(err => {
  console.error('Seed hatası:', err.message);
  process.exit(1);
});