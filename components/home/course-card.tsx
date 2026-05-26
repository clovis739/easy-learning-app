import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image, type ImageSource } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type GestureResponderEvent } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type CourseCardProps = {
  actionIconName?: React.ComponentProps<typeof FontAwesome>['name'];
  actionLabel?: string;
  canDownload: boolean;
  onActionPress?: () => void;
  onPrimaryActionPress?: () => void;
  onPress?: () => void;
  primaryActionLabel?: string;
  rating: string;
  students: string;
  thumbnail: ImageSource;
  title: string;
};

export function CourseCard({
  actionIconName = 'download',
  actionLabel = 'Download course',
  canDownload,
  onActionPress,
  onPrimaryActionPress,
  onPress,
  primaryActionLabel,
  rating,
  students,
  thumbnail,
  title,
}: CourseCardProps) {
  function handleActionPress(event: GestureResponderEvent) {
    event.stopPropagation();
    onActionPress?.();
  }

  function handlePrimaryActionPress(event: GestureResponderEvent) {
    event.stopPropagation();
    onPrimaryActionPress?.();
  }

  return (
    <View style={styles.card}>
      <Pressable accessibilityRole="button" onPress={onPress} style={styles.imageArea}>
        <Image contentFit="cover" source={thumbnail} style={styles.thumbnail} />
      </Pressable>
      <View style={styles.body}>
        <Pressable accessibilityRole="button" onPress={onPress}>
          <Text style={styles.title}>{title}</Text>
        </Pressable>
        <View style={styles.meta}>
          <FontAwesome color="#999999" name="star" size={18} />
          <Text style={styles.metaText}>{rating}</Text>
          <View style={styles.divider} />
          <Text style={styles.metaText}>{students}</Text>
          {canDownload ? (
            <Pressable
              accessibilityLabel={actionLabel}
              accessibilityRole="button"
              hitSlop={10}
              onPress={handleActionPress}
              style={styles.actionButton}>
              <FontAwesome color="#A6A6A6" name={actionIconName} size={20} />
            </Pressable>
          ) : null}
        </View>
        {primaryActionLabel ? (
          <Pressable accessibilityRole="button" onPress={handlePrimaryActionPress} style={styles.primaryAction}>
            <Text style={styles.primaryActionText}>{primaryActionLabel}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Color.background,
    borderRadius: 12,
    width: '48%',
    overflow: 'hidden',
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
  },
  imageArea: {
    backgroundColor: '#E7F4FF',
    aspectRatio: 1.34,
  },
  thumbnail: {
    height: '100%',
    width: '100%',
  },
  body: {
    padding: 12,
  },
  title: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 15,
    lineHeight: 22,
  },
  meta: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 10,
  },
  metaText: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 11,
    lineHeight: 18,
    marginLeft: 4,
  },
  divider: {
    backgroundColor: '#9B9B9B',
    height: 22,
    marginHorizontal: 8,
    width: 1,
  },
  actionButton: {
    alignItems: 'center',
    height: 28,
    justifyContent: 'center',
    marginLeft: 'auto',
    width: 28,
  },
  primaryAction: {
    alignSelf: 'flex-end',
    backgroundColor: Color.primary,
    borderRadius: 999,
    marginTop: 8,
    minWidth: 74,
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
  primaryActionText: {
    color: Color.white,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
});
