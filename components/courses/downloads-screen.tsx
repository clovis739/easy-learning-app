import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { DownloadedCourseMenu } from '@/components/courses/downloaded-course-menu';
import { CourseCard } from '@/components/home/course-card';
import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { popularCourses } from '@/constants/home';
import { Color, FontFamily } from '@/constants/theme';
import { useDownloadedCourses } from '@/contexts/downloaded-courses-context';

export function DownloadsScreen() {
  const [openMenuCourseId, setOpenMenuCourseId] = useState<string | null>(null);
  const { deleteDownload, downloadedCourseIds } = useDownloadedCourses();

  // Render only downloaded records here; a backend endpoint can later return this list directly.
  const downloadedCourses = useMemo(() => {
    return popularCourses.filter((course) => downloadedCourseIds.includes(course.id));
  }, [downloadedCourseIds]);

  function closeMenu() {
    setOpenMenuCourseId(null);
  }

  return (
    <View style={styles.screen}>
      <PageTitleHeader title="Downloads" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {downloadedCourses.length > 0 ? (
          <View style={styles.courseGrid}>
            {downloadedCourses.map((course) => (
              <CourseCard
                key={course.id}
                {...course}
                actionIconName="ellipsis-v"
                actionLabel="Open course menu"
                onActionPress={() => setOpenMenuCourseId((current) => (current === course.id ? null : course.id))}
                onPress={() => {
                  router.push({
                    pathname: '/course-detail',
                    params: { courseId: course.id },
                  });
                }}
                onPrimaryActionPress={() => {
                  router.push({
                    pathname: '/course-detail',
                    params: { courseId: course.id },
                  });
                }}
                primaryActionLabel="Open"
              />
            ))}
          </View>
        ) : (
          <Text style={styles.emptyText}>Downloaded courses will appear here.</Text>
        )}
      </ScrollView>

      {openMenuCourseId ? (
        <>
          <Pressable
            accessibilityLabel="Close course menu"
            accessibilityRole="button"
            onPress={closeMenu}
            style={styles.menuBackdrop}
          />
          <DownloadedCourseMenu
            onDelete={() => {
              deleteDownload(openMenuCourseId);
              closeMenu();
            }}
            onSettings={closeMenu}
            onShare={closeMenu}
          />
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  content: {
    paddingBottom: 130,
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  courseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },
  emptyText: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 42,
    textAlign: 'center',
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
