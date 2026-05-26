import { StyleSheet, View } from 'react-native';

import { BrandSplashLogo } from '@/components/splash/brand-splash-logo';
import { Color } from '@/constants/theme';

type AppSplashScreenProps = {
  onFinish: () => void;
};

export function AppSplashScreen({ onFinish }: AppSplashScreenProps) {
  return (
    <View style={styles.screen}>
      <BrandSplashLogo onAnimationComplete={onFinish} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: 'center',
    backgroundColor: Color.background,
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
});
