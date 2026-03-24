/**
 * RadicalAccordionItem - Accordion item for a radical with its kanji list
 * Displays radical info and expands to show related kanji
 */

import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import { spacing, borderRadius, typography, iconSize } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { getKanjiByRadical, kanjiMap } from '@/data';
import { useProgressStore } from '@/stores/progressStore';
import { KanjiListItem } from './KanjiListItem';
import { katakanaToHiragana } from '@/lib/japanese';
import type { Radical, Kanji } from '@/types/kanji';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface RadicalAccordionItemProps {
  radical: Radical;
  isExpanded: boolean;
  onToggle: () => void;
  onKanjiPress: (kanji: Kanji) => void;
}

export function RadicalAccordionItem({
  radical,
  isExpanded,
  onToggle,
  onKanjiPress,
}: RadicalAccordionItemProps) {
  const colors = useThemeColors();
  const progress = useProgressStore((s) => s.progress);

  // Get kanji for this radical (only compute when expanded for performance)
  const kanjiList = useMemo(() => {
    if (!isExpanded) return [];
    return getKanjiByRadical(radical.character);
  }, [radical.character, isExpanded]);

  // Get kanji count (cached)
  const kanjiCount = useMemo(() => {
    return getKanjiByRadical(radical.character).length;
  }, [radical.character]);

  // Check if radical is also a kanji to show onyomi/kunyomi
  const radicalAsKanji = useMemo(() => {
    return kanjiMap.get(radical.character);
  }, [radical.character]);

  const handleToggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onToggle();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundSecondary }]}>
      <TouchableOpacity
        style={styles.header}
        onPress={handleToggle}
        activeOpacity={0.7}
      >
        <View style={[styles.radicalContainer, { backgroundColor: colors.radicalBg, borderColor: colors.radicalBorder }]}>
          <Text style={[styles.radicalText, { color: colors.radicalText }]}>{radical.character}</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={[styles.meaningText, { color: colors.text }]}>{radical.meaning_ko}</Text>
          {radicalAsKanji ? (
            <View style={styles.kanjiReadingContainer}>
              {radicalAsKanji.onyomi.length > 0 && (
                <Text style={[styles.readingText, { color: colors.textSub }]} numberOfLines={1}>
                  <Text style={[styles.readingLabel, { color: colors.accent }]}>음독 </Text>
                  {radicalAsKanji.onyomi.map(katakanaToHiragana).join('・')}
                </Text>
              )}
              {radicalAsKanji.kunyomi.length > 0 && (
                <Text style={[styles.readingText, { color: colors.textSub }]} numberOfLines={1}>
                  <Text style={[styles.readingLabel, { color: colors.accent }]}>훈독 </Text>
                  {radicalAsKanji.kunyomi.join('・')}
                </Text>
              )}
            </View>
          ) : (
            <Text style={[styles.readingText, { color: colors.textSub }]}>{radical.reading}</Text>
          )}
        </View>
        <View style={[styles.countBadge, { backgroundColor: colors.accentLight }]}>
          <Text style={[styles.countText, { color: colors.accent }]}>{kanjiCount}개</Text>
        </View>
        <View style={[styles.chevron, isExpanded && styles.chevronExpanded]}>
          <ChevronDown size={iconSize.ui} color={colors.textSub} />
        </View>
      </TouchableOpacity>

      {isExpanded && kanjiList.length > 0 && (
        <View style={[styles.kanjiList, { borderTopColor: colors.divider }]}>
          {kanjiList.map((kanji) => {
            const isLearning = !!progress[kanji.character];

            return (
              <KanjiListItem
                key={kanji.id}
                kanji={kanji}
                isLearning={isLearning}
                onPress={() => onKanjiPress(kanji)}
              />
            );
          })}
        </View>
      )}

      {isExpanded && kanjiList.length === 0 && (
        <View style={[styles.emptyState, { borderTopColor: colors.divider }]}>
          <Text style={[styles.emptyText, { color: colors.textSub }]}>관련 한자가 없습니다</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  radicalContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radicalText: {
    fontSize: 24,
  },
  headerInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  meaningText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.semibold,
    marginBottom: 4,
  },
  readingText: {
    fontSize: typography.size.small,
  },
  kanjiReadingContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  readingLabel: {
    fontWeight: typography.weight.medium,
  },
  countBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginRight: spacing.sm,
  },
  countText: {
    fontSize: typography.size.caption,
    fontWeight: typography.weight.medium,
  },
  chevron: {
    transform: [{ rotate: '0deg' }],
  },
  chevronExpanded: {
    transform: [{ rotate: '180deg' }],
  },
  kanjiList: {
    borderTopWidth: 1,
  },
  emptyState: {
    padding: spacing.lg,
    alignItems: 'center',
    borderTopWidth: 1,
  },
  emptyText: {
    fontSize: typography.size.small,
  },
});
