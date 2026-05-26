import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Color, FontFamily } from '@/constants/theme';

type PlaceholderTabScreenProps = {
  subtitle: string;
  title: string;
};

export function PlaceholderTabScreen({ subtitle, title }: PlaceholderTabScreenProps) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  title: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 32,
    lineHeight: 40,
  },
  subtitle: {
    color: Color.bodyText,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 24,
    marginTop: 8,
  },
});
