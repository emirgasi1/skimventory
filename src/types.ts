export type Category = 'book' | 'tool' | 'pantry' | 'other';

export type InventoryItem = {
  id: string;
  title: string;
  creator?: string;
  category: Category;
  barcode: string;
  year?: number;
  imageUrl: string;
  notes?: string;
};