import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';

import { Color, FontFamily } from '@/constants/theme';

type ProfileFormFieldProps = {
  label: string;
  onChangeText: (value: string) => void;
  options?: string[];
  placeholder: string;
  value: string;
};

export function ProfileFormField({ label, onChangeText, options, placeholder, value }: ProfileFormFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isSelect = Boolean(options?.length);

  function selectOption(option: string) {
    onChangeText(option);
    setIsOpen(false);
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole={isSelect ? 'button' : undefined}
        disabled={!isSelect}
        onPress={() => setIsOpen(true)}
        style={[styles.inputWrap, isOpen ? styles.focused : undefined]}>
        <TextInput
          editable={!isSelect}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#6F6F6F"
          style={styles.input}
          value={value}
        />
        {isSelect ? <FontAwesome color={isOpen ? Color.primary : '#6F6F6F'} name="caret-down" size={15} /> : null}
      </Pressable>

      {isSelect ? (
        <Modal animationType="fade" onRequestClose={() => setIsOpen(false)} transparent visible={isOpen}>
          <Pressable accessibilityLabel="Close options" accessibilityRole="button" onPress={() => setIsOpen(false)} style={styles.backdrop}>
            <View style={styles.menu}>
              {options?.map((option) => (
                <Pressable accessibilityRole="button" key={option} onPress={() => selectOption(option)} style={styles.option}>
                  <Text style={styles.optionText}>{option}</Text>
                </Pressable>
              ))}
            </View>
          </Pressable>
        </Modal>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 6,
  },
  label: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 13,
    lineHeight: 18,
  },
  inputWrap: {
    alignItems: 'center',
    borderColor: '#C8C8C8',
    borderRadius: 4,
    borderWidth: 1,
    flexDirection: 'row',
    height: 44,
    paddingHorizontal: 10,
  },
  focused: {
    borderColor: Color.primary,
  },
  input: {
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
    padding: 0,
  },
  backdrop: {
    backgroundColor: 'rgba(18, 18, 18, 0.16)',
    flex: 1,
    justifyContent: 'center',
    padding: 30,
  },
  menu: {
    backgroundColor: Color.background,
    borderRadius: 12,
    overflow: 'hidden',
  },
  option: {
    borderBottomColor: '#EFEFEF',
    borderBottomWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  optionText: {
    color: Color.black,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 14,
    lineHeight: 20,
  },
});
