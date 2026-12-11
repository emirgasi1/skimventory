import { fetchItems } from '@/data/api';
import type { InventoryItem } from '@/types';
import { create } from 'zustand';

export type LoadStatus = 'idle' | 'loading' | 'error' | 'ready';

type ItemsState = {
  items: InventoryItem[];
  status: LoadStatus;
  load: (options?: { fail?: boolean }) => Promise<void>;
};

export const useItemsStore = create<ItemsState>()((set, get) => ({
  items: [],
  status: 'idle',
  load: async (options) => {
    if (get().status === 'loading') return;
    set({ status: 'loading' });
    console.log('[useItemsStore] loading items...');

    try {
      const data = await fetchItems(options);
      set({ items: data, status: 'ready' });
    } catch {
      set({ status: 'error' });
    }
  },
}));