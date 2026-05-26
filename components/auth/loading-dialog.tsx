import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type LoadingDialogProps = {
  visible: boolean;
};

export function LoadingDialog({ visible }: LoadingDialogProps) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <ActivityIndicator color="#138FD3" size="large" />
          <Text style={styles.label}>Signing in...</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(18, 18, 18, 0.18)',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 45,
  },
  card: {
    alignItems: 'center',
    backgroundColor: Color.background,
    borderRadius: 6,
    gap: 30,
    minHeight: 242,
    justifyContent: 'center',
    padding: 32,
    width: '100%',
  },
  label: {
    color: Color.black,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 26,
    lineHeight: 34,
  },
});
