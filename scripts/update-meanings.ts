/**
 * Script to update meaning_ko to include Korean pronunciation
 * Format: "뜻 한글음" (e.g., "마을 촌")
 */

// Katakana to Hangul conversion map
const katakanaToHangul: Record<string, string> = {
  // あ行
  'ア': '아', 'イ': '이', 'ウ': '우', 'エ': '에', 'オ': '오',
  // か行
  'カ': '카', 'キ': '키', 'ク': '쿠', 'ケ': '케', 'コ': '코',
  'ガ': '가', 'ギ': '기', 'グ': '구', 'ゲ': '게', 'ゴ': '고',
  // さ行
  'サ': '사', 'シ': '시', 'ス': '스', 'セ': '세', 'ソ': '소',
  'ザ': '자', 'ジ': '지', 'ズ': '즈', 'ゼ': '제', 'ゾ': '조',
  // た行
  'タ': '타', 'チ': '치', 'ツ': '츠', 'テ': '테', 'ト': '토',
  'ダ': '다', 'ヂ': '지', 'ヅ': '즈', 'デ': '데', 'ド': '도',
  // な行
  'ナ': '나', 'ニ': '니', 'ヌ': '누', 'ネ': '네', 'ノ': '노',
  // は行
  'ハ': '하', 'ヒ': '히', 'フ': '후', 'ヘ': '헤', 'ホ': '호',
  'バ': '바', 'ビ': '비', 'ブ': '부', 'ベ': '베', 'ボ': '보',
  'パ': '파', 'ピ': '피', 'プ': '푸', 'ペ': '페', 'ポ': '포',
  // ま行
  'マ': '마', 'ミ': '미', 'ム': '무', 'メ': '메', 'モ': '모',
  // や行
  'ヤ': '야', 'ユ': '유', 'ヨ': '요',
  // ら行
  'ラ': '라', 'リ': '리', 'ル': '루', 'レ': '레', 'ロ': '로',
  // わ行
  'ワ': '와', 'ヲ': '오', 'ン': '은',
  // 拗音 (combination sounds)
  'キャ': '캬', 'キュ': '큐', 'キョ': '쿄',
  'ギャ': '갸', 'ギュ': '규', 'ギョ': '교',
  'シャ': '샤', 'シュ': '슈', 'シェ': '셰', 'ショ': '쇼',
  'ジャ': '자', 'ジュ': '주', 'ジョ': '조',
  'チャ': '챠', 'チュ': '츄', 'チョ': '쵸',
  'ニャ': '냐', 'ニュ': '뉴', 'ニョ': '뇨',
  'ヒャ': '햐', 'ヒュ': '휴', 'ヒョ': '효',
  'ビャ': '뱌', 'ビュ': '뷰', 'ビョ': '표',
  'ピャ': '퍄', 'ピュ': '퓨', 'ピョ': '표',
  'ミャ': '먀', 'ミュ': '뮤', 'ミョ': '묘',
  'リャ': '랴', 'リュ': '류', 'リョ': '료',
};

// Special ending conversions (commonly used in Korean Hanja)
const endingConversions: Record<string, string> = {
  'ン': 'n',
  'ウ': 'u',
  'イ': 'i',
  'ク': 'k',
  'ツ': 'tsu',
  'チ': 'chi',
};

// Manual corrections for common patterns (Korean Hanja pronunciation)
const manualCorrections: Record<string, string> = {
  'ソン': '손',
  'チョウ': '초',
  'デン': '전',
  'セン': '선',
  'コウ': '고',
  'ショウ': '쇼',
  'ジョウ': '조',
  'シン': '신',
  'ジン': '진',
  'セイ': '세',
  'カン': '간',
  'ガン': '간',
  'ケン': '견',
  'ゲン': '겐',
  'サン': '산',
  'ザン': '잔',
  'タン': '단',
  'ダン': '단',
  'ハン': '반',
  'バン': '반',
  'マン': '만',
  'ラン': '란',
  'キン': '긴',
  'ギン': '긴',
  'フン': '분',
  'ブン': '분',
  'モン': '문',
  'ロン': '론',
};

function convertKatakanaToHangul(katakana: string): string {
  // Check manual corrections first
  if (manualCorrections[katakana]) {
    return manualCorrections[katakana];
  }

  let result = '';
  let i = 0;

  while (i < katakana.length) {
    // Try 3-character match first (for combinations like キャ)
    if (i + 2 < katakana.length) {
      const threeChar = katakana.substring(i, i + 3);
      if (katakanaToHangul[threeChar]) {
        result += katakanaToHangul[threeChar];
        i += 3;
        continue;
      }
    }

    // Try 2-character match
    if (i + 1 < katakana.length) {
      const twoChar = katakana.substring(i, i + 2);
      if (katakanaToHangul[twoChar]) {
        result += katakanaToHangul[twoChar];
        i += 2;
        continue;
      }
    }

    // Single character match
    const oneChar = katakana[i];
    if (katakanaToHangul[oneChar]) {
      result += katakanaToHangul[oneChar];
    } else {
      result += oneChar; // Keep as is if not found
    }
    i++;
  }

  return result;
}

// Korean Hanja pronunciation adjustments for final consonants
function adjustKoreanEnding(hangul: string): string {
  // Common Korean Hanja ending adjustments
  if (hangul.endsWith('은')) return hangul.slice(0, -1) + 'ㄴ';
  if (hangul.endsWith('우')) return hangul.slice(0, -1) + 'ㅜ';

  return hangul;
}

export function generateFullMeaning(meaning: string, onyomi: string[]): string {
  if (onyomi.length === 0) {
    return meaning;
  }

  // Use first onyomi as primary pronunciation
  const primaryOnyomi = onyomi[0];
  const hangul = convertKatakanaToHangul(primaryOnyomi);

  // Return format: "뜻 한글음"
  return `${meaning} ${hangul}`;
}

// Example usage:
console.log(generateFullMeaning('마을', ['ソン'])); // "마을 손"
console.log(generateFullMeaning('마을, 거리', ['チョウ'])); // "마을, 거리 초"
console.log(generateFullMeaning('밭', ['デン'])); // "밭 전"

export { convertKatakanaToHangul };
