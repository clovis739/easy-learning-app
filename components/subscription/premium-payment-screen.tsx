import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { PaymentStatusModal } from '@/components/subscription/payment-status-modal';
import { PrimaryButton } from '@/components/ui/primary-button';
import { paymentMethods, subscriptionPlans, validateCameroonMobileMoneyPhone } from '@/constants/subscription';
import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';
import { useSubscription } from '@/contexts/subscription-context';

export function PremiumPaymentScreen() {
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();
  const [cardName, setCardName] = useState('JOHN DOE');
  const [cardNumber, setCardNumber] = useState('****  -  ****  -  ****  -  ****');
  const [expiryDate, setExpiryDate] = useState('06/12/2024');
  const [cvvDate, setCvvDate] = useState('06/12/2024');
  const [mobileName, setMobileName] = useState('');
  const [mobilePhone, setMobilePhone] = useState('+237');
  const [saveDetails, setSaveDetails] = useState(true);
  const approvalTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const {
    approvePayment,
    billingCycle,
    paymentMethod,
    paymentStatus,
    resetPaymentStatus,
    setPaymentMethod,
    setPaymentStatus,
  } = useSubscription();
  const selectedMethod = paymentMethods.find((method) => method.id === paymentMethod) ?? paymentMethods[0];
  const plan = subscriptionPlans[billingCycle];
  const phoneValidation = validateCameroonMobileMoneyPhone(paymentMethod, mobilePhone);
  const canConfirmPayment = selectedMethod.acceptsCard || phoneValidation.isValid;

  useEffect(
    () => () => {
      if (approvalTimer.current) {
        clearTimeout(approvalTimer.current);
      }
    },
    [],
  );

  const closeStatus = () => {
    resetPaymentStatus();

    if (paymentStatus === 'approved') {
      router.replace('/corrections');
    }
  };

  const confirmPayment = () => {
    if (!canConfirmPayment) {
      return;
    }

    // A real payment provider response can replace this mock approval.
    setPaymentStatus('pending');
    approvalTimer.current = setTimeout(approvePayment, 700);
  };

  const addNewCard = () => {
    setCardName('');
    setCardNumber('');
    setExpiryDate('');
    setCvvDate('');
    setSaveDetails(false);
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <PageTitleHeader title="Premium Plan" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.methodRow}>
          {paymentMethods.map((method) => {
            const isActive = paymentMethod === method.id;

            return (
              <Pressable
                accessibilityLabel={`Pay with ${method.label}`}
                accessibilityRole="button"
                key={method.id}
                onPress={() => setPaymentMethod(method.id)}
                style={styles.methodButton}>
                <View style={[styles.methodLogoBox, isActive ? styles.activeMethodLogoBox : undefined]}>
                  <Image contentFit="contain" source={method.image} style={styles.methodLogo} />
                </View>
                <View style={[styles.indicator, isActive ? styles.indicatorActive : undefined]} />
              </Pressable>
            );
          })}
        </View>

        {selectedMethod.acceptsCard ? (
          <View style={styles.formBlock}>
            <Text style={[styles.sectionLabel, { color: theme.text }]}>{t('NAME ON CARD')}</Text>

            <View style={styles.underlinedInputRow}>
              <FontAwesome color="#3D3D3D" name="user-o" size={24} />
              <TextInput onChangeText={setCardName} value={cardName} style={styles.underlinedInput} />
            </View>

            <View style={styles.underlinedInputRow}>
              <FontAwesome color="#808080" name="credit-card" size={24} />
              <TextInput keyboardType="number-pad" onChangeText={setCardNumber} value={cardNumber} style={styles.mutedInput} />
            </View>

            <View style={styles.dateGrid}>
              <DateField onChangeText={setExpiryDate} value={expiryDate} />
              <DateField onChangeText={setCvvDate} value={cvvDate} />
            </View>

            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: saveDetails }}
              onPress={() => setSaveDetails((current) => !current)}
              style={styles.saveRow}>
              <FontAwesome color={saveDetails ? Color.primary : '#AFAFAF'} name={saveDetails ? 'check-circle-o' : 'circle-o'} size={28} />
              <Text style={[styles.saveText, { color: theme.text }]}>{t('Save my details for future purchase')}</Text>
            </Pressable>

            <Pressable accessibilityRole="button" onPress={addNewCard} style={styles.addCardRow}>
              <View style={styles.addBox}>
                <Text style={styles.addIcon}>+</Text>
              </View>
              <Text style={[styles.addText, { color: theme.text }]}>{t('Add new credit or debit card')}</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.mobileMoneyBlock}>
            <Image contentFit="contain" source={selectedMethod.image} style={styles.largeProviderLogo} />
            <LabeledInput label={t('Name')} onChangeText={setMobileName} placeholder={t('Name')} value={mobileName} />
            <LabeledInput keyboardType="phone-pad" label={t('Tel')} onChangeText={setMobilePhone} placeholder="+237" value={mobilePhone} />
            {phoneValidation.error ? <Text style={styles.validationError}>{t(phoneValidation.error)}</Text> : null}
          </View>
        )}

        <View style={styles.buttonWrap}>
          <PrimaryButton disabled={!canConfirmPayment} labelStyle={styles.confirmLabel} onPress={confirmPayment} style={styles.confirmButton}>
            {t('Confirm Payment of')} {plan.paymentAmount}
          </PrimaryButton>
        </View>
      </ScrollView>

      {paymentStatus !== 'idle' ? (
        <PaymentStatusModal onClose={closeStatus} status={paymentStatus} visible />
      ) : null}
    </View>
  );
}

