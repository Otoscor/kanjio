/**
 * KanjiHeader - Custom header for the Kanji tab
 * Provides view mode toggle (graph/list) and search button
 */

import { colors, spacing, touchTarget } from '@/lib/theme';
import { useViewModeStore } from '@/stores/viewModeStore';
import { useRouter } from 'expo-router';
import { Search } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function KanjiHeader() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const viewMode = useViewModeStore((s) => s.viewMode);
  const setViewMode = useViewModeStore((s) => s.setViewMode);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        {/* Left: Toggle Buttons */}
        <View style={styles.toggleContainer}>
          <TouchableOpacity onPress={() => setViewMode('graph')}>
            <Text
              style={[
                styles.toggleText,
                viewMode === 'graph' && styles.toggleTextActive,
              ]}
            >
              그래프
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setViewMode('list')}>
            <Text
              style={[
                styles.toggleText,
                viewMode === 'list' && styles.toggleTextActive,
              ]}
            >
              리스트
            </Text>
          </TouchableOpacity>
        </View>

        {/* Right: Search Button */}
        <TouchableOpacity
          onPress={() => router.push('/search')}
          style={styles.searchButton}
        >
          <Search size={22} color={colors.text} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.backgroundSecondary,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    height: 56,
  },
  toggleContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  toggleText: {
    fontSize: 22,
    fontWeight: '400',
    color: colors.textSub,
  },
  toggleTextActive: {
    fontWeight: '700',
    color: colors.accent,
  },
  searchButton: {
    padding: spacing.sm,
    minWidth: touchTarget.min,
    minHeight: touchTarget.min,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
