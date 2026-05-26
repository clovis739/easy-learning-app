import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from 'expo-router';
import { useRef } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Color, FontFamily } from '@/constants/theme';
import { SearchField } from '@/components/ui/search-field';

type DetailSearchHeaderProps = {
  chips?: string[];
  isFilterActive?: boolean;
  onChipPress?: (chip: string) => void;
  onFilterPress?: () => void;
  onSearchChange: (value: string) => void;
  placeholder: string;
  searchValue: string;
  style?: StyleProp<ViewStyle>;
};

export function DetailSearchHeader({
  chips = [],
  isFilterActive = false,
  onChipPress,
  onFilterPress,
  onSearchChange,
  placeholder,
  searchValue,
  style,
}: DetailSearchHeaderProps) {
  const insets = useSafeAreaInsets();
  const searchInputRef = useRef<TextInput>(null);

  return (
    <View style={[styles.header, { paddingTop: insets.top + 18 }, style]}>
      <Pressable
        accessibilityLabel="Go back"
        accessibilityRole="button"
        onPress={() => router.back()}
        style={styles.backButton}>
        <FontAwesome color={Color.white} name="long-arrow-left" size={28} />
      </Pressable>

      <SearchField
        ref={searchInputRef}
        isFilterActive={isFilterActive}
        onChangeText={onSearchChange}
        onFilterPress={onFilterPress}
        onLeftIconPress={() => searchInputRef.current?.focus()}
        placeholder={placeholder}
        value={searchValue}
      />

      {chips.length > 0 ? (
        <ScrollView contentContainerStyle={styles.chipRow} horizontal showsHorizontalScrollIndicator={false}>
          {chips.map((chip) => (
            <Pressable accessibilityRole="button" key={chip} onPress={() => onChipPress?.(chip)} style={styles.topicChip}>
              <Text numberOfLines={1} style={styles.topicChipText}>
                {chip}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: Color.background,
    paddingBottom: 36,
    paddingHorizontal: 24,
    shadowColor: Color.black,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.13,
    shadowRadius: 14,
    elevation: 7,
    zIndex: 2,
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: 58,
    justifyContent: 'center',
    marginBottom: 34,
    width: 58,
  },
  chipRow: {
    gap: 14,
    marginTop: 24,
    paddingRight: 24,
  },
  topicChip: {
    alignItems: 'center',
    backgroundColor: '#8AC6F7',
    borderRadius: 4,
    height: 50,
    justifyContent: 'center',
    minWidth: 220,
    paddingHorizontal: 14,
  },
  topicChipText: {
    color: Color.white,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 18,
    lineHeight: 26,
  },
});
