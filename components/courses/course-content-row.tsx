import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { CourseLesson } from '@/constants/course-content';
import { Color, FontFamily } from '@/constants/theme';

type CourseContentRowProps = {
  isDownloaded: boolean;
  lesson: CourseLesson;
  onDownloadPress: () => void;
  onPress?: () => void;
};

export function CourseContentRow({ isDownloaded, lesson, onDownloadPress, onPress }: CourseContentRowProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.card}>
      <Image contentFit="cover" source={lesson.thumbnail} style={styles.thumbnail} />
      <View style={styles.body}>
        <Text numberOfLines={1} style={styles.title}>
          {lesson.title}
        </Text>
        <Text style={styles.author}>{lesson.author}</Text>
        <Text style={styles.stats}>{lesson.stats}</Text>
      </View>
      <Pressable
        accessibilityLabel={isDownloaded ? 'Lesson downloaded' : 'Download lesson'}
        accessibilityRole="button"
        hitSlop={10}
        onPress={onDownloadPress}
        style={styles.actionButton}>
        <FontAwesome color={Color.primary} name={isDownloaded ? 'check-circle' : 'download'} size={24} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
    borderRadius: 4,
    flexDirection: 'row',
    minHeight: 106,
    paddingHorizontal: 32,
    paddingVertical: 18,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 5,
  },
  thumbnail: {
    borderRadius: 3,
    height: 84,
    width: 96,
  },
  body: {
    flex: 1,
    marginLeft: 28,
    paddingRight: 14,
  },
  title: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  author: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 12,
  },
  stats: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  actionButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
});
