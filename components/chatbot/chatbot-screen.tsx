import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Color, FontFamily } from '@/constants/theme';
import { useAppPreferences, useAppThemeColors } from '@/contexts/app-preferences-context';

type ChatMessage = {
  id: string;
  role: 'assistant' | 'user';
  text: string;
};

const sampleAnswer =
  'Morgane is a second-year HND student studying Computer Engineering. She is passionate about her field and dreams of becoming a software engineer. However, she often struggles to find reliable resources for exam preparation, especially past questions and corrections.';

export function ChatbotScreen() {
  const insets = useSafeAreaInsets();
  const { t } = useAppPreferences();
  const theme = useAppThemeColors();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const hasMessages = messages.length > 0;

  const sendMessage = () => {
    const prompt = input.trim();

    if (!prompt) {
      return;
    }

    setMessages((current) => [
      ...current,
      { id: `user-${Date.now()}`, role: 'user', text: prompt },
      { id: `assistant-${Date.now()}`, role: 'assistant', text: sampleAnswer },
    ]);
    setInput('');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.screen, { backgroundColor: theme.pageBackground }]}>
      <View style={[styles.header, { paddingTop: insets.top + 14 }]}>
        <Pressable accessibilityLabel="Go back" accessibilityRole="button" onPress={() => router.back()} style={styles.headerButton}>
          <FontAwesome color={Color.white} name="long-arrow-left" size={20} />
        </Pressable>

        <View style={styles.titleBlock}>
          <Text style={styles.title}>{t('EasyLeaning AI')}</Text>
          <Text style={styles.subtitle}>{t('Powered by GPT-4')}</Text>
        </View>

        <View style={styles.headerButton}>
          <Image contentFit="contain" source={require('@/assets/icons/Chatbot.png')} style={styles.headerBotIcon} />
        </View>
      </View>

      <View style={styles.body}>
        {hasMessages ? (
          <ScrollView contentContainerStyle={styles.messagesContent} showsVerticalScrollIndicator={false}>
            <Text style={styles.datePill}>{t('Today')}</Text>
            {messages.map((message, index) => (
              <View key={message.id} style={styles.messageGroup}>
                <View style={[styles.bubble, message.role === 'user' ? styles.userBubble : styles.assistantBubble]}>
                  <Text style={[styles.messageText, message.role === 'user' ? styles.userText : styles.assistantText]}>
                    {message.text}
                  </Text>
                </View>
                {message.role === 'assistant' && index === messages.length - 1 ? <FeedbackActions /> : null}
              </View>
            ))}
          </ScrollView>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.botCircle}>
              <Image contentFit="contain" source={require('@/assets/icons/Chatbot.png')} style={styles.emptyBotIcon} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>{t('Demandez quelque chose à\nEasyLearning AI')}</Text>
          </View>
        )}
      </View>

      <View style={[styles.composerWrap, { paddingBottom: Math.max(insets.bottom, 10) }]}>
        <View style={styles.composer}>
          <TextInput
            multiline
            onChangeText={setInput}
            placeholder={t('Message')}
            placeholderTextColor="#B8B8B8"
            style={styles.input}
            value={input}
          />
        </View>
        <Pressable
          accessibilityLabel={t('Send message')}
          accessibilityRole="button"
          disabled={!input.trim()}
          onPress={sendMessage}
          style={[styles.sendButton, !input.trim() ? styles.sendButtonDisabled : undefined]}>
          <FontAwesome color={Color.primary} name="send" size={23} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

function FeedbackActions() {
  return (
    <View style={styles.feedbackRow}>
      <Pressable accessibilityLabel="Good answer" accessibilityRole="button" style={styles.feedbackButton}>
        <FontAwesome color="#777777" name="thumbs-o-up" size={18} />
      </Pressable>
      <Pressable accessibilityLabel="Bad answer" accessibilityRole="button" style={styles.feedbackButton}>
        <FontAwesome color="#777777" name="thumbs-o-down" size={18} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#F6F7F9',
    flex: 1,
  },
  header: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 12,
    paddingHorizontal: 24,
  },
  headerButton: {
    alignItems: 'center',
    height: 34,
    justifyContent: 'center',
    width: 34,
  },
  headerBotIcon: {
    height: 28,
    width: 28,
  },
  titleBlock: {
    alignItems: 'center',
    flex: 1,
  },
  title: {
    color: Color.white,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 16,
    lineHeight: 22,
  },
  subtitle: {
    color: Color.white,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 10,
    lineHeight: 14,
    opacity: 0.9,
  },
  body: {
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 74,
    paddingHorizontal: 28,
  },
  botCircle: {
    alignItems: 'center',
    backgroundColor: Color.primary,
    borderRadius: 90,
    height: 180,
    justifyContent: 'center',
    marginBottom: 78,
    width: 180,
  },
  emptyBotIcon: {
    height: 104,
    width: 104,
  },
  emptyTitle: {
    color: Color.black,
    fontFamily: FontFamily.poppins.medium,
    fontSize: 24,
    lineHeight: 34,
    textAlign: 'center',
  },
  messagesContent: {
    gap: 16,
    paddingBottom: 26,
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  datePill: {
    alignSelf: 'center',
    backgroundColor: Color.white,
    borderRadius: 999,
    color: '#777777',
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 12,
    lineHeight: 17,
    marginVertical: 2,
    overflow: 'hidden',
    paddingHorizontal: 24,
    paddingVertical: 4,
  },
  messageGroup: {
    gap: 12,
  },
  bubble: {
    borderRadius: 14,
    maxWidth: '100%',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: Color.primary,
    borderTopRightRadius: 2,
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: Color.white,
    borderTopLeftRadius: 2,
  },
  messageText: {
    fontFamily: FontFamily.robotoMono.regular,
    fontSize: 16,
    lineHeight: 30,
  },
  userText: {
    color: Color.white,
  },
  assistantText: {
    color: '#333333',
  },
  feedbackRow: {
    flexDirection: 'row',
    gap: 14,
  },
  feedbackButton: {
    alignItems: 'center',
    backgroundColor: Color.white,
    borderRadius: 999,
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  composerWrap: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  composer: {
    backgroundColor: '#D7D7D7',
    borderRadius: 999,
    flex: 1,
    minHeight: 46,
    paddingHorizontal: 18,
    paddingVertical: 7,
  },
  input: {
    color: Color.black,
    fontFamily: FontFamily.poppins.regular,
    fontSize: 15,
    maxHeight: 92,
    minHeight: 32,
    padding: 0,
  },
  sendButton: {
    alignItems: 'center',
    backgroundColor: '#CFCFCF',
    borderRadius: 999,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  sendButtonDisabled: {
    opacity: 0.72,
  },
});
