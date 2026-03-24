/**
 * ReviewSession - SRS review session with flip cards
 */

import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import { typography, spacing, borderRadius } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { katakanaToHiragana } from '@/lib/japanese';
import { useProgressStore, KanjiProgress } from '@/stores/progressStore';
import { kanjiMap } from '@/data';
import { ReviewGrade, GRADE_LABELS, getProjectedIntervals, getIntervalText } from '@/lib/srs';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface FlipCardProps {
  progress: KanjiProgress;
  isFlipped: boolean;
  onFlip: () => void;
  colors: ReturnType<typeof useThemeColors>;
}

const FlipCard: React.FC<FlipCardProps> = ({ progress, isFlipped, onFlip, colors }) => {
  const flipAnimation = useRef(new Animated.Value(0)).current;
  const kanji = kanjiMap.get(progress.character);

  React.useEffect(() => {
    Animated.spring(flipAnimation, {
      toValue: isFlipped ? 1 : 0,
      useNativeDriver: true,
      tension: 50,
      friction: 8,
    }).start();
  }, [isFlipped]);

  const frontInterpolate = flipAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const frontAnimatedStyle = {
    transform: [{ rotateY: frontInterpolate }],
  };

  const backAnimatedStyle = {
    transform: [{ rotateY: backInterpolate }],
  };

  if (!kanji) return null;

  return (
    <TouchableOpacity
      style={styles.cardContainer}
      onPress={onFlip}
      activeOpacity={0.95}
    >
      {/* Front of card */}
      <Animated.View style={[styles.card, styles.cardFront, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }, frontAnimatedStyle]}>
        <Text style={[styles.cardKanji, { color: colors.text }]}>{kanji.character}</Text>
        <Text style={[styles.cardHint, { color: colors.textSub }]}>탭하여 정답 확인</Text>
      </Animated.View>

      {/* Back of card */}
      <Animated.View style={[styles.card, styles.cardBack, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }, backAnimatedStyle]}>
        <Text style={[styles.cardKanjiSmall, { color: colors.text }]}>{kanji.character}</Text>
        <Text style={[styles.cardMeaning, { color: colors.text }]}>{kanji.meaning_ko}</Text>

        <View style={styles.readingsContainer}>
          <View style={styles.readingRow}>
            <Text style={[styles.readingLabel, { color: colors.textSub }]}>음독</Text>
            <Text style={[styles.readingValue, { color: colors.text }]}>
              {kanji.onyomi.length > 0 ? kanji.onyomi.map(katakanaToHiragana).join(', ') : '-'}
            </Text>
          </View>
          <View style={styles.readingRow}>
            <Text style={[styles.readingLabel, { color: colors.textSub }]}>훈독</Text>
            <Text style={[styles.readingValue, { color: colors.text }]}>
              {kanji.kunyomi.length > 0 ? kanji.kunyomi.join(', ') : '-'}
            </Text>
          </View>
        </View>

        {kanji.examples && kanji.examples.length > 0 && (
          <View style={styles.examplesContainer}>
            {kanji.examples.slice(0, 2).map((ex, i) => (
              <Text key={i} style={[styles.exampleText, { color: colors.textSub }]}>
                {ex.word} ({ex.reading}) - {ex.meaning}
              </Text>
            ))}
          </View>
        )}
      </Animated.View>
    </TouchableOpacity>
  );
};

interface ReviewSessionProps {
  cards: KanjiProgress[];
  onComplete: (results: { total: number; correct: number }) => void;
}

