import EmptyState from '@/components/EmptyState';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useSettings } from '@/context/settings-context';
import { useTheme } from '@/hooks/use-theme';
import { useItemsStore } from '@/store/use-items-store';
import { Link } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';

export default function StatsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { unit, toggleUnit, formatDistance } = useSettings();

  
  const { items, status } = useItemsStore(
    useShallow((s) => ({ items: s.items, status: s.status }))
  );

  if (status === 'idle' || status === 'loading') {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (status === 'ready' && items.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <EmptyState
          title="No stats yet"
          message="Add or load inventory items to see category stats."
        />
      </View>
    );
  }

  const totalItems = items.length;
  const bookCount = items.filter((i) => i.category === 'book').length;
  const toolCount = items.filter((i) => i.category === 'tool').length;
  const pantryCount = items.filter((i) => i.category === 'pantry').length;
  const otherCount = items.filter((i) => i.category === 'other').length;

  const restockRadiusKm = 2.5 + totalItems * 0.4;

  const featuredItem =
    totalItems > 0
      ? [...items].sort((a, b) => (b.year ?? 0) - (a.year ?? 0))[0]
      : undefined;

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.switchRow}>
          <View style={styles.switchTextGroup}>
            <Text style={[styles.title, { color: theme.text }]}>Distance Unit</Text>
            <Text style={[styles.label, { color: theme.muted }]}>
              Current: {unit === 'miles' ? 'Miles (mi)' : 'Kilometers (km)'}
            </Text>
          </View>
          <Switch
            value={unit === 'miles'}
            onValueChange={toggleUnit}
            trackColor={{ false: theme.border, true: theme.primary }}
          />
        </View>
        <Text style={[styles.meta, { color: theme.text }]}>
          Restock Radius: {formatDistance(restockRadiusKm)}
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.label, { color: theme.muted }]}>Total Tracked Items</Text>
        <Text style={[styles.heroValue, { color: theme.text }]}>{totalItems}</Text>
      </View>

      <View style={styles.grid}>
        <View style={[styles.miniCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.miniValue, { color: theme.text }]}>{bookCount}</Text>
          <Text style={[styles.label, { color: theme.muted }]}>Books</Text>
        </View>
        <View style={[styles.miniCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.miniValue, { color: theme.text }]}>{toolCount}</Text>
          <Text style={[styles.label, { color: theme.muted }]}>Tools</Text>
        </View>
        <View style={[styles.miniCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.miniValue, { color: theme.text }]}>{pantryCount}</Text>
          <Text style={[styles.label, { color: theme.muted }]}>Pantry</Text>
        </View>
        <View style={[styles.miniCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.miniValue, { color: theme.text }]}>{otherCount}</Text>
          <Text style={[styles.label, { color: theme.muted }]}>Other</Text>
        </View>
      </View>

      {featuredItem && (
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.label, { color: theme.muted }]}>Most Recent Item</Text>
          <Text style={[styles.title, { color: theme.text }]}>{featuredItem.title}</Text>
          <Text style={[styles.meta, { color: theme.muted }]}>
            {featuredItem.creator ?? 'Unknown'} • {featuredItem.year ?? 'N/A'}
          </Text>
          <Link
            href={{
              pathname: '/item/[id]',
              params: { id: featuredItem.id },
            }}
            style={[styles.link, { color: theme.primary }]}
          >
            Open item details
          </Link>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  container: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  card: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  switchTextGroup: {
    flex: 1,
    gap: Spacing.xs,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  miniCard: {
    flexBasis: '48%',
    flexGrow: 1,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  label: {
    fontSize: FontSize.small,
  },
  heroValue: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  miniValue: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  meta: {
    fontSize: FontSize.body,
  },
  link: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    marginTop: Spacing.xs,
  },
});