import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Product } from '@/types/product';
import ProductCard from '@/components/product/ProductCard';

type Props = {
  title: string;
  products: Product[];
};

export default function FeaturedSection({ title, products }: Props) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/catalog')}>
          <Text style={styles.seeAll}>Ver todos</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {products.map(product => (
          <View key={product.id} style={styles.cardWrapper}>
            <ProductCard product={product} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 28,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  title: {
    color: '#FAFAFA',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  seeAll: {
    color: '#C9A84C',
    fontSize: 13,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 10,
  },
  cardWrapper: {
    width: 160,
  },
});
