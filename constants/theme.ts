/**
 * VanRealm Theme System
 * A nature-inspired design system for the AYUSH plant wisdom app.
 */

import { Platform, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const Palette = {
  // Primary nature-inspired palette (Greens)
  primary: {
    base: '#1E6F3C',
    light: '#2F6F41',
    dark: '#144D29',
    soft: '#E8F5E9',
    accent: '#81C784',
  },
  // Secondary earth tones (Browns/Creams)
  secondary: {
    base: '#f6f3eb',
    warm: '#F8EFE1',
    earth: '#A67C52',
    sand: '#D2B48C',
    white: '#FFFFFF',
  },
  // Functional colors
  functional: {
    blue: '#1E40AF',
    sky: '#DBEAFE',
    red: '#EF4444',
    orange: '#F59E0B',
    grey: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#4B5563',
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
    }
  }
};

export const theme = {
  colors: {
    primary: Palette.primary.base,
    primaryLight: Palette.primary.light,
    primarySoft: Palette.primary.soft,
    
    background: Palette.secondary.base,
    card: Palette.secondary.white,
    warm: Palette.secondary.warm,
    
    text: Palette.functional.grey[900],
    textSecondary: Palette.functional.grey[600],
    textTertiary: Palette.functional.grey[400],
    textAccent: Palette.primary.base,
    textLight: Palette.secondary.white,
    
    border: Palette.functional.grey[200],
    borderDark: Palette.functional.grey[300],
    
    icon: Palette.functional.grey[500],
    iconPrimary: Palette.primary.base,
    
    bookmark: Palette.functional.blue,
    bookmarkBg: Palette.functional.sky,
    
    white: '#FFFFFF',
    transparent: 'transparent',
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  
  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 14,
    xl: 16,
    xxl: 20,
    round: 999,
  },
  
  typography: {
    fontFamily: {
      sans: Platform.select({
        ios: 'System',
        android: 'sans-serif',
        default: 'sans-serif',
      }),
      mono: Platform.select({
        ios: 'CourierNewPSMT',
        android: 'monospace',
        default: 'monospace',
      }),
    },
    size: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
      xxl: 24,
      xxxl: 28,
      display: 32,
    },
    weight: {
      regular: '400' as const,
      medium: '500' as const,
      semibold: '600' as const,
      bold: '700' as const,
      heavy: '800' as const,
    }
  },
  
  shadows: {
    sm: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.18,
      shadowRadius: 1.0,
      elevation: 1,
    },
    md: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 8,
    }
  },
  
  layout: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    isSmallDevice: SCREEN_WIDTH < 375,
  }
};

export type Theme = typeof theme;
