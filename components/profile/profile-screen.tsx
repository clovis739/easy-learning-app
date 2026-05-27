import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProfileMenuRow } from '@/components/profile/profile-menu-row';
import { profileMenuItems, profileUser } from '@/constants/profile';
import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

export function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { languageLabel } = useAppPreferences();
  const theme = useAppThemeColors();

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 30 }]} showsVerticalScrollIndicator={false}>
        <Text style={[styles.pageTitle, { color: theme.text }]}>Profile</Text>

        <View style={[styles.hero, { borderBottomColor: theme.border }]}>
          <Image contentFit="cover" source={profileUser.avatar} style={styles.avatar} />
          <Text style={[styles.name, { color: theme.text }]}>{profileUser.name}</Text>
          <Text style={[styles.email, { color: theme.mutedText }]}>{profileUser.email}</Text>
        </View>

        <View style={styles.menu}>
          {profileMenuItems.map((item) => (
            <ProfileMenuRow
              icon={item.icon}
              key={item.id}
              onPress={() => router.push(item.route)}
              title={item.title}
              value={item.id === 'language' ? languageLabel : undefined}
            />
          ))}
          <ProfileMenuRow danger icon="sign-out" onPress={() => router.replace('/sign-in')} title="Log Out" />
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
    paddingBottom: 130,
  },
  pageTitle: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 28,
    lineHeight: 38,
    textAlign: 'center',
  },
  hero: {
    alignItems: 'center',
    borderBottomColor: '#EAF1F8',
    borderBottomWidth: 1,
    marginTop: 42,
    paddingBottom: 34,
  },
  avatar: {
    borderRadius: 999,
    height: 150,
    width: 150,
  },
  name: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 25,
    lineHeight: 34,
    marginTop: 20,
  },
  email: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6,
  },
  menu: {
    marginTop: 0,
  },
});
