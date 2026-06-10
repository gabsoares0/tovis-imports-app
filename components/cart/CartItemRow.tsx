import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { CartItem } from '@/types/product';

type Props = {
  item: CartItem;
  onRemove: () => void;
};

export default function CartItemRow({ item, onRemove }: Props) {
  const subtotal = (item.product.price * item.quantity).toFixed(2).replace('.', ',');

  return (
    <View style={styles.row}>
      <Image
        source={{ uri: item.product.image }}
        style={styles.image}
        contentFit="cover"
      />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{item.product.name}</Text>
        <Text style={styles.meta}>Tam: {item.size} · Qtd: {item.quantity}</Text>
        <Text style={styles.price}>R$ {subtotal}</Text>
      </View>
      <TouchableOpacity
        onPress={onRemove}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        <Ionicons name="trash-outline" size={20} color="#E53E3E" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    gap: 12,
  },
  image: {
    width: 70,
    height: 80,
    borderRadius: 6,
    backgroundColor: '#2A2A2A',
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: '#FAFAFA',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 18,
  },
  meta: {
    color: '#9B9B9B',
    fontSize: 12,
  },
  price: {
    color: '#C9A84C',
    fontSize: 15,
    fontWeight: '700',
  },
});
