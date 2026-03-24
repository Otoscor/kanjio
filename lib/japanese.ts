/**
 * Japanese text utilities
 */

/**
 * Convert Katakana to Hiragana
 */
export function katakanaToHiragana(str: string): string {
  return str.replace(/[\u30A1-\u30F6]/g, (match) => {
    const chr = match.charCodeAt(0) - 0x60;
    return String.fromCharCode(chr);
  });
}

/**
 * Convert Hiragana to Katakana
 */
export function hiraganaToKatakana(str: string): string {
  return str.replace(/[\u3041-\u3096]/g, (match) => {
    const chr = match.charCodeAt(0) + 0x60;
    return String.fromCharCode(chr);
  });
}

/**
 * Check if string contains Katakana
 */
export function hasKatakana(str: string): boolean {
  return /[\u30A1-\u30F6]/.test(str);
}

/**
 * Check if string contains Hiragana
 */
export function hasHiragana(str: string): boolean {
  return /[\u3041-\u3096]/.test(str);
}
