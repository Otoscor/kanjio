/**
 * Sync Service
 * Handles bi-directional synchronization between local AsyncStorage and Supabase cloud
 */

import { getSupabase } from '../supabase';
import { isCloudEnabled } from '../config';
import type { KanjiProgress } from '@/stores/progressStore';
import type { Database } from '../supabase';

type UserKanjiProgress = Database['public']['Tables']['user_kanji_progress']['Row'];
type UserKanjiProgressInsert = Database['public']['Tables']['user_kanji_progress']['Insert'];

export interface SyncResult {
  success: boolean;
  uploadedCount?: number;
  downloadedCount?: number;
  error?: string;
}

/**
 * Upload local progress to cloud
 * @param userId - User ID from auth
 * @param localProgress - Progress data from local store
 * @param changedKanjiIds - Optional: only sync specific kanji IDs (for incremental sync)
 */
export async function syncProgressToCloud(
  userId: string,
  localProgress: Record<string, KanjiProgress>,
  changedKanjiIds?: string[]
): Promise<SyncResult> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return { success: false, error: 'Cloud sync not configured' };
  }

  try {
    // Filter to only changed kanji if specified
    const progressToSync = changedKanjiIds
      ? Object.entries(localProgress).filter(([char]) =>
          changedKanjiIds.includes(char)
        )
      : Object.entries(localProgress);

    if (progressToSync.length === 0) {
      return { success: true, uploadedCount: 0 };
    }

    // Transform local progress to database format
    const records: UserKanjiProgressInsert[] = progressToSync.map(
      ([char, progress]) => ({
        user_id: userId,
        kanji_id: progress.kanjiId,
        character: char,
        srs_interval: progress.srs.interval,
        srs_ease_factor: progress.srs.easeFactor,
        srs_repetitions: progress.srs.repetitions,
        next_review_date: progress.srs.nextReviewDate,
        review_count: 0, // We don't track this locally yet
        last_reviewed_at: progress.srs.lastReviewDate,
      })
    );

    // Batch upsert (insert or update on conflict)
    const BATCH_SIZE = 100;
    let uploadedCount = 0;

    for (let i = 0; i < records.length; i += BATCH_SIZE) {
      const batch = records.slice(i, i + BATCH_SIZE);

      const { error } = await supabase
        .from('user_kanji_progress')
        .upsert(batch, {
          onConflict: 'user_id,character',
          ignoreDuplicates: false,
        });

      if (error) {
        console.error('Batch upload error:', error);
        return {
          success: false,
          error: `클라우드 업로드 실패: ${error.message}`,
        };
      }

      uploadedCount += batch.length;
    }

    return { success: true, uploadedCount };
  } catch (error) {
    console.error('Sync to cloud error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '동기화 중 오류가 발생했습니다.',
    };
  }
}

/**
 * Download progress from cloud and merge with local
 * @param userId - User ID from auth
 * @param lastSyncTimestamp - ISO timestamp of last sync (for incremental sync)
 */
export async function syncProgressFromCloud(
  userId: string,
  lastSyncTimestamp?: string
): Promise<SyncResult & { data?: Record<string, KanjiProgress> }> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return { success: false, error: 'Cloud sync not configured' };
  }

  try {
    // Build query
    let query = supabase
      .from('user_kanji_progress')
      .select('*')
      .eq('user_id', userId)
      .is('deleted_at', null); // Exclude soft-deleted records

    // Incremental sync: only fetch records updated since last sync
    if (lastSyncTimestamp) {
      query = query.gt('updated_at', lastSyncTimestamp);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Fetch from cloud error:', error);
      return {
        success: false,
        error: `클라우드 다운로드 실패: ${error.message}`,
      };
    }

    if (!data || data.length === 0) {
      return { success: true, downloadedCount: 0, data: {} };
    }

    // Transform cloud data to local format
    const cloudProgress: Record<string, KanjiProgress> = {};

    data.forEach((record: UserKanjiProgress) => {
      cloudProgress[record.character] = {
        kanjiId: record.kanji_id,
        character: record.character,
        srs: {
          interval: record.srs_interval,
          easeFactor: record.srs_ease_factor,
          repetitions: record.srs_repetitions,
          nextReviewDate: record.next_review_date,
          lastReviewDate: record.last_reviewed_at || new Date().toISOString(),
        },
      };
    });

    return {
      success: true,
      downloadedCount: data.length,
      data: cloudProgress,
    };
  } catch (error) {
    console.error('Sync from cloud error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '동기화 중 오류가 발생했습니다.',
    };
  }
}

