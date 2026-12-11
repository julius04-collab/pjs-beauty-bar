// Shared helpers for the PJs' Beauty Bar API (files starting with _ are not routes on Vercel).
// Products and Customer Care text are each stored as one JSON file in Vercel Blob. Every save writes a NEW file with a
// unique URL, so visitors never see a stale cached copy; older copies are cleaned up.
import { put, list, del } from '@vercel/blob';

export const CATEGORIES = ['adornment', 'beads', 'fragrance', 'lounge', 'intimates'];
const PRODUCTS = 'data/products-';
const CONTENT = 'data/content-';
const KEEP = 5;

export const hasStorage = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

// Optional passcode: if ADMIN_KEY is set in Vercel, saves need the x-admin-key header.
export const isAuthed = (req) => {
  const key = process.env.ADMIN_KEY;
  return !key || req.headers['x-admin-key'] === key;
};

async function sortedSnapshots(prefix) {
  const { blobs } = await list({ prefix, limit: 1000 });
  return blobs.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
}

async function readJSON(prefix) {
  const snaps = await sortedSnapshots(prefix);
  if (!snaps.length) return null;
  const r = await fetch(snaps[0].url, { cache: 'no-store' });
  if (!r.ok) throw new Error('Could not read saved data');
  return r.json();
}

async function writeJSON(prefix, data) {
  await put(`${prefix}${Date.now()}.json`, JSON.stringify(data), {
    access: 'public',
    contentType: 'application/json',
    addRandomSuffix: true,
    cacheControlMaxAge: 60,
  });
  const old = (await sortedSnapshots(prefix)).slice(KEEP).map((b) => b.url);
  if (old.length) await del(old);
  return data;
}

export const readProducts = () => readJSON(PRODUCTS);
export const writeProducts = (products) => writeJSON(PRODUCTS, products);
export const readContent = () => readJSON(CONTENT);
export const writeContent = (content) => writeJSON(CONTENT, content);

export const isBlobUrl = (u) => typeof u === 'string' && /\.blob\.vercel-storage\.com\//.test(u);

export async function deleteImage(url) {
  if (isBlobUrl(url)) {
    try { await del(url); } catch { /* already gone */ }
  }
}

// Clean and validate one product coming from the admin.
export function cleanProduct(p) {
  const name = String(p?.name ?? '').trim().slice(0, 120);
  const category = String(p?.category ?? '');
  const image = String(p?.image ?? '').trim();
  const price = String(p?.price ?? '').replace(/[^\d]/g, '').slice(0, 10);
  if (!name) throw new Error('Product name is required');
  if (!CATEGORIES.includes(category)) throw new Error('Choose a category');
  if (!image) throw new Error('Add a photo');
  if (!/^(https?:\/\/|img\/)/.test(image)) throw new Error('Invalid image');
  return {
    id: String(p.id || ''),
    name,
    category,
    price,
    image,
    inStock: p.inStock !== false,
    order: Number.isFinite(+p.order) ? +p.order : 0,
  };
}

export function send(res, status, body, cache = 'no-store') {
  res.setHeader('Cache-Control', cache);
  res.status(status).json(body);
}

// Clean the Customer Care content coming from the admin.
const clip = (v, n) => String(v ?? '').slice(0, n);
export const CARE_IDS = ['how-to-order', 'payment', 'delivery', 'returns', 'size-guide', 'product-care', 'faq', 'contact'];
export function cleanContent(c) {
  const sections = (Array.isArray(c?.sections) ? c.sections : [])
    .filter((x) => CARE_IDS.includes(x?.id))
    .map((x) => ({ id: x.id, title: clip(x.title, 80).trim() || x.id, summary: clip(x.summary, 200), body: clip(x.body, 12000) }));
  if (!sections.length) throw new Error('Nothing to save');
  const faq = (Array.isArray(c?.faq) ? c.faq : [])
    .map((f) => ({ q: clip(f?.q, 300).trim(), a: clip(f?.a, 3000).trim() }))
    .filter((f) => f.q && f.a)
    .slice(0, 60);
  const k = c?.contact || {};
  const contact = {
    whatsapp: clip(k.whatsapp, 20).replace(/[^\d+]/g, ''),
    instagram: clip(k.instagram, 60).replace(/^@/, '').trim(),
    email: clip(k.email, 120).trim(),
    hours: clip(k.hours, 300),
    location: clip(k.location, 300),
  };
  return { sections, faq, contact, updatedAt: Date.now() };
}
