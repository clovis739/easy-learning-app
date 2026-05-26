import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EasyLearningLogo } from '@/components/brand/easy-learning-logo';
import { ExamOptionButton } from '@/components/exam/exam-option-button';
import { BrandShape } from '@/components/ui/brand-shape';
import { PrimaryButton } from '@/components/ui/primary-button';
import { Color } from '@/constants/theme';

type ExamType = 'BTS' | 'HND';

export function ExamSelectionScreen() {
  const [selectedExam, setSelectedExam] = useState<ExamType>('HND');

  function handleNext() {
    router.replace('/specialities');
  }

  return (
    <View style={styles.screen}>
      <BrandShape variant="topCurve" />
      <BrandShape variant="corner" style={styles.bottomShape} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.logoWrap}>
          <EasyLearningLogo color={Color.white} size="sm" />
        </View>

        <View style={styles.content}>
          <View style={styles.optionRow}>
            <ExamOptionButton
              isActive={selectedExam === 'HND'}
              label="HND"
              onPress={() => setSelectedExam('HND')}
            />
            <ExamOptionButton
              isActive={selectedExam === 'BTS'}
              label="BTS"
              onPress={() => setSelectedExam('BTS')}
            />
          </View>

          <View style={styles.buttonWrap}>
            <PrimaryButton onPress={handleNext}>Next</PrimaryButton>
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
    paddingHorizontal: 48,
    zIndex: 1,
  },
  logoWrap: {
    marginTop: 54,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 174,
    paddingTop: 256,
  },
  optionRow: {
    flexDirection: 'row',
    gap: 46,
    justifyContent: 'center',
  },
  buttonWrap: {
    alignSelf: 'stretch',
    marginTop: 260,
  },
  bottomShape: {
    bottom: -54,
    height: 190,
    right: -46,
    width: 210,
  },
});
