import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Color, FontFamily } from '@/constants/theme';

type CourseProgressHeaderProps = {
  duration: string;
  isFavorite: boolean;
  lessonCount: number;
  onFavoritePress: () => void;
  progress: number;
  title: string;
};

export function CourseProgressHeader({
  duration,
  isFavorite,
  lessonCount,
  onFavoritePress,
  progress,
  title,
}: CourseProgressHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 18 }]}>
      <Pressable accessibilityLabel="Go back" accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
        <FontAwesome color={Color.white} name="long-arrow-left" size={28} />
      </Pressable>

      <View style={styles.titleRow}>
        <View style={styles.titleBlock}>
          <Text numberOfLines={1} style={styles.title}>
            {title}
          </Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{lessonCount} Lessons</Text>
            <FontAwesome color="#A2A2A2" name="play-circle-o" size={16} />
            <Text style={styles.metaText}>{duration}</Text>
          </View>
        </View>
        <Pressable accessibilityLabel="Toggle favorite" accessibilityRole="button" onPress={onFavoritePress} style={styles.favoriteButton}>
          <FontAwesome color="#9B9B9B" name={isFavorite ? 'heart' : 'heart-o'} size={30} />
        </Pressable>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${Math.min(progress, 100)}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: Color.background,
    paddingHorizontal: 20,
    paddingBottom: 22,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 18,
  },
  titleBlock: {
    flex: 1,
    paddingRight: 16,
  },
  title: {
    color: Color.black,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 26,
    lineHeight: 36,
  },
  metaRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  metaText: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  favoriteButton: {
    alignItems: 'center',
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  progressTrack: {
    backgroundColor: '#EEF2FF',
    borderRadius: 999,
    height: 9,
    marginHorizontal: 10,
    marginTop: 18,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: '100%',
  },
});
