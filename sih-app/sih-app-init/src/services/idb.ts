import { openDB } from 'idb';

const DB_NAME = 'telemed-db';
const STORE = 'records';

export const dbPromise = openDB(DB_NAME, 1, {
  upgrade(db) { if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' }); }
});

export async function saveRecord(record: any) {
  const db = await dbPromise; await db.put(STORE, record); return record;
}
export async function getAllRecords() { const db = await dbPromise; return await db.getAll(STORE); }