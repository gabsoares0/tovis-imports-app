import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function StoreBanner() {
  return (
    <View style={styles.banner}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>NOVA COLEÇÃO 2025</Text>
        <Text style={styles.headline}>Estilo que{'\n'}define você</Text>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => router.push('/(tabs)/catalog')}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>VER CATÁLOGO</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.accentLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 240,
    backgroundColor: '#1A1A1A',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2A2A2A',
    flexDirection: 'row',
  },
  accentLine: {
    width: 3,
    backgroundColor: '#C9A84C',
  },
  content: {
    flex: 1,
    padding: 28,
    justifyContent: 'flex-end',
  },
  eyebrow: {
    color: '#C9A84C',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 8,
  },
  headline: {
    color: '#FAFAFA',
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
    marginBottom: 20,
  },
  btn: {
    alignSelf: 'flex-start',
    backgroundColor: '#C9A84C',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
  },
  btnText: {
    color: '#0A0A0A',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
});
