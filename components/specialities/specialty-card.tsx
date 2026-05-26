import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type SpecialtyCardProps = {
  count: string;
  isOpen: boolean;
  items: string[];
  onItemPress: (item: string) => void;
  onPress: () => void;
  title: string;
};

export function SpecialtyCard({
  count,
  isOpen,
  items,
  onItemPress,
  onPress,
  title,
}: SpecialtyCardProps) {
  return (
    <View style={styles.card}>
      <Pressable accessibilityRole="button" onPress={onPress} style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.metaRow}>
          <View style={styles.countPill}>
            <Text style={styles.count}>{count}</Text>
          </View>
          <View style={styles.iconCircle}>
            <FontAwesome color="#1680D2" name={isOpen ? 'chevron-up' : 'chevron-down'} size={22} />
          </View>
        </View>
      </Pressable>

      {isOpen ? (
        <View style={styles.items}>
          {items.map((item, index) => (
            <Pressable
              key={`${item}-${index}`}
              accessibilityRole="button"
              onPress={() => onItemPress(item)}
              style={({ pressed }) => [styles.itemRow, pressed ? styles.pressedItem : undefined]}>
              <Text style={styles.itemText}>{item}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#E8F4FF',
    borderColor: '#B8B8B8',
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#86C2F3',
    flexDirection: 'row',
    gap: 12,
    minHeight: 58,
    paddingHorizontal: 14,
  },
  title: {
    color: '#2C2C2C',
    flex: 1,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 18,
    lineHeight: 26,
  },
  metaRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  countPill: {
    alignItems: 'center',
    backgroundColor: Color.white,
    borderRadius: 999,
    height: 28,
    justifyContent: 'center',
    minWidth: 44,
    paddingHorizontal: 8,
  },
  count: {
    color: '#1680D2',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 22,
  },
  iconCircle: {
    alignItems: 'center',
    backgroundColor: Color.white,
    borderRadius: 999,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  items: {
    backgroundColor: '#E8F4FF',
  },
  itemRow: {
    borderTopColor: '#B8B8B8',
    borderTopWidth: 1,
    minHeight: 58,
    justifyContent: 'center',
    paddingHorizontal: 34,
  },
  pressedItem: {
    backgroundColor: '#D7EBFA',
  },
  itemText: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 26,
  },
});
