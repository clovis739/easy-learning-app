import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';

import { AppSplashScreen } from '@/components/splash/app-splash-screen';
import { ResponsiveAppFrame } from '@/components/ui/responsive-app-frame';
import { FontAsset } from '@/constants/theme';
import { AppPreferencesProvider, useResolvedAppTheme } from '@/contexts/app-preferences-context';
import { DownloadedCoursesProvider } from '@/contexts/downloaded-courses-context';
import { SubscriptionProvider } from '@/contexts/subscription-context';
import { useColorScheme } from '@/hooks/use-color-scheme';

const CUSTOM_SPLASH_MAX_MS = 5000;

export const unstable_settings = {
  anchor: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts(FontAsset);
  const [splashFinished, setSplashFinished] = useState(false);

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  useEffect(() => {
    if (!fontsLoaded || splashFinished) {
      return;
    }

    // Keep the branded splash bounded even if an animation callback is delayed.
    const timer = setTimeout(() => setSplashFinished(true), CUSTOM_SPLASH_MAX_MS);

    return () => clearTimeout(timer);
  }, [fontsLoaded, splashFinished]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AppPreferencesProvider>
      <RootLayoutContent splashFinished={splashFinished} setSplashFinished={setSplashFinished} />
    </AppPreferencesProvider>
  );
}

type RootLayoutContentProps = {
  setSplashFinished: (value: boolean) => void;
  splashFinished: boolean;
};

function RootLayoutContent({ setSplashFinished, splashFinished }: RootLayoutContentProps) {
  const colorScheme = useColorScheme();
  const resolvedColorScheme = useResolvedAppTheme() ?? colorScheme;

  return (
    <ThemeProvider value={resolvedColorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <SubscriptionProvider>
        <DownloadedCoursesProvider>
          <ResponsiveAppFrame>
            {splashFinished ? (
              <Stack
                screenOptions={{
                  animation: 'slide_from_right',
                  animationDuration: 260,
                  animationMatchesGesture: true,
                  gestureEnabled: true,
                }}>
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="welcome" options={{ headerShown: false }} />
                <Stack.Screen name="sign-up" options={{ headerShown: false }} />
                <Stack.Screen name="sign-in" options={{ headerShown: false }} />
                <Stack.Screen name="forgot-password" options={{ headerShown: false }} />
                <Stack.Screen name="exam-selection" options={{ headerShown: false }} />
                <Stack.Screen name="specialities" options={{ headerShown: false }} />
                <Stack.Screen name="notifications" options={{ headerShown: false }} />
                <Stack.Screen name="downloads" options={{ headerShown: false }} />
                <Stack.Screen name="edit-profile" options={{ headerShown: false }} />
                <Stack.Screen name="account-security" options={{ headerShown: false }} />
                <Stack.Screen name="app-language" options={{ headerShown: false }} />
                <Stack.Screen name="contact-us" options={{ headerShown: false }} />
                <Stack.Screen name="help-support" options={{ headerShown: false }} />
                <Stack.Screen name="invite-friends" options={{ headerShown: false }} />
                <Stack.Screen name="rate-us" options={{ headerShown: false }} />
                <Stack.Screen name="profile-settings" options={{ headerShown: false }} />
                <Stack.Screen name="about-us" options={{ headerShown: false }} />
                <Stack.Screen name="faq" options={{ headerShown: false }} />
                <Stack.Screen name="privacy-policies" options={{ headerShown: false }} />
                <Stack.Screen name="terms-conditions" options={{ headerShown: false }} />
                <Stack.Screen name="contact-chat" options={{ headerShown: false }} />
                <Stack.Screen name="notification-settings" options={{ headerShown: false }} />
                <Stack.Screen name="app-appearance" options={{ headerShown: false }} />
                <Stack.Screen name="chatbot" options={{ headerShown: false }} />
                <Stack.Screen name="subscription-plan" options={{ headerShown: false }} />
                <Stack.Screen name="premium-payment" options={{ headerShown: false }} />
                <Stack.Screen name="past-question" options={{ headerShown: false }} />
                <Stack.Screen name="course-detail" options={{ headerShown: false }} />
                <Stack.Screen name="course-content" options={{ headerShown: false }} />
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
              </Stack>
            ) : (
              <AppSplashScreen onFinish={() => setSplashFinished(true)} />
            )}
          </ResponsiveAppFrame>
        </DownloadedCoursesProvider>
      </SubscriptionProvider>
      <StatusBar style={resolvedColorScheme === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}
