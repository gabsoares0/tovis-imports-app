import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import { ProductCategory } from '@/types/product';
import ProductCard from '@/components/product/ProductCard';

type FilterKey = ProductCategory | 'todos';

export default function CatalogScreen() {
  const [selected, setSelected] = useState<FilterKey>('todos');

  const filtered =
    selected === 'todos' ? PRODUCTS : PRODUCTS.filter(p => p.category === selected);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />

      <View style={styles.header}>
        <Text style={styles.title}>Catálogo</Text>
        <Text style={styles.count}>{filtered.length} produtos</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
        contentContainerStyle={styles.filterContent}
      >
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat.key}
            style={[styles.pill, selected === cat.key && styles.pillSelected]}
            onPress={() => setSelected(cat.key)}
            activeOpacity={0.8}
          >
            <Text style={[styles.pillText, selected === cat.key && styles.pillTextSelected]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={p => p.id}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => <ProductCard product={item} />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    color: '#FAFAFA',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  count: {
    color: '#9B9B9B',
    fontSize: 13,
  },
  filterBar: {
    maxHeight: 50,
    marginBottom: 8,
  },
  filterContent: {
    paddingHorizontal: 10,
    gap: 8,
    alignItems: 'center',
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    backgroundColor: '#1E1E1E',
  },
  pillSelected: {
    borderColor: '#C9A84C',
    backgroundColor: '#C9A84C',
  },
  pillText: {
    color: '#9B9B9B',
    fontSize: 13,
    fontWeight: '600',
  },
  pillTextSelected: {
    color: '#0A0A0A',
  },
  grid: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
});
