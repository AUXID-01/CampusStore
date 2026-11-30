import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <View style={styles.container}>
        {category ? (
          <View style={styles.card}>
            <Text style={styles.badge}>North Block Campus</Text>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.description}>
              Products for {category.name} are coming next. You will soon be able to browse items stocked for this campus shelf.
            </Text>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.errorTitle}>Category not found</Text>
            <Text style={styles.description}>
              We could not find a campus category matching that link. Use the back button to return to Home and pick a category.
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F6F2',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D8D5CC',
    borderWidth: 1,
    borderRadius: 14,
    padding: 20,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF3C7',
    color: '#92400E',
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1B2A4A',
    marginBottom: 10,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#991B1B',
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
  },
});
