import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { PrimaryButton } from '@/components/ui/primary-button';
import { subscriptionPlans } from '@/constants/subscription';
import { Color, FontFamily, Shadow } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';
import { type BillingCycle, useSubscription } from '@/contexts/subscription-context';

type SubscriptionPlanScreenProps = {
  title?: string;
};

export function SubscriptionPlanScreen({ title = 'Subscription Plan' }: SubscriptionPlanScreenProps) {
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();
  const { billingCycle, setBillingCycle } = useSubscription();
  const plan = subscriptionPlans[billingCycle];

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <PageTitleHeader title={title} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.segment}>
          {(['monthly', 'yearly'] as BillingCycle[]).map((cycle) => {
            const isActive = billingCycle === cycle;

            return (
              <Pressable
                accessibilityRole="button"
                key={cycle}
                onPress={() => setBillingCycle(cycle)}
                style={[styles.segmentButton, isActive ? styles.segmentButtonActive : undefined]}>
                <Text style={[styles.segmentLabel, isActive ? styles.segmentLabelActive : undefined]}>
                  {t(cycle === 'monthly' ? 'Monthly' : 'Yearly')}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={[styles.planCard, { backgroundColor: theme.card }]}>
          <View style={styles.popularBadge}>
            <Text style={styles.popularText}>{t('Popular')}</Text>
          </View>

          <Text style={[styles.planTitle, { color: theme.text }]}>{t(plan.title)}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.price}>{plan.displayPrice}</Text>
            <Text style={styles.period}>{plan.period}</Text>
          </View>
          <Text style={styles.savings}>{t(plan.savings)}</Text>

          <View style={styles.divider} />

          <View style={styles.features}>
            {plan.features.map((feature) => (
              <View key={feature} style={styles.featureRow}>
                <Text style={styles.bullet}>{'\u2022'}</Text>
                <Text style={[styles.featureText, { color: theme.text }]}>{t(feature)}</Text>
              </View>
            ))}
          </View>

          <PrimaryButton labelStyle={styles.chooseLabel} onPress={() => router.push('/premium-payment')} style={styles.chooseButton}>
            Choose Plan
          </PrimaryButton>
          <Text style={[styles.trialText, { color: theme.text }]}>{t('Free trial -Valid for 7 days')}</Text>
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
    alignItems: 'center',
    paddingBottom: 48,
    paddingHorizontal: 24,
    paddingTop: 36,
  },
  segment: {
    borderColor: Color.primary,
    borderRadius: 8,
    borderWidth: 1.5,
    flexDirection: 'row',
    height: 52,
    marginBottom: 42,
    overflow: 'hidden',
    width: '72%',
  },
  segmentButton: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  segmentButtonActive: {
    backgroundColor: Color.primary,
  },
  segmentLabel: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 17,
  },
  segmentLabelActive: {
    color: Color.white,
  },
  planCard: {
    borderColor: Color.primary,
    borderRadius: 8,
    borderWidth: 1.5,
    maxWidth: 520,
    paddingBottom: 30,
    paddingHorizontal: 38,
    paddingTop: 48,
    position: 'relative',
    width: '88%',
    ...Shadow.sm,
  },
  popularBadge: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    minWidth: 118,
    paddingVertical: 8,
    position: 'absolute',
    right: 38,
    top: -1,
  },
  popularText: {
    color: Color.white,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 13,
  },
  planTitle: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 20,
    lineHeight: 27,
  },
  priceRow: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    marginTop: 14,
  },
  price: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 48,
    lineHeight: 58,
  },
  period: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 17,
    lineHeight: 32,
    marginLeft: 8,
  },
  savings: {
    color: '#777777',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
  },
  divider: {
    backgroundColor: '#B8B8B8',
    height: 1,
    marginVertical: 30,
  },
  features: {
    gap: 20,
    marginBottom: 38,
  },
  featureRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  bullet: {
    color: '#2A2A2A',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 21,
    lineHeight: 28,
    marginRight: 22,
  },
  featureText: {
    color: '#2A2A2A',
    fontFamily: FontFamily.readexPro.regular,
    fontSize: 15,
  },
  trialText: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 13,
    marginTop: 22,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  chooseButton: {
    minHeight: 54,
  },
  chooseLabel: {
    fontFamily: FontFamily.poppins.medium,
    fontSize: 18,
    lineHeight: 25,
  },
});
