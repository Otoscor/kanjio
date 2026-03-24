/**
 * View Mode Store - Zustand store for view mode state
 * Manages graph/list view toggle in the kanji tab
 */

import { create } from 'zustand';

export type ViewMode = 'graph' | 'list';

interface ViewModeState {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

export const useViewModeStore = create<ViewModeState>((set) => ({
  viewMode: 'graph',
  setViewMode: (mode) => set({ viewMode: mode }),
}));