export const ReviewSession: React.FC<ReviewSessionProps> = ({ cards, onComplete }) => {
  const router = useRouter();
  const colors = useThemeColors();
  const reviewCard = useProgressStore((s) => s.reviewCard);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const currentCard = cards[currentIndex];
  const projectedIntervals = currentCard
    ? getProjectedIntervals(currentCard.srs)
    : { 0: 1, 1: 1, 2: 1, 3: 1 };

  const handleFlip = useCallback(() => {
    if (!isFlipped) {
      setIsFlipped(true);
    }
  }, [isFlipped]);

  const handleGrade = useCallback(
    (grade: ReviewGrade) => {
      if (!currentCard) return;

      // Update SRS
      reviewCard(currentCard.character, grade);

      // Track correct count
      if (grade >= 2) {
        setCorrectCount((c) => c + 1);
      }

      // Move to next card or complete
      if (currentIndex < cards.length - 1) {
        setCurrentIndex((i) => i + 1);
        setIsFlipped(false);
      } else {
        onComplete({
          total: cards.length,
          correct: correctCount + (grade >= 2 ? 1 : 0),
        });
      }
    },
    [currentCard, currentIndex, cards.length, correctCount, reviewCard, onComplete]
  );

  const handleClose = () => {
    router.back();
  };

  if (!currentCard) {
    return null;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
          <X size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { backgroundColor: colors.backgroundSub }]}>
            <View
              style={[
                styles.progressFill,
                { width: `${((currentIndex + 1) / cards.length) * 100}%`, backgroundColor: colors.accent },
              ]}
            />
          </View>
          <Text style={[styles.progressText, { color: colors.textSub }]}>
            {currentIndex + 1} / {cards.length}
          </Text>
        </View>
      </View>

      {/* Card */}
      <View style={styles.cardWrapper}>
        <FlipCard
          progress={currentCard}
          isFlipped={isFlipped}
          onFlip={handleFlip}
          colors={colors}
        />
      </View>

      {/* Grade buttons (visible after flip) */}
      {isFlipped && (
        <View style={styles.gradeContainer}>
          {([0, 1, 2, 3] as ReviewGrade[]).map((grade) => (
            <TouchableOpacity
              key={grade}
              style={[
                styles.gradeButton,
                { borderColor: GRADE_LABELS[grade].color, backgroundColor: colors.backgroundSecondary },
              ]}
              onPress={() => handleGrade(grade)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.gradeButtonLabel,
                  { color: GRADE_LABELS[grade].color },
                ]}
              >
                {GRADE_LABELS[grade].label}
              </Text>
              <Text style={[styles.gradeButtonInterval, { color: colors.textSub }]}>
                {getIntervalText(projectedIntervals[grade])}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  closeButton: {
    padding: spacing.sm,
  },
  progressContainer: {
    flex: 1,
    gap: spacing.xs,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    fontSize: typography.size.caption,
    textAlign: 'right',
  },
  cardWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  cardContainer: {
    width: SCREEN_WIDTH - spacing.lg * 2,
    height: 400,
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    backfaceVisibility: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  cardFront: {
    zIndex: 2,
  },
  cardBack: {
    transform: [{ rotateY: '180deg' }],
  },
  cardKanji: {
    fontSize: 96,
    fontWeight: typography.weight.bold,
  },
  cardHint: {
    fontSize: typography.size.body,
    marginTop: spacing.lg,
  },
  cardKanjiSmall: {
    fontSize: 48,
    fontWeight: typography.weight.bold,
    marginBottom: spacing.sm,
  },
  cardMeaning: {
    fontSize: typography.size.body + 4,
    marginBottom: spacing.lg,
  },
  readingsContainer: {
    width: '100%',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  readingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  readingLabel: {
    fontSize: typography.size.body,
    width: 50,
  },
  readingValue: {
    flex: 1,
    fontSize: typography.size.body,
  },
  examplesContainer: {
    width: '100%',
    gap: spacing.xs,
  },
  exampleText: {
    fontSize: typography.size.caption,
    textAlign: 'center',
  },
  gradeContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  gradeButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 2,
  },
  gradeButtonLabel: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.semibold,
  },
  gradeButtonInterval: {
    fontSize: typography.size.small,
    marginTop: spacing.xs,
  },
});

export default ReviewSession;
