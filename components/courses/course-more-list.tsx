import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type CourseMoreListProps = {
  items: string[];
  onItemPress: (item: string) => void;
};

export function CourseMoreList({ items, onItemPress }: CourseMoreListProps) {
  const [openItem, setOpenItem] = useState<string | null>(null);

  function toggleItem(item: string) {
    setOpenItem((current) => (current === item ? null : item));
    onItemPress(item);
  }

  return (
    <View style={styles.list}>
      {items.map((item) => {
        const isOpen = openItem === item;

        return (
          <View key={item} style={styles.item}>
            <Pressable accessibilityRole="button" onPress={() => toggleItem(item)} style={styles.row}>
              <Text style={styles.label}>{item}</Text>
              <FontAwesome color={Color.primary} name={isOpen ? 'angle-down' : 'angle-right'} size={34} />
            </Pressable>

            {isOpen ? (
              <View style={styles.panel}>
                <Text style={styles.panelText}>
                  {item} information will appear here once this content is connected.
                </Text>
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 12,
    paddingTop: 20,
  },
  item: {
    borderBottomColor: '#F1F3F7',
    borderBottomWidth: 1,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 60,
  },
  label: {
    color: Color.black,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 17,
    lineHeight: 26,
  },
  panel: {
    paddingBottom: 16,
    paddingRight: 32,
  },
  panelText: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 22,
  },
});
