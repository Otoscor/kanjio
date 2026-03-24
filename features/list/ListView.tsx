/**
 * ListView - List view for kanji organized by radicals
 * Displays an accordion list of radicals with their related kanji
 */

import React, { useState, useCallback, useMemo } from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { spacing, typography } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { radicals, radicalCategories, radicalMap } from '@/data';
import { RadicalAccordionItem } from './RadicalAccordionItem';
import type { Kanji } from '@/types/kanji';

export function ListView() {
  const router = useRouter();
  const colors = useThemeColors();
  const [expandedRadicals, setExpandedRadicals] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState(radicalCategories[0].id);

  const toggleRadical = useCallback((radicalId: string) => {
    setExpandedRadicals((prev) => {
      const next = new Set(prev);
      if (next.has(radicalId)) {
        next.delete(radicalId);
      } else {
        next.add(radicalId);
      }
      return next;
    });
  }, []);

  const handleKanjiPress = useCallback((kanji: Kanji) => {
    router.push(`/kanji/${kanji.character}`);
  }, [router]);

  const handleCategoryChange = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
    setExpandedRadicals(new Set()); // Collapse all when switching categories
  }, []);

  // Filter radicals by selected category
  const categoryRadicals = useMemo(() => {
    const category = radicalCategories.find(c => c.id === selectedCategory);
    if (!category) return [];

    return category.radicals
      .map(char => radicalMap.get(char))
      .filter((r): r is NonNullable<typeof r> => r !== undefined);
  }, [selectedCategory]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Category tabs */}
      <View style={[styles.tabContainer, { backgroundColor: colors.backgroundSecondary, borderBottomColor: colors.divider }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScrollContent}
        >
          {radicalCategories.map((category) => (
            <View key={category.id} style={styles.tabWrapper}>
              <TouchableOpacity
                style={styles.tab}
                onPress={() => handleCategoryChange(category.id)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: colors.textSub },
                    selectedCategory === category.id && [styles.tabTextActive, { color: colors.accent }]
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
              {selectedCategory === category.id && (
                <View style={[styles.tabIndicator, { backgroundColor: colors.accent }]} />
              )}
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Radical list */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {categoryRadicals.map((radical) => (
          <RadicalAccordionItem
            key={radical.id}
            radical={radical}
            isExpanded={expandedRadicals.has(radical.id)}
            onToggle={() => toggleRadical(radical.id)}
            onKanjiPress={handleKanjiPress}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabContainer: {
    borderBottomWidth: 1,
  },
  tabScrollContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    gap: spacing.sm,
    height: 44,
  },
  tabWrapper: {
    position: 'relative',
    height: '100%',
  },
  tab: {
    height: '100%',
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  tabText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.medium,
  },
  tabTextActive: {
    fontWeight: typography.weight.semibold,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.md,
    paddingBottom: spacing.xxxl,
  },
});
