import { Send, Sparkles } from "lucide-react-native";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
// import { useRorkAgent } from "@rork/toolkit-sdk";
import Colors from "@/constants/colors";

export default function WisdomScreen() {
  const insets = useSafeAreaInsets();
  const [input, setInput] = useState("");
  // const { messages, sendMessage } = useRorkAgent({
  //   tools: {},
  // });

  const handleSend = () => {
    if (!input.trim()) return;
    // sendMessage(input);
    setInput("");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <Sparkles color={Colors.gold} size={28} />
        <Text style={styles.title}>AI Wisdom Guide</Text>
        <Text style={styles.subtitle}>
          Ask questions about the Bhagavad Gita teachings
        </Text>
      </View>

      <ScrollView
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        {true && (
          <View style={styles.emptyState}>
            <Sparkles color={Colors.gold} size={48} />
            <Text style={styles.emptyTitle}>Welcome, Seeker</Text>
            <Text style={styles.emptyText}>
              Ask me anything about the Bhagavad Gita, its teachings, or how to
              apply its wisdom in your life.
            </Text>
            <View style={styles.suggestionsContainer}>
              <Text style={styles.suggestionsTitle}>Try asking:</Text>
              {[
                "What does the Gita say about karma?",
                "How can I overcome fear?",
                "Explain the concept of dharma",
              ].map((suggestion, i) => (
                <TouchableOpacity
                  key={i}
                  style={styles.suggestionChip}
                  onPress={() => setInput(suggestion)}
                >
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageBubble,
              message.role === "user"
                ? styles.userMessage
                : styles.assistantMessage,
            ]}
          >
            {message.parts.map((part, i) => {
              if (part.type === "text") {
                return (
                  <Text
                    key={i}
                    style={[
                      styles.messageText,
                      message.role === "user"
                        ? styles.userMessageText
                        : styles.assistantMessageText,
                    ]}
                  >
                    {part.text}
                  </Text>
                );
              }
              return null;
            })}
          </View>
        ))} */}

        <View style={{ height: 20 }} />
      </ScrollView>

      <View
        style={[
          styles.inputContainer,
          { paddingBottom: Math.max(insets.bottom, 12) },
        ]}
      >
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Ask about the Gita..."
            placeholderTextColor={Colors.textVeryLight}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              !input.trim() && styles.sendButtonDisabled,
            ]}
            onPress={handleSend}
            disabled={!input.trim()}
          >
            <Send
              color={input.trim() ? Colors.white : Colors.textVeryLight}
              size={20}
            />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightCream,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: Colors.white,
    alignItems: "center" as const,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
      web: {
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
    }),
  },
  title: {
    fontSize: 24,
    fontWeight: "700" as const,
    color: Colors.indigo,
    marginTop: 8,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textLight,
    marginTop: 4,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 20,
  },
  emptyState: {
    alignItems: "center" as const,
    paddingTop: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "700" as const,
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.textLight,
    textAlign: "center" as const,
    lineHeight: 22,
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  suggestionsContainer: {
    width: "100%" as const,
  },
  suggestionsTitle: {
    fontSize: 13,
    fontWeight: "600" as const,
    color: Colors.textLight,
    marginBottom: 12,
  },
  suggestionChip: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  suggestionText: {
    fontSize: 14,
    color: Colors.text,
  },
  messageBubble: {
    maxWidth: "80%" as const,
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
  },
  userMessage: {
    alignSelf: "flex-end" as const,
    backgroundColor: Colors.saffron,
  },
  assistantMessage: {
    alignSelf: "flex-start" as const,
    backgroundColor: Colors.white,
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
      web: {
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
      },
    }),
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
  },
  userMessageText: {
    color: Colors.white,
  },
  assistantMessageText: {
    color: Colors.text,
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  inputWrapper: {
    flexDirection: "row" as const,
    alignItems: "flex-end" as const,
    gap: 8,
    backgroundColor: Colors.lightCream,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
    maxHeight: 100,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.saffron,
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  sendButtonDisabled: {
    backgroundColor: Colors.divider,
  },
});
