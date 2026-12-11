import api, { USE_MOCK } from './api';
import { mockDb, wait } from './mockDb';
import { identifyComponent } from './aiService';

export async function searchProducts(query = '', category = '') {
  if (!USE_MOCK) return (await api.get('/search', { params: { q: query, category } })).data;
  const q = query.trim().toLowerCase();
  const terms = q.split(/\s+/).filter(Boolean);
  const results = mockDb.read().products.filter((p) => {
    const hay = `${p.name} ${p.description} ${p.category} ${p.specs || ''} ${p.sellerName}`.toLowerCase();
    const matchText = terms.length === 0 || terms.every((t) => hay.includes(t)) || hay.includes(q);
    const matchCat = !category || p.category === category;
    return matchText && matchCat;
  });
  return wait(results);
}

export function matchProductsToPredictions(predictions = []) {
  const all = mockDb.read().products;
  if (!predictions.length) return [];

  const scored = all
    .map((product) => {
      const hay = `${product.name} ${product.description} ${product.category} ${product.specs || ''}`.toLowerCase();
      let bestScore = 0;
      for (let i = 0; i < predictions.length; i++) {
        const pred = predictions[i];
        const tokens = `${pred.name} ${pred.id.replace(/_/g, ' ')}`
          .toLowerCase()
          .split(/[^a-z0-9]+/)
          .filter((w) => w.length > 2 && !['sensor', 'module', 'board', 'with', 'and'].includes(w));
        const hits = tokens.filter((t) => hay.includes(t)).length;
        if (hits > 0) {
          const weight = (predictions.length - i) * hits;
          if (weight > bestScore) bestScore = weight;
        }
      }
      return { product, bestScore };
    })
    .filter((item) => item.bestScore > 0)
    .sort((a, b) => b.bestScore - a.bestScore)
    .map((item) => item.product);

  return scored;
}

// Identifies the component using the CLIP AI detector (with automatic local fallback) and finds matching seller listings.
export async function searchByImage(file, options = {}) {
  const aiResult = await identifyComponent(file, options);
  let products = [];

  if (USE_MOCK) {
    products = aiResult.is_electronic ? matchProductsToPredictions(aiResult.predictions) : [];
  } else {
    try {
      const form = new FormData();
      form.append('image', file);
      products = (await api.post('/search/image', form)).data;
    } catch {
      products = [];
    }
  }

  return {
    aiResult,
    products,
  };
}
