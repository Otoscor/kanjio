import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { BookOpen, Plus, ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { typography, spacing, borderRadius } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { useProgressStore, KanjiProgress } from '@/stores/progressStore';
import { ReviewSession } from '@/features/review/ReviewSession';
import { ReviewResults } from '@/features/review/ReviewResults';
import { allKanji } from '@/data';

type ScreenState = 'home' | 'session' | 'results';

export default function ReviewScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [screenState, setScreenState] = useState<ScreenState>('home');
  const [sessionResults, setSessionResults] = useState({ total: 0, correct: 0 });

  const {
    getDueCards,
    getTotalLearned,
    startLearning,
  } = useProgressStore();

  const dueCards = getDueCards();
  const totalLearned = getTotalLearned();

  const handleStartReview = useCallback(() => {
    if (dueCards.length > 0) {
      setScreenState('session');
    }
  }, [dueCards.length]);

  const handleSessionComplete = useCallback((results: { total: number; correct: number }) => {
    setSessionResults(results);
    setScreenState('results');
  }, []);

  const handleResultsClose = useCallback(() => {
    setScreenState('home');
  }, []);

  const handleAddRandomKanji = useCallback(() => {
    // Add 5 random unlearned kanji to start learning
    const learnedChars = new Set(Object.keys(useProgressStore.getState().progress));
    const unlearnedKanji = allKanji.filter(k => !learnedChars.has(k.character));
    const toAdd = unlearnedKanji.slice(0, 5);

    toAdd.forEach(k => startLearning(k.character));
  }, [startLearning]);

  const handleGoToGraph = () => {
    router.push('/(tabs)');
  };

  // Show session screen
  if (screenState === 'session' && dueCards.length > 0) {
    return (
      <ReviewSession
        cards={dueCards.slice(0, 20)} // Limit to 20 cards per session
        onComplete={handleSessionComplete}
      />
    );
  }

  // Show results screen
  if (screenState === 'results') {
    return (
      <ReviewResults
        total={sessionResults.total}
        correct={sessionResults.correct}
        onClose={handleResultsClose}
      />
    );
  }

  // Home screen
  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {dueCards.length > 0 ? (
          <>
            {/* Review card */}
            <View style={[styles.reviewCard, { backgroundColor: colors.accent }]}>
              <Text style={[styles.reviewCount, { color: colors.background }]}>{dueCards.length}</Text>
              <Text style={[styles.reviewLabel, { color: colors.background }]}>오늘 복습할 한자</Text>
            </View>

            <TouchableOpacity
              style={[styles.startButton, { backgroundColor: colors.text }]}
              onPress={handleStartReview}
              activeOpacity={0.8}
            >
              <Text style={[styles.startButtonText, { color: colors.background }]}>복습 시작</Text>
            </TouchableOpacity>

            {/* Due cards preview */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.textSub }]}>대기 중인 한자</Text>
              <View style={styles.dueCardsPreview}>
                {dueCards.slice(0, 10).map((card) => (
                  <View key={card.character} style={[styles.dueCardChip, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
                    <Text style={[styles.dueCardText, { color: colors.text }]}>{card.character}</Text>
                  </View>
                ))}
                {dueCards.length > 10 && (
                  <View style={[styles.dueCardChip, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
                    <Text style={[styles.dueCardText, { color: colors.text }]}>+{dueCards.length - 10}</Text>
                  </View>
                )}
              </View>
            </View>
          </>
        ) : totalLearned > 0 ? (
          <View style={styles.emptyState}>
            <BookOpen size={64} color={colors.accent} strokeWidth={1} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>오늘의 복습 완료!</Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSub }]}>
              그래프에서 새로운 한자를 학습해보세요
            </Text>
            <TouchableOpacity
              style={[styles.goToGraphButton, { backgroundColor: colors.accentLight }]}
              onPress={handleGoToGraph}
              activeOpacity={0.8}
            >
              <Text style={[styles.goToGraphButtonText, { color: colors.accent }]}>그래프로 이동</Text>
              <ChevronRight size={18} color={colors.accent} />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.emptyState}>
            <BookOpen size={64} color={colors.backgroundSub} strokeWidth={1} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>아직 학습한 한자가 없어요</Text>
            <Text style={[styles.emptySubtitle, { color: colors.textSub }]}>
              그래프 탭에서 한자를 탐색하고 학습을 시작하세요
            </Text>
            <TouchableOpacity
              style={[styles.addButton, { backgroundColor: colors.accent }]}
              onPress={handleAddRandomKanji}
              activeOpacity={0.8}
            >
              <Plus size={18} color={colors.background} />
              <Text style={[styles.addButtonText, { color: colors.background }]}>한자 5개 추가하기</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Stats section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSub }]}>학습 현황</Text>
          <View style={styles.statsGrid}>
            <View style={[styles.statCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>{totalLearned}</Text>
              <Text style={[styles.statLabel, { color: colors.textSub }]}>학습한 한자</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>{dueCards.length}</Text>
              <Text style={[styles.statLabel, { color: colors.textSub }]}>복습 대기</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
              <Text style={[styles.statValue, { color: colors.text }]}>0일</Text>
              <Text style={[styles.statLabel, { color: colors.textSub }]}>연속 학습</Text>
            </View>
          </View>
        </View>

        {/* Progress breakdown */}
        {totalLearned > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textSub }]}>진행 상황</Text>
            <View style={[styles.progressCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
              <View style={styles.progressRow}>
                <View style={[styles.progressDot, { backgroundColor: colors.kanjiLearning.border }]} />
                <Text style={[styles.progressLabel, { color: colors.text }]}>학습 중</Text>
                <Text style={[styles.progressValue, { color: colors.text }]}>{totalLearned}</Text>
              </View>
              <View style={styles.progressRow}>
                <View style={[styles.progressDot, { backgroundColor: colors.kanjiUnlearned.border }]} />
                <Text style={[styles.progressLabel, { color: colors.text }]}>미학습</Text>
                <Text style={[styles.progressValue, { color: colors.text }]}>{allKanji.length - totalLearned}</Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  reviewCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.xxl,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  reviewCount: {
    fontSize: 56,
    fontWeight: typography.weight.bold,
  },
  reviewLabel: {
    fontSize: typography.size.body,
    opacity: 0.9,
    marginTop: spacing.xs,
  },
  startButton: {
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  startButtonText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.semibold,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.size.caption,
    fontWeight: typography.weight.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
  dueCardsPreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  dueCardChip: {
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
  },
  dueCardText: {
    fontSize: typography.size.body + 2,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxl,
    marginBottom: spacing.xxl,
  },
  emptyTitle: {
    fontSize: typography.size.body + 4,
    fontWeight: typography.weight.semibold,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize: typography.size.body,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  addButtonText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.semibold,
  },
  goToGraphButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.xs,
  },
  goToGraphButtonText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.medium,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
  },
  statValue: {
    fontSize: typography.size.body + 2,
    fontWeight: typography.weight.bold,
  },
  statLabel: {
    fontSize: typography.size.caption,
    marginTop: spacing.xs,
  },
  progressCard: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    gap: spacing.sm,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: spacing.sm,
  },
  progressLabel: {
    flex: 1,
    fontSize: typography.size.body,
  },
  progressValue: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.semibold,
  },
});
