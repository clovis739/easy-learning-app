import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { useAppThemeColors } from '@/contexts/app-preferences-context';

type ResponsiveAppFrameProps = {
  children: ReactNode;
};

export function ResponsiveAppFrame({ children }: ResponsiveAppFrameProps) {
  const theme = useAppThemeColors();

  return (
    <View style={[styles.outer, { backgroundColor: Platform.OS === 'web' ? theme.pageBackground : theme.background }]}>
      <View style={[styles.inner, { backgroundColor: theme.background }]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    ...(Platform.OS === 'web'
      ? {
          alignItems: 'center',
          minHeight: '100%',
          width: '100%',
        }
      : undefined),
  },
  inner: {
    flex: 1,
    width: '100%',
    ...(Platform.OS === 'web'
      ? {
          maxWidth: 480,
          minHeight: '100%',
          overflow: 'hidden',
        }
      : undefined),
  },
});
