import FontAwesome from '@expo/vector-icons/FontAwesome';
import { forwardRef } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  TextInput,
  type TextInputProps,
  View,
  type ViewStyle,
} from 'react-native';

import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences } from '@/contexts/app-preferences-context';

type FontAwesomeName = React.ComponentProps<typeof FontAwesome>['name'];

type SearchFieldProps = TextInputProps & {
  containerStyle?: StyleProp<ViewStyle>;
  isFilterActive?: boolean;
  leftIconName?: FontAwesomeName;
  onFilterPress?: () => void;
  onLeftIconPress?: () => void;
  rightIconName?: FontAwesomeName;
};

export const SearchField = forwardRef<TextInput, SearchFieldProps>(function SearchField(
  {
    containerStyle,
    isFilterActive = false,
    leftIconName = 'search',
    onFilterPress,
    onLeftIconPress,
    placeholderTextColor = '#A2A2A2',
    rightIconName = 'sliders',
    style,
    ...props
  },
  ref,
) {
  const { t } = useAppPreferences();

  return (
    <View style={[styles.searchBar, containerStyle]}>
      <Pressable
        accessibilityLabel={t('Focus search')}
        accessibilityRole="button"
        onPress={onLeftIconPress}
        style={styles.iconButton}>
        <FontAwesome color={Color.primary} name={leftIconName} size={30} />
      </Pressable>

      <TextInput
        ref={ref}
        {...props}
        placeholder={typeof props.placeholder === 'string' ? t(props.placeholder) : props.placeholder}
        placeholderTextColor={placeholderTextColor}
        style={[styles.input, style]}
      />

      <Pressable
        accessibilityLabel={isFilterActive ? t('Disable filter') : t('Enable filter')}
        accessibilityRole="button"
        onPress={onFilterPress}
        style={[styles.iconButton, isFilterActive ? styles.activeFilter : undefined]}>
        <FontAwesome color={isFilterActive ? Color.white : Color.black} name={rightIconName} size={27} />
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  searchBar: {
    alignItems: 'center',
    backgroundColor: '#E7F4FF',
    borderRadius: 999,
    flexDirection: 'row',
    gap: 12,
    height: 64,
    paddingLeft: 18,
    paddingRight: 14,
  },
  iconButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  activeFilter: {
    backgroundColor: Color.primary,
    borderRadius: 999,
  },
  input: {
    color: Color.boldText,
    flex: 1,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 18,
    lineHeight: 24,
    padding: 0,
  },
});
