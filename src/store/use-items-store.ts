import {
    deleteItem as apiDeleteItem,
    saveItem as apiSaveItem,
    updateItem as apiUpdateItem,
    fetchItems,
} from '@/data/api';
import type { InventoryItem } from '@/types';
import { create } from 'zustand';

export type LoadStatus = 'idle' | 'loading' | 'error' | 'ready';

type ItemsState = {
  items: InventoryItem[];
  status: LoadStatus;
  load: (options?: { fail?: boolean }) => Promise<void>;
  refresh: (options?: { fail?: boolean }) => Promise<void>;
  addItem: (input: Omit<InventoryItem, 'id'>) => Promise<InventoryItem>;
  updateItem: (
    id: string,
    patch: Partial<Omit<InventoryItem, 'id'>>
  ) => Promise<InventoryItem>;
  deleteItem: (id: string) => Promise<void>;
};

export const useItemsStore = create<ItemsState>()((set, get) => ({
  items: [],
  status: 'idle',
  load: async (options) => {
    if (get().status === 'loading') return;
    set({ status: 'loading' });

    try {
      const data = await fetchItems(options);
      set({ items: data, status: 'ready' });
    } catch {
      set({ status: 'error' });
    }
  },
  refresh: async (options) => {
    try {
      const data = await fetchItems(options);
      set({ items: data, status: 'ready' });
    } catch {
    }
  },
  addItem: async (input) => {
    const created = await apiSaveItem(input);
    set((state) => ({
      items: [created, ...state.items],
    }));
    return created;
  },
  updateItem: async (id, patch) => {
    const updated = await apiUpdateItem(id, patch);
    set((state) => ({
      items: state.items.map((item) =>
        String(item.id) === id ? updated : item
      ),
    }));
    return updated;
  },
  deleteItem: async (id) => {
    try {
      await apiDeleteItem(id);
    } catch {
    }
    set((state) => ({
      items: state.items.filter((item) => String(item.id) !== id),
    }));
  },
}));

export function useItem(id: string | undefined): InventoryItem | undefined {
  return useItemsStore((s) =>
    id ? s.items.find((item) => String(item.id) === id) : undefined
  );
}