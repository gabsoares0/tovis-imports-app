import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0A0A0A',
    background: '#FAFAFA',
    tint: '#C9A84C',
    icon: '#6B6B6B',
    tabIconDefault: '#6B6B6B',
    tabIconSelected: '#C9A84C',
  },
  dark: {
    text: '#FAFAFA',
    background: '#0A0A0A',
    tint: '#C9A84C',
    icon: '#9B9B9B',
    tabIconDefault: '#9B9B9B',
    tabIconSelected: '#C9A84C',
  },
};

export const BRAND = {
  black: '#0A0A0A',
  dark: '#1A1A1A',
  card: '#1E1E1E',
  gold: '#C9A84C',
  white: '#FAFAFA',
  gray: '#9B9B9B',
  border: '#2A2A2A',
  danger: '#E53E3E',
  whatsapp: '#25D366',
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
