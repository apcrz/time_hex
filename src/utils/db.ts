import { openDB } from 'idb';

const DB_NAME = 'replicador';
const STORE_NAME = 'configs';

export async function getDb() {
   return openDB(DB_NAME, 1, {
      upgrade(db) {
         if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
         }
      },
   });
}

export async function getConfigs() {
   const db = await getDb();
   return db.getAll(STORE_NAME);
}

export async function addConfig(config: any) {
   const db = await getDb();
   return db.add(STORE_NAME, config);
}

export async function updateConfig(config: any) {
   const db = await getDb();
   return db.put(STORE_NAME, config);
}

export async function deleteConfig(id: number) {
   const db = await getDb();
   return db.delete(STORE_NAME, id);
}
