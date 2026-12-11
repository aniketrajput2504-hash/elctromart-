import api, { USE_MOCK } from './api';
import { mockDb, uid, wait } from './mockDb';

const SESSION = 'electromart_session';

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION));
  } catch {
    return null;
  }
}

function saveSession(user, token) {
  localStorage.setItem(SESSION, JSON.stringify(user));
  if (token) localStorage.setItem('electromart_token', token);
}

export async function login(email, password) {
  if (!USE_MOCK) {
    const { data } = await api.post('/auth/login', { email, password });
    saveSession(data.user, data.token);
    return data.user;
  }
  const db = mockDb.read();
  const found = db.users.find((u) => u.email === email && u.password === password);
  if (!found) throw new Error('Wrong email or password.');
  const { password: _pw, ...user } = found;
  saveSession(user);
  return wait(user);
}

export async function register({ name, email, password, role }) {
  if (!USE_MOCK) {
    const { data } = await api.post('/auth/register', { name, email, password, role });
    saveSession(data.user, data.token);
    return data.user;
  }
  const db = mockDb.read();
  if (db.users.some((u) => u.email === email)) throw new Error('This email is already registered.');
  const created = { id: uid(), name, email, password, role };
  db.users.push(created);
  mockDb.write(db);
  const { password: _pw, ...user } = created;
  saveSession(user);
  return wait(user);
}

export function logout() {
  localStorage.removeItem(SESSION);
  localStorage.removeItem('electromart_token');
}
