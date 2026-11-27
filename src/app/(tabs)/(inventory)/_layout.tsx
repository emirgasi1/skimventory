import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';
import { Link, Stack } from 'expo-router';
import { View } from 'react-native';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function InventoryStackLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: 'Skimventory',
          headerRight: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <Link href="/new-item" style={{ color: theme.primary, fontSize: 16 }}>
                Add
              </Link>
              <Link href="/about" style={{ color: theme.primary, fontSize: 16 }}>
                About
              </Link>
            </View>
          ),
        }}
      />
      <Stack.Screen
        name="item/[id]"
        options={{
          title: '',
        }}
      />
    </Stack>
  );
}