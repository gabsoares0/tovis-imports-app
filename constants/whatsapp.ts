import { Linking, Alert } from 'react-native';
import { CartItem } from '@/types/product';

export const WHATSAPP_NUMBER = '5511999999999';

function buildMessage(items: CartItem[], total: number): string {
  const lines = items.map(
    item =>
      `• ${item.product.name} (${item.size}) x${item.quantity} — R$ ${(item.product.price * item.quantity).toFixed(2).replace('.', ',')}`
  );

  return [
    '🛍️ *Pedido Tovis Imports*',
    '',
    ...lines,
    '',
    `*Total: R$ ${total.toFixed(2).replace('.', ',')}*`,
    '',
    'Quero finalizar este pedido!',
  ].join('\n');
}

export async function openWhatsAppOrder(items: CartItem[], total: number): Promise<void> {
  const message = buildMessage(items, total);
  const url = `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;

  const canOpen = await Linking.canOpenURL(url);
  if (canOpen) {
    await Linking.openURL(url);
  } else {
    Alert.alert(
      'WhatsApp não encontrado',
      'Instale o WhatsApp para finalizar seu pedido.'
    );
  }
}
