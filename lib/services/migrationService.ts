/**
 * Migration Service
 * Handles first-login data migration from local to cloud
 */

import { Alert } from 'react-native';
import { syncProgressToCloud, syncProgressFromCloud } from './syncService';
import type { KanjiProgress } from '@/stores/progressStore';

export interface MigrationResult {
  success: boolean;
  action?: 'upload' | 'download' | 'skip';
  uploadedCount?: number;
  downloadedCount?: number;
  error?: string;
}

/**
 * Check if user needs to migrate data on first login
 */
export function shouldShowMigrationDialog(
  localProgress: Record<string, KanjiProgress>,
  hasCloudData: boolean
): boolean {
  const hasLocalData = Object.keys(localProgress).length > 0;

  // Show migration dialog if:
  // 1. User has local data, OR
  // 2. User has cloud data but no local data
  return hasLocalData || hasCloudData;
}

/**
 * Show migration dialog and handle user choice
 * Returns a promise that resolves when user makes a choice
 */
export async function showMigrationDialog(
  userId: string,
  localProgress: Record<string, KanjiProgress>
): Promise<MigrationResult> {
  const localCount = Object.keys(localProgress).length;

  // Check if there's cloud data
  const cloudResult = await syncProgressFromCloud(userId);

  if (!cloudResult.success) {
    return {
      success: false,
      error: '클라우드 데이터 확인 실패',
    };
  }

  const cloudCount = cloudResult.downloadedCount || 0;
  const hasLocalData = localCount > 0;
  const hasCloudData = cloudCount > 0;

  // Case 1: No data anywhere - skip migration
  if (!hasLocalData && !hasCloudData) {
    return { success: true, action: 'skip' };
  }

  // Case 2: Only local data - offer to upload
  if (hasLocalData && !hasCloudData) {
    return new Promise((resolve) => {
      Alert.alert(
        '로컬 데이터 발견',
        `기기에 ${localCount}개의 학습 데이터가 있습니다.\n클라우드에 동기화하시겠습니까?`,
        [
          {
            text: '나중에',
            style: 'cancel',
            onPress: () => resolve({ success: true, action: 'skip' }),
          },
          {
            text: '동기화',
            onPress: async () => {
              const result = await syncProgressToCloud(userId, localProgress);

              if (result.success) {
                resolve({
                  success: true,
                  action: 'upload',
                  uploadedCount: result.uploadedCount,
                });
              } else {
                resolve({
                  success: false,
                  error: result.error,
                });
              }
            },
          },
        ]
      );
    });
  }

  // Case 3: Only cloud data - offer to download
  if (!hasLocalData && hasCloudData) {
    return new Promise((resolve) => {
      Alert.alert(
        '클라우드 데이터 발견',
        `클라우드에 ${cloudCount}개의 학습 데이터가 있습니다.\n이 기기로 다운로드하시겠습니까?`,
        [
          {
            text: '나중에',
            style: 'cancel',
            onPress: () => resolve({ success: true, action: 'skip' }),
          },
          {
            text: '다운로드',
            onPress: () => {
              resolve({
                success: true,
                action: 'download',
                downloadedCount: cloudCount,
              });
            },
          },
        ]
      );
    });
  }

  // Case 4: Both have data - offer merge options
  return new Promise((resolve) => {
    Alert.alert(
      '데이터 병합 필요',
      `로컬: ${localCount}개, 클라우드: ${cloudCount}개의 학습 데이터가 있습니다.\n어떻게 처리하시겠습니까?`,
      [
        {
          text: '나중에',
          style: 'cancel',
          onPress: () => resolve({ success: true, action: 'skip' }),
        },
        {
          text: '클라우드 우선',
          onPress: () => {
            // Download cloud data (will overwrite local conflicts)
            resolve({
              success: true,
              action: 'download',
              downloadedCount: cloudCount,
            });
          },
        },
        {
          text: '로컬 우선',
          onPress: async () => {
            // Upload local data (will overwrite cloud conflicts)
            const result = await syncProgressToCloud(userId, localProgress);

            if (result.success) {
              resolve({
                success: true,
                action: 'upload',
                uploadedCount: result.uploadedCount,
              });
            } else {
              resolve({
                success: false,
                error: result.error,
              });
            }
          },
        },
      ]
    );
  });
}

/**
 * Perform migration based on user choice
 */
export async function performMigration(
  userId: string,
  localProgress: Record<string, KanjiProgress>,
  action: 'upload' | 'download' | 'skip'
): Promise<MigrationResult> {
  if (action === 'skip') {
    return { success: true, action: 'skip' };
  }

  if (action === 'upload') {
    const result = await syncProgressToCloud(userId, localProgress);

    if (result.success) {
      return {
        success: true,
        action: 'upload',
        uploadedCount: result.uploadedCount,
      };
    } else {
      return {
        success: false,
        error: result.error,
      };
    }
  }

  if (action === 'download') {
    const result = await syncProgressFromCloud(userId);

    if (result.success) {
      return {
        success: true,
        action: 'download',
        downloadedCount: result.downloadedCount,
      };
    } else {
      return {
        success: false,
        error: result.error,
      };
    }
  }

  return { success: false, error: 'Unknown action' };
}

/**
 * Handle first login migration flow
 * Call this after successful login
 */
export async function handleFirstLoginMigration(
  userId: string,
  localProgress: Record<string, KanjiProgress>,
  onMigrationComplete?: (data?: Record<string, KanjiProgress>) => void
): Promise<void> {
  try {
    const result = await showMigrationDialog(userId, localProgress);

    if (!result.success) {
      Alert.alert('마이그레이션 실패', result.error || '알 수 없는 오류가 발생했습니다.');
      return;
    }

    // If download action, fetch and return cloud data
    if (result.action === 'download') {
      const cloudResult = await syncProgressFromCloud(userId);

      if (cloudResult.success && cloudResult.data && onMigrationComplete) {
        onMigrationComplete(cloudResult.data);
      }
    } else if (result.action === 'upload' && onMigrationComplete) {
      // Upload complete, no need to update local data
      onMigrationComplete();
    }
  } catch (error) {
    console.error('Migration error:', error);
    Alert.alert(
      '마이그레이션 오류',
      error instanceof Error ? error.message : '마이그레이션 중 오류가 발생했습니다.'
    );
  }
}
