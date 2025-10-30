import { getTotalVerseCount } from "@/constants/gita-data";
import createContextHook from "@nkzw/create-context-hook";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";

interface ProgressData {
  readVerses: Set<string>;
  streak: number;
  lastReadDate: string | null;
  totalPoints: number;
}

const STORAGE_KEY = "gita_progress";

export const [ProgressProvider, useProgress] = createContextHook(() => {
  const [readVerses, setReadVerses] = useState<Set<string>>(new Set());
  const [streak, setStreak] = useState<number>(0);
  const [lastReadDate, setLastReadDate] = useState<string | null>(null);
  const [totalPoints, setTotalPoints] = useState<number>(0);

  const progressQuery = useQuery({
    queryKey: ["progress"],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data = JSON.parse(stored) as {
          readVerses: string[];
          streak: number;
          lastReadDate: string | null;
          totalPoints: number;
        };
        return {
          readVerses: data.readVerses || [],
          streak: data.streak || 0,
          lastReadDate: data.lastReadDate || null,
          totalPoints: data.totalPoints || 0,
        };
      }
      return {
        readVerses: [],
        streak: 0,
        lastReadDate: null,
        totalPoints: 0,
      };
    },
  });

  const saveMutation = useMutation({
    mutationFn: async (data: ProgressData) => {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          readVerses: Array.from(data.readVerses),
          streak: data.streak,
          lastReadDate: data.lastReadDate,
          totalPoints: data.totalPoints,
        })
      );
      return data;
    },
  });

  const { mutate: saveProgress } = saveMutation;

  useEffect(() => {
    if (progressQuery.data) {
      setReadVerses(new Set(progressQuery.data.readVerses));
      setStreak(progressQuery.data.streak);
      setLastReadDate(progressQuery.data.lastReadDate);
      setTotalPoints(progressQuery.data.totalPoints);
    }
  }, [progressQuery.data]);

  const markVerseAsRead = useCallback(
    (chapter: number, verse: number) => {
      const verseKey = `${chapter}-${verse}`;
      if (readVerses.has(verseKey)) return;

      const today = new Date().toISOString().split("T")[0];
      const newReadVerses = new Set(readVerses);
      newReadVerses.add(verseKey);

      let newStreak = streak;
      if (lastReadDate === today) {
        newStreak = streak;
      } else if (lastReadDate) {
        const lastDate = new Date(lastReadDate);
        const todayDate = new Date(today);
        const diffDays = Math.floor(
          (todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
        );
        newStreak = diffDays === 1 ? streak + 1 : 1;
      } else {
        newStreak = 1;
      }

      const newTotalPoints = totalPoints + 10;

      setReadVerses(newReadVerses);
      setStreak(newStreak);
      setLastReadDate(today);
      setTotalPoints(newTotalPoints);

      saveProgress({
        readVerses: newReadVerses,
        streak: newStreak,
        lastReadDate: today,
        totalPoints: newTotalPoints,
      });
    },
    [readVerses, streak, lastReadDate, totalPoints, saveProgress]
  );

  const isVerseRead = useCallback(
    (chapter: number, verse: number): boolean => {
      return readVerses.has(`${chapter}-${verse}`);
    },
    [readVerses]
  );

  const getProgress = useCallback((): number => {
    const total = getTotalVerseCount();
    return readVerses.size / total;
  }, [readVerses]);

  return useMemo(
    () => ({
      readVerses: readVerses.size,
      streak,
      totalPoints,
      markVerseAsRead,
      isVerseRead,
      getProgress,
      isLoading: progressQuery.isLoading,
    }),
    [
      readVerses.size,
      streak,
      totalPoints,
      markVerseAsRead,
      isVerseRead,
      getProgress,
      progressQuery.isLoading,
    ]
  );
});
