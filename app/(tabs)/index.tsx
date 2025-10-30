import Colors from "@/constants/colors";
import { getDailyVerse } from "@/constants/gita-data";
import { useProgress } from "@/contexts/ProgressContext";
import { LinearGradient } from "expo-linear-gradient";
import { Book, Flame, TrendingUp } from "lucide-react-native";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TodayScreen() {
  const insets = useSafeAreaInsets();
  const { streak, totalPoints, readVerses, markVerseAsRead } = useProgress();
  const dailyVerse = getDailyVerse();
  const [isRead, setIsRead] = React.useState(false);

  const handleMarkAsRead = () => {
    markVerseAsRead(dailyVerse.chapter, dailyVerse.verse);
    setIsRead(true);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[Colors.saffron, Colors.deepSaffron, Colors.gold]}
        style={[styles.header, { paddingTop: insets.top + 20 }]}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Today&apos;s Wisdom</Text>
            <Text style={styles.date}>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Flame color={Colors.white} size={20} />
            <Text style={styles.statValue}>{streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Book color={Colors.white} size={20} />
            <Text style={styles.statValue}>{readVerses}</Text>
            <Text style={styles.statLabel}>Verses Read</Text>
          </View>
          <View style={styles.statCard}>
            <TrendingUp color={Colors.white} size={20} />
            <Text style={styles.statValue}>{totalPoints}</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.verseCard}>
          <View style={styles.verseHeader}>
            <Text style={styles.chapterTag}>
              Chapter {dailyVerse.chapter} • Verse {dailyVerse.verse}
            </Text>
          </View>

          <Text style={styles.sanskrit}>{dailyVerse.sanskrit}</Text>

          <Text style={styles.transliteration}>
            {dailyVerse.transliteration}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.english}>{dailyVerse.english}</Text>

          <View style={styles.commentaryBox}>
            <Text style={styles.commentaryLabel}>Commentary</Text>
            <Text style={styles.commentary}>{dailyVerse.commentary}</Text>
          </View>

          {!isRead && (
            <TouchableOpacity
              style={styles.markReadButton}
              onPress={handleMarkAsRead}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={[Colors.saffron, Colors.deepSaffron]}
                style={styles.markReadGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.markReadText}>Mark as Read</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}

          {isRead && (
            <View style={styles.readBadge}>
              <Text style={styles.readBadgeText}>✓ Completed</Text>
            </View>
          )}
        </View>

        <View style={styles.quoteBox}>
          <Text style={styles.quote}>
            &quot;The soul is neither born, and nor does it die. It is unborn,
            eternal, ever-existing, undying and primeval.&quot;
          </Text>
          <Text style={styles.quoteAuthor}>— Bhagavad Gita 2.20</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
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
    paddingBottom: 30,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
      web: {
        shadowColor: Colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
    }),
  },
  headerContent: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "700" as const,
    color: Colors.white,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
  },
  statsRow: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.2)" as const,
    borderRadius: 16,
    padding: 16,
    alignItems: "center" as const,
    gap: 6,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700" as const,
    color: Colors.white,
    marginTop: 4,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.white,
    opacity: 0.9,
    fontWeight: "600" as const,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  verseCard: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 24,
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
    marginBottom: 16,
  },
  chapterTag: {
    fontSize: 12,
    fontWeight: "700" as const,
    color: Colors.saffron,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  sanskrit: {
    fontSize: 20,
    lineHeight: 32,
    color: Colors.indigo,
    marginBottom: 12,
    fontWeight: "600" as const,
  },
  transliteration: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textLight,
    fontStyle: "italic" as const,
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: 20,
  },
  english: {
    fontSize: 16,
    lineHeight: 26,
    color: Colors.text,
    marginBottom: 20,
  },
  commentaryBox: {
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  commentaryLabel: {
    fontSize: 12,
    fontWeight: "700" as const,
    color: Colors.gold,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  commentary: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textLight,
  },
  markReadButton: {
    borderRadius: 16,
    overflow: "hidden" as const,
  },
  markReadGradient: {
    paddingVertical: 16,
    alignItems: "center" as const,
  },
  markReadText: {
    fontSize: 16,
    fontWeight: "700" as const,
    color: Colors.white,
  },
  readBadge: {
    backgroundColor: Colors.lightCream,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center" as const,
    borderWidth: 2,
    borderColor: Colors.gold,
  },
  readBadgeText: {
    fontSize: 16,
    fontWeight: "700" as const,
    color: Colors.gold,
  },
  quoteBox: {
    marginTop: 20,
    padding: 24,
    backgroundColor: Colors.indigo,
    borderRadius: 24,
  },
  quote: {
    fontSize: 16,
    lineHeight: 26,
    color: Colors.white,
    fontStyle: "italic" as const,
    marginBottom: 12,
  },
  quoteAuthor: {
    fontSize: 14,
    color: Colors.gold,
    fontWeight: "600" as const,
  },
});
