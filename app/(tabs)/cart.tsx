import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '@/hooks/useCart';
import { openWhatsAppOrder } from '@/constants/whatsapp';
import CartItemRow from '@/components/cart/CartItemRow';

export default function CartScreen() {
  const { items, removeItem, clearCart, totalItems, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
        <View style={styles.header}>
          <Text style={styles.title}>Meu Carrinho</Text>
        </View>
        <View style={styles.empty}>
          <Ionicons name="bag-outline" size={72} color="#2A2A2A" />
          <Text style={styles.emptyTitle}>Carrinho vazio</Text>
          <Text style={styles.emptySubtext}>Adicione produtos do catálogo</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />

      <View style={styles.header}>
        <Text style={styles.title}>Meu Carrinho</Text>
        <TouchableOpacity onPress={clearCart}>
          <Text style={styles.clearText}>Limpar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={i => `${i.product.id}-${i.size}`}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <CartItemRow
            item={item}
            onRemove={() => removeItem(item.product.id, item.size)}
          />
        )}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>
            {totalItems} {totalItems === 1 ? 'item' : 'itens'}
          </Text>
          <Text style={styles.totalValue}>
            R$ {totalPrice.toFixed(2).replace('.', ',')}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.whatsappBtn}
          onPress={() => openWhatsAppOrder(items, totalPrice)}
          activeOpacity={0.85}
        >
          <Ionicons name="logo-whatsapp" size={22} color="#fff" />
          <Text style={styles.whatsappText}>Finalizar pelo WhatsApp</Text>
        </TouchableOpacity>
      </View>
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
  },
  clearText: {
    color: '#E53E3E',
    fontSize: 14,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyTitle: {
    color: '#FAFAFA',
    fontSize: 18,
    fontWeight: '700',
  },
  emptySubtext: {
    color: '#9B9B9B',
    fontSize: 14,
  },
  footer: {
    padding: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#2A2A2A',
    gap: 16,
    backgroundColor: '#0A0A0A',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: '#9B9B9B',
    fontSize: 14,
  },
  totalValue: {
    color: '#FAFAFA',
    fontSize: 24,
    fontWeight: '800',
  },
  whatsappBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#25D366',
    borderRadius: 10,
    paddingVertical: 16,
    gap: 10,
  },
  whatsappText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
