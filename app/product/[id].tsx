import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PRODUCTS } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import SizeSelector from '@/components/product/SizeSelector';

const CATEGORY_LABEL: Record<string, string> = {
  camisa: 'Camisa',
  bermuda: 'Bermuda',
  calca: 'Calça',
  kit: 'Kit',
  acessorio: 'Acessório',
};

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { addItem } = useCart();
  const insets = useSafeAreaInsets();
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState('');

  if (!product) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: '#FAFAFA' }}>Produto não encontrado.</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      Alert.alert('Selecione um tamanho', 'Por favor selecione um tamanho antes de adicionar ao carrinho.');
      return;
    }
    addItem(product, selectedSize);
    Alert.alert(
      'Adicionado! ✓',
      `${product.name} foi adicionado ao carrinho.`,
      [
        { text: 'Continuar comprando', style: 'cancel' },
        { text: 'Ver carrinho', onPress: () => router.push('/(tabs)/cart') },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            contentFit="cover"
            transition={400}
          />
          <TouchableOpacity
            style={[styles.backBtn, { top: insets.top + 8 }]}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Ionicons name="arrow-back" size={22} color="#FAFAFA" />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.category}>
            {CATEGORY_LABEL[product.category] ?? product.category}
          </Text>
          <Text style={styles.name}>{product.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>
              R$ {product.price.toFixed(2).replace('.', ',')}
            </Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </Text>
            )}
          </View>

          <View style={styles.divider} />

          <SizeSelector
            sizes={product.sizes}
            selected={selectedSize}
            onSelect={setSelectedSize}
          />

          <View style={styles.divider} />

          <Text style={styles.descLabel}>Descrição</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <TouchableOpacity
          style={[styles.addBtn, !selectedSize && styles.addBtnDisabled]}
          onPress={handleAddToCart}
          activeOpacity={0.85}
        >
          <Ionicons
            name="bag-add-outline"
            size={20}
            color={selectedSize ? '#0A0A0A' : '#9B9B9B'}
          />
          <Text style={[styles.addBtnText, !selectedSize && styles.addBtnTextDisabled]}>
            {selectedSize ? 'Adicionar ao Carrinho' : 'Selecione um tamanho'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 340,
    backgroundColor: '#1E1E1E',
  },
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 20,
    paddingBottom: 8,
  },
  category: {
    color: '#C9A84C',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  name: {
    color: '#FAFAFA',
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  price: {
    color: '#C9A84C',
    fontSize: 24,
    fontWeight: '800',
  },
  originalPrice: {
    color: '#9B9B9B',
    fontSize: 16,
    textDecorationLine: 'line-through',
  },
  divider: {
    height: 1,
    backgroundColor: '#2A2A2A',
    marginVertical: 20,
  },
  descLabel: {
    color: '#9B9B9B',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  description: {
    color: '#FAFAFA',
    fontSize: 15,
    lineHeight: 23,
    opacity: 0.85,
  },
  footer: {
    paddingTop: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#2A2A2A',
    backgroundColor: '#0A0A0A',
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#C9A84C',
    borderRadius: 10,
    paddingVertical: 16,
    gap: 10,
  },
  addBtnDisabled: {
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  addBtnText: {
    color: '#0A0A0A',
    fontSize: 16,
    fontWeight: '700',
  },
  addBtnTextDisabled: {
    color: '#9B9B9B',
  },
});
