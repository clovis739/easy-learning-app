import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AuthDivider } from '@/components/auth/auth-divider';
import { AuthField } from '@/components/auth/auth-field';
import { AuthFooterLink } from '@/components/auth/auth-footer-link';
import { AuthLayout } from '@/components/auth/auth-layout';
import { AuthSelectField } from '@/components/auth/auth-select-field';
import { LoadingDialog } from '@/components/auth/loading-dialog';
import { SocialAuthButton, socialIcons } from '@/components/auth/social-auth-button';
import { PrimaryButton } from '@/components/ui/primary-button';
import {
  schoolOptions,
  validateEmail,
  validateFullName,
  validatePassword,
  validateSchool,
} from '@/constants/auth';
import { Color, FontFamily } from '@/constants/theme';

type SignupErrors = {
  email?: string;
  exam?: string;
  fullName?: string;
  password?: string;
  terms?: string;
};

export function SignupScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [fullName, setFullName] = useState('');
  const [exam, setExam] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});

  function validateForm() {
    const nextErrors: SignupErrors = {
      fullName: validateFullName(fullName),
      exam: validateSchool(exam),
      email: validateEmail(email),
      password: validatePassword(password),
      terms: hasAcceptedTerms ? '' : 'Accept the terms and conditions.',
    };

    setErrors(nextErrors);

    return !Object.values(nextErrors).some(Boolean);
  }

  function handleSubmit() {
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.replace('/exam-selection');
    }, 1300);
  }

  return (
    <AuthLayout onBack={() => router.back()}>
      <Text style={styles.title}>Create an account</Text>

      <View style={styles.form}>
        <AuthField
          label="Full Name"
          onChangeText={(value) => {
            setFullName(value);
            setErrors((currentErrors) => ({ ...currentErrors, fullName: '' }));
          }}
          placeholder="John Doe"
          textContentType="name"
          value={fullName}
          error={errors.fullName}
        />
        <AuthSelectField
          error={errors.exam}
          label="Select your School"
          onChange={(value) => {
            setExam(value);
            setErrors((currentErrors) => ({ ...currentErrors, exam: '' }));
          }}
          options={schoolOptions}
          placeholder="Choose school"
          value={exam}
        />
        <AuthField
          autoComplete="email"
          error={errors.email}
          keyboardType="email-address"
          label="Email Address"
          onChangeText={(value) => {
            setEmail(value);
            setErrors((currentErrors) => ({ ...currentErrors, email: '' }));
          }}
          placeholder="john43doe@gmail.com"
          textContentType="emailAddress"
          value={email}
        />
        <AuthField
          autoComplete="new-password"
          error={errors.password}
          label="Password"
          onChangeText={(value) => {
            setPassword(value);
            setErrors((currentErrors) => ({ ...currentErrors, password: '' }));
          }}
          placeholder="********"
          secureTextEntry
          textContentType="password"
          value={password}
        />
      </View>

      <Text style={styles.passwordRule}>
        Password should be at least 8 characters & should not include special characters or symbols &
        empty space
      </Text>

      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: hasAcceptedTerms }}
        onPress={() => {
          setHasAcceptedTerms((currentValue) => !currentValue);
          setErrors((currentErrors) => ({ ...currentErrors, terms: '' }));
        }}
        style={styles.termsRow}>
        <View style={[styles.checkbox, hasAcceptedTerms ? styles.checkedBox : undefined]}>
          {hasAcceptedTerms ? <FontAwesome color={Color.white} name="check" size={18} /> : null}
        </View>
        <View style={styles.termsCopy}>
          <Text style={styles.termsText}>Agree to the term & conditions</Text>
          {errors.terms ? <Text style={styles.termsError}>{errors.terms}</Text> : null}
        </View>
      </Pressable>

      <PrimaryButton disabled={isLoading} onPress={handleSubmit}>Sign Up</PrimaryButton>

      <View style={styles.dividerWrap}>
        <AuthDivider />
      </View>

      <View style={styles.socialRow}>
        <SocialAuthButton icon={socialIcons.google} onPress={() => router.replace('/(tabs)')} />
        <SocialAuthButton icon={socialIcons.apple} />
      </View>

      <View style={styles.footerWrap}>
        <AuthFooterLink
          actionLabel="Sign In"
          label="Already have an account?  "
          onPress={() => router.push('/sign-in')}
        />
      </View>

      <LoadingDialog visible={isLoading} />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    color: Color.black,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 28,
    lineHeight: 36,
    marginBottom: 14,
    textAlign: 'center',
  },
  form: {
    gap: 8,
  },
  passwordRule: {
    color: '#FF9B9B',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 8,
  },
  termsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
    marginTop: 12,
  },
  checkbox: {
    alignItems: 'center',
    borderColor: Color.primary,
    borderWidth: 1,
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  checkedBox: {
    backgroundColor: Color.primary,
  },
  termsCopy: {
    flex: 1,
  },
  termsText: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  termsError: {
    color: '#E86C6C',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  dividerWrap: {
    marginTop: 12,
  },
  socialRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 62,
    justifyContent: 'center',
    marginTop: 14,
  },
  footerWrap: {
    marginTop: 14,
  },
});
