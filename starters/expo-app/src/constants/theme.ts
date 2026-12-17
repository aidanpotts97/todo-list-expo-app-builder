/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#1C1915',
    background: '#F3EFE7',
    backgroundElement: '#FFFCF7',
    backgroundSelected: '#E4F4F0',
    textSecondary: '#6F685F',
    accent: '#0F766E',
    onAccent: '#F4FFFC',
    danger: '#9F2D2D',
    border: '#E4D9CC',
    completed: '#8A8175',
  },
  dark: {
    text: '#F6F1E7',
    background: '#12110F',
    backgroundElement: '#1E1C18',
    backgroundSelected: '#163330',
    textSecondary: '#B7AFA3',
    accent: '#5EEAD4',
    onAccent: '#042421',
    danger: '#F0A8A4',
    border: '#322E28',
    completed: '#8A8175',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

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
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
