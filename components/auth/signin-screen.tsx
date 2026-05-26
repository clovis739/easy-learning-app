import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AuthField } from '@/components/auth/auth-field';
import { AuthFooterLink } from '@/components/auth/auth-footer-link';
import { AuthLayout } from '@/components/auth/auth-layout';
import { SocialAuthButton, socialIcons } from '@/components/auth/social-auth-button';
import { PrimaryButton } from '@/components/ui/primary-button';
import { validateEmail, validatePassword } from '@/constants/auth';
import { Color, FontFamily } from '@/constants/theme';

type SigninErrors = {
  email?: string;
  password?: string;
};

export function SigninScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<SigninErrors>({});

  function handleSubmit() {
    const nextErrors: SigninErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    router.replace('/(tabs)');
  }

  return (
    <AuthLayout onBack={() => router.back()}>
      <Text style={styles.title}>Welcome Back</Text>

      <View style={styles.form}>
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
          autoComplete="current-password"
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

      <Pressable accessibilityRole="button" onPress={() => router.push('/forgot-password')}>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </Pressable>

      <PrimaryButton onPress={handleSubmit}>Sign In</PrimaryButton>

      <View style={styles.socialIntro}>
        <Text style={styles.or}>Or</Text>
        <Text style={styles.signInWith}>Sign In with</Text>
      </View>

      <View style={styles.wideSocials}>
        <SocialAuthButton icon={socialIcons.google} label="Google" mode="wide" />
        <SocialAuthButton icon={socialIcons.apple} label="ICloud" mode="wide" />
      </View>

      <View style={styles.footerWrap}>
        <AuthFooterLink
          actionLabel="Sign Up"
          label="Don't have an account?  "
          onPress={() => router.push('/sign-up')}
        />
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    color: Color.black,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 32,
    lineHeight: 42,
    marginBottom: 54,
    textAlign: 'center',
  },
  form: {
    gap: 24,
  },
  forgot: {
    color: Color.primary,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 22,
    marginTop: 18,
    textAlign: 'right',
    textDecorationLine: 'underline',
  },
  socialIntro: {
    alignItems: 'center',
    marginTop: 16,
  },
  or: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 26,
  },
  signInWith: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 17,
    lineHeight: 24,
  },
  wideSocials: {
    gap: 12,
    marginTop: 14,
  },
  footerWrap: {
    marginTop: 16,
  },
});
