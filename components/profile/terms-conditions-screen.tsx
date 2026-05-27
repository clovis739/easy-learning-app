import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';

export function TermsConditionsScreen() {
  return (
    <View style={styles.screen}>
      <PageTitleHeader title="Terms & Conditions" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.body}>
          These Terms and Conditions govern your use of our mobile application which provides Higher National Diploma
          (HND) students with past questions, answers, and educational courses. By accessing or using the App, you
          agree to be bound by these Terms. If you do not agree with any part of these Terms, you must not use the App.
        </Text>

        <Text style={styles.heading}>A. Acceptance of Terms</Text>
        <Text style={styles.body}>
          1. By downloading, installing, or using the App, you acknowledge that you have read, understood, and agree to
          be bound by these Terms.{'\n'}
          2. Description of Service{'\n'}
          3. EasyLearning provides access to:{'\n'}
          {'   '}• A database of past HND examination questions and their corresponding answers.{'\n'}
          {'   '}• Educational courses and learning materials designed to assist HND students.{'\n'}
          {'   '}• Potentially, other features related to HND studies as may be added.{'\n'}
          4. User Accounts{'\n'}
          {'   '}• You may be required to create a user account to access certain features of the App.{'\n'}
          {'   '}• You are responsible for maintaining the confidentiality of your account credentials.{'\n'}
          {'   '}• You agree to provide accurate and complete information when creating your account.{'\n'}
          {'   '}• You are responsible for all activities that occur under your account.{'\n'}
          {'   '}• We reserve the right to suspend or terminate your account if we believe you have violated these Terms.
        </Text>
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
    paddingTop: 34,
  },
  heading: {
    color: '#30343D',
    fontFamily: FontFamily.poppins.bold,
    fontSize: 16,
    lineHeight: 24,
    marginTop: 24,
  },
  body: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'justify',
  },
});
