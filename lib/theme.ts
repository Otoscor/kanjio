/**
 * Kanjio Design Tokens
 * Based on PRD Section 9 - Slate + Teal color scheme, Linear-style UI
 */

import type { ThemeMode } from '@/stores/themeStore';

// Dark theme colors
export const darkColors = {
  // Base colors - Dark theme
  background: '#0F172A', // slate-900
  backgroundSecondary: '#1E293B', // slate-800
  text: '#F8FAFC', // slate-50
  textSub: '#94A3B8', // slate-400
  backgroundSub: '#334155', // slate-700
  divider: '#475569', // slate-600

  // Accent colors (Teal)
  accent: '#2DD4BF', // teal-400
  accentHover: '#14B8A6', // teal-500
  accentLight: '#134E4A', // teal-900

  // Graph node - Radical
  radicalBg: '#134E4A', // teal-900
  radicalBorder: '#2DD4BF', // teal-400
  radicalText: '#F8FAFC', // slate-50

  // Graph node - Kanji learning status
  kanjiUnlearned: {
    bg: '#1E293B', // slate-800
    border: '#475569', // slate-600
  },
  kanjiLearning: {
    bg: '#451A03', // amber-950
    border: '#F59E0B', // amber-500
  },
  kanjiMastered: {
    bg: '#052E16', // green-950
    border: '#22C55E', // green-500
  },

  // Graph edge
  edgeDefault: '#475569', // slate-600
  edgeActive: '#2DD4BF', // teal-400

  // Tab bar
  tabActive: '#2DD4BF', // teal-400
  tabInactive: '#64748B', // slate-500
  tabBarBg: '#1E293B', // slate-800

  // Status colors
  success: '#10B981', // emerald-500
  successBg: '#D1FAE5', // emerald-100
  warning: '#F59E0B', // amber-500
  warningBg: '#FEF3C7', // amber-100
  error: '#EF4444', // red-500
  errorBg: '#FEE2E2', // red-100

  // Common
  white: '#FFFFFF',
  black: '#000000',
} as const;

// Light theme colors
export const lightColors = {
  // Base colors - Light theme
  background: '#F8FAFC', // slate-50
  backgroundSecondary: '#E2E8F0', // slate-200
  text: '#0F172A', // slate-900
  textSub: '#64748B', // slate-500
  backgroundSub: '#CBD5E1', // slate-300
  divider: '#CBD5E1', // slate-300

  // Accent colors (Teal)
  accent: '#14B8A6', // teal-500
  accentHover: '#0D9488', // teal-600
  accentLight: '#CCFBF1', // teal-100

  // Graph node - Radical
  radicalBg: '#CCFBF1', // teal-100
  radicalBorder: '#14B8A6', // teal-500
  radicalText: '#0F172A', // slate-900

  // Graph node - Kanji learning status
  kanjiUnlearned: {
    bg: '#E2E8F0', // slate-200
    border: '#94A3B8', // slate-400
  },
  kanjiLearning: {
    bg: '#FEF3C7', // amber-100
    border: '#F59E0B', // amber-500
  },
  kanjiMastered: {
    bg: '#D1FAE5', // emerald-100
    border: '#22C55E', // green-500
  },

  // Graph edge
  edgeDefault: '#94A3B8', // slate-400
  edgeActive: '#14B8A6', // teal-500

  // Tab bar
  tabActive: '#14B8A6', // teal-500
  tabInactive: '#64748B', // slate-500
  tabBarBg: '#E2E8F0', // slate-200

  // Status colors
  success: '#10B981', // emerald-500
  successBg: '#D1FAE5', // emerald-100
  warning: '#F59E0B', // amber-500
  warningBg: '#FEF3C7', // amber-100
  error: '#EF4444', // red-500
  errorBg: '#FEE2E2', // red-100

  // Common
  white: '#FFFFFF',
  black: '#000000',
} as const;

// Theme mapping
export const themes = {
  dark: darkColors,
  light: lightColors,
} as const;

// Get colors for a specific theme mode
export function getColors(mode: ThemeMode) {
  return themes[mode];
}

// Default colors export for backward compatibility (static import)
export const colors = darkColors;

export const typography = {
  // Font families
  fontKanji: 'System', // Noto Sans JP or system default
  fontUI: 'System', // Pretendard or system default

  // Font sizes (in points)
  size: {
    kanjiNode: 26,
    kanjiDetail: 72,
    kanjiCard: 48,
    radicalNode: 30,
    body: 16,
    caption: 12,
    small: 13,
  },

  // Font weights
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },

  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const borderRadius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
} as const;

export const animation = {
  // Duration in ms
  duration: {
    fast: 150,
    normal: 250,
    slow: 300,
  },

  // Scale values
  scale: {
    pressed: 0.98,
    nodeActive: 1.08,
  },
} as const;

// Graph node dimensions
export const graphNode = {
  kanji: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1.5,
  },
  radical: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
  },
} as const;

// Minimum touch target size (Apple HIG)
export const touchTarget = {
  min: 44,
} as const;

// Icon sizes
export const iconSize = {
  tabBar: 24,
  ui: 20,
  inline: 16,
} as const;

const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadow,
  animation,
  graphNode,
  touchTarget,
  iconSize,
} as const;

export type Theme = typeof theme;
export default theme;
