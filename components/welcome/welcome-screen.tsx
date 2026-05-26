import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EasyLearningLogo } from '@/components/brand/easy-learning-logo';
import { BrandShape } from '@/components/ui/brand-shape';
import { PrimaryButton } from '@/components/ui/primary-button';
import { Color, FontFamily } from '@/constants/theme';

export function WelcomeScreen() {
  function handleGetStarted() {
    router.push('/sign-up');
  }

  return (
    <View style={styles.screen}>
      <BrandShape variant="topCurve" />
      <BrandShape variant="corner" />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.logoWrap}>
          <EasyLearningLogo color={Color.white} size="sm" />
        </View>

        <View style={styles.content}>
          <View style={styles.copy}>
            <Text style={styles.title}>Welcome !</Text>
            <Text style={styles.body}>
              We are happy to have you here.{' '}
              <Text style={styles.highlight}>EasyLearning</Text> accompanies in the preparation of
              your exams
            </Text>
          </View>

          <View style={styles.buttonWrap}>
            <PrimaryButton onPress={handleGetStarted}>Let&apos;s Get Started</PrimaryButton>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
    overflow: 'hidden',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 42,
  },
  logoWrap: {
    marginTop: 48,
  },
  content: {
    flex: 1,
    paddingBottom: 184,
    paddingTop: 142,
  },
  copy: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 42,
    letterSpacing: 0,
    lineHeight: 52,
    marginBottom: 10,
  },
  body: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 17,
    letterSpacing: 0,
    lineHeight: 25,
    maxWidth: 330,
    textAlign: 'center',
  },
  highlight: {
    color: Color.primary,
  },
  buttonWrap: {
    alignSelf: 'stretch',
    marginTop: 24,
  },
});
