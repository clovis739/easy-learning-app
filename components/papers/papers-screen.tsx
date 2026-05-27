import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { CourseResourceRow } from '@/components/courses/course-resource-row';
import { PaperShareSheet } from '@/components/papers/paper-share-sheet';
import { PapersHeader } from '@/components/papers/papers-header';
import { SearchField } from '@/components/ui/search-field';
import { homeLearner } from '@/constants/home';
import { paperItems, type PaperItem } from '@/constants/papers';
import { Color, FontFamily } from '@/constants/theme';

type PapersTab = 'questions' | 'downloads';

type PaperLibraryScreenProps = {
  items: PaperItem[];
  primaryTabLabel?: string;
  searchPlaceholder: string;
  title: string;
};

export function PaperLibraryScreen({
  items,
  primaryTabLabel = 'Questions',
  searchPlaceholder,
  title,
}: PaperLibraryScreenProps) {
  const [activeTab, setActiveTab] = useState<PapersTab>('questions');
  const [downloadedPaperIds, setDownloadedPaperIds] = useState<string[]>([]);
  const [isCategoryFilterActive, setIsCategoryFilterActive] = useState(false);
  const [search, setSearch] = useState('');
  const [sharePaper, setSharePaper] = useState<PaperItem | null>(null);
  const searchInputRef = useRef<TextInput>(null);

  // Keep list filtering separate from rendering so backend pagination can plug in later.
  const filteredPapers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter((paper) => {
      const isDownloaded = downloadedPaperIds.includes(paper.id);
      const matchesTab = activeTab === 'questions' || isDownloaded;
      const matchesSearch =
        !query ||
        paper.title.toLowerCase().includes(query) ||
        paper.author.toLowerCase().includes(query) ||
        paper.year.includes(query);
      const matchesCategory = !isCategoryFilterActive || paper.year === '2025';

      return matchesTab && matchesSearch && matchesCategory;
    });
  }, [activeTab, downloadedPaperIds, isCategoryFilterActive, items, search]);

  function downloadPaper(paperId: string) {
    setDownloadedPaperIds((current) => (current.includes(paperId) ? current : [...current, paperId]));
  }

  return (
    <View style={styles.screen}>
      <PapersHeader
        notificationCount={homeLearner.notificationCount}
        onMenuPress={() => setActiveTab('downloads')}
        onNotificationsPress={() => router.push('/notifications')}
        title={title}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SearchField
          ref={searchInputRef}
          containerStyle={styles.search}
          isFilterActive={isCategoryFilterActive}
          onChangeText={setSearch}
          onFilterPress={() => setIsCategoryFilterActive((current) => !current)}
          onLeftIconPress={() => searchInputRef.current?.focus()}
          placeholder={searchPlaceholder}
          value={search}
        />

        {isCategoryFilterActive ? (
          <View style={styles.categoryRow}>
            <Text style={styles.categoryLabel}>Category:</Text>
            <Pressable accessibilityRole="button" onPress={() => setIsCategoryFilterActive(false)} style={styles.categoryPill}>
              <FontAwesome color="#9AA3B2" name="align-left" size={24} />
              <Text style={styles.categoryText}>2025</Text>
              <FontAwesome color="#9AA3B2" name="angle-double-up" size={22} />
            </Pressable>
          </View>
        ) : null}

        <View style={styles.tabRow}>
          <Pressable accessibilityRole="button" onPress={() => setActiveTab('questions')} style={styles.tabButton}>
            <Text style={[styles.tabText, activeTab === 'questions' ? styles.activeTabText : undefined]}>{primaryTabLabel}</Text>
            {activeTab === 'questions' ? <View style={styles.activeIndicator} /> : null}
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => setActiveTab('downloads')} style={styles.tabButton}>
            <Text style={[styles.tabText, activeTab === 'downloads' ? styles.activeTabText : undefined]}>Downloads</Text>
            {activeTab === 'downloads' ? <View style={styles.activeIndicator} /> : null}
          </Pressable>
        </View>

        <View style={styles.list}>
          {filteredPapers.map((paper) => {
            const isDownloaded = downloadedPaperIds.includes(paper.id);

            return (
              <CourseResourceRow
                actionIconName={isDownloaded ? 'ellipsis-v' : 'download'}
                actionLabel={isDownloaded ? 'Share downloaded paper' : `Download ${paper.title}`}
                isDownloaded={isDownloaded}
                key={paper.id}
                onDownloadPress={() => {
                  if (isDownloaded) {
                    setSharePaper(paper);
                    return;
                  }

                  downloadPaper(paper.id);
                }}
                onPress={() => Linking.openURL(paper.pdfUri)}
                resource={paper}
              />
            );
          })}
        </View>
      </ScrollView>

      <PaperShareSheet onClose={() => setSharePaper(null)} paper={sharePaper} visible={Boolean(sharePaper)} />
    </View>
  );
}

export function PapersScreen() {
  return (
    <PaperLibraryScreen
      items={paperItems}
      searchPlaceholder="Search a past questions..."
      title="Past Questions"
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  content: {
    paddingBottom: 130,
    paddingHorizontal: 0,
    paddingTop: 28,
  },
  search: {
    marginHorizontal: 30,
  },
  categoryRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 20,
    marginHorizontal: 48,
    marginTop: 42,
  },
  categoryLabel: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 22,
    lineHeight: 30,
  },
  categoryPill: {
    alignItems: 'center',
    backgroundColor: '#E7F4FF',
    borderRadius: 8,
    flexDirection: 'row',
    gap: 18,
    height: 66,
    justifyContent: 'center',
    minWidth: 150,
    paddingHorizontal: 20,
  },
  categoryText: {
    color: '#9AA3B2',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 20,
    lineHeight: 28,
  },
  tabRow: {
    borderBottomColor: '#E4E4E4',
    borderBottomWidth: 1,
    flexDirection: 'row',
    marginTop: 28,
  },
  tabButton: {
    alignItems: 'center',
    flex: 1,
    height: 54,
    justifyContent: 'center',
  },
  tabText: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 26,
  },
  activeTabText: {
    color: Color.black,
  },
  activeIndicator: {
    backgroundColor: Color.primary,
    bottom: -1,
    height: 3,
    position: 'absolute',
    width: 122,
  },
  list: {
    gap: 22,
    paddingTop: 28,
  },
});
