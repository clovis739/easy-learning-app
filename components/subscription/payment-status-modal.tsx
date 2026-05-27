import FontAwesome from '@expo/vector-icons/FontAwesome';
import { ActivityIndicator, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences } from '@/contexts/app-preferences-context';
import type { PaymentStatus } from '@/contexts/subscription-context';

type PaymentStatusModalProps = {
  onClose: () => void;
  status: Exclude<PaymentStatus, 'idle'>;
  visible: boolean;
};

const statusCopy = {
  approved: 'Transaction approved.',
  failed: 'Transaction failed, Please try again',
  pending: 'Transaction pending',
};

export function PaymentStatusModal({ onClose, status, visible }: PaymentStatusModalProps) {
  const { t } = useAppPreferences();
  const isPending = status === 'pending';
  const isFailed = status === 'failed';

  return (
    <Modal animationType="fade" transparent visible={visible}>
      <Pressable accessibilityRole="button" onPress={onClose} style={styles.overlay}>
        <Pressable style={styles.card}>
          <View style={[styles.iconCircle, isFailed ? styles.failedCircle : undefined]}>
            {isPending ? (
              <ActivityIndicator color={Color.white} size="large" />
            ) : (
              <FontAwesome color={Color.white} name={isFailed ? 'times' : 'check'} size={72} />
            )}
          </View>
          <Text style={styles.message}>{t(statusCopy[status])}</Text>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.68)',
    flex: 1,
    justifyContent: 'center',
    padding: 34,
  },
  card: {
    alignItems: 'center',
    backgroundColor: Color.white,
    borderRadius: 22,
    maxWidth: 390,
    minHeight: 292,
    paddingHorizontal: 26,
    paddingVertical: 54,
    width: '100%',
  },
  iconCircle: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 62,
    height: 124,
    justifyContent: 'center',
    width: 124,
  },
  failedCircle: {
    backgroundColor: '#F00000',
  },
  message: {
    color: '#646464',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 26,
    marginTop: 40,
    textAlign: 'center',
  },
});
