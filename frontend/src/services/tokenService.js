import { readStorage, removeStorage, writeStorage } from '@/utils/storage';

const STORAGE_KEY = 'accessToken';

let currentToken = readStorage(STORAGE_KEY);
const listeners = new Set();

function update(token) {
  if (token === currentToken) return;
  currentToken = token;
  listeners.forEach((listener) => listener());
}

window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY || event.key === null) update(readStorage(STORAGE_KEY));
});

export const tokenService = {
  get: () => currentToken,
  set: (token) => {
    writeStorage(STORAGE_KEY, token);
    update(token);
  },
  clear: () => {
    removeStorage(STORAGE_KEY);
    update(null);
  },
  subscribe: (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};
