import FontAwesome from '@expo/vector-icons/FontAwesome';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type ImageStyle, type StyleProp, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandShape } from '@/components/ui/brand-shape';
import { Color } from '@/constants/theme';

type AuthLayoutProps = {
  bottomShapeStyle?: StyleProp<ImageStyle>;
  children: ReactNode;
  onBack: () => void;
};

export function AuthLayout({ bottomShapeStyle, children, onBack }: AuthLayoutProps) {
  return (
    <View style={styles.screen}>
      <BrandShape variant="sideCurve" />
      <BrandShape variant="corner" style={bottomShapeStyle} />

      <SafeAreaView style={styles.safeArea}>
        <Pressable
          accessibilityLabel="Go back"
          accessibilityRole="button"
          onPress={onBack}
          style={styles.backButton}>
          <FontAwesome color={Color.white} name="long-arrow-left" size={30} />
        </Pressable>

        <View style={styles.content}>{children}</View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
    overflow: 'hidden',
  },
  safeArea: {
    flex: 1,
    zIndex: 1,
  },
  backButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    left: 20,
    position: 'absolute',
    top: 44,
    width: 44,
    zIndex: 5,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 24,
    paddingHorizontal: 40,
    paddingTop: 88,
  },
});
