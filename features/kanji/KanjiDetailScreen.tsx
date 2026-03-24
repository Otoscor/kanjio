/**
 * KanjiDetailScreen - Full-screen kanji detail view
 * Shows kanji info, readings, radicals, and example words
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { typography, spacing, borderRadius } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { katakanaToHiragana } from '@/lib/japanese';
import { kanjiMap, radicalMap } from '@/data';
import { useProgressStore } from '@/stores/progressStore';
import type { Kanji } from '@/types/kanji';

const JLPT_COLORS: Record<number, { bg: string; text: string }> = {
  5: { bg: '#DBEAFE', text: '#1D4ED8' }, // blue
  4: { bg: '#D1FAE5', text: '#059669' }, // green
  3: { bg: '#FEF3C7', text: '#D97706' }, // amber
  2: { bg: '#FEE2E2', text: '#DC2626' }, // red
  1: { bg: '#F3E8FF', text: '#7C3AED' }, // purple
};

export default function KanjiDetailScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { character } = useLocalSearchParams<{ character: string }>();

  const kanji = character ? kanjiMap.get(character) : undefined;

  // Get learning status from progress store
  const progress = useProgressStore((s) => character ? s.progress[character] : undefined);
  const startLearning = useProgressStore((s) => s.startLearning);
  const stopLearning = useProgressStore((s) => s.stopLearning);
  const isLearning = !!progress;

  if (!kanji) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { borderBottomColor: colors.divider }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.textSub }]}>한자를 찾을 수 없습니다</Text>
        </View>
      </SafeAreaView>
    );
  }

  const jlptColor = JLPT_COLORS[kanji.jlpt_level] || JLPT_COLORS[5];

  const handleRadicalPress = (radicalChar: string) => {
    // Navigate back to graph and focus on this radical
    router.push({
      pathname: '/(tabs)',
      params: { focusRadical: radicalChar },
    });
  };

  const handleToggleLearning = () => {
    if (!character) return;
    if (isLearning) {
      stopLearning(character);
    } else {
      startLearning(character);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.divider }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={[styles.jlptBadge, { backgroundColor: jlptColor.bg }]}>
          <Text style={[styles.jlptBadgeText, { color: jlptColor.text }]}>
            N{kanji.jlpt_level}
          </Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Main Kanji Display */}
        <View style={styles.mainSection}>
          <Text style={[styles.kanjiCharacter, { color: colors.text }]}>{kanji.character}</Text>
          <Text style={[styles.kanjiMeaning, { color: colors.textSub }]}>{kanji.meaning_ko}</Text>
          <Text style={[styles.strokeCount, { color: colors.textSub }]}>{kanji.stroke_count}획</Text>
        </View>

        {/* Readings Section */}
        <View style={styles.section}>
          <View style={[styles.readingCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
            <View style={styles.readingRow}>
              <Text style={[styles.readingLabel, { color: colors.textSub }]}>음독</Text>
              <Text style={[styles.readingValue, { color: colors.text }]}>
                {kanji.onyomi.length > 0 ? kanji.onyomi.map(katakanaToHiragana).join(', ') : '-'}
              </Text>
            </View>
            <View style={[styles.readingDivider, { backgroundColor: colors.divider }]} />
            <View style={styles.readingRow}>
              <Text style={[styles.readingLabel, { color: colors.textSub }]}>훈독</Text>
              <Text style={[styles.readingValue, { color: colors.text }]}>
                {kanji.kunyomi.length > 0 ? kanji.kunyomi.join(', ') : '-'}
              </Text>
            </View>
          </View>
        </View>

        {/* Radicals Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSub }]}>부수 구성</Text>
          <View style={styles.radicalsContainer}>
            {kanji.radicals.map((radicalChar) => {
              const radical = radicalMap.get(radicalChar);
              return (
                <TouchableOpacity
                  key={radicalChar}
                  style={[styles.radicalChip, { backgroundColor: colors.radicalBg, borderColor: colors.radicalBorder }]}
                  onPress={() => handleRadicalPress(radicalChar)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.radicalChipCharacter, { color: colors.text }]}>{radicalChar}</Text>
                  <Text style={[styles.radicalChipMeaning, { color: colors.textSub }]}>{radical?.meaning_ko || ''}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Example Words Section */}
        {kanji.examples && kanji.examples.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textSub }]}>예시 단어</Text>
            <View style={[styles.examplesCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
              {kanji.examples.map((example, index) => (
                <View key={index} style={[styles.exampleRow, { borderBottomColor: colors.divider }]}>
                  <View style={styles.exampleWordContainer}>
                    <Text style={[styles.exampleWord, { color: colors.text }]}>{example.word}</Text>
                    <Text style={[styles.exampleReading, { color: colors.textSub }]}>({example.reading})</Text>
                  </View>
                  <Text style={[styles.exampleMeaning, { color: colors.textSub }]}>{example.meaning}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Learning Toggle Section */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[
              styles.learningToggleButton,
              { backgroundColor: colors.accent },
              isLearning && [styles.learningToggleButtonActive, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }],
            ]}
            onPress={handleToggleLearning}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.learningToggleText,
                { color: colors.background },
                isLearning && [styles.learningToggleTextActive, { color: colors.textSub }],
              ]}
            >
              {isLearning ? '학습 중단' : '학습 시작'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: spacing.sm,
    marginLeft: -spacing.sm,
  },
  jlptBadge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  jlptBadgeText: {
    fontSize: typography.size.caption,
    fontWeight: typography.weight.semibold,
  },
  scrollView: {
    flex: 1,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: typography.size.body,
  },
  mainSection: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  kanjiCharacter: {
    fontSize: 72,
    fontWeight: typography.weight.bold,
  },
  kanjiMeaning: {
    fontSize: typography.size.body + 2,
    marginTop: spacing.sm,
  },
  strokeCount: {
    fontSize: typography.size.caption,
    marginTop: spacing.xs,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.size.caption,
    fontWeight: typography.weight.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
  readingCard: {
    borderRadius: borderRadius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  readingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  readingLabel: {
    fontSize: typography.size.body,
    width: 60,
  },
  readingValue: {
    flex: 1,
    fontSize: typography.size.body,
    fontWeight: typography.weight.medium,
  },
  readingDivider: {
    height: 1,
    marginLeft: spacing.md,
  },
  radicalsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  radicalChip: {
    borderWidth: 1,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    minWidth: 70,
  },
  radicalChipCharacter: {
    fontSize: typography.size.body + 4,
    fontWeight: typography.weight.semibold,
  },
  radicalChipMeaning: {
    fontSize: typography.size.small,
    marginTop: 2,
  },
  examplesCard: {
    borderRadius: borderRadius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  exampleRow: {
    padding: spacing.md,
    borderBottomWidth: 1,
  },
  exampleWordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  exampleWord: {
    fontSize: typography.size.body + 2,
    fontWeight: typography.weight.semibold,
  },
  exampleReading: {
    fontSize: typography.size.body,
    marginLeft: spacing.sm,
  },
  exampleMeaning: {
    fontSize: typography.size.body,
  },
  learningToggleButton: {
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  learningToggleButtonActive: {
    borderWidth: 1,
  },
  learningToggleText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.semibold,
  },
  learningToggleTextActive: {},
  bottomSpacer: {
    height: spacing.xxl,
  },
});
