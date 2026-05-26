import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { Modal, Pressable, Share, StyleSheet, Text, View } from 'react-native';

import type { PaperItem } from '@/constants/papers';
import { Color, FontFamily } from '@/constants/theme';

type PaperShareSheetProps = {
  onClose: () => void;
  paper: PaperItem | null;
  visible: boolean;
};

const shareTargets = [
  { id: 'copy', label: 'Copy link', icon: 'copy', color: '#9B9B9B' },
  { id: 'facebook', label: 'Facebook', icon: 'facebook', color: '#1877F2' },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'whatsapp', color: '#25D366' },
  { id: 'x', label: 'X', icon: 'twitter', color: '#111111' },
  { id: 'instagram', label: 'Instagram', icon: 'instagram', color: '#E4405F' },
] as const;

export function PaperShareSheet({ onClose, paper, visible }: PaperShareSheetProps) {
  async function sharePaper() {
    if (!paper) {
      return;
    }

    await Share.share({
      message: `${paper.title}\n${paper.pdfUri}`,
      title: paper.title,
      url: paper.pdfUri,
    });
  }

  return (
    <Modal animationType="slide" onRequestClose={onClose} transparent visible={visible}>
      <Pressable accessibilityLabel="Close share sheet" accessibilityRole="button" onPress={onClose} style={styles.backdrop} />
      <View style={styles.sheet}>
        <Text style={styles.title}>Share link with</Text>

        <View style={styles.peopleRow}>
          {Array.from({ length: 4 }, (_, index) => (
            <Pressable accessibilityRole="button" key={index} onPress={sharePaper} style={styles.personWrap}>
              <Image contentFit="cover" source={require('@/assets/images/slide2.png')} style={styles.personImage} />
              <View style={styles.whatsappBadge}>
                <FontAwesome color={Color.white} name="whatsapp" size={10} />
              </View>
            </Pressable>
          ))}
          <Pressable accessibilityRole="button" onPress={sharePaper} style={styles.moreCircle}>
            <FontAwesome color="#9B9B9B" name="ellipsis-h" size={22} />
          </Pressable>
        </View>

        <View style={styles.dividerRow}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>or share with</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.socialRow}>
          {shareTargets.map((target) => (
            <Pressable accessibilityRole="button" key={target.id} onPress={sharePaper} style={styles.socialItem}>
              <View style={styles.socialCircle}>
                <FontAwesome color={target.color} name={target.icon} size={24} />
              </View>
              {target.id === 'copy' ? <Text style={styles.copyText}>{target.label}</Text> : null}
            </Pressable>
          ))}
        </View>

        <Pressable accessibilityRole="button" onPress={sharePaper} style={styles.sendButton}>
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
    flex: 1,
  },
  sheet: {
    backgroundColor: Color.background,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    bottom: 0,
    left: 0,
    paddingBottom: 34,
    paddingHorizontal: 28,
    paddingTop: 18,
    position: 'absolute',
    right: 0,
  },
  title: {
    color: Color.black,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
  },
  peopleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    marginTop: 30,
  },
  personWrap: {
    position: 'relative',
  },
  personImage: {
    borderRadius: 999,
    height: 50,
    width: 50,
  },
  whatsappBadge: {
    alignItems: 'center',
    backgroundColor: '#25D366',
    borderColor: Color.white,
    borderRadius: 999,
    borderWidth: 1,
    bottom: 0,
    height: 16,
    justifyContent: 'center',
    position: 'absolute',
    right: 0,
    width: 16,
  },
  moreCircle: {
    alignItems: 'center',
    borderColor: '#9B9B9B',
    borderRadius: 999,
    borderWidth: 1,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  dividerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    marginTop: 30,
  },
  divider: {
    backgroundColor: '#D9D9D9',
    flex: 1,
    height: 1,
  },
  dividerText: {
    color: '#8F8F8F',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 13,
    lineHeight: 20,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 28,
  },
  socialItem: {
    alignItems: 'center',
    width: 54,
  },
  socialCircle: {
    alignItems: 'center',
    borderColor: '#D9D9D9',
    borderRadius: 999,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  copyText: {
    color: '#8F8F8F',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 6,
    textAlign: 'center',
  },
  sendButton: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: 48,
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: 28,
  },
  sendText: {
    color: Color.white,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 15,
    lineHeight: 22,
  },
});
