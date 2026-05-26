import { Platform } from 'react-native';

export const Color = {
  primary: '#3750F1',
  secondary: '#0065FA',
  background: '#FFFFFF',
  bodyText: '#979796',
  boldText: '#121212',
  white: '#FFFFFF',
  black: '#000000',
  border: '#ECECEC',
  surface: '#FFFFFF',
  mutedSurface: '#F7F8FA',
  success: '#12B76A',
  warning: '#F79009',
  error: '#F04438',
} as const;

export const FontFamily = {
  inter: {
    thin: 'Inter-Thin',
    extraLight: 'Inter-ExtraLight',
    light: 'Inter-Light',
    regular: 'Inter-Regular',
    medium: 'Inter-Medium',
    semiBold: 'Inter-SemiBold',
    bold: 'Inter-Bold',
    extraBold: 'Inter-ExtraBold',
    black: 'Inter-Black',
  },
  poppins: {
    thin: 'Poppins-Thin',
    extraLight: 'Poppins-ExtraLight',
    light: 'Poppins-Light',
    regular: 'Poppins-Regular',
    medium: 'Poppins-Medium',
    semiBold: 'Poppins-SemiBold',
    bold: 'Poppins-Bold',
    extraBold: 'Poppins-ExtraBold',
    black: 'Poppins-Black',
  },
  readexPro: {
    extraLight: 'ReadexPro-ExtraLight',
    light: 'ReadexPro-Light',
    regular: 'ReadexPro-Regular',
    medium: 'ReadexPro-Medium',
    semiBold: 'ReadexPro-SemiBold',
    bold: 'ReadexPro-Bold',
  },
  robotoMono: {
    thin: 'RobotoMono-Thin',
    extraLight: 'RobotoMono-ExtraLight',
    light: 'RobotoMono-Light',
    regular: 'RobotoMono-Regular',
    medium: 'RobotoMono-Medium',
    semiBold: 'RobotoMono-SemiBold',
    bold: 'RobotoMono-Bold',
  },
} as const;

export const FontAsset = {
  [FontFamily.inter.thin]: require('@/assets/Inter/static/Inter_18pt-Thin.ttf'),
  [FontFamily.inter.extraLight]: require('@/assets/Inter/static/Inter_18pt-ExtraLight.ttf'),
  [FontFamily.inter.light]: require('@/assets/Inter/static/Inter_18pt-Light.ttf'),
  [FontFamily.inter.regular]: require('@/assets/Inter/static/Inter_18pt-Regular.ttf'),
  [FontFamily.inter.medium]: require('@/assets/Inter/static/Inter_18pt-Medium.ttf'),
  [FontFamily.inter.semiBold]: require('@/assets/Inter/static/Inter_18pt-SemiBold.ttf'),
  [FontFamily.inter.bold]: require('@/assets/Inter/static/Inter_18pt-Bold.ttf'),
  [FontFamily.inter.extraBold]: require('@/assets/Inter/static/Inter_18pt-ExtraBold.ttf'),
  [FontFamily.inter.black]: require('@/assets/Inter/static/Inter_18pt-Black.ttf'),

  [FontFamily.poppins.thin]: require('@/assets/Poppins/Poppins-Thin.ttf'),
  [FontFamily.poppins.extraLight]: require('@/assets/Poppins/Poppins-ExtraLight.ttf'),
  [FontFamily.poppins.light]: require('@/assets/Poppins/Poppins-Light.ttf'),
  [FontFamily.poppins.regular]: require('@/assets/Poppins/Poppins-Regular.ttf'),
  [FontFamily.poppins.medium]: require('@/assets/Poppins/Poppins-Medium.ttf'),
  [FontFamily.poppins.semiBold]: require('@/assets/Poppins/Poppins-SemiBold.ttf'),
  [FontFamily.poppins.bold]: require('@/assets/Poppins/Poppins-Bold.ttf'),
  [FontFamily.poppins.extraBold]: require('@/assets/Poppins/Poppins-ExtraBold.ttf'),
  [FontFamily.poppins.black]: require('@/assets/Poppins/Poppins-Black.ttf'),

  [FontFamily.readexPro.extraLight]: require('@/assets/Readex_Pro/static/ReadexPro-ExtraLight.ttf'),
  [FontFamily.readexPro.light]: require('@/assets/Readex_Pro/static/ReadexPro-Light.ttf'),
  [FontFamily.readexPro.regular]: require('@/assets/Readex_Pro/static/ReadexPro-Regular.ttf'),
  [FontFamily.readexPro.medium]: require('@/assets/Readex_Pro/static/ReadexPro-Medium.ttf'),
  [FontFamily.readexPro.semiBold]: require('@/assets/Readex_Pro/static/ReadexPro-SemiBold.ttf'),
  [FontFamily.readexPro.bold]: require('@/assets/Readex_Pro/static/ReadexPro-Bold.ttf'),

  [FontFamily.robotoMono.thin]: require('@/assets/Roboto_Mono/static/RobotoMono-Thin.ttf'),
  [FontFamily.robotoMono.extraLight]: require('@/assets/Roboto_Mono/static/RobotoMono-ExtraLight.ttf'),
  [FontFamily.robotoMono.light]: require('@/assets/Roboto_Mono/static/RobotoMono-Light.ttf'),
  [FontFamily.robotoMono.regular]: require('@/assets/Roboto_Mono/static/RobotoMono-Regular.ttf'),
  [FontFamily.robotoMono.medium]: require('@/assets/Roboto_Mono/static/RobotoMono-Medium.ttf'),
  [FontFamily.robotoMono.semiBold]: require('@/assets/Roboto_Mono/static/RobotoMono-SemiBold.ttf'),
  [FontFamily.robotoMono.bold]: require('@/assets/Roboto_Mono/static/RobotoMono-Bold.ttf'),
} as const;

