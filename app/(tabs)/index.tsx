import React from 'react';
import { ScrollView, View, Text, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import StoreBanner from '@/components/home/StoreBanner';
import FeaturedSection from '@/components/home/FeaturedSection';
import { FEATURED_PRODUCTS } from '@/data/products';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.logoRow}>
          <Text style={styles.logo}>TOVIS</Text>
          <Text style={styles.logoSub}>IMPORTS</Text>
        </View>
        <StoreBanner />
        <FeaturedSection title="Destaques" products={FEATURED_PRODUCTS} />
        <View style={styles.spacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 6,
  },
  logo: {
    color: '#FAFAFA',
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 4,
  },
  logoSub: {
    color: '#C9A84C',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 3,
  },
  spacer: {
    height: 32,
  },
});
