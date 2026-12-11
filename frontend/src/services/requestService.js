import api, { USE_MOCK } from './api';
import { mockDb, notify, uid, wait } from './mockDb';

export async function create(data, buyer) {
  if (!USE_MOCK) return (await api.post('/requests', data)).data;
  const db = mockDb.read();
  const request = {
    id: uid(), buyerId: buyer.id, buyerName: buyer.name, ...data,
    status: 'open', quotes: [], acceptedQuoteId: null, createdAt: new Date().toISOString(),
  };
  db.requests.unshift(request);
  db.users.filter((u) => u.role === 'seller').forEach((s) =>
    notify(db, s.id, `New request: ${request.title} (qty ${request.quantity})`)
  );
  mockDb.write(db);
  return wait(request);
}

export async function getMine(buyerId) {
  if (!USE_MOCK) return (await api.get('/requests/mine')).data;
  return wait(mockDb.read().requests.filter((r) => r.buyerId === buyerId));
}

export async function getIncoming() {
  if (!USE_MOCK) return (await api.get('/requests/incoming')).data;
  return wait(mockDb.read().requests);
}

export async function getById(id) {
  if (!USE_MOCK) return (await api.get(`/requests/${id}`)).data;
  return wait(mockDb.read().requests.find((r) => r.id === id) || null);
}

export async function sendQuote(requestId, quote, seller) {
  if (!USE_MOCK) return (await api.post(`/requests/${requestId}/quotes`, quote)).data;
  const db = mockDb.read();
  const req = db.requests.find((r) => r.id === requestId);
  if (!req) throw new Error('Request not found.');
  req.quotes.push({ id: uid(), sellerId: seller.id, sellerName: seller.name, ...quote });
  notify(db, req.buyerId, `${seller.name} sent a quote for "${req.title}"`);
  mockDb.write(db);
  return wait(req);
}

export async function acceptQuote(requestId, quoteId) {
  if (!USE_MOCK) return (await api.post(`/requests/${requestId}/accept`, { quoteId })).data;
  const db = mockDb.read();
  const req = db.requests.find((r) => r.id === requestId);
  const quote = req?.quotes.find((q) => q.id === quoteId);
  if (!req || !quote) throw new Error('Quote not found.');
  req.status = 'accepted';
  req.acceptedQuoteId = quoteId;
  notify(db, quote.sellerId, `${req.buyerName} accepted your quote for "${req.title}"`);
  mockDb.write(db);
  return wait(req);
}
