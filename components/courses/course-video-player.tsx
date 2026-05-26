import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image, type ImageSource } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type CourseVideoPlayerProps = {
  currentTimeSeconds: number;
  durationSeconds: number;
  isExpanded: boolean;
  isMuted: boolean;
  isPlaying: boolean;
  onExpandPress: () => void;
  onMutePress: () => void;
  onPlayPress: () => void;
  thumbnail: ImageSource;
  videoUri: string;
};

export function CourseVideoPlayer({
  currentTimeSeconds,
  durationSeconds,
  isExpanded,
  isMuted,
  isPlaying,
  onExpandPress,
  onMutePress,
  onPlayPress,
  thumbnail,
  videoUri,
}: CourseVideoPlayerProps) {
  const progress = durationSeconds > 0 ? Math.min((currentTimeSeconds / durationSeconds) * 100, 100) : 0;

  function formatTime(totalSeconds: number) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  return (
    <View style={[styles.wrap, isExpanded ? styles.expandedWrap : undefined]}>
      <View
        accessibilityLabel={`Video source ${videoUri}`}
        style={[styles.preview, isExpanded ? styles.expandedPreview : undefined]}>
        <Image contentFit="cover" source={thumbnail} style={styles.thumbnail} />
        <Pressable accessibilityLabel={isPlaying ? 'Pause video' : 'Play video'} accessibilityRole="button" onPress={onPlayPress} style={styles.playOverlay}>
          <FontAwesome color={Color.white} name={isPlaying ? 'pause' : 'play'} size={36} />
        </Pressable>
      </View>

      <View style={styles.controls}>
        <Pressable accessibilityLabel={isPlaying ? 'Pause video' : 'Play video'} accessibilityRole="button" onPress={onPlayPress} style={styles.iconButton}>
          <FontAwesome color="#53627A" name={isPlaying ? 'pause' : 'play'} size={22} />
        </Pressable>
        <Pressable accessibilityLabel={isMuted ? 'Unmute video' : 'Mute video'} accessibilityRole="button" onPress={onMutePress} style={styles.iconButton}>
          <FontAwesome color="#53627A" name={isMuted ? 'volume-off' : 'volume-up'} size={23} />
        </Pressable>
        <View style={styles.seekTrack}>
          <View style={[styles.seekFill, { width: `${progress}%` }]} />
          <View style={[styles.seekThumb, { left: `${progress}%` }]} />
        </View>
        <Text style={styles.timeText}>
          {formatTime(currentTimeSeconds)} / {formatTime(durationSeconds)}
        </Text>
        <Pressable accessibilityLabel={isExpanded ? 'Exit full screen' : 'Enter full screen'} accessibilityRole="button" onPress={onExpandPress} style={styles.iconButton}>
          <FontAwesome color="#53627A" name={isExpanded ? 'compress' : 'expand'} size={21} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderColor: '#AAB5C4',
    borderRadius: 4,
    borderWidth: 1,
    overflow: 'hidden',
  },
  expandedWrap: {
    borderRadius: 0,
  },
  preview: {
    aspectRatio: 1.96,
    backgroundColor: '#6D99AB',
  },
  expandedPreview: {
    aspectRatio: 1.35,
  },
  thumbnail: {
    height: '100%',
    opacity: 0.72,
    width: '100%',
  },
  playOverlay: {
    alignItems: 'center',
    borderColor: Color.white,
    borderRadius: 999,
    borderWidth: 3,
    height: 72,
    justifyContent: 'center',
    left: '50%',
    marginLeft: -36,
    marginTop: -36,
    position: 'absolute',
    top: '50%',
    width: 72,
  },
  controls: {
    alignItems: 'center',
    backgroundColor: Color.background,
    flexDirection: 'row',
    height: 46,
    paddingHorizontal: 10,
  },
  iconButton: {
    alignItems: 'center',
    height: 38,
    justifyContent: 'center',
    width: 34,
  },
  seekTrack: {
    backgroundColor: '#EEF2F6',
    borderRadius: 999,
    flex: 1,
    height: 5,
    marginHorizontal: 10,
  },
  seekFill: {
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: '100%',
  },
  seekThumb: {
    backgroundColor: Color.background,
    borderColor: Color.primary,
    borderRadius: 999,
    borderWidth: 3,
    height: 20,
    marginLeft: -10,
    marginTop: -12,
    position: 'absolute',
    width: 20,
  },
  timeText: {
    color: '#53627A',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 11,
    lineHeight: 16,
    minWidth: 78,
    textAlign: 'right',
  },
});
