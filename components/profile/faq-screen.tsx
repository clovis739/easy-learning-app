import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

const faqItems = [
  {
    question: 'Computer Engineering',
    answer:
      'EasyLearning is a mobile application designed to help Higher National Diploma (HND) and Brevet de Technicien Supérieur (BTS) students excel in their studies. We provide a comprehensive database of past examination questions with their corresponding answers, along with structured courses to help you understand your subjects better.',
  },
  { question: 'Can I change my email address?', answer: 'Yes, you can update your email address from Edit Profile.' },
  { question: 'How often are the past questions updated?', answer: 'Past questions are updated whenever new verified content is available.' },
  { question: 'Are the answers provided guaranteed to be correct?', answer: 'Answers are reviewed, but students should still verify with official materials.' },
  { question: 'How are the courses structured?', answer: 'Courses are grouped into lessons, resources, and support materials.' },
  { question: 'Can I access the courses offline?', answer: 'Downloaded courses and papers are available from the Downloads sections.' },
];

export function FaqScreen() {
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();
  const [openQuestion, setOpenQuestion] = useState(faqItems[0].question);

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <PageTitleHeader title="FAQ" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.title, { color: theme.text }]}>{t('Frequently Asked Questions')}</Text>
        {faqItems.map((item) => {
          const isOpen = openQuestion === item.question;

          return (
            <View key={item.question} style={styles.item}>
              <Pressable accessibilityRole="button" onPress={() => setOpenQuestion(isOpen ? '' : item.question)} style={styles.questionRow}>
                <Text style={[styles.question, { color: theme.text }]}>{t(item.question)}</Text>
                <FontAwesome color={Color.primary} name={isOpen ? 'minus-circle' : 'plus-circle'} size={22} />
              </Pressable>
              {isOpen ? <Text style={[styles.answer, { color: theme.text }]}>{t(item.answer)}</Text> : null}
            </View>
          );
        })}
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
    paddingHorizontal: 18,
    paddingTop: 30,
  },
  title: {
    color: '#30343D',
    fontFamily: FontFamily.poppins.bold,
    fontSize: 25,
    lineHeight: 34,
    marginBottom: 28,
  },
  item: {
    marginBottom: 6,
  },
  questionRow: {
    alignItems: 'center',
    borderColor: '#D0D0D0',
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 49,
    paddingHorizontal: 10,
  },
  question: {
    color: '#40434A',
    flex: 1,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 16,
    lineHeight: 22,
  },
  answer: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 21,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
});
