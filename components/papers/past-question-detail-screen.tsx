import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { DetailSearchHeader } from '@/components/navigation/detail-search-header';
import { Color, FontFamily } from '@/constants/theme';

const pastQuestions = [
  { id: 'ui-ux-1', categoryId: 'ui-ux', title: 'UI/UX design principles', year: '2025', status: 'Answered' },
  { id: 'ui-ux-2', categoryId: 'ui-ux', title: 'Wireframes and prototypes', year: '2024', status: 'Unanswered' },
  { id: 'programming-1', categoryId: 'programming', title: 'Programming fundamentals', year: '2025', status: 'Answered' },
  { id: 'programming-2', categoryId: 'programming', title: 'Data structures basics', year: '2023', status: 'Unanswered' },
  { id: 'case-study-1', categoryId: 'case-study', title: 'Product case study analysis', year: '2025', status: 'Answered' },
  { id: 'case-study-2', categoryId: 'case-study', title: 'Business scenario review', year: '2024', status: 'Unanswered' },
  { id: 'more-1', categoryId: 'more', title: 'General aptitude revision', year: '2025', status: 'Answered' },
  { id: 'more-2', categoryId: 'more', title: 'Mixed past questions', year: '2023', status: 'Unanswered' },
];

export function PastQuestionDetailScreen() {
  const { categoryId, title } = useLocalSearchParams<{ categoryId?: string; title?: string }>();
  const [search, setSearch] = useState('');
  const [showAnsweredOnly, setShowAnsweredOnly] = useState(false);
  const pageTitle = title ?? 'Past Questions';
  const questionChips = [pageTitle, '2025 questions', 'Answered'];
  const filteredQuestions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return pastQuestions.filter((question) => {
      const matchesCategory = !categoryId || categoryId === 'more' || question.categoryId === categoryId;
      const matchesSearch =
        !query ||
        question.title.toLowerCase().includes(query) ||
        question.year.includes(query) ||
        question.status.toLowerCase().includes(query);
      const matchesFilter = !showAnsweredOnly || question.status === 'Answered';

      return matchesCategory && matchesSearch && matchesFilter;
    });
  }, [categoryId, search, showAnsweredOnly]);

  return (
    <View style={styles.screen}>
      <DetailSearchHeader
        chips={questionChips}
        isFilterActive={showAnsweredOnly}
        onChipPress={setSearch}
        onFilterPress={() => setShowAnsweredOnly((current) => !current)}
        onSearchChange={setSearch}
        placeholder="Search past questions..."
        searchValue={search}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>Past questions</Text>
        <Text style={styles.title}>{pageTitle}</Text>
        {categoryId ? <Text style={styles.meta}>Category: {categoryId}</Text> : null}

        <View style={styles.questionList}>
          {filteredQuestions.map((question) => (
            <Pressable accessibilityRole="button" key={question.id} style={styles.questionCard}>
              <View style={styles.questionBody}>
                <Text numberOfLines={1} style={styles.questionTitle}>
                  {question.title}
                </Text>
                <Text style={styles.questionMeta}>{question.year}</Text>
              </View>
              <Text style={[styles.status, question.status === 'Answered' ? styles.answeredStatus : undefined]}>
                {question.status}
              </Text>
            </Pressable>
          ))}
          {filteredQuestions.length === 0 ? (
            <Text style={styles.emptyText}>No past questions found.</Text>
          ) : null}
        </View>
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
    paddingBottom: 36,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  eyebrow: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 13,
    lineHeight: 20,
    textTransform: 'uppercase',
  },
  title: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 32,
    lineHeight: 40,
    marginTop: 8,
  },
  meta: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 16,
  },
  questionList: {
    gap: 18,
    marginTop: 26,
  },
  questionCard: {
    alignItems: 'center',
    backgroundColor: Color.background,
    borderRadius: 10,
    flexDirection: 'row',
    minHeight: 92,
    paddingHorizontal: 18,
    paddingVertical: 14,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 11,
    elevation: 4,
  },
  questionBody: {
    flex: 1,
    paddingRight: 12,
  },
  questionTitle: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 17,
    lineHeight: 24,
  },
  questionMeta: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  status: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 12,
    lineHeight: 18,
  },
  answeredStatus: {
    color: Color.primary,
  },
  emptyText: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
});
