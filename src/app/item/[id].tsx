import EmptyState from '@/components/EmptyState';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { getItemById } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import type { InventoryItem } from '@/types';
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ItemDetailsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [item, setItem] = useState<InventoryItem | undefined>(() =>
    id ? getItemById(id) : undefined
  );

  useFocusEffect(
    useCallback(() => {
      setItem(id ? getItemById(id) : undefined);
    }, [id])
  );

  function handleBackToList() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  function handleEditItem() {
    if (!item) return;
    router.push({
      pathname: '/edit-item',
      params: { id: String(item.id) },
    });
  }

  if (!item) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <EmptyState
          title="Item not found"
          message="No inventory item matches this ID."
        />
        <Pressable
          onPress={handleBackToList}
          style={[styles.button, { backgroundColor: theme.primary }]}
        >
          <Text style={[styles.buttonText, { color: theme.onPrimary }]}>Back to the list</Text>
        </Pressable>
      </View>
    );
  }

  const notesText =
    typeof item.notes === 'string' && item.notes.trim().length > 0
      ? item.notes
      : 'No notes for this item.';

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <Stack.Screen options={{ title: item.title }} />

      <Image source={{ uri: item.imageUrl }} style={styles.image} />

      <View style={styles.headerBlock}>
        <Text style={[styles.title, { color: theme.text }]}>{item.title}</Text>
        <Text style={[styles.subtitle, { color: theme.muted }]}>
          {item.creator ?? 'Unknown'}
        </Text>
      </View>

      <View style={styles.boxesRow}>
        <View style={[styles.infoBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.boxLabel, { color: theme.muted }]}>Category</Text>
          <Text style={[styles.boxValue, { color: theme.text }]}>{item.category}</Text>
        </View>
        <View style={[styles.infoBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.boxLabel, { color: theme.muted }]}>ID</Text>
          <Text style={[styles.boxValue, { color: theme.text }]}>{item.id}</Text>
        </View>
      </View>

      <View style={[styles.notesCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Notes</Text>
        <Text style={[styles.notesText, { color: theme.muted }]}>{notesText}</Text>
      </View>

      <Pressable
        onPress={handleEditItem}
        style={[styles.secondaryButton, { borderColor: theme.primary }]}
      >
        <Text style={[styles.secondaryButtonText, { color: theme.primary }]}>Edit</Text>
      </Pressable>

      <Pressable
        onPress={handleBackToList}
        style={[styles.button, { backgroundColor: theme.primary }]}
      >
        <Text style={[styles.buttonText, { color: theme.onPrimary }]}>Back to the list</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  container: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: Radius.md,
  },
  headerBlock: {
    gap: Spacing.xs,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: FontSize.body,
  },
  boxesRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  infoBox: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  boxLabel: {
    fontSize: FontSize.small,
  },
  boxValue: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  notesCard: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  notesText: {
    fontSize: FontSize.body,
    lineHeight: 22,
  },
  secondaryButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
  button: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.md,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
});