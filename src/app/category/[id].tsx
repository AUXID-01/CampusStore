import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFoundContainer}>
          <View style={styles.notFoundBadge}>
            <Text style={styles.notFoundBadgeText}>Unknown Route</Text>
          </View>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundMessage}>
            No campus shelf matches that category link. Use the Back button to return to Home and pick a listed category.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, 'Cart is coming soon');
  };

  const countLabel =
    categoryProducts.length === 1
      ? '1 product'
      : `${categoryProducts.length} products`;

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList
        data={categoryProducts}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.countText}>{countLabel}</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Nothing on this shelf right now</Text>
            <Text style={styles.emptyMessage}>
              {category.name} currently has no products listed. Check back soon or explore another campus category from Home.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F6F2',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
    flexGrow: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerBlock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 14,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1B2A4A',
    flex: 1,
    paddingRight: 8,
  },
  countText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F766E',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#D8D5CC',
    borderWidth: 1,
    borderRadius: 14,
    padding: 20,
    marginTop: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1B2A4A',
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    lineHeight: 21,
    color: '#475569',
  },
  notFoundContainer: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  notFoundBadge: {
    backgroundColor: '#FEE2E2',
    borderColor: '#F87171',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 12,
  },
  notFoundBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#991B1B',
  },
  notFoundTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#991B1B',
    marginBottom: 10,
  },
  notFoundMessage: {
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
  },
});
