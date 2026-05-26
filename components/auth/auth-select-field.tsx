import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Color, FontFamily } from '@/constants/theme';

type AuthSelectFieldProps = {
  error?: string;
  label: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  value: string;
};

export function AuthSelectField({
  error,
  label,
  onChange,
  options,
  placeholder,
  value,
}: AuthSelectFieldProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const hasError = Boolean(error);

  function selectOption(option: string) {
    onChange(option);
    setIsOpen(false);
  }

  return (
    <View style={styles.wrap}>
      <Text style={[styles.label, hasError ? styles.errorLabel : undefined]}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => setIsOpen(true)}
        style={[styles.inputWrap, isOpen ? styles.focused : undefined, hasError ? styles.error : undefined]}>
        <Text style={[styles.value, value ? undefined : styles.placeholder]}>
          {value || placeholder}
        </Text>
        <FontAwesome color={isOpen ? Color.primary : '#969696'} name="chevron-down" size={18} />
      </Pressable>
      {hasError ? <Text style={styles.errorText}>{error}</Text> : null}

      <Modal transparent visible={isOpen} animationType="fade">
        <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)}>
          <View style={styles.menu}>
            {options.map((option) => (
              <Pressable
                key={option}
                accessibilityRole="button"
                onPress={() => selectOption(option)}
                style={styles.option}>
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  label: {
    color: '#8E8E8E',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 14,
    lineHeight: 20,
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
  errorLabel: {
    color: '#E86C6C',
  },
  value: {
    color: Color.boldText,
    flex: 1,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  placeholder: {
    color: '#B8B8B8',
  },
  errorText: {
    color: '#E86C6C',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  backdrop: {
    backgroundColor: 'rgba(18, 18, 18, 0.18)',
    flex: 1,
    justifyContent: 'center',
    padding: 32,
  },
  menu: {
    backgroundColor: Color.background,
    borderRadius: 14,
    overflow: 'hidden',
  },
  option: {
    borderBottomColor: '#EFEFEF',
    borderBottomWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  optionText: {
    color: Color.boldText,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 24,
  },
});
