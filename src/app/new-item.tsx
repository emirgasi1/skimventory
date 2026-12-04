import ItemForm, {
  emptyItemFormValues,
  type ItemFormValues,
} from '@/components/ItemForm';
import { saveItem } from '@/data/api';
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
  async function handleCreate(values: ItemFormValues) {
    await saveItem(toNewItem(values));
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