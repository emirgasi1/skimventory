import ItemForm, { type ItemFormValues } from '@/components/ItemForm';
import { FontSize, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useItem, useItemsStore } from '@/store/use-items-store';
import type { InventoryItem } from '@/types';
import { parseLocalizedNumber } from '@/utils/validate-item';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

function itemToFormValues(item: InventoryItem): ItemFormValues {
  return {
    title: item.title,
    creator: item.creator ?? '',
    barcode: item.barcode,
    category: item.category,
    year: item.year !== undefined ? String(item.year) : '',
    addNotes: Boolean(item.notes),
    notes: item.notes ?? '',
  };
}

function formValuesToPatch(
  values: ItemFormValues
): Partial<Omit<InventoryItem, 'id'>> {
  const parsedYear = values.year.trim()
    ? parseLocalizedNumber(values.year)
    : undefined;

  return {
    title: values.title.trim(),
    creator: values.creator.trim() || undefined,
    barcode: values.barcode.trim(),
    category: values.category ?? 'other',
    year: parsedYear !== undefined && !Number.isNaN(parsedYear) ? parsedYear : undefined,
    notes: values.addNotes && values.notes.trim() ? values.notes.trim() : undefined,
  };
}

export default function EditItemScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const item = useItem(id);
  const updateItem = useItemsStore((s) => s.updateItem);

  if (!item) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[styles.message, { color: theme.text }]}>Item not found.</Text>
      </View>
    );
  }

  async function handleUpdate(values: ItemFormValues) {
    await updateItem(String(item!.id), formValuesToPatch(values));
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <ItemForm
      initialValues={itemToFormValues(item)}
      onSubmit={handleUpdate}
      submitLabel="Save Changes"
    />
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  message: {
    fontSize: FontSize.body,
  },
});