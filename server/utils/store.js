import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function getFile(name) {
  return path.join(DATA_DIR, `${name}.json`);
}

export function readCollection(name) {
  const file = getFile(name);
  if (!fs.existsSync(file)) return [];
  try {
    return JSON.parse(fs.readFileSync(file, 'utf-8'));
  } catch {
    return [];
  }
}

export function writeCollection(name, items) {
  fs.writeFileSync(getFile(name), JSON.stringify(items, null, 2), 'utf-8');
}

export function insertItem(name, payload) {
  const items = readCollection(name);
  const now = new Date().toISOString();
  const doc = {
    _id: crypto.randomUUID(),
    ...payload,
    status: payload.status || 'new',
    createdAt: now,
    updatedAt: now
  };
  items.unshift(doc);
  writeCollection(name, items);
  return doc;
}

export function updateItem(name, id, patch) {
  const items = readCollection(name);
  const idx = items.findIndex((item) => item._id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...patch, updatedAt: new Date().toISOString() };
  writeCollection(name, items);
  return items[idx];
}

export function deleteItem(name, id) {
  const items = readCollection(name);
  const next = items.filter((item) => item._id !== id);
  if (next.length === items.length) return false;
  writeCollection(name, next);
  return true;
}
