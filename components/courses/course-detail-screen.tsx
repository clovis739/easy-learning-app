import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { DetailSearchHeader } from '@/components/navigation/detail-search-header';
import { popularCourses } from '@/constants/home';
import { Color, FontFamily } from '@/constants/theme';

export function CourseDetailScreen() {
  const { courseId } = useLocalSearchParams<{ courseId?: string }>();
  const [search, setSearch] = useState('');
  const [showEasyLearningOnly, setShowEasyLearningOnly] = useState(false);
  const course = popularCourses.find((item) => item.id === courseId) ?? popularCourses[0];
  const topicChips = [
    `${course.title} tutorials`,
    'Web Development tutorials',
    'Exam revision',
  ];
  const lessons = useMemo(() => Array.from({ length: 8 }, (_, index) => ({
    id: `${course.id}-${index + 1}`,
    title: `#${index + 1}: Get Started with ${course.title}`,
    author: index % 2 === 0 ? 'Programiz' : 'EasyLearning',
    stats: `${index + 5}k views  ${index + 3} weeks ago`,
  })), [course.id, course.title]);
  const filteredLessons = useMemo(() => {
    const query = search.trim().toLowerCase();

    return lessons.filter((lesson) => {
      const matchesSearch =
        !query ||
        lesson.title.toLowerCase().includes(query) ||
        lesson.author.toLowerCase().includes(query);
      const matchesFilter = !showEasyLearningOnly || lesson.author === 'EasyLearning';

      return matchesSearch && matchesFilter;
    });
  }, [lessons, search, showEasyLearningOnly]);

  return (
    <View style={styles.screen}>
      <DetailSearchHeader
        chips={topicChips}
        isFilterActive={showEasyLearningOnly}
        onChipPress={setSearch}
        onFilterPress={() => setShowEasyLearningOnly((current) => !current)}
        onSearchChange={setSearch}
        placeholder="Search a topic, course, tutorial..."
        searchValue={search}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {filteredLessons.map((lesson) => (
          <Pressable
            accessibilityRole="button"
            key={lesson.id}
            onPress={() => {
              router.push({
                pathname: '/course-content',
                params: { courseId: course.id, lessonId: lesson.id },
              });
            }}
            style={styles.lessonCard}>
            <Image contentFit="cover" source={course.thumbnail} style={styles.lessonImage} />
            <View style={styles.lessonBody}>
              <Text numberOfLines={1} style={styles.lessonTitle}>
                {lesson.title}
              </Text>
              <Text style={styles.lessonAuthor}>{lesson.author}</Text>
              <Text style={styles.lessonStats}>{lesson.stats}</Text>
            </View>
            <FontAwesome color={Color.black} name="angle-right" size={34} style={styles.lessonArrow} />
          </Pressable>
        ))}
        {filteredLessons.length === 0 ? (
          <Text style={styles.emptyText}>No tutorials found.</Text>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  content: {
    gap: 26,
    paddingBottom: 36,
    paddingHorizontal: 24,
    paddingTop: 36,
  },
  lessonCard: {
    alignItems: 'center',
    backgroundColor: Color.background,
    borderRadius: 10,
    flexDirection: 'row',
    minHeight: 128,
    padding: 14,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 11,
    elevation: 4,
  },
  lessonImage: {
    borderRadius: 6,
    height: 96,
    width: 96,
  },
  lessonBody: {
    flex: 1,
    marginLeft: 16,
    paddingRight: 10,
  },
  lessonTitle: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 26,
  },
  lessonAuthor: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
  },
  lessonStats: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 2,
  },
  lessonArrow: {
    marginLeft: 'auto',
  },
  emptyText: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
});
