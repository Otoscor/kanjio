import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { User, Settings, LogIn, LogOut, ChevronRight, Info, RefreshCw, CheckCircle2, AlertCircle, Sun, Moon } from 'lucide-react-native';
import { useAuthStore, useIsLoggedIn, useUserDisplayName } from '@/stores/authStore';
import { useProgressStore } from '@/stores/progressStore';
import { useThemeStore, ThemeMode } from '@/stores/themeStore';
import { typography, spacing, borderRadius } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { performFullSync } from '@/lib/services/syncService';

export default function ProfileScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const isLoggedIn = useIsLoggedIn();
  const userName = useUserDisplayName();
  const { user, signOut, initialize, isInitialized } = useAuthStore();
  const { mode: themeMode, setMode: setThemeMode } = useThemeStore();
  const {
    getTotalLearned,
    getStreak,
    getDueCards,
    progress,
    syncStatus,
    lastSyncTimestamp,
    setSyncStatus,
    mergeSyncedData,
    updateLastSyncTimestamp,
    markAsSynced,
  } = useProgressStore();

  // Initialize auth on mount
  useEffect(() => {
    if (!isInitialized) {
      initialize();
    }
  }, [isInitialized, initialize]);

  // Get stats
  const totalLearned = getTotalLearned();
  const dueCount = getDueCards().length;
  const streak = getStreak();

  // Handle login button
  const handleLogin = () => {
    router.push('/auth/login');
  };

  // Handle logout
  const handleLogout = () => {
    Alert.alert(
      '로그아웃',
      '로그아웃하시겠습니까? 로컬 데이터는 유지되며 다시 로그인하면 동기화됩니다.',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '로그아웃',
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  // Handle manual sync
  const handleManualSync = async () => {
    if (!user) return;

    setSyncStatus('syncing');

    try {
      const result = await performFullSync(
        user.id,
        progress,
        lastSyncTimestamp || undefined
      );

      if (result.success && result.mergedData) {
        mergeSyncedData(result.mergedData);
        if (result.newSyncTimestamp) {
          updateLastSyncTimestamp(result.newSyncTimestamp);
        }
        markAsSynced(Object.keys(progress));
        setSyncStatus('idle');

        Alert.alert(
          '동기화 완료',
          `업로드: ${result.uploadedCount || 0}개\n다운로드: ${result.downloadedCount || 0}개`
        );
      } else {
        setSyncStatus('error', result.error);
        Alert.alert('동기화 실패', result.error || '알 수 없는 오류가 발생했습니다.');
      }
    } catch (error) {
      setSyncStatus('error', error instanceof Error ? error.message : '동기화 실패');
      Alert.alert('동기화 실패', '동기화 중 오류가 발생했습니다.');
    }
  };

  // Format last sync time
  const getLastSyncText = () => {
    if (!lastSyncTimestamp) return '동기화 안됨';

    const lastSync = new Date(lastSyncTimestamp);
    const now = new Date();
    const diffMs = now.getTime() - lastSync.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return '방금 전';
    if (diffMins < 60) return `${diffMins}분 전`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}시간 전`;

    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}일 전`;
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={[styles.avatar, { backgroundColor: colors.backgroundSub }]}>
            <User size={32} color={colors.textSub} strokeWidth={1.5} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.userName, { color: colors.text }]}>{userName}</Text>
            {!isLoggedIn && (
              <Text style={[styles.loginHint, { color: colors.textSub }]}>
                로그인하여 학습 데이터를 동기화하세요
              </Text>
            )}
          </View>
        </View>

        {/* Login/Logout Button */}
        {!isLoggedIn ? (
          <View style={styles.offlineSection}>
            {/* Offline Mode Indicator */}
            <View style={[styles.offlineModeCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
              <View style={styles.offlineModeRow}>
                <AlertCircle size={16} color={colors.textSub} strokeWidth={2} />
                <Text style={[styles.offlineModeText, { color: colors.textSub }]}>오프라인 모드</Text>
              </View>
              <Text style={[styles.offlineDescription, { color: colors.textSub }]}>
                데이터는 기기에만 저장됩니다. 로그인하면 클라우드에 안전하게 백업됩니다.
              </Text>
            </View>

            {/* Login Button */}
            <TouchableOpacity style={[styles.loginButton, { backgroundColor: colors.accent }]} onPress={handleLogin} activeOpacity={0.8}>
              <LogIn size={20} color={colors.white} strokeWidth={2} />
              <Text style={[styles.loginButtonText, { color: colors.white }]}>로그인 / 회원가입</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.syncSection}>
            {/* Sync Status */}
            <View style={[styles.syncStatusCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
              <View style={styles.syncStatusRow}>
                {syncStatus === 'syncing' ? (
                  <RefreshCw size={16} color={colors.accent} strokeWidth={2} />
                ) : syncStatus === 'error' ? (
                  <AlertCircle size={16} color="#EF4444" strokeWidth={2} />
                ) : (
                  <CheckCircle2 size={16} color="#10B981" strokeWidth={2} />
                )}
                <Text style={[styles.syncStatusText, { color: colors.textSub }]}>
                  {syncStatus === 'syncing'
                    ? '동기화 중...'
                    : syncStatus === 'error'
                    ? '동기화 오류'
                    : `마지막 동기화: ${getLastSyncText()}`}
                </Text>
              </View>

              <TouchableOpacity
                style={[styles.syncButton, { backgroundColor: colors.accentLight }]}
                onPress={handleManualSync}
                disabled={syncStatus === 'syncing'}
                activeOpacity={0.7}
              >
                <RefreshCw
                  size={16}
                  color={colors.accent}
                  strokeWidth={2}
                />
                <Text style={[styles.syncButtonText, { color: colors.accent }]}>수동 동기화</Text>
              </TouchableOpacity>
            </View>

            {/* Logout Button */}
            <TouchableOpacity
              style={[styles.logoutButton, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}
              onPress={handleLogout}
              activeOpacity={0.8}
            >
              <LogOut size={20} color={colors.textSub} strokeWidth={1.5} />
              <Text style={[styles.logoutButtonText, { color: colors.textSub }]}>로그아웃</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Stats Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSub }]}>학습 통계</Text>
          <View style={[styles.statsCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>{totalLearned}</Text>
                <Text style={[styles.statLabel, { color: colors.textSub }]}>학습한 한자</Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>{dueCount}</Text>
                <Text style={[styles.statLabel, { color: colors.textSub }]}>복습 대기</Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: colors.divider }]} />
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>{streak}일</Text>
                <Text style={[styles.statLabel, { color: colors.textSub }]}>연속 학습</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Theme Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSub }]}>테마</Text>
          <View style={[styles.themeCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
            <TouchableOpacity
              style={[
                styles.themeOption,
                themeMode === 'dark' && [styles.themeOptionActive, { borderColor: colors.accent }]
              ]}
              onPress={() => setThemeMode('dark')}
              activeOpacity={0.7}
            >
              <Moon size={20} color={themeMode === 'dark' ? colors.accent : colors.textSub} strokeWidth={1.5} />
              <Text style={[styles.themeOptionText, { color: themeMode === 'dark' ? colors.accent : colors.textSub }]}>
                다크
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.themeOption,
                themeMode === 'light' && [styles.themeOptionActive, { borderColor: colors.accent }]
              ]}
              onPress={() => setThemeMode('light')}
              activeOpacity={0.7}
            >
              <Sun size={20} color={themeMode === 'light' ? colors.accent : colors.textSub} strokeWidth={1.5} />
              <Text style={[styles.themeOptionText, { color: themeMode === 'light' ? colors.accent : colors.textSub }]}>
                라이트
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSub }]}>설정</Text>
          <View style={[styles.menuCard, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}>
            <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
              <Settings size={20} color={colors.textSub} strokeWidth={1.5} />
              <Text style={[styles.menuLabel, { color: colors.text }]}>앱 설정</Text>
              <ChevronRight size={20} color={colors.textSub} strokeWidth={1.5} />
            </TouchableOpacity>
            <View style={[styles.menuDivider, { backgroundColor: colors.divider }]} />
            <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
              <Info size={20} color={colors.textSub} strokeWidth={1.5} />
              <Text style={[styles.menuLabel, { color: colors.text }]}>앱 정보</Text>
              <ChevronRight size={20} color={colors.textSub} strokeWidth={1.5} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSub }]}>Kanjio v1.0.0</Text>
          <Text style={[styles.footerText, { color: colors.textSub }]}>
            한자 데이터: KanjiDic2 (CC BY-SA 4.0)
          </Text>
        </View>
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
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    marginLeft: spacing.md,
    flex: 1,
  },
  userName: {
    fontSize: typography.size.body + 2,
    fontWeight: typography.weight.semibold,
  },
  loginHint: {
    fontSize: typography.size.caption,
    marginTop: spacing.xs,
  },
  offlineSection: {
    width: '100%',
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  offlineModeCard: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    gap: spacing.xs,
  },
  offlineModeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  offlineModeText: {
    fontSize: typography.size.caption,
    fontWeight: typography.weight.semibold,
  },
  offlineDescription: {
    fontSize: typography.size.caption,
    lineHeight: typography.size.caption * 1.5,
  },
  loginButton: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xxl,
  },
  loginButtonText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.semibold,
  },
  syncSection: {
    width: '100%',
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  syncStatusCard: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    gap: spacing.sm,
  },
  syncStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  syncStatusText: {
    fontSize: typography.size.caption,
    flex: 1,
  },
  syncButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
  },
  syncButtonText: {
    fontSize: typography.size.caption,
    fontWeight: typography.weight.semibold,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  logoutButtonText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.medium,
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
  statsCard: {
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
  },
  statValue: {
    fontSize: typography.size.body + 4,
    fontWeight: typography.weight.bold,
  },
  statLabel: {
    fontSize: typography.size.caption,
    marginTop: spacing.xs,
  },
  themeCard: {
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.md,
  },
  themeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  themeOptionActive: {
    borderWidth: 2,
  },
  themeOptionText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.medium,
  },
  menuCard: {
    borderRadius: borderRadius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  menuLabel: {
    flex: 1,
    fontSize: typography.size.body,
  },
  menuDivider: {
    height: 1,
    marginLeft: spacing.md + 20 + spacing.md,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  footerText: {
    fontSize: typography.size.caption,
    marginBottom: spacing.xs,
  },
});
