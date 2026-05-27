import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Color } from '@/constants/theme';

type ResponsiveAppFrameProps = {
  children: ReactNode;
};

export function ResponsiveAppFrame({ children }: ResponsiveAppFrameProps) {
  return (
    <View style={styles.outer}>
      <View style={styles.inner}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    backgroundColor: Platform.OS === 'web' ? '#F4F7FB' : Color.background,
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
    backgroundColor: Color.background,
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
