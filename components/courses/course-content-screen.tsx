import { useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Linking, ScrollView, StyleSheet, View } from 'react-native';

import { CourseContentRow } from '@/components/courses/course-content-row';
import { CourseContentTabs } from '@/components/courses/course-content-tabs';
import { CourseMoreList } from '@/components/courses/course-more-list';
import { CourseProgressHeader } from '@/components/courses/course-progress-header';
import { CourseResourceRow } from '@/components/courses/course-resource-row';
import { CourseVideoPlayer } from '@/components/courses/course-video-player';
import {
  buildCourseLessons,
  buildCourseResources,
  courseMoreItems,
  type CourseContentTab,
} from '@/constants/course-content';
import { popularCourses } from '@/constants/home';
import { Color } from '@/constants/theme';

function formatCourseTitle(title: string) {
  return title
    .split(' ')
    .map((word) => (word.length <= 2 ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)))
    .join(' ');
}

export function CourseContentScreen() {
  const { courseId, lessonId } = useLocalSearchParams<{ courseId?: string; lessonId?: string }>();
  const [activeTab, setActiveTab] = useState<CourseContentTab>('courses');
  const [currentTimeSeconds, setCurrentTimeSeconds] = useState(0);
  const [downloadedLessonIds, setDownloadedLessonIds] = useState<string[]>([]);
  const [downloadedResourceIds, setDownloadedResourceIds] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState<string | undefined>(lessonId);
  const course = popularCourses.find((item) => item.id === courseId) ?? popularCourses[0];
  const courseTitle = formatCourseTitle(course.title);

  // Mock content is generated from the course record so backend content can replace this data source later.
  const lessons = useMemo(
    () => buildCourseLessons(course.id, courseTitle, course.thumbnail),
    [course.id, course.thumbnail, courseTitle],
  );
  const resources = useMemo(() => buildCourseResources(course.id, courseTitle), [course.id, courseTitle]);
  const selectedLesson = lessons.find((lesson) => lesson.id === selectedLessonId) ?? lessons[0];

  useEffect(() => {
    setCurrentTimeSeconds(0);
  }, [selectedLesson.id]);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentTimeSeconds((current) => {
        if (current >= selectedLesson.durationSeconds) {
          setIsPlaying(false);
          return selectedLesson.durationSeconds;
        }

        return current + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, selectedLesson.durationSeconds]);

  function toggleDownloadedLesson(lessonId: string) {
    setDownloadedLessonIds((current) =>
      current.includes(lessonId) ? current.filter((id) => id !== lessonId) : [...current, lessonId],
    );
  }

  function toggleDownloadedResource(resourceId: string) {
    setDownloadedResourceIds((current) =>
      current.includes(resourceId) ? current.filter((id) => id !== resourceId) : [...current, resourceId],
    );
  }

  return (
    <View style={styles.screen}>
      <CourseProgressHeader
        duration="52:30:00"
        isFavorite={isFavorite}
        lessonCount={28}
        onFavoritePress={() => setIsFavorite((current) => !current)}
        progress={30}
        title={courseTitle}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <CourseVideoPlayer
          currentTimeSeconds={currentTimeSeconds}
          durationSeconds={selectedLesson.durationSeconds}
          isExpanded={isExpanded}
          isMuted={isMuted}
          isPlaying={isPlaying}
          onExpandPress={() => setIsExpanded((current) => !current)}
          onMutePress={() => setIsMuted((current) => !current)}
          onPlayPress={() => setIsPlaying((current) => !current)}
          thumbnail={selectedLesson.thumbnail}
          videoUri={selectedLesson.videoUri}
        />

        <CourseContentTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === 'courses' ? (
          <View style={styles.list}>
            {lessons.map((lesson) => (
              <CourseContentRow
                isDownloaded={downloadedLessonIds.includes(lesson.id)}
                key={lesson.id}
                lesson={lesson}
                onDownloadPress={() => toggleDownloadedLesson(lesson.id)}
                onPress={() => {
                  setSelectedLessonId(lesson.id);
                  setIsPlaying(true);
                }}
              />
            ))}
          </View>
        ) : null}

        {activeTab === 'resources' ? (
          <View style={styles.list}>
            {resources.map((resource) => (
              <CourseResourceRow
                isDownloaded={downloadedResourceIds.includes(resource.id)}
                key={resource.id}
                onDownloadPress={() => toggleDownloadedResource(resource.id)}
                onPress={() => Linking.openURL(resource.pdfUri)}
                resource={resource}
              />
            ))}
          </View>
        ) : null}

        {activeTab === 'more' ? <CourseMoreList items={courseMoreItems} onItemPress={() => undefined} /> : null}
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
    gap: 20,
    paddingBottom: 36,
  },
  list: {
    gap: 18,
    paddingTop: 12,
  },
});
