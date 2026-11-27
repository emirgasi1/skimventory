import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NewItemModal() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  function closeModal() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
          paddingBottom: Spacing.lg + insets.bottom,
        },
      ]}
    >
      <Stack.Screen
        options={{
          title: 'Add Item',
        }}
      />

      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.heading, { color: theme.text }]}>Add Item</Text>
        <Text style={[styles.body, { color: theme.muted }]}>Not yet implemented</Text>
      </View>

      <Pressable
        onPress={closeModal}
        style={[styles.button, { backgroundColor: theme.primary }]}
      >
        <Text style={[styles.buttonText, { color: theme.onPrimary }]}>Done</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: 'space-between',
  },
  card: {
    padding: Spacing.lg,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  heading: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: 22,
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