/**
 * useThemeColors hook
 * Returns the current theme colors based on the selected mode
 */

import { useMemo } from 'react';
import { useThemeStore } from '@/stores/themeStore';
import { getColors } from '@/lib/theme';

export function useThemeColors() {
  const mode = useThemeStore((s) => s.mode);
  return useMemo(() => getColors(mode), [mode]);
}
