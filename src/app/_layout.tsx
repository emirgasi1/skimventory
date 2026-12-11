import { SettingsProvider } from '@/context/settings-context';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useItemsStore } from '@/store/use-items-store';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const load = useItemsStore((s) => s.load);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <SettingsProvider>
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
    </SettingsProvider>
  );
}