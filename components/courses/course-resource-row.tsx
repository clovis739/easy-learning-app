import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { GestureResponderEvent } from 'react-native';

import type { CourseResource } from '@/constants/course-content';
import { Color, FontFamily } from '@/constants/theme';

type CourseResourceRowProps = {
  actionIconName?: React.ComponentProps<typeof FontAwesome>['name'];
  actionLabel?: string;
  isDownloaded: boolean;
  onDownloadPress: () => void;
  onPress: () => void;
  resource: CourseResource;
};

export function CourseResourceRow({
  actionIconName,
  actionLabel,
  isDownloaded,
  onDownloadPress,
  onPress,
  resource,
}: CourseResourceRowProps) {
  function handleActionPress(event: GestureResponderEvent) {
    event.stopPropagation();
    onDownloadPress();
  }

  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.card}>
      <View style={styles.pdfIcon}>
        <FontAwesome color="#FF1F1F" name="file-text-o" size={34} />
        <View style={styles.pdfLabel}>
          <Text style={styles.pdfLabelText}>PDF</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text numberOfLines={1} style={styles.title}>
          {resource.title}
        </Text>
        <Text style={styles.author}>{resource.author}</Text>
        <Text style={styles.stats}>{resource.stats}</Text>
      </View>

      <Pressable
        accessibilityLabel={actionLabel ?? (isDownloaded ? 'Resource downloaded' : 'Download resource')}
        accessibilityRole="button"
        hitSlop={10}
        onPress={handleActionPress}
        style={styles.actionButton}>
        <FontAwesome color={Color.primary} name={actionIconName ?? (isDownloaded ? 'check-circle' : 'download')} size={22} />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: Color.background,
    borderRadius: 6,
    flexDirection: 'row',
    minHeight: 108,
    paddingHorizontal: 32,
    paddingVertical: 16,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  pdfIcon: {
    alignItems: 'center',
    borderColor: '#FF1F1F',
    borderRadius: 8,
    borderWidth: 3,
    height: 68,
    justifyContent: 'center',
    width: 54,
  },
  pdfLabel: {
    backgroundColor: '#FF1F1F',
    borderRadius: 2,
    bottom: 5,
    paddingHorizontal: 5,
    paddingVertical: 2,
    position: 'absolute',
  },
  pdfLabelText: {
    color: Color.white,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 12,
    lineHeight: 16,
  },
  body: {
    flex: 1,
    marginLeft: 28,
    paddingRight: 14,
  },
  title: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  author: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  stats: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 13,
    lineHeight: 20,
  },
  actionButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
});
