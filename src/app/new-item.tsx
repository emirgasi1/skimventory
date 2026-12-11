import ItemForm, {
  emptyItemFormValues,
  type ItemFormValues,
} from '@/components/ItemForm';
import { useItemsStore } from '@/store/use-items-store';
import type { InventoryItem } from '@/types';
import { parseLocalizedNumber } from '@/utils/validate-item';
import { router } from 'expo-router';

const DEFAULT_IMAGE_URL = 'https://placehold.co/400x400/png?text=Item';

function toNewItem(values: ItemFormValues): Omit<InventoryItem, 'id'> {
  const parsedYear = values.year.trim()
    ? parseLocalizedNumber(values.year)
    : undefined;

  return {
    title: values.title.trim(),
    creator: values.creator.trim() || undefined,
    barcode: values.barcode.trim(),
    category: values.category ?? 'other',
    year: parsedYear !== undefined && !Number.isNaN(parsedYear) ? parsedYear : undefined,
    imageUrl: DEFAULT_IMAGE_URL,
    notes: values.addNotes && values.notes.trim() ? values.notes.trim() : undefined,
  };
}

export default function NewItemScreen() {
  const addItem = useItemsStore((s) => s.addItem);

  async function handleCreate(values: ItemFormValues) {
    await addItem(toNewItem(values));
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <ItemForm
      initialValues={emptyItemFormValues}
      onSubmit={handleCreate}
      submitLabel="Save"
    />
  );
}