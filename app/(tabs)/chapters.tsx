import React from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Colors from "@/constants/colors";
import { chapters } from "@/constants/gita-data";
import { useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ChaptersScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
        <Text style={styles.title}>Bhagavad Gita</Text>
        <Text style={styles.subtitle}>18 Chapters of Divine Wisdom</Text>
      </View>

      <FlatList
        data={chapters}
        keyExtractor={(item) => item.number.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chapterCard}
            onPress={() => router.push(`/chapter/${item.number}` as never)}
            activeOpacity={0.7}
          >
            <View style={styles.chapterContent}>
              <View style={styles.chapterNumber}>
                <Text style={styles.chapterNumberText}>{item.number}</Text>
              </View>
              <View style={styles.chapterInfo}>
                <Text style={styles.chapterTitle}>{item.title}</Text>
                <Text style={styles.chapterSanskrit}>{item.titleSanskrit}</Text>
                <Text style={styles.chapterDescription} numberOfLines={2}>
                  {item.description}
                </Text>
                <Text style={styles.verseCount}>{item.verseCount} verses</Text>
              </View>
              <ChevronRight color={Colors.textVeryLight} size={24} />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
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
    fontSize: 32,
    fontWeight: "700" as const,
    color: Colors.indigo,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textLight,
  },
  listContent: {
    padding: 20,
    gap: 16,
  },
  chapterCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 16,
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
      web: {
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
    }),
  },
  chapterContent: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 16,
  },
  chapterNumber: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.lightCream,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    borderWidth: 2,
    borderColor: Colors.saffron,
  },
  chapterNumberText: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: Colors.saffron,
  },
  chapterInfo: {
    flex: 1,
    gap: 4,
  },
  chapterTitle: {
    fontSize: 16,
    fontWeight: "700" as const,
    color: Colors.text,
    marginBottom: 2,
  },
  chapterSanskrit: {
    fontSize: 13,
    color: Colors.indigo,
    fontStyle: "italic" as const,
    marginBottom: 4,
  },
  chapterDescription: {
    fontSize: 13,
    color: Colors.textLight,
    lineHeight: 18,
  },
  verseCount: {
    fontSize: 12,
    color: Colors.textVeryLight,
    fontWeight: "600" as const,
    marginTop: 4,
  },
});
