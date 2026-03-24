/**
 * Kanjio Data Index
 * Combines all kanji and radical data
 * Data Source: KanjiDic2 (CC BY-SA 4.0) - https://www.edrdg.org/wiki/index.php/KANJIDIC_Project
 */

import { kanjiN5 } from './kanji-n5';
import { kanjiN4 } from './kanji-n4';
import { kanjiN3 } from './kanji-n3';
import { kanjiN2 } from './kanji-n2';
import { radicals, radicalMap, radicalIdMap } from './radicals';
import type { Kanji, Radical, JLPTLevel, RadicalKanjiEdge, RadicalPosition } from '../types/kanji';

// Combine all kanji data
export const allKanji: Kanji[] = [...kanjiN5, ...kanjiN4, ...kanjiN3, ...kanjiN2];

// Create lookup maps
export const kanjiMap = new Map<string, Kanji>(
  allKanji.map((k) => [k.character, k])
);

export const kanjiIdMap = new Map<string, Kanji>(
  allKanji.map((k) => [k.id, k])
);

// Get kanji by JLPT level
export function getKanjiByLevel(level: JLPTLevel): Kanji[] {
  return allKanji.filter((k) => k.jlpt_level === level);
}

// Get kanji by radical
export function getKanjiByRadical(radicalChar: string): Kanji[] {
  return allKanji.filter((k) => k.radicals.includes(radicalChar));
}

// Get radicals for a kanji
export function getRadicalsForKanji(kanjiChar: string): Radical[] {
  const kanji = kanjiMap.get(kanjiChar);
  if (!kanji) return [];

  return kanji.radicals
    .map((r) => radicalMap.get(r))
    .filter((r): r is Radical => r !== undefined);
}

// Build radical-kanji edges for graph
export function buildRadicalKanjiEdges(): RadicalKanjiEdge[] {
  const edges: RadicalKanjiEdge[] = [];

  for (const kanji of allKanji) {
    for (const radicalChar of kanji.radicals) {
      const radical = radicalMap.get(radicalChar);
      if (radical) {
        edges.push({
          radical_id: radical.id,
          kanji_id: kanji.id,
          position: 'other' as RadicalPosition,
        });
      }
    }
  }

  return edges;
}

// Search kanji by meaning, character, or reading
export function searchKanji(query: string): Kanji[] {
  const lowerQuery = query.toLowerCase();

  return allKanji.filter((k) => {
    // Match character
    if (k.character === query) return true;

    // Match meaning
    if (k.meaning_ko.toLowerCase().includes(lowerQuery)) return true;

    // Match onyomi
    if (k.onyomi.some((o) => o.includes(query))) return true;

    // Match kunyomi
    if (k.kunyomi.some((ku) => ku.includes(query))) return true;

    return false;
  });
}

// Search radicals
export function searchRadicals(query: string): Radical[] {
  const lowerQuery = query.toLowerCase();

  return radicals.filter((r) => {
    if (r.character === query) return true;
    if (r.meaning_ko.toLowerCase().includes(lowerQuery)) return true;
    if (r.reading.includes(query)) return true;
    return false;
  });
}

// Data statistics
export const dataStats = {
  totalKanji: allKanji.length,
  totalRadicals: radicals.length,
  kanjiByLevel: {
    N5: getKanjiByLevel(5).length,
    N4: getKanjiByLevel(4).length,
    N3: getKanjiByLevel(3).length,
    N2: getKanjiByLevel(2).length,
  },
};

// Re-export everything
export { kanjiN5, kanjiN4, kanjiN3, kanjiN2, radicals, radicalMap, radicalIdMap };
export { radicalCategories } from './radicalStages';
export type { RadicalCategory } from './radicalStages';
export type { Kanji, Radical, JLPTLevel, RadicalKanjiEdge };
