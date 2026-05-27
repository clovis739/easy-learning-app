import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, Share, StyleSheet, Text, TextInput, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { profileUser } from '@/constants/profile';
import { Color, FontFamily } from '@/constants/theme';

export function InviteFriendsScreen() {
  function shareInvite() {
    Share.share({
      message: `Join EasyLearning with my invite code ${profileUser.inviteCode}`,
      title: 'Invite Friends',
    });
  }

  return (
    <View style={styles.screen}>
      <PageTitleHeader title="Invite Friends" />
      <View style={styles.content}>
        <View style={styles.illustration}>
          <FontAwesome color={Color.primary} name="users" size={52} />
        </View>
        <Text style={styles.title}>Invite Your Friends{'\n'}to use our App</Text>
        <Text style={styles.subtitle}>Recommend our apps to your{'\n'}contacts and friends.</Text>

        <TextInput placeholder="Enter email address of friend" placeholderTextColor="#9AA3B2" style={styles.input} />

        <View style={styles.codeRow}>
          <Text style={styles.code}>{profileUser.inviteCode}</Text>
          <FontAwesome color="#9AA3B2" name="copy" size={14} />
        </View>
        <Text style={styles.codeLabel}>Your invite code</Text>

        <Pressable accessibilityRole="button" onPress={shareInvite} style={styles.button}>
          <Text style={styles.buttonText}>Yes Logout</Text>
        </Pressable>
      </View>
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
    paddingHorizontal: 40,
    paddingTop: 110,
  },
  illustration: {
    alignItems: 'center',
    backgroundColor: '#E8FBF7',
    borderRadius: 999,
    height: 82,
    justifyContent: 'center',
    width: 82,
  },
  title: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 21,
    lineHeight: 29,
    marginTop: 68,
    textAlign: 'center',
  },
  subtitle: {
    color: '#B4BAC5',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#EEF2F6',
    borderRadius: 8,
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    height: 48,
    marginTop: 30,
    paddingHorizontal: 28,
    width: 230,
  },
  codeRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    marginTop: 30,
  },
  code: {
    color: '#FF3B30',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  codeLabel: {
    color: '#B4BAC5',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 13,
    lineHeight: 18,
  },
  button: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: 48,
    justifyContent: 'center',
    marginTop: 30,
    width: 274,
  },
  buttonText: {
    color: Color.white,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 15,
    lineHeight: 22,
  },
});
