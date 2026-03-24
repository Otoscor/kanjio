/**
 * Progress Store - Zustand store for learning progress
 * Manages kanji learning status and SRS data
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { expoStorage } from '@/lib/storage';
import {
  SRSData,
  DEFAULT_SRS_DATA,
  calculateNextReview,
  isDue,
  ReviewGrade,
} from '@/lib/srs';
import { allKanji, kanjiMap } from '@/data';
import type { Kanji } from '@/types/kanji';

export interface KanjiProgress {
  kanjiId: string;
  character: string;
  srs: SRSData;
}

interface ProgressState {
  // Progress data keyed by kanji character
  progress: Record<string, KanjiProgress>;

  // Session stats
  todayReviewCount: number;
  todayCorrectCount: number;
  lastSessionDate: string | null;

  // Sync metadata
  lastSyncTimestamp: string | null;
  syncStatus: 'idle' | 'syncing' | 'error';
  pendingChanges: Set<string>; // Track dirty records (kanji characters)
  syncError: string | null;

  // Computed getters
  getDueCards: () => KanjiProgress[];
  getTotalLearned: () => number;
  getStreak: () => number;
  hasPendingChanges: () => boolean;

  // Actions
  startLearning: (kanjiChar: string) => void;
  stopLearning: (kanjiChar: string) => void;
  reviewCard: (kanjiChar: string, grade: ReviewGrade) => void;
  resetProgress: () => void;

  // Sync actions
  markAsDirty: (kanjiChar: string) => void;
  markAsSynced: (kanjiChars: string[]) => void;
  mergeSyncedData: (cloudData: Record<string, KanjiProgress>) => void;
  setSyncStatus: (status: 'idle' | 'syncing' | 'error', error?: string) => void;
  updateLastSyncTimestamp: (timestamp: string) => void;
  clearSyncError: () => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      progress: {},
      todayReviewCount: 0,
      todayCorrectCount: 0,
      lastSessionDate: null,

      // Sync metadata
      lastSyncTimestamp: null,
      syncStatus: 'idle',
      pendingChanges: new Set<string>(),
      syncError: null,

      getDueCards: () => {
        const { progress } = get();
        return Object.values(progress)
          .filter((p) => isDue(p.srs))
          .sort((a, b) =>
            new Date(a.srs.nextReviewDate).getTime() -
            new Date(b.srs.nextReviewDate).getTime()
          );
      },

      getTotalLearned: () => {
        const { progress } = get();
        return Object.keys(progress).length;
      },

      getStreak: () => {
        // TODO: Implement streak calculation from cloud stats
        return 0;
      },

      hasPendingChanges: () => {
        const { pendingChanges } = get();
        return pendingChanges.size > 0;
      },

      startLearning: (kanjiChar: string) => {
        const kanji = kanjiMap.get(kanjiChar);
        if (!kanji) return;

        set((state) => {
          const newPendingChanges = new Set(state.pendingChanges);
          newPendingChanges.add(kanjiChar);

          return {
            progress: {
              ...state.progress,
              [kanjiChar]: {
                kanjiId: kanji.id,
                character: kanjiChar,
                srs: {
                  ...DEFAULT_SRS_DATA,
                  nextReviewDate: new Date().toISOString(),
                },
              },
            },
            pendingChanges: newPendingChanges,
          };
        });
      },

      stopLearning: (kanjiChar: string) => {
        set((state) => {
          const newPendingChanges = new Set(state.pendingChanges);
          newPendingChanges.add(kanjiChar);
          const { [kanjiChar]: _, ...rest } = state.progress;
          return { progress: rest, pendingChanges: newPendingChanges };
        });
      },

      reviewCard: (kanjiChar: string, grade: ReviewGrade) => {
        const { progress } = get();
        const current = progress[kanjiChar];
        if (!current) return;

        const newSrs = calculateNextReview(grade, current.srs);

        const today = new Date().toDateString();
        const lastDate = get().lastSessionDate;
        const isNewDay = lastDate !== today;

        set((state) => {
          const newPendingChanges = new Set(state.pendingChanges);
          newPendingChanges.add(kanjiChar);

          return {
            progress: {
              ...state.progress,
              [kanjiChar]: {
                ...current,
                srs: newSrs,
              },
            },
            todayReviewCount: isNewDay ? 1 : state.todayReviewCount + 1,
            todayCorrectCount: isNewDay
              ? (grade >= 2 ? 1 : 0)
              : state.todayCorrectCount + (grade >= 2 ? 1 : 0),
            lastSessionDate: today,
            pendingChanges: newPendingChanges,
          };
        });
      },

      resetProgress: () => {
        set({
          progress: {},
          todayReviewCount: 0,
          todayCorrectCount: 0,
          lastSessionDate: null,
          lastSyncTimestamp: null,
          syncStatus: 'idle',
          pendingChanges: new Set<string>(),
          syncError: null,
        });
      },

      // Sync actions
      markAsDirty: (kanjiChar: string) => {
        set((state) => {
          const newPendingChanges = new Set(state.pendingChanges);
          newPendingChanges.add(kanjiChar);
          return { pendingChanges: newPendingChanges };
        });
      },

      markAsSynced: (kanjiChars: string[]) => {
        set((state) => {
          const newPendingChanges = new Set(state.pendingChanges);
          kanjiChars.forEach((char) => newPendingChanges.delete(char));
          return { pendingChanges: newPendingChanges };
        });
      },

      mergeSyncedData: (cloudData: Record<string, KanjiProgress>) => {
        set((state) => {
          const mergedProgress = { ...state.progress };

          // Merge cloud data into local progress
          Object.entries(cloudData).forEach(([char, cloudRecord]) => {
            // Cloud data takes precedence (last-write-wins from server)
            mergedProgress[char] = cloudRecord;
          });

          return { progress: mergedProgress };
        });
      },

      setSyncStatus: (status: 'idle' | 'syncing' | 'error', error?: string) => {
        set({ syncStatus: status, syncError: error || null });
      },

      updateLastSyncTimestamp: (timestamp: string) => {
        set({ lastSyncTimestamp: timestamp });
      },

      clearSyncError: () => {
        set({ syncError: null });
      },
    }),
    {
      name: 'kanjio-progress',
      storage: createJSONStorage(() => expoStorage),
      // Custom serialization for Set
      partialize: (state) => ({
        ...state,
        pendingChanges: Array.from(state.pendingChanges),
      }),
      merge: (persistedState: any, currentState) => {
        return {
          ...currentState,
          ...persistedState,
          pendingChanges: new Set(persistedState?.pendingChanges || []),
        };
      },
    }
  )
);

/**
 * Get kanji data with progress info
 */
export function getKanjiWithProgress(kanjiChar: string): {
  kanji: Kanji | undefined;
  progress: KanjiProgress | undefined;
} {
  const kanji = kanjiMap.get(kanjiChar);
  const progress = useProgressStore.getState().progress[kanjiChar];
  return { kanji, progress };
}
