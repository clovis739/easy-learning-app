import { StyleSheet, View } from 'react-native';

import { Color } from '@/constants/theme';

type PaginationDotsProps = {
  activeIndex: number;
  count: number;
};

export function PaginationDots({ activeIndex, count }: PaginationDotsProps) {
  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index === activeIndex ? styles.activeDot : undefined,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  dot: {
    backgroundColor: '#E0E0E0',
    borderRadius: 999,
    height: 8,
    width: 8,
  },
  activeDot: {
    backgroundColor: Color.primary,
    width: 29,
  },
});
