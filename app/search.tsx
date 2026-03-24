/**
 * Search Screen - Kanji and Radical search
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import { typography, spacing, borderRadius } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { searchKanji, radicals } from '@/data';
import { useGraphStore } from '@/stores/graphStore';

const JLPT_LEVELS = [
  { level: null, label: '전체' },
  { level: 5, label: 'N5' },
  { level: 4, label: 'N4' },
  { level: 3, label: 'N3' },
  { level: 2, label: 'N2' },
  { level: 1, label: 'N1' },
];

// Debounce hook
function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function SearchScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJlptLevel, setSelectedJlptLevel] = useState<number | null>(null);

  const { selectNode, addKanjiToGraph } = useGraphStore();

  // Debounce search query to avoid excessive filtering
  const debouncedQuery = useDebouncedValue(searchQuery, 300);

  // Memoized search results
  const searchResults = useMemo(() => {
    if (debouncedQuery.trim().length === 0) {
      return [];
    }

    // Search radicals
    const radicalResults = radicals
      .filter(r => r.character.includes(debouncedQuery) || r.meaning_ko.includes(debouncedQuery))
      .map(r => ({
        character: r.character,
        meaning: r.meaning_ko,
        type: 'radical' as const,
      }));

    // Search kanji
    const results = searchKanji(debouncedQuery)
      .filter(k => selectedJlptLevel === null || k.jlpt_level === selectedJlptLevel)
      .map(k => ({
        character: k.character,
        meaning: k.meaning_ko,
        type: 'kanji' as const,
      }));

    return [...radicalResults, ...results];
  }, [debouncedQuery, selectedJlptLevel]);

  const handleSearchResultPress = (result: { character: string; type: 'kanji' | 'radical' }) => {
    if (result.type === 'kanji') {
      addKanjiToGraph(result.character);
    }
    selectNode(result.character);
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Search Bar */}
      <View style={[styles.searchBarContainer, { backgroundColor: colors.background }]}>
        <TextInput
          style={[styles.searchInput, { backgroundColor: colors.backgroundSecondary, color: colors.text }]}
          placeholder="한자 또는 뜻 검색..."
          placeholderTextColor={colors.textSub}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoFocus
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
            <X size={20} color={colors.textSub} />
          </TouchableOpacity>
        )}
      </View>

      {/* JLPT Filter */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {JLPT_LEVELS.map((item) => (
            <TouchableOpacity
              key={item.level ?? 'all'}
              style={[
                styles.filterChip,
                { backgroundColor: colors.backgroundSecondary },
                selectedJlptLevel === item.level && [styles.filterChipActive, { backgroundColor: colors.accent }],
              ]}
              onPress={() => setSelectedJlptLevel(item.level)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  { color: colors.textSub },
                  selectedJlptLevel === item.level && [styles.filterChipTextActive, { color: colors.background }],
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Search Results */}
      <ScrollView style={styles.resultsContainer} showsVerticalScrollIndicator={false}>
        {searchResults.length === 0 && searchQuery.trim().length > 0 && (
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.textSub }]}>검색 결과가 없습니다</Text>
          </View>
        )}
        {searchResults.map((result, index) => (
          <TouchableOpacity
            key={`${result.type}-${result.character}-${index}`}
            style={[styles.resultItem, { borderBottomColor: colors.divider }]}
            onPress={() => handleSearchResultPress(result)}
          >
            <Text style={[styles.resultCharacter, { color: colors.text }]}>{result.character}</Text>
            <View style={styles.resultInfo}>
              <Text style={[styles.resultMeaning, { color: colors.text }]}>{result.meaning}</Text>
              <View
                style={[
                  styles.resultTypeBadge,
                  { backgroundColor: colors.kanjiUnlearned.bg },
                  result.type === 'radical' && [styles.resultTypeBadgeRadical, { backgroundColor: colors.radicalBg }],
                ]}
              >
                <Text
                  style={[
                    styles.resultTypeText,
                    { color: colors.text },
                    result.type === 'radical' && [styles.resultTypeTextRadical, { color: colors.text }],
                  ]}
                >
                  {result.type === 'radical' ? '부수' : '한자'}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  searchInput: {
    flex: 1,
    height: 44,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    fontSize: typography.size.body,
  },
  clearButton: {
    position: 'absolute',
    right: spacing.lg + spacing.sm,
    padding: spacing.sm,
  },
  filterContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
  },
  filterChipActive: {},
  filterChipText: {
    fontSize: typography.size.small,
    fontWeight: typography.weight.medium,
  },
  filterChipTextActive: {
    fontWeight: typography.weight.semibold,
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    fontSize: typography.size.body,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  resultCharacter: {
    fontSize: 32,
    fontWeight: typography.weight.bold,
    width: 60,
  },
  resultInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resultMeaning: {
    flex: 1,
    fontSize: typography.size.body,
  },
  resultTypeBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  resultTypeBadgeRadical: {},
  resultTypeText: {
    fontSize: typography.size.small,
    fontWeight: typography.weight.medium,
  },
  resultTypeTextRadical: {},
});
