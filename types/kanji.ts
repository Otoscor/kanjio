/**
 * Kanji and Radical type definitions
 * Based on PRD Section 6 - Data Model
 */

export type RadicalPosition = 'left' | 'right' | 'top' | 'bottom' | 'enclosure' | 'other';

export type JLPTLevel = 5 | 4 | 3 | 2 | 1;

export interface Kanji {
  id: string;
  character: string;
  meaning_ko: string;
  korean_reading?: string; // 한국 한자음 (예: '촌', '전', '산')
  onyomi: string[];
  kunyomi: string[];
  jlpt_level: JLPTLevel;
  stroke_count: number;
  radicals: string[];
  grade?: number;
  examples?: ExampleWord[];
}

export interface ExampleWord {
  word: string;
  reading: string;
  meaning: string;
}

export interface Radical {
  id: string;
  character: string;
  meaning_ko: string;
  stroke_count: number;
  reading: string;
  kanji_count?: number;
}

export interface RadicalKanjiEdge {
  radical_id: string;
  kanji_id: string;
  position: RadicalPosition;
}

export interface UserKanjiProgress {
  user_id: string;
  kanji_id: string;
  srs_interval: number;
  srs_ease_factor: number;
  next_review_date: string;
  review_count: number;
  last_reviewed_at: string;
}

// Graph visualization types
export interface GraphNode {
  id: string;
  type: 'kanji' | 'radical';
  data: Kanji | Radical;
  x: number;
  y: number;
  vx?: number;
  vy?: number;
}

export interface GraphEdge {
  source: string;
  target: string;
  position?: RadicalPosition;
}
