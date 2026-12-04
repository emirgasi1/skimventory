import FilterChip from '@/components/FilterChip';
import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { saveItem } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import type { Category, InventoryItem } from '@/types';
import { parseLocalizedNumber, validateItem } from '@/utils/validate-item';
import { router } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';

const CATEGORIES: Category[] = ['book', 'tool', 'pantry', 'other'];
const DEFAULT_IMAGE_URL = 'https://placehold.co/400x400/png?text=Item';

export type ItemFormValues = {
  title: string;
  creator: string;
  barcode: string;
  category: Category | null;
  year: string;
  addNotes: boolean;
  notes: string;
};

const initialValues: ItemFormValues = {
  title: '',
  creator: '',
  barcode: '',
  category: null,
  year: '',
  addNotes: false,
  notes: '',
};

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
  const theme = useTheme();
  const headerHeight = useHeaderHeight();
  const [values, setValues] = useState<ItemFormValues>(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const creatorRef = useRef<TextInputInstance>(null);
  const barcodeRef = useRef<TextInputInstance>(null);
  const yearRef = useRef<TextInputInstance>(null);

  const errors = validateItem(values);

  function set<K extends keyof ItemFormValues>(key: K, value: ItemFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function handleToggleCategory(cat: Category) {
    set('category', values.category === cat ? null : cat);
  }

  function handleToggleNotes(nextValue: boolean) {
    set('addNotes', nextValue);
    if (!nextValue) {
      set('notes', '');
    }
  }

  async function handleSave() {
    if (saving) return;
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSaving(true);
    try {
      await saveItem(toNewItem(values));
      router.back();
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <FormField
          label="Title"
          value={values.title}
          onChangeText={(text) => set('title', text)}
          error={submitted ? errors.title : undefined}
          placeholder="e.g. Clean Code"
          keyboardType="default"
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => creatorRef.current?.focus()}
        />

        <FormField
          ref={creatorRef}
          label="Creator / Author"
          value={values.creator}
          onChangeText={(text) => set('creator', text)}
          error={submitted ? errors.creator : undefined}
          placeholder="e.g. Robert C. Martin"
          keyboardType="default"
          autoCapitalize="words"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => barcodeRef.current?.focus()}
        />

        <FormField
          ref={barcodeRef}
          label="Barcode"
          value={values.barcode}
          onChangeText={(text) => set('barcode', text)}
          error={submitted ? errors.barcode : undefined}
          placeholder="e.g. 9780132350884"
          keyboardType="numeric"
          autoCapitalize="none"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => yearRef.current?.focus()}
        />

        <FormField
          ref={yearRef}
          label="Year"
          value={values.year}
          onChangeText={(text) => set('year', text)}
          error={submitted ? errors.year : undefined}
          placeholder="e.g. 2008"
          keyboardType="number-pad"
          autoCapitalize="none"
          returnKeyType="done"
        />

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: theme.text }]}>Category</Text>
          <View style={styles.chipsRow}>
            {CATEGORIES.map((cat) => (
              <FilterChip
                key={cat}
                label={cat}
                selected={values.category === cat}
                onPress={() => handleToggleCategory(cat)}
              />
            ))}
          </View>
          {submitted && errors.category ? (
            <Text style={[styles.errorText, { color: theme.danger }]}>
              {errors.category}
            </Text>
          ) : null}
        </View>

        <View style={styles.switchRow}>
          <Text style={[styles.sectionLabel, { color: theme.text }]}>Add notes</Text>
          <Switch
            value={values.addNotes}
            onValueChange={handleToggleNotes}
            trackColor={{ false: theme.border, true: theme.primary }}
            thumbColor={theme.card}
          />
        </View>

        {values.addNotes ? (
          <FormField
            label="Notes"
            value={values.notes}
            onChangeText={(text) => set('notes', text)}
            error={submitted ? errors.notes : undefined}
            placeholder="Optional notes or condition details"
            keyboardType="default"
            autoCapitalize="sentences"
            multiline
          />
        ) : null}

        <Pressable
          onPress={handleSave}
          disabled={saving}
          accessibilityState={{ busy: saving }}
          style={[
            styles.button,
            { backgroundColor: theme.primary, opacity: saving ? 0.7 : 1 },
          ]}
        >
          {saving ? (
            <ActivityIndicator color={theme.onPrimary} />
          ) : (
            <Text style={[styles.buttonText, { color: theme.onPrimary }]}>Save</Text>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
    gap: Spacing.md,
  },
  section: {
    gap: Spacing.xs,
  },
  sectionLabel: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  errorText: {
    fontSize: FontSize.small,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
  },
  button: {
    minHeight: 48,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
    marginTop: Spacing.sm,
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});