/**
 * Navigator Tree (Skimventory):
 *
 * Root Stack
 * ├── (tabs) [headerShown: false]
 * │   ├── (inventory) [Stack]
 * │   │   ├── index        → "/"          (My Inventory list)
 * │   │   └── item/[id]    → "/item/[id]" (Item Details)
 * │   └── (stats) [Stack]
 * │       └── index        → "/stats"     (Inventory Statistics)
 * ├── about                → "/about"     (About Skimventory)
 * ├── new-item             → "/new-item"  (Modal: Add Item)
 * └── +not-found           → unmatched    (Not Found)
 */
import { useTheme } from '@/hooks/use-theme';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.background,
          },
          headerTintColor: theme.text,
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: theme.background,
          },
        }}
      >
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="about"
          options={{
            title: 'About',
          }}
        />
      </Stack>
    </>
  );
}