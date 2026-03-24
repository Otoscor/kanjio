/**
 * ReviewResults - Session completion screen
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle, ArrowRight } from 'lucide-react-native';
import { typography, spacing, borderRadius } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { useProgressStore } from '@/stores/progressStore';

interface ReviewResultsProps {
  total: number;
  correct: number;
  onClose: () => void;
}

export const ReviewResults: React.FC<ReviewResultsProps> = ({
  total,
  correct,
  onClose,
}) => {
  const router = useRouter();
  const colors = useThemeColors();
  const getDueCards = useProgressStore((s) => s.getDueCards);
  const dueCards = getDueCards();

  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  const getMessage = () => {
    if (accuracy >= 90) return '완벽해요! 대단합니다!';
    if (accuracy >= 70) return '잘하고 있어요!';
    if (accuracy >= 50) return '좋아요, 계속 연습하세요!';
    return '조금 더 복습이 필요해요';
  };

  const handleContinue = () => {
    onClose();
  };

  const handleGoToGraph = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Success icon */}
        <View style={styles.iconContainer}>
          <CheckCircle size={80} color={colors.accent} strokeWidth={1.5} />
        </View>

        {/* Message */}
        <Text style={[styles.title, { color: colors.text }]}>복습 완료!</Text>
        <Text style={[styles.message, { color: colors.textSub }]}>{getMessage()}</Text>

        {/* Stats */}
        <View style={[styles.statsContainer, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.text }]}>{total}</Text>
            <Text style={[styles.statLabel, { color: colors.textSub }]}>복습한 한자</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.accent }]}>
              {accuracy}%
            </Text>
            <Text style={[styles.statLabel, { color: colors.textSub }]}>정답률</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.text }]}>{correct}</Text>
            <Text style={[styles.statLabel, { color: colors.textSub }]}>정답</Text>
          </View>
        </View>

        {/* Next review info */}
        {dueCards.length > 0 ? (
          <View style={[styles.nextReviewContainer, { backgroundColor: colors.accentLight }]}>
            <Text style={[styles.nextReviewText, { color: colors.accent }]}>
              아직 {dueCards.length}개의 한자가 복습을 기다리고 있어요
            </Text>
          </View>
        ) : (
          <View style={[styles.nextReviewContainer, { backgroundColor: colors.accentLight }]}>
            <Text style={[styles.nextReviewText, { color: colors.accent }]}>
              오늘의 복습을 모두 완료했어요!
            </Text>
          </View>
        )}
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        {dueCards.length > 0 && (
          <TouchableOpacity
            style={[styles.continueButton, { backgroundColor: colors.accent }]}
            onPress={handleContinue}
            activeOpacity={0.8}
          >
            <Text style={[styles.continueButtonText, { color: colors.background }]}>계속 복습하기</Text>
            <ArrowRight size={20} color={colors.background} />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[
            styles.graphButton,
            { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider },
            dueCards.length === 0 && [styles.graphButtonPrimary, { backgroundColor: colors.accent, borderColor: colors.accent }],
          ]}
          onPress={handleGoToGraph}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.graphButtonText,
              { color: colors.text },
              dueCards.length === 0 && [styles.graphButtonTextPrimary, { color: colors.background }],
            ]}
          >
            그래프로 돌아가기
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  iconContainer: {
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: typography.weight.bold,
    marginBottom: spacing.sm,
  },
  message: {
    fontSize: typography.size.body,
    marginBottom: spacing.xxl,
  },
  statsContainer: {
    flexDirection: 'row',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: typography.weight.bold,
  },
  statLabel: {
    fontSize: typography.size.caption,
    marginTop: spacing.xs,
  },
  statDivider: {
    width: 1,
    marginHorizontal: spacing.md,
  },
  nextReviewContainer: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  nextReviewText: {
    fontSize: typography.size.body,
    textAlign: 'center',
  },
  actionsContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  continueButtonText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.semibold,
  },
  graphButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
    borderWidth: 1,
    paddingVertical: spacing.md,
  },
  graphButtonPrimary: {},
  graphButtonText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.medium,
  },
  graphButtonTextPrimary: {},
});

export default ReviewResults;
