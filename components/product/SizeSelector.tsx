import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

type Props = {
  sizes: string[];
  selected: string;
  onSelect: (size: string) => void;
};

export default function SizeSelector({ sizes, selected, onSelect }: Props) {
  return (
    <View>
      <Text style={styles.label}>Tamanho</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.row}>
          {sizes.map(size => (
            <TouchableOpacity
              key={size}
              style={[styles.sizeBtn, selected === size && styles.sizeBtnSelected]}
              onPress={() => onSelect(size)}
              activeOpacity={0.8}
            >
              <Text style={[styles.sizeText, selected === size && styles.sizeTextSelected]}>
                {size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: '#9B9B9B',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  sizeBtn: {
    minWidth: 48,
    height: 48,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeBtnSelected: {
    borderColor: '#C9A84C',
    backgroundColor: '#C9A84C',
  },
  sizeText: {
    color: '#FAFAFA',
    fontSize: 13,
    fontWeight: '600',
  },
  sizeTextSelected: {
    color: '#0A0A0A',
  },
});
