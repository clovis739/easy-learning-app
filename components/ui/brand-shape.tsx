import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, type ImageStyle, type StyleProp } from 'react-native';

type BrandShapeVariant = 'authBottom' | 'corner' | 'topCurve' | 'sideCurve';

type BrandShapeProps = {
  style?: StyleProp<ImageStyle>;
  variant: BrandShapeVariant;
};

const shapeSource: Record<BrandShapeVariant, ImageSource> = {
  authBottom: require('@/assets/images/shape-side-curve.png'),
  corner: require('@/assets/images/shape-corner.png'),
  topCurve: require('@/assets/images/shape-top-curve.png'),
  sideCurve: require('@/assets/images/shape-side-curve.png'),
};

export function BrandShape({ style, variant }: BrandShapeProps) {
  return (
    <Image
      contentFit="fill"
      pointerEvents="none"
      source={shapeSource[variant]}
      style={[styles.base, styles[variant], style]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    position: 'absolute',
    zIndex: 0,
  },
  corner: {
    bottom: -38,
    height: 136,
    right: -32,
    width: 148,
  },
  authBottom: {
    bottom: -18,
    height: 238,
    left: 0,
    right: 0,
    width: '100%',
  },
  topCurve: {
    height: 238,
    left: 0,
    right: 0,
    top: 0,
    width: '100%',
  },
  sideCurve: {
    height: 182,
    left: 0,
    right: 0,
    top: 0,
    width: '100%',
  },
});
