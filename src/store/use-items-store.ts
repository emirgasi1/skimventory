import { sampleItems } from '@/data/sample-items';
import type { InventoryItem } from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ItemsState = {
  items: InventoryItem[];
  hydrated: boolean;
  addItem: (input: Omit<InventoryItem, 'id'>) => InventoryItem;
  updateItem: (id: string, patch: Partial<Omit<InventoryItem, 'id'>>) => InventoryItem | undefined;
  deleteItem: (id: string) => void;
  resetToDefaults: () => Promise<void>;
};

export const useItemsStore = create<ItemsState>()(
  persist(
    (set) => ({
      items: sampleItems,
      hydrated: false,

      addItem: (input) => {
        const created: InventoryItem = {
          ...input,
          id: String(Date.now()),
        };
        set((state) => ({ items: [created, ...state.items] }));
        return created;
      },

      updateItem: (id, patch) => {
        let updated: InventoryItem | undefined;
        set((state) => ({
          items: state.items.map((item) => {
            if (String(item.id) !== id) return item;
            updated = { ...item, ...patch, id: item.id };
            return updated;
          }),
        }));
        return updated;
      },

      deleteItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => String(item.id) !== id),
        }));
      },

      resetToDefaults: async () => {
        await useItemsStore.persist.clearStorage();
        set({ items: [...sampleItems] });
      },
    }),
    {
      name: 'skimventory-items',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ items: state.items }),
      version: 1,
      onRehydrateStorage: () => () => {
        useItemsStore.setState({ hydrated: true });
      },
    }
  )
);

export function useItem(id: string | undefined) {
  return useItemsStore((s) => (id ? s.items.find((item) => String(item.id) === id) : undefined));
}