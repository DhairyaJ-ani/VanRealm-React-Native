import { useCallback, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type BookmarkStore = Record<string, boolean>;

const STORAGE_KEY = "@vanrealm_bookmarks";

export function useBookmarks() {
  const [store, setStore] = useState<BookmarkStore>({});

  useEffect(() => {
    const loadBookmarks = async () => {
      try {
        const value = await AsyncStorage.getItem(STORAGE_KEY);
        if (value) {
          setStore(JSON.parse(value));
        }
      } catch (e) {
        console.error("Failed to load bookmarks:", e);
      }
    };
    loadBookmarks();
  }, []);

  const toggleBookmark = useCallback(async (plantId: string) => {
    setStore((prev) => {
      const next = { ...prev, [plantId]: !prev[plantId] };
      
      // If unbookmarked, remove from store to keep it clean
      if (!next[plantId]) {
        delete next[plantId];
      }
      
      // Persist changes
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch((e) => {
        console.error("Failed to save bookmark:", e);
      });
      
      return next;
    });
  }, []);

  // Backwards compatibility if setNotes is still imported elsewhere temporarily
  const setNotes = useCallback(() => {}, []);

  return {
    store: Object.keys(store).reduce((acc, id) => {
      acc[id] = { bookmarked: !!store[id] };
      return acc;
    }, {} as any),
    bookmarkedIds: Object.keys(store),
    toggleBookmark,
    setNotes,
  };
}