type DateFieldProps = {
  onChangeText: (value: string) => void;
  value: string;
};

function DateField({ onChangeText, value }: DateFieldProps) {
  const { t } = useAppPreferences();

  return (
    <View style={styles.dateField}>
      <Text style={styles.dateLabel}>{t('Validation date')}</Text>
      <View style={styles.dateInputRow}>
        <FontAwesome color="#808080" name="calendar-o" size={24} />
        <TextInput keyboardType="numbers-and-punctuation" onChangeText={onChangeText} value={value} style={styles.dateInput} />
      </View>
    </View>
  );
}

type LabeledInputProps = {
  keyboardType?: 'default' | 'phone-pad';
  label: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  value: string;
};

function LabeledInput({ keyboardType = 'default', label, onChangeText, placeholder, value }: LabeledInputProps) {
  return (
    <View style={styles.labeledInputRow}>
      <Text style={styles.labeledInputLabel}>{label} :</Text>
      <TextInput
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#777777"
        style={styles.boxInput}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  content: {
    paddingBottom: 46,
    paddingHorizontal: 36,
    paddingTop: 40,
  },
  methodRow: {
    flexDirection: 'row',
    gap: 14,
    justifyContent: 'center',
  },
  methodButton: {
    alignItems: 'center',
    flex: 1,
  },
  methodLogoBox: {
    alignItems: 'center',
    borderColor: 'transparent',
    borderRadius: 8,
    borderWidth: 1.5,
    height: 48,
    justifyContent: 'center',
    width: '100%',
  },
  activeMethodLogoBox: {
    borderColor: Color.primary,
  },
  methodLogo: {
    height: 38,
    width: '88%',
  },
  indicator: {
    borderLeftColor: 'transparent',
    borderLeftWidth: 18,
    borderRightColor: 'transparent',
    borderRightWidth: 18,
    borderTopColor: 'transparent',
    borderTopWidth: 0,
    height: 0,
    marginTop: 12,
    width: 0,
  },
  indicatorActive: {
    borderBottomColor: Color.secondary,
    borderBottomWidth: 18,
  },
  formBlock: {
    marginTop: 50,
  },
  sectionLabel: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 14,
    marginBottom: 28,
  },
  underlinedInputRow: {
    alignItems: 'center',
    borderBottomColor: '#AFAFAF',
    borderBottomWidth: 2,
    flexDirection: 'row',
    gap: 18,
    height: 56,
  },
  underlinedInput: {
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 15,
  },
  mutedInput: {
    color: '#777777',
    flex: 1,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    letterSpacing: 2,
  },
  dateGrid: {
    flexDirection: 'row',
    gap: 24,
    marginTop: 26,
  },
  dateField: {
    flex: 1,
  },
  dateLabel: {
    color: Color.black,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 15,
  },
  dateInputRow: {
    alignItems: 'center',
    borderBottomColor: '#AFAFAF',
    borderBottomWidth: 2,
    flexDirection: 'row',
    gap: 14,
    height: 58,
  },
  dateInput: {
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 15,
  },
  saveRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 14,
    marginTop: 30,
  },
  saveText: {
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
  },
  addCardRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    marginTop: 50,
  },
  addBox: {
    alignItems: 'center',
    borderColor: '#D5D5D5',
    borderRadius: 8,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 52,
  },
  addIcon: {
    color: '#0B3B79',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 30,
    lineHeight: 34,
  },
  addText: {
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 25,
  },
  mobileMoneyBlock: {
    alignItems: 'center',
    marginTop: 42,
  },
  largeProviderLogo: {
    height: 78,
    marginBottom: 34,
    width: 190,
  },
  labeledInputRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 22,
    marginBottom: 16,
    width: '100%',
  },
  labeledInputLabel: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 15,
    width: 72,
  },
  boxInput: {
    backgroundColor: '#DDDDDD',
    borderRadius: 6,
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 16,
    height: 54,
    paddingHorizontal: 18,
  },
  validationError: {
    alignSelf: 'stretch',
    color: Color.error,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 12,
    lineHeight: 17,
    marginLeft: 94,
    marginTop: -6,
  },
  buttonWrap: {
    alignSelf: 'center',
    marginTop: 64,
    width: '86%',
  },
  confirmButton: {
    minHeight: 56,
    paddingHorizontal: 18,
  },
  confirmLabel: {
    fontFamily: FontFamily.poppins.medium,
    fontSize: 17,
    lineHeight: 24,
  },
});
