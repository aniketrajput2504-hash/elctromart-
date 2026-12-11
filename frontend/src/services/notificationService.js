import api, { USE_MOCK } from './api';
import { mockDb, wait } from './mockDb';

export async function getMine(userId) {
  if (!USE_MOCK) return (await api.get('/notifications')).data;
  return wait(mockDb.read().notifications.filter((n) => n.userId === userId));
}

export async function markAllRead(userId) {
  if (!USE_MOCK) return (await api.post('/notifications/read')).data;
  const db = mockDb.read();
  db.notifications.forEach((n) => { if (n.userId === userId) n.read = true; });
  mockDb.write(db);
  return wait(true);
}
