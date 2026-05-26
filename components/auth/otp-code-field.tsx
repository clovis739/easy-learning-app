import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import React from 'react';

import { Color, FontFamily } from '@/constants/theme';

type OtpCodeFieldProps = {
  onChange: (value: string) => void;
  value: string;
};

const CODE_LENGTH = 6;

export function OtpCodeField({ onChange, value }: OtpCodeFieldProps) {
  const inputRef = React.useRef<TextInput>(null);
  const digits = Array.from({ length: CODE_LENGTH }, (_, index) => value[index] ?? '');

  function handleChange(nextValue: string) {
    onChange(nextValue.replace(/\D/g, '').slice(0, CODE_LENGTH));
  }

  return (
    <Pressable accessibilityRole="button" onPress={() => inputRef.current?.focus()} style={styles.wrap}>
      <TextInput
        ref={inputRef}
        keyboardType="number-pad"
        maxLength={CODE_LENGTH}
        onChangeText={handleChange}
        style={styles.hiddenInput}
        value={value}
      />
      {digits.map((digit, index) => (
        <View key={index} style={styles.slot}>
          <Text style={styles.digit}>{digit}</Text>
        </View>
      ))}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: 22,
    justifyContent: 'center',
  },
  hiddenInput: {
    height: 1,
    opacity: 0,
    position: 'absolute',
    width: 1,
  },
  slot: {
    borderBottomColor: '#CFCFCF',
    borderBottomWidth: 1,
    width: 28,
  },
  digit: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.bold,
    fontSize: 21,
    lineHeight: 28,
    padding: 0,
    textAlign: 'center',
  },
});
