import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={category.name}
    >
      <View style={styles.imageContainer}>
        <Text style={styles.fallbackLetter}>{category.name.charAt(0)}</Text>
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
      <View style={styles.labelContainer}>
        <Text style={styles.name} numberOfLines={1}>
          {category.name}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderColor: '#D8D5CC',
    borderWidth: 1,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  cardPressed: {
    opacity: 0.75,
  },
  imageContainer: {
    width: '100%',
    height: 112,
    backgroundColor: '#EAE8E1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackLetter: {
    fontSize: 34,
    fontWeight: '800',
    color: '#64748B',
  },
  image: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  labelContainer: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B2A4A',
  },
});
