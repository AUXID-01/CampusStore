import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

export default function CategoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAddPress = (product: Product) => {
    Alert.alert(product.name, 'Cart is coming soon');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          <View style={styles.headerBlock}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.countText}>
              {categoryProducts.length} products available
            </Text>
          </View>

          {categoryProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={handleAddPress}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.container}>
          <View style={styles.card}>
            <Text style={styles.errorTitle}>Category not found</Text>
            <Text style={styles.description}>
              We could not find a campus category matching that link. Use the back button to return to Home and pick a category.
            </Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F6F2',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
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
  },
  countText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F766E',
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