/**
 * Perform full bi-directional sync
 * Merges local and cloud data with conflict resolution (last-write-wins)
 */
export async function performFullSync(
  userId: string,
  localProgress: Record<string, KanjiProgress>,
  lastSyncTimestamp?: string
): Promise<
  SyncResult & {
    mergedData?: Record<string, KanjiProgress>;
    newSyncTimestamp?: string;
  }
> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return { success: false, error: 'Cloud sync not configured' };
  }

  try {
    // Step 1: Download cloud changes
    const downloadResult = await syncProgressFromCloud(userId, lastSyncTimestamp);

    if (!downloadResult.success) {
      return downloadResult;
    }

    const cloudProgress = downloadResult.data || {};

    // Step 2: Merge with conflict resolution (last-write-wins by updated_at)
    const mergedData: Record<string, KanjiProgress> = { ...localProgress };

    // For full sync (no lastSyncTimestamp), cloud data takes precedence
    // For incremental sync, we already have only changed records
    Object.entries(cloudProgress).forEach(([char, cloudRecord]) => {
      const localRecord = mergedData[char];

      if (!localRecord) {
        // New record from cloud
        mergedData[char] = cloudRecord;
      } else {
        // Conflict resolution: compare timestamps
        // For simplicity, cloud wins in case of conflict
        // TODO: More sophisticated conflict resolution if needed
        mergedData[char] = cloudRecord;
      }
    });

    // Step 3: Upload local changes to cloud
    // For full sync, upload all local data
    // For incremental sync, only upload changed records
    const uploadResult = await syncProgressToCloud(userId, mergedData);

    if (!uploadResult.success) {
      return uploadResult;
    }

    // Step 4: Record new sync timestamp
    const newSyncTimestamp = new Date().toISOString();

    return {
      success: true,
      uploadedCount: uploadResult.uploadedCount,
      downloadedCount: downloadResult.downloadedCount,
      mergedData,
      newSyncTimestamp,
    };
  } catch (error) {
    console.error('Full sync error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '동기화 중 오류가 발생했습니다.',
    };
  }
}

/**
 * Delete progress from cloud (soft delete)
 */
export async function deleteProgressFromCloud(
  userId: string,
  kanjiCharacters: string[]
): Promise<SyncResult> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return { success: false, error: 'Cloud sync not configured' };
  }

  try {
    const { error } = await supabase
      .from('user_kanji_progress')
      .update({ deleted_at: new Date().toISOString() })
      .eq('user_id', userId)
      .in('character', kanjiCharacters);

    if (error) {
      console.error('Delete from cloud error:', error);
      return {
        success: false,
        error: `클라우드 삭제 실패: ${error.message}`,
      };
    }

    return { success: true };
  } catch (error) {
    console.error('Delete from cloud error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '삭제 중 오류가 발생했습니다.',
    };
  }
}

/**
 * Update user stats (for daily review tracking)
 */
export async function updateUserStats(
  userId: string,
  date: string,
  reviewCount: number,
  correctCount: number
): Promise<SyncResult> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return { success: false, error: 'Cloud sync not configured' };
  }

  try {
    const { error } = await supabase.from('user_stats').upsert(
      {
        user_id: userId,
        date,
        review_count: reviewCount,
        correct_count: correctCount,
      },
      {
        onConflict: 'user_id,date',
        ignoreDuplicates: false,
      }
    );

    if (error) {
      console.error('Update stats error:', error);
      return {
        success: false,
        error: `통계 업데이트 실패: ${error.message}`,
      };
    }

    return { success: true };
  } catch (error) {
    console.error('Update stats error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '통계 업데이트 중 오류가 발생했습니다.',
    };
  }
}

/**
 * Calculate streak from user stats
 */
export async function calculateStreak(userId: string): Promise<number> {
  const supabase = getSupabase();
  if (!isCloudEnabled() || !supabase) {
    return 0;
  }

  try {
    const { data, error } = await supabase
      .from('user_stats')
      .select('date')
      .eq('user_id', userId)
      .order('date', { ascending: false })
      .limit(365); // Check up to 1 year

    if (error || !data) {
      console.error('Calculate streak error:', error);
      return 0;
    }

    // Calculate consecutive days
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (const record of data) {
      const recordDate = new Date(record.date);
      recordDate.setHours(0, 0, 0, 0);

      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - streak);

      if (recordDate.getTime() === expectedDate.getTime()) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  } catch (error) {
    console.error('Calculate streak error:', error);
    return 0;
  }
}
