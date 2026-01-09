/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

// app/constants/colors.ts
export const Colors = {
  light: {
    primary: '#00838F',     // Teal
    background: '#ffffff',  // White
    textPrimary: '#000000', // Black text
    textSecondary: '#666666',
    card: '#ffffff',
    input: '#E0F7FA',       // Light Cyan
    border: '#dddddd',
    accent: '#006064'
  },
  dark: {
    primary: '#00ACC1',     // Lighter Teal for dark mode
    background: '#121212',  // Very Dark Gray (Standard Dark Mode bg)
    textPrimary: '#ffffff', // White text
    textSecondary: '#aaaaaa',
    card: '#1E1E1E',        // Dark Gray Card
    input: '#2C2C2C',       // Dark Input
    border: '#333333',
    accent: '#80DEEA'
  }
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
