-- Migration: Remove status column from user_kanji_progress
-- Learning status is now determined by the existence of a progress entry

-- Drop the check constraint first (if exists)
ALTER TABLE user_kanji_progress DROP CONSTRAINT IF EXISTS user_kanji_progress_status_check;

-- Drop the status column
ALTER TABLE user_kanji_progress DROP COLUMN IF EXISTS status;
