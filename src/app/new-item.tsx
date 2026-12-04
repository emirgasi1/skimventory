import FormField from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Category } from '@/types';
import { useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';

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

export default function NewItemScreen() {
  const theme = useTheme();
  const [values, setValues] = useState<ItemFormValues>(initialValues);

  const creatorRef = useRef<TextInputInstance>(null);
  const barcodeRef = useRef<TextInputInstance>(null);
  const yearRef = useRef<TextInputInstance>(null);

  function set<K extends keyof ItemFormValues>(key: K, value: ItemFormValues[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function handleSave() {
    console.log(values);
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <FormField
        label="Title"
        value={values.title}
        onChangeText={(text) => set('title', text)}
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
        placeholder="e.g. 9780132350884"
        keyboardType="number-pad"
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
        placeholder="e.g. 2008"
        keyboardType="number-pad"
        autoCapitalize="none"
        returnKeyType="done"
      />

      <Pressable
        onPress={handleSave}
        style={[styles.button, { backgroundColor: theme.primary }]}
      >
        <Text style={[styles.buttonText, { color: theme.onPrimary }]}>Save</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
    gap: Spacing.md,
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