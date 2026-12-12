import type { StateStorage } from "zustand/middleware";

export function createMigratingStorage(legacyKey: string): StateStorage {
  const storage = localStorage;

  return {
    getItem: (key) => {
      const currentValue = storage.getItem(key);
      if (currentValue !== null) {
        storage.removeItem(legacyKey);
        return currentValue;
      }

      const legacyValue = storage.getItem(legacyKey);
      if (legacyValue !== null) {
        storage.setItem(key, legacyValue);
        storage.removeItem(legacyKey);
      }
      return legacyValue;
    },
    setItem: (key, value) => {
      storage.setItem(key, value);
      storage.removeItem(legacyKey);
    },
    removeItem: (key) => {
      storage.removeItem(key);
      storage.removeItem(legacyKey);
    },
  };
}
