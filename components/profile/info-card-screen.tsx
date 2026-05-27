import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';

type InfoSection = {
  body: string;
  title: string;
};

type InfoCardScreenProps = {
  sections: InfoSection[];
  title: string;
};

export function InfoCardScreen({ sections, title }: InfoCardScreenProps) {
  return (
    <View style={styles.screen}>
      <PageTitleHeader title={title} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.heading}>{section.title}</Text>
            <View style={styles.card}>
              <Text style={styles.body}>{section.body}</Text>
            </View>
          </View>
        ))}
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
    paddingHorizontal: 12,
    paddingTop: 34,
  },
  section: {
    marginBottom: 22,
  },
  heading: {
    color: '#30343D',
    fontFamily: FontFamily.poppins.bold,
    fontSize: 24,
    lineHeight: 32,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#F7F7F7',
    borderRadius: 4,
    paddingHorizontal: 22,
    paddingVertical: 20,
  },
  body: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'justify',
  },
});