export const Typography = {
  display: {
    fontFamily: FontFamily.poppins.bold,
    fontSize: 32,
    lineHeight: 40,
  },
  heading: {
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 24,
    lineHeight: 32,
  },
  title: {
    fontFamily: FontFamily.inter.semiBold,
    fontSize: 20,
    lineHeight: 28,
  },
  body: {
    fontFamily: FontFamily.inter.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  bodyMedium: {
    fontFamily: FontFamily.inter.medium,
    fontSize: 16,
    lineHeight: 24,
  },
  caption: {
    fontFamily: FontFamily.inter.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  code: {
    fontFamily: FontFamily.robotoMono.regular,
    fontSize: 14,
    lineHeight: 20,
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
} as const;

export const Radius = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 999,
} as const;

export const Shadow = {
  sm: Platform.select({
    ios: {
      shadowColor: Color.black,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 3,
    },
    android: {
      elevation: 2,
    },
    default: {
      boxShadow: '0 1px 3px rgba(18, 18, 18, 0.08)',
    },
  }),
  md: Platform.select({
    ios: {
      shadowColor: Color.black,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 10,
    },
    android: {
      elevation: 4,
    },
    default: {
      boxShadow: '0 4px 10px rgba(18, 18, 18, 0.10)',
    },
  }),
  lg: Platform.select({
    ios: {
      shadowColor: Color.black,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 18,
    },
    android: {
      elevation: 8,
    },
    default: {
      boxShadow: '0 8px 18px rgba(18, 18, 18, 0.12)',
    },
  }),
} as const;

export const Colors = {
  light: {
    text: Color.boldText,
    background: Color.background,
    tint: Color.primary,
    icon: Color.bodyText,
    tabIconDefault: Color.bodyText,
    tabIconSelected: Color.primary,
  },
  dark: {
    text: Color.white,
    background: Color.boldText,
    tint: Color.secondary,
    icon: '#C7C7C7',
    tabIconDefault: '#C7C7C7',
    tabIconSelected: Color.secondary,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: FontFamily.inter.regular,
    serif: FontFamily.readexPro.regular,
    rounded: FontFamily.poppins.regular,
    mono: FontFamily.robotoMono.regular,
  },
  default: {
    sans: FontFamily.inter.regular,
    serif: FontFamily.readexPro.regular,
    rounded: FontFamily.poppins.regular,
    mono: FontFamily.robotoMono.regular,
  },
  web: {
    sans: FontFamily.inter.regular,
    serif: FontFamily.readexPro.regular,
    rounded: FontFamily.poppins.regular,
    mono: FontFamily.robotoMono.regular,
  },
});
