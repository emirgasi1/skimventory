import type { InventoryItem } from '@/types';
import { items } from './items';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchItems(options: { fail?: boolean } = {}): Promise<InventoryItem[]> {
  await wait(800);
  if (options.fail) throw new Error('Could not load inventory');
  return [...items];
}

export function getItemById(id: string): InventoryItem | undefined {
  return items.find((item) => String(item.id) === id);
}

export async function saveItem(
  input: Omit<InventoryItem, 'id'>
): Promise<InventoryItem> {
  await wait(600);
  const created: InventoryItem = {
    ...input,
    id: String(Date.now()),
  };
  items.unshift(created);
  return created;
}

export async function updateItem(
  id: string,
  patch: Partial<Omit<InventoryItem, 'id'>>
): Promise<InventoryItem> {
  await wait(600);
  const index = items.findIndex((item) => String(item.id) === id);
  if (index === -1) {
    throw new Error('Item not found');
  }
  const updated: InventoryItem = {
    ...items[index],
    ...patch,
    id: items[index].id,
  };
  items[index] = updated;
  return updated;
}

export async function deleteItem(id: string): Promise<void> {
  await wait(500);
  const index = items.findIndex((item) => String(item.id) === id);
  if (index === -1) {
    throw new Error('Item not found');
  }
  items.splice(index, 1);
}