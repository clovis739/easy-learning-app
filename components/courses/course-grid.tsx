import { router } from 'expo-router';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { DownloadedCourseMenu } from '@/components/courses/downloaded-course-menu';
import { CourseCard } from '@/components/home/course-card';
import { useDownloadedCourses } from '@/contexts/downloaded-courses-context';
import type { popularCourses } from '@/constants/home';

type Course = (typeof popularCourses)[number];

type CourseGridProps = {
  courses: Course[];
  menuCourseId: string | null;
  onMenuCourseChange: (courseId: string | null) => void;
  onDownloadComplete?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function CourseGrid({
  courses,
  menuCourseId,
  onDownloadComplete,
  onMenuCourseChange,
  style,
}: CourseGridProps) {
  const { deleteDownload, downloadCourse, isDownloaded } = useDownloadedCourses();

  function openCourse(courseId: string) {
    router.push({
      pathname: '/course-detail',
      params: { courseId },
    });
  }

  return (
    <>
      <View style={[styles.grid, style]}>
        {courses.map((course) => {
          const courseIsDownloaded = isDownloaded(course.id);

          return (
            <CourseCard
              key={course.id}
              {...course}
              actionIconName={courseIsDownloaded ? 'ellipsis-v' : 'download'}
              actionLabel={courseIsDownloaded ? 'Open course menu' : `Download ${course.title}`}
              onActionPress={() => {
                if (courseIsDownloaded) {
                  onMenuCourseChange(menuCourseId === course.id ? null : course.id);
                  return;
                }

                downloadCourse(course.id);
                onDownloadComplete?.();
              }}
              onPress={() => openCourse(course.id)}
              onPrimaryActionPress={() => openCourse(course.id)}
              primaryActionLabel={courseIsDownloaded ? 'Open' : undefined}
            />
          );
        })}
      </View>

      {menuCourseId ? (
        <>
          <Pressable
            accessibilityLabel="Close course menu"
            accessibilityRole="button"
            onPress={() => onMenuCourseChange(null)}
            style={styles.menuBackdrop}
          />
          <DownloadedCourseMenu
            onDelete={() => {
              deleteDownload(menuCourseId);
              onMenuCourseChange(null);
            }}
            onSettings={() => onMenuCourseChange(null)}
            onShare={() => onMenuCourseChange(null)}
          />
        </>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },
  menuBackdrop: {
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
    zIndex: 5,
  },
});
