import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const readData = (filename) => {
  const filePath = path.join(__dirname, 'data', filename);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
};

// Sağlık kontrolü
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Express API çalışıyor' });
});

// Ürün listesi (Filtreleme, sıralama, sayfalama destekli)
app.get('/api/products', (req, res) => {
  try {
    let products = readData('products.json');
    const { category, brand, sort, search, page = 1, limit = 12 } = req.query;

    if (category) products = products.filter(p => p.categorySlug === category);
    if (brand) products = products.filter(p => p.brandSlug === brand);
    if (search) {
      const q = String(search).toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(q));
    }

    if (sort === 'price_asc') products.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') products.sort((a, b) => b.price - a.price);

    const start = (Number(page) - 1) * Number(limit);
    const paginated = products.slice(start, start + Number(limit));

    res.json({
      data: paginated,
      total: products.length,
      page: Number(page),
      totalPages: Math.ceil(products.length / Number(limit))
    });
  } catch (err) {
    res.status(500).json({ error: 'Veri okunamadı' });
  }
});

// Tekil ürün detayı
app.get('/api/products/:id', (req, res) => {
  try {
    const products = readData('products.json');
    const product = products.find(p => String(p.id) === req.params.id);
    if (!product) return res.status(404).json({ error: 'Ürün bulunamadı' });
    res.json({ data: product });
  } catch (err) {
    res.status(500).json({ error: 'Veri okunamadı' });
  }
});

// Kategoriler
app.get('/api/categories', (req, res) => {
  try {
    res.json({ data: readData('categories.json') });
  } catch (err) {
    res.status(500).json({ error: 'Veri okunamadı' });
  }
});

// Markalar
app.get('/api/brands', (req, res) => {
  res.json({ data: readData('brands.json') });
});

app.get('/api/brands/:slug', (req, res) => {
  const brands = readData('brands.json');
  const brand = brands.find(b => b.slug === req.params.slug);
  if (!brand) return res.status(404).json({ error: 'Marka bulunamadı' });
  res.json({ data: brand });
});

// Kampanyalar
app.get('/api/campaigns', (req, res) => {
  res.json({ data: readData('campaigns.json') });
});

app.get('/api/campaigns/:slug', (req, res) => {
  const campaigns = readData('campaigns.json');
  const campaign = campaigns.find(c => c.slug === req.params.slug);
  if (!campaign) return res.status(404).json({ error: 'Kampanya bulunamadı' });
  res.json({ data: campaign });
});

// Bannerlar
app.get('/api/banners', (req, res) => {
  res.json({ data: readData('banners.json') });
});

// Öne Çıkanlar / İndirimliler
app.get('/api/products/featured/list', (req, res) => {
  const products = readData('products.json').filter(p => p.isNew).slice(0, 8);
  res.json({ data: products });
});

app.get('/api/products/campaigns/list', (req, res) => {
  const products = readData('products.json').filter(p => p.isCampaign);
  res.json({ data: products, total: products.length });
});

// Arama önerileri
app.get('/api/search/suggestions', (req, res) => {
  const q = String(req.query.q || '').toLowerCase();
  if (!q) return res.json({ data: [] });
  const products = readData('products.json')
    .filter(p => p.name.toLowerCase().includes(q))
    .slice(0, 6)
    .map(p => ({ id: p.id, name: p.name, price: p.price }));
  res.json({ data: products });
});

app.listen(PORT, () => {
  console.log(`Express API http://localhost:${PORT} üzerinde çalışıyor`);
});