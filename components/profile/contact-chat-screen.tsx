import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { Color, FontFamily } from '@/constants/theme';

export function ContactChatScreen() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(['Lorem ipsum dolor sit amet, consectetur adipiscing elit.']);

  function sendMessage() {
    const trimmed = message.trim();

    if (!trimmed) {
      return;
    }

    setMessages((current) => [...current, trimmed]);
    setMessage('');
  }

  return (
    <View style={styles.screen}>
      <PageTitleHeader title="Contact Us" />
      <View style={styles.content}>
        <Text style={styles.today}>Today</Text>
        <Text style={styles.date}>Thursday 17/08/2024  16:00</Text>
        <View style={styles.incomingBubble}>
          <Text style={styles.bubbleText}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec fringilla quam eu facilisis mollis.</Text>
        </View>

        {messages.map((item, index) => (
          <View key={`${item}-${index}`} style={styles.outgoingWrap}>
            <Text style={styles.time}>16:{(index + 1).toString().padStart(2, '0')}</Text>
            <View style={styles.outgoingBubble}>
              <Text style={styles.outgoingText}>{item}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.composer}>
        <TextInput
          onChangeText={setMessage}
          placeholder="Message...."
          placeholderTextColor="#C1C1C1"
          style={styles.input}
          value={message}
        />
        <FontAwesome color="#C1C1C1" name="image" size={20} />
        <Pressable accessibilityRole="button" onPress={sendMessage} style={styles.micButton}>
          <FontAwesome color={Color.white} name="microphone" size={24} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 42,
  },
  today: {
    alignSelf: 'center',
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  date: {
    color: '#6F6F6F',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 18,
  },
  incomingBubble: {
    backgroundColor: '#F6F6F6',
    borderColor: '#E6E6E6',
    borderRadius: 8,
    borderWidth: 1,
    maxWidth: 236,
    padding: 14,
  },
  bubbleText: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  outgoingWrap: {
    alignItems: 'flex-end',
    marginTop: 10,
  },
  time: {
    color: '#8F8F8F',
    fontFamily: FontFamily.poppins.regular,
    fontSize: 12,
    lineHeight: 18,
    marginRight: 190,
  },
  outgoingBubble: {
    backgroundColor: Color.primary,
    borderRadius: 8,
    maxWidth: 236,
    padding: 14,
  },
  outgoingText: {
    color: Color.white,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  composer: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 16,
    paddingBottom: 58,
    paddingHorizontal: 22,
  },
  input: {
    backgroundColor: '#F7F3F3',
    borderRadius: 18,
    color: Color.black,
    flex: 1,
    fontFamily: FontFamily.poppins.regular,
    height: 46,
    paddingHorizontal: 18,
  },
  micButton: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 999,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
});
