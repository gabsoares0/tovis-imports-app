import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Product } from '@/types/product';

type Props = { product: Product };

export default function ProductCard({ product }: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => router.push(`/product/${product.id}`)}
    >
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      {product.originalPrice && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>OFERTA</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        {product.originalPrice && (
          <Text style={styles.originalPrice}>
            R$ {product.originalPrice.toFixed(2).replace('.', ',')}
          </Text>
        )}
        <Text style={styles.price}>
          R$ {product.price.toFixed(2).replace('.', ',')}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  image: {
    width: '100%',
    height: 180,
    backgroundColor: '#2A2A2A',
  },
  badge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#C9A84C',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  badgeText: {
    color: '#0A0A0A',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  info: {
    padding: 10,
  },
  name: {
    color: '#FAFAFA',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    lineHeight: 18,
  },
  originalPrice: {
    color: '#9B9B9B',
    fontSize: 12,
    textDecorationLine: 'line-through',
    marginBottom: 2,
  },
  price: {
    color: '#C9A84C',
    fontSize: 15,
    fontWeight: '700',
  },
});
