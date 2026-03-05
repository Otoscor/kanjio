/**
 * KanjiListItem - Individual kanji item in the list view
 * Displays kanji character, meaning, JLPT level, and learning status
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { colors, spacing, borderRadius, typography, iconSize } from '@/lib/theme';
import type { Kanji } from '@/types/kanji';

interface KanjiListItemProps {
  kanji: Kanji;
  isLearning: boolean;
  onPress: () => void;
}

// JLPT level colors
const jlptColors = {
  5: '#22C55E', // green-500
  4: '#3B82F6', // blue-500
  3: '#A855F7', // purple-500
  2: '#F97316', // orange-500
  1: '#EF4444', // red-500
} as const;

const getJLPTColor = (level: number): string => {
  return jlptColors[level as keyof typeof jlptColors] ?? colors.textSub;
};

export function KanjiListItem({ kanji, isLearning, onPress }: KanjiListItemProps) {
  const statusColor = isLearning ? colors.kanjiLearning.border : colors.kanjiUnlearned.border;
  const statusLabel = isLearning ? '학습중' : '미학습';
  const jlptColor = getJLPTColor(kanji.jlpt_level);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.leftSection}>
        <View style={[styles.kanjiContainer, { borderColor: statusColor }]}>
          <Text style={styles.kanjiText}>{kanji.character}</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.meaningText} numberOfLines={1}>
            {kanji.meaning_ko}
          </Text>
          {(kanji.onyomi.length > 0 || kanji.kunyomi.length > 0) && (
            <View style={styles.readingRow}>
              {kanji.onyomi.length > 0 && (
                <Text style={styles.readingText} numberOfLines={1}>
                  <Text style={styles.readingLabel}>음독 </Text>
                  {kanji.onyomi.join('・')}
                </Text>
              )}
              {kanji.kunyomi.length > 0 && (
                <Text style={styles.readingText} numberOfLines={1}>
                  <Text style={styles.readingLabel}>훈독 </Text>
                  {kanji.kunyomi.join('・')}
                </Text>
              )}
            </View>
          )}
          <View style={styles.badgeRow}>
            <View style={[styles.jlptBadge, { backgroundColor: jlptColor + '20' }]}>
              <Text style={[styles.jlptText, { color: jlptColor }]}>
                N{kanji.jlpt_level}
              </Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
              <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
              <Text style={[styles.statusText, { color: statusColor }]}>
                {statusLabel}
              </Text>
            </View>
          </View>
        </View>
      </View>
      <ChevronRight size={iconSize.ui} color={colors.textSub} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider + '40',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  kanjiContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    backgroundColor: colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  kanjiText: {
    fontSize: 28,
    color: colors.text,
  },
  infoContainer: {
    flex: 1,
    marginLeft: spacing.md,
  },
  meaningText: {
    fontSize: 18,
    color: colors.text,
    fontWeight: typography.weight.medium,
    marginBottom: 4,
  },
  readingRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginBottom: 4,
  },
  readingText: {
    fontSize: 14,
    color: colors.textSub,
  },
  readingLabel: {
    color: colors.accent,
    fontWeight: typography.weight.medium,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jlptBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.sm,
  },
  jlptText: {
    fontSize: 13,
    fontWeight: typography.weight.medium,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: borderRadius.sm,
    gap: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 13,
    fontWeight: typography.weight.medium,
  },
});
