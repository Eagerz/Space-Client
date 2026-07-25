import type { FinanceState } from "./types";
import { createSampleBudgets, createSampleTransactions } from "./sample-data";

const DB_NAME = "tally-finance";
const STORE_NAME = "app";
const KEY = "state";
const LS_KEY = "tally-finance-state-v1";

const defaultSettings = {
  theme: "dark" as const,
  currency: "USD",
  seeded: false,
};

export function createSeededState(): FinanceState {
  return {
    transactions: createSampleTransactions(),
    budgets: createSampleBudgets(),
    settings: { ...defaultSettings, seeded: true },
  };
}

export function createEmptyState(): FinanceState {
  return {
    transactions: [],
    budgets: [],
    settings: { ...defaultSettings, seeded: true },
  };
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IDB open failed"));
  });
}

async function idbGet(): Promise<FinanceState | null> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(KEY);
    req.onsuccess = () => {
      db.close();
      resolve((req.result as FinanceState) ?? null);
    };
    req.onerror = () => {
      db.close();
      reject(req.error ?? new Error("IDB get failed"));
    };
  });
}

async function idbSet(state: FinanceState): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(state, KEY);
    req.onsuccess = () => {
      db.close();
      resolve();
    };
    req.onerror = () => {
      db.close();
      reject(req.error ?? new Error("IDB set failed"));
    };
  });
}

function lsGet(): FinanceState | null {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as FinanceState;
  } catch {
    return null;
  }
}

function lsSet(state: FinanceState): void {
  localStorage.setItem(LS_KEY, JSON.stringify(state));
}

export async function loadState(): Promise<FinanceState> {
  try {
    const fromIdb = await idbGet();
    if (fromIdb?.settings?.seeded) return fromIdb;
  } catch {
    // fall through to localStorage
  }

  const fromLs = lsGet();
  if (fromLs?.settings?.seeded) {
    try {
      await idbSet(fromLs);
    } catch {
      // ignore sync failure
    }
    return fromLs;
  }

  const seeded = createSeededState();
  await saveState(seeded);
  return seeded;
}

export async function saveState(state: FinanceState): Promise<void> {
  lsSet(state);
  try {
    await idbSet(state);
  } catch {
    // LocalStorage already persisted — acceptable fallback
  }
}

export async function clearState(): Promise<void> {
  localStorage.removeItem(LS_KEY);
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(KEY);
      req.onsuccess = () => {
        db.close();
        resolve();
      };
      req.onerror = () => {
        db.close();
        reject(req.error ?? new Error("IDB delete failed"));
      };
    });
  } catch {
    // ignore
  }
}
