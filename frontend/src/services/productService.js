import api, { USE_MOCK } from './api';
import { mockDb, uid, wait } from './mockDb';

export async function getAll() {
  if (!USE_MOCK) return (await api.get('/products')).data;
  return wait(mockDb.read().products);
}

export async function getById(id) {
  if (!USE_MOCK) return (await api.get(`/products/${id}`)).data;
  return wait(mockDb.read().products.find((p) => p.id === id) || null);
}

export async function getBySeller(sellerId) {
  if (!USE_MOCK) return (await api.get(`/products/seller/${sellerId}`)).data;
  return wait(mockDb.read().products.filter((p) => p.sellerId === sellerId));
}

export async function add(product, seller) {
  if (!USE_MOCK) return (await api.post('/products', product)).data;
  const db = mockDb.read();
  const created = { id: uid(), sellerId: seller.id, sellerName: seller.name, ...product };
  db.products.unshift(created);
  mockDb.write(db);
  return wait(created);
}

export async function updateStock(id, stock) {
  if (!USE_MOCK) return (await api.patch(`/products/${id}`, { stock })).data;
  const db = mockDb.read();
  const p = db.products.find((x) => x.id === id);
  if (p) p.stock = stock;
  mockDb.write(db);
  return wait(p);
}

export async function remove(id) {
  if (!USE_MOCK) return (await api.delete(`/products/${id}`)).data;
  const db = mockDb.read();
  db.products = db.products.filter((p) => p.id !== id);
  mockDb.write(db);
  return wait(true);
}
