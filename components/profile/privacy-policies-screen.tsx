import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';

const privacySections = [
  {
    title: 'Data collection and use',
    body: 'This section contains basically 3 component which are;\n1. Type of Data collected\n2. Purpose of data collection\n3. Data retention period',
  },
  {
    title: 'Data sharing and disclosure',
    body: 'This Highlights;\n1. Third party sharing\n2. Law enforcement and Legal Disclosure',
  },
  {
    title: 'User rights and choices',
    body: 'Here, we will Describe address ;\n1. Accessing and correcting data\n2. Opting out of Data collection\n3. Deleting Account and Data',
  },
];

export function PrivacyPoliciesScreen() {
  return (
    <View style={styles.screen}>
      <PageTitleHeader title="Privacy Policies" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.tableTitle}>Table Of Content</Text>
        <Text style={styles.tableText}>
          1. Data Collection and use{'\n'}
          2. Data sharing and disclosure{'\n'}
          3. User rights and choices{'\n'}
          4. Security and protection{'\n'}
          5. Changes to the privacy policy{'\n'}
          6. Governing Law and Jurisdiction
        </Text>

        {privacySections.map((section) => (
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
    paddingHorizontal: 16,
    paddingTop: 30,
  },
  tableTitle: {
    color: '#30343D',
    fontFamily: FontFamily.poppins.bold,
    fontSize: 24,
    lineHeight: 32,
    textAlign: 'center',
  },
  tableText: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 18,
    textAlign: 'center',
  },
  section: {
    marginTop: 16,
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
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  body: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 20,
  },
});
