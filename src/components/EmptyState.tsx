import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Link, type Href } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

type EmptyStateProps = {
  title: string;
  message: string;
  href?: Href;
  linkLabel?: string;
};

export default function EmptyState({
  title,
  message,
  href,
  linkLabel = 'Add Item',
}: EmptyStateProps) {
  const theme = useTheme();

  return (
    <View style={styles.box}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.message, { color: theme.muted }]}>{message}</Text>
      {href ? (
        <Link href={href} style={[styles.link, { color: theme.primary }]}>
          {linkLabel}
        </Link>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    padding: Spacing.lg,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  message: {
    fontSize: FontSize.body,
    textAlign: 'center',
  },
  link: {
    marginTop: Spacing.sm,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    fontSize: FontSize.body,
    fontWeight: 'bold',
  },
});