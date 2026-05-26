import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type AuthFieldProps = {
  autoComplete?: TextInputProps['autoComplete'];
  error?: string;
  label: string;
  keyboardType?: TextInputProps['keyboardType'];
  onChangeText?: (value: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  textContentType?: TextInputProps['textContentType'];
  value: string;
};

export function AuthField({
  autoComplete,
  error,
  keyboardType,
  label,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  textContentType,
  value,
}: AuthFieldProps) {
  const [isFocused, setIsFocused] = React.useState(false);
  const [isSecure, setIsSecure] = React.useState(secureTextEntry);
  const hasError = Boolean(error);

  return (
    <View style={styles.wrap}>
      <Text style={[styles.label, hasError ? styles.errorLabel : undefined]}>{label}</Text>
      <View
        style={[
          styles.inputWrap,
          isFocused ? styles.focused : undefined,
          hasError ? styles.error : undefined,
        ]}>
        <TextInput
          autoCapitalize={textContentType === 'emailAddress' ? 'none' : 'words'}
          autoComplete={autoComplete}
          keyboardType={keyboardType}
          onBlur={() => setIsFocused(false)}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          placeholderTextColor="#B8B8B8"
          secureTextEntry={isSecure}
          style={styles.input}
          textContentType={textContentType}
          value={value}
        />
        {secureTextEntry ? (
          <Pressable
            accessibilityLabel={isSecure ? 'Show password' : 'Hide password'}
            accessibilityRole="button"
            onPress={() => setIsSecure((currentValue) => !currentValue)}
            hitSlop={10}>
            <FontAwesome color={isFocused ? Color.primary : Color.black} name={isSecure ? 'eye' : 'eye-slash'} size={20} />
          </Pressable>
        ) : null}
      </View>
      {hasError ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  inputWrap: {
    alignItems: 'center',
    borderColor: '#E8E8E8',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 48,
    paddingHorizontal: 14,
  },
  focused: {
    borderColor: Color.primary,
  },
  error: {
    borderColor: '#FF9B9B',
  },
  label: {
    color: '#8E8E8E',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 14,
    lineHeight: 20,
  },
  errorLabel: {
    color: '#E86C6C',
  },
  input: {
    color: Color.boldText,
    flex: 1,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 22,
    padding: 0,
  },
  errorText: {
    color: '#E86C6C',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },
});
