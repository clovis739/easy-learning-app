import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AuthField } from '@/components/auth/auth-field';
import { AuthLayout } from '@/components/auth/auth-layout';
import { OtpCodeField } from '@/components/auth/otp-code-field';
import { RecoveryFooter } from '@/components/auth/recovery-footer';
import { PrimaryButton } from '@/components/ui/primary-button';
import { validateEmail, validatePassword } from '@/constants/auth';
import { Color, FontFamily } from '@/constants/theme';

type RecoveryStep = 'email' | 'otp' | 'password' | 'success';

export function ForgotPasswordScreen() {
  const [step, setStep] = useState<RecoveryStep>('email');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [otpCode, setOtpCode] = useState('308149');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  function maskedEmail() {
    const [, domain = 'gmail.com'] = email.split('@');
    return `********@${domain || 'gmail.com'}`;
  }

  function handleEmailSubmit() {
    const nextError = validateEmail(email);
    setEmailError(nextError);

    if (!nextError) {
      setStep('otp');
    }
  }

  function handleOtpSubmit() {
    if (otpCode.length === 6) {
      setStep('password');
    }
  }

  function handlePasswordSubmit() {
    const nextError = validatePassword(newPassword);

    if (nextError) {
      setPasswordError(nextError);
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }

    setPasswordError('');
    setStep('success');
  }

  return (
    <AuthLayout
      bottomShapeStyle={styles.recoveryBottomShape}
      onBack={() => (step === 'email' ? router.back() : setStep('email'))}>
      {step === 'email' ? (
        <View style={styles.stage}>
          <RecoveryHeader
            title="Forgot password"
            subtitle={`A verification code has been sent to\n${maskedEmail()}`}
          />
          <View style={styles.form}>
            <AuthField
              autoComplete="email"
              error={emailError}
              keyboardType="email-address"
              label="Email Address"
              onChangeText={(value) => {
                setEmail(value);
                setEmailError('');
              }}
              placeholder="john43doe@gmail.com"
              textContentType="emailAddress"
              value={email}
            />
          </View>
          <View style={styles.primaryAction}>
            <PrimaryButton onPress={handleEmailSubmit}>Verify</PrimaryButton>
          </View>
          <RecoveryFooter
            actionLabel="Sign Up"
            label="Go back to  "
            onPress={() => router.push('/sign-up')}
          />
        </View>
      ) : null}

      {step === 'otp' ? (
        <View style={styles.stage}>
          <RecoveryHeader
            title="OTP verification"
            subtitle={`A verification code has been sent to\n${maskedEmail()}`}
          />
          <View style={styles.otpWrap}>
            <OtpCodeField onChange={setOtpCode} value={otpCode} />
            <Text style={styles.resendText}>
              Re-send code in <Text style={styles.resendSeconds}>45</Text> sec.
            </Text>
          </View>
          <View style={styles.primaryAction}>
            <PrimaryButton onPress={handleOtpSubmit}>Verify</PrimaryButton>
          </View>
          <RecoveryFooter
            actionLabel="Sign Up"
            label="Go back to  "
            onPress={() => router.push('/sign-up')}
          />
        </View>
      ) : null}

      {step === 'password' ? (
        <View style={styles.stage}>
          <RecoveryHeader
            title="New  Password"
            subtitle={'Enter a new password for your account\nbelow. Make sure it is secure and easy to\nremember.'}
          />
          <View style={styles.form}>
            <AuthField
              autoComplete="new-password"
              error={passwordError}
              label="New Password"
              onChangeText={(value) => {
                setNewPassword(value);
                setPasswordError('');
              }}
              placeholder="********"
              secureTextEntry
              textContentType="newPassword"
              value={newPassword}
            />
            <AuthField
              autoComplete="new-password"
              label="Confirm New Password"
              onChangeText={(value) => {
                setConfirmPassword(value);
                setPasswordError('');
              }}
              placeholder="********"
              secureTextEntry
              textContentType="newPassword"
              value={confirmPassword}
            />
          </View>
          <View style={styles.saveAction}>
            <PrimaryButton onPress={handlePasswordSubmit}>Save new password</PrimaryButton>
          </View>
        </View>
      ) : null}

      {step === 'success' ? (
        <View style={styles.successStage}>
          <View style={styles.successContent}>
            <View style={styles.successIcon}>
              <FontAwesome color={Color.white} name="check" size={112} />
            </View>
            <View style={styles.successCopy}>
              <Text style={styles.successTitle}>You&apos;re all set</Text>
              <Text style={styles.successSubtitle}>Your password has been successfully updated</Text>
            </View>
          </View>
          <View style={styles.successButtonWrap}>
            <PrimaryButton onPress={() => router.replace('/sign-in')}>Continue</PrimaryButton>
          </View>
        </View>
      ) : null}
    </AuthLayout>
  );
}

function RecoveryHeader({ subtitle, title }: { subtitle: string; title: string }) {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    flex: 1,
    paddingTop: 0,
  },
  recoveryBottomShape: {
    bottom: -48,
    height: 218,
    right: -48,
    width: 238,
  },
  header: {
    alignItems: 'center',
    gap: 12,
    marginBottom: 32,
  },
  title: {
    color: Color.black,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 28,
    lineHeight: 36,
    textAlign: 'center',
  },
  subtitle: {
    color: '#969696',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  form: {
    gap: 18,
  },
  primaryAction: {
    marginBottom: 22,
    marginTop: 78,
  },
  saveAction: {
    marginTop: 24,
  },
  otpWrap: {
    alignItems: 'center',
    gap: 16,
    marginTop: 30,
  },
  resendText: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  resendSeconds: {
    color: Color.primary,
  },
  successStage: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 76,
  },
  successContent: {
    alignItems: 'center',
  },
  successIcon: {
    alignItems: 'center',
    backgroundColor: Color.secondary,
    borderRadius: 999,
    height: 172,
    justifyContent: 'center',
    marginBottom: 86,
    width: 172,
  },
  successCopy: {
    alignItems: 'center',
    marginBottom: 22,
  },
  successButtonWrap: {
    alignSelf: 'stretch',
  },
  successTitle: {
    color: Color.black,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 28,
    lineHeight: 36,
    textAlign: 'center',
  },
  successSubtitle: {
    color: '#969696',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 14,
    lineHeight: 20,
    maxWidth: 260,
    textAlign: 'center',
  },
});
