import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="category/[id]"
        options={{
          title: 'Category',
          headerStyle: { backgroundColor: '#FFFFFF' },
          headerTintColor: '#1B2A4A',
          headerTitleStyle: { fontWeight: '700' },
        }}
      />
    </Stack>
  );
}
