import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  color: string;
  count: number;
};

export default function CartBadge({ color, count }: Props) {
  return (
    <View>
      <Ionicons name="bag-outline" size={26} color={color} />
      {count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.text}>{count > 9 ? '9+' : count}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    backgroundColor: '#C9A84C',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  text: {
    color: '#0A0A0A',
    fontSize: 9,
    fontWeight: '800',
  },
});
