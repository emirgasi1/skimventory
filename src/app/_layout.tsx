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
import { useHeaderOptions } from '@/hooks/use-header-options';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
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
        <Stack.Screen
          name="new-item"
          options={{
            title: 'Add Item',
            presentation: 'modal',
          }}
        />
      </Stack>
    </>
  );
}