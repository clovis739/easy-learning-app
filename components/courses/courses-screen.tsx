import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { CourseGrid } from '@/components/courses/course-grid';
import { HomeHeader } from '@/components/home/home-header';
import { SearchField } from '@/components/ui/search-field';
import { homeLearner, popularCourses } from '@/constants/home';
import { Color } from '@/constants/theme';
import { useDownloadedCourses } from '@/contexts/downloaded-courses-context';

export function CoursesScreen() {
  const [search, setSearch] = useState('');
  const [showDownloadsOnly, setShowDownloadsOnly] = useState(false);
  const [openMenuCourseId, setOpenMenuCourseId] = useState<string | null>(null);
  const searchInputRef = useRef<TextInput>(null);
  const { isDownloaded } = useDownloadedCourses();

  // The state shape mirrors backend records: downloaded courses are tracked by stable course IDs.
  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    return popularCourses.filter((course) => {
      const isCourseDownloaded = isDownloaded(course.id);
      const matchesSearch = !query || course.title.toLowerCase().includes(query);
      const matchesFilter = !showDownloadsOnly || isCourseDownloaded;

      return matchesSearch && matchesFilter;
    });
  }, [isDownloaded, search, showDownloadsOnly]);

  return (
    <View style={styles.screen}>
      <HomeHeader
        initials={homeLearner.initials}
        name={homeLearner.name}
        notificationCount={homeLearner.notificationCount}
        onDownloadsPress={() => router.push('/downloads')}
        onNotificationsPress={() => router.push('/notifications')}
        welcomeMessage={homeLearner.welcomeMessage}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SearchField
          ref={searchInputRef}
          isFilterActive={showDownloadsOnly}
          onChangeText={setSearch}
          onFilterPress={() => setShowDownloadsOnly((current) => !current)}
          onLeftIconPress={() => searchInputRef.current?.focus()}
          placeholder="Search a topic, course, tutorial..."
          value={search}
        />

        <CourseGrid
          courses={filteredCourses}
          menuCourseId={openMenuCourseId}
          onDownloadComplete={() => router.push('/downloads')}
          onMenuCourseChange={setOpenMenuCourseId}
          style={styles.courseGrid}
        />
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
    paddingBottom: 130,
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  courseGrid: {
    marginTop: 20,
  },
});
