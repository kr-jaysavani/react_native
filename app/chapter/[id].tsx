import Colors from "@/constants/colors";
import { chapters, getChapterVerses } from "@/constants/gita-data";
import { useProgress } from "@/contexts/ProgressContext";
import { LinearGradient } from "expo-linear-gradient";
import { Stack, useLocalSearchParams } from "expo-router";
import { CheckCircle2, Circle } from "lucide-react-native";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ChapterDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chapterNumber = parseInt(id || "1", 10);
  const chapter = chapters.find((c) => c.number === chapterNumber);
  const verses = getChapterVerses(chapterNumber);
  const { markVerseAsRead, isVerseRead } = useProgress();

  if (!chapter) {
    return null;
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: `Chapter ${chapter.number}`,
          headerStyle: {
            backgroundColor: Colors.white,
          },
          headerTintColor: Colors.indigo,
          headerTitleStyle: {
            fontWeight: "700" as const,
          },
        }}
      />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={[Colors.saffron, Colors.deepSaffron]}
          style={styles.chapterHeader}
        >
          <View style={styles.chapterNumber}>
            <Text style={styles.chapterNumberText}>{chapter.number}</Text>
          </View>
          <Text style={styles.chapterTitle}>{chapter.title}</Text>
          <Text style={styles.chapterSanskrit}>{chapter.titleSanskrit}</Text>
          <Text style={styles.chapterDescription}>{chapter.description}</Text>
        </LinearGradient>

        <View style={styles.versesSection}>
          <Text style={styles.sectionTitle}>
            {verses.length} Verses Available
          </Text>

          {verses.map((verse) => {
            const read = isVerseRead(verse.chapter, verse.verse);
            return (
              <View
                key={`${verse.chapter}-${verse.verse}`}
                style={styles.verseCard}
              >
                <View style={styles.verseHeader}>
                  <Text style={styles.verseNumber}>Verse {verse.verse}</Text>
                  <TouchableOpacity
                    onPress={() => markVerseAsRead(verse.chapter, verse.verse)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    {read ? (
                      <CheckCircle2 color={Colors.gold} size={24} />
                    ) : (
                      <Circle color={Colors.textVeryLight} size={24} />
                    )}
                  </TouchableOpacity>
                </View>

                <Text style={styles.sanskrit}>{verse.sanskrit}</Text>

                <Text style={styles.transliteration}>
                  {verse.transliteration}
                </Text>

                <View style={styles.divider} />

                <Text style={styles.english}>{verse.english}</Text>

                <View style={styles.commentaryBox}>
                  <Text style={styles.commentaryLabel}>Commentary</Text>
                  <Text style={styles.commentary}>{verse.commentary}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lightCream,
  },
  content: {
    paddingBottom: 20,
  },
  chapterHeader: {
    padding: 24,
    alignItems: "center" as const,
  },
  chapterNumber: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(255, 255, 255, 0.3)" as const,
    justifyContent: "center" as const,
    alignItems: "center" as const,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: Colors.white,
  },
  chapterNumberText: {
    fontSize: 28,
    fontWeight: "700" as const,
    color: Colors.white,
  },
  chapterTitle: {
    fontSize: 24,
    fontWeight: "700" as const,
    color: Colors.white,
    textAlign: "center" as const,
    marginBottom: 8,
  },
  chapterSanskrit: {
    fontSize: 16,
    color: Colors.white,
    fontStyle: "italic" as const,
    textAlign: "center" as const,
    opacity: 0.95,
    marginBottom: 12,
  },
  chapterDescription: {
    fontSize: 14,
    color: Colors.white,
    textAlign: "center" as const,
    opacity: 0.9,
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  versesSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: Colors.text,
    marginBottom: 16,
  },
  verseCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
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
  verseHeader: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    marginBottom: 16,
  },
  verseNumber: {
    fontSize: 14,
    fontWeight: "700" as const,
    color: Colors.saffron,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  sanskrit: {
    fontSize: 18,
    lineHeight: 28,
    color: Colors.indigo,
    marginBottom: 10,
    fontWeight: "600" as const,
  },
  transliteration: {
    fontSize: 13,
    lineHeight: 20,
    color: Colors.textLight,
    fontStyle: "italic" as const,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: 16,
  },
  english: {
    fontSize: 15,
    lineHeight: 24,
    color: Colors.text,
    marginBottom: 16,
  },
  commentaryBox: {
    backgroundColor: Colors.lightCream,
    borderRadius: 12,
    padding: 14,
  },
  commentaryLabel: {
    fontSize: 11,
    fontWeight: "700" as const,
    color: Colors.gold,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  commentary: {
    fontSize: 13,
    lineHeight: 20,
    color: Colors.textLight,
  },
});
