/**
 * Sync Status Badge
 * Displays sync status indicator (synced/syncing/error/offline)
 */

import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { CheckCircle2, AlertCircle, WifiOff, RefreshCw } from 'lucide-react-native';
import { useProgressStore } from '@/stores/progressStore';
import { useIsLoggedIn } from '@/stores/authStore';
import { isCloudEnabled } from '@/lib/config';
import { typography, spacing, borderRadius } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';

interface SyncStatusBadgeProps {
  variant?: 'default' | 'compact';
}

export function SyncStatusBadge({ variant = 'default' }: SyncStatusBadgeProps) {
  const colors = useThemeColors();
  const isLoggedIn = useIsLoggedIn();
  const { syncStatus, hasPendingChanges, syncError } = useProgressStore();

  // Don't show if cloud is not enabled or user is not logged in
  if (!isCloudEnabled() || !isLoggedIn) {
    return null;
  }

  // Determine status display
  const getStatusConfig = () => {
    if (syncStatus === 'syncing') {
      return {
        icon: <ActivityIndicator size="small" color={colors.accent} />,
        label: '동기화 중',
        color: colors.accent,
        bgColor: colors.accentLight,
      };
    }

    if (syncStatus === 'error') {
      return {
        icon: <AlertCircle size={14} color={colors.error} strokeWidth={2} />,
        label: '동기화 오류',
        color: colors.error,
        bgColor: colors.errorBg,
      };
    }

    if (hasPendingChanges()) {
      return {
        icon: <RefreshCw size={14} color={colors.warning} strokeWidth={2} />,
        label: '동기화 대기',
        color: colors.warning,
        bgColor: colors.warningBg,
      };
    }

    return {
      icon: <CheckCircle2 size={14} color={colors.success} strokeWidth={2} />,
      label: '동기화됨',
      color: colors.success,
      bgColor: colors.successBg,
    };
  };

  const config = getStatusConfig();

  if (variant === 'compact') {
    return (
      <View
        style={[
          styles.compactBadge,
          { backgroundColor: config.bgColor },
        ]}
      >
        {config.icon}
      </View>
    );
  }

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.bgColor },
      ]}
    >
      {config.icon}
      <Text style={[styles.label, { color: config.color }]}>
        {config.label}
      </Text>
      {syncError && variant === 'default' && (
        <Text style={[styles.errorText, { color: colors.error }]} numberOfLines={1}>
          {syncError}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  compactBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: typography.size.caption,
    fontWeight: typography.weight.medium,
  },
  errorText: {
    fontSize: typography.size.caption - 1,
    marginTop: spacing.xs / 2,
  },
});
