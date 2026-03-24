/**
 * JLPT N4 Kanji Data
 * Source: KanjiDic2 (CC BY-SA 4.0)
 * ~180 kanji for elementary level
 */

import type { Kanji } from '../types/kanji';

export const kanjiN4: Kanji[] = [
  // Verbs
  {
    id: 'k0101', character: '開', meaning_ko: '열', korean_reading: '개',
    onyomi: ['カイ'], kunyomi: ['ひら.く', 'ひら.き', 'ひら.ける', 'あ.く', 'あ.ける'],
    jlpt_level: 4, stroke_count: 12, radicals: ['門', '开'],
    examples: [
      { word: '開く', reading: 'あく', meaning: '열리다' },
      { word: '開ける', reading: 'あける', meaning: '열다' },
    ],
  },
  {
    id: 'k0102', character: '閉', meaning_ko: '닫을', korean_reading: '폐',
    onyomi: ['ヘイ'], kunyomi: ['と.じる', 'と.ざす', 'し.める', 'し.まる', 'た.てる'],
    jlpt_level: 4, stroke_count: 11, radicals: ['門', '才'],
    examples: [
      { word: '閉める', reading: 'しめる', meaning: '닫다' },
    ],
  },
  {
    id: 'k0103', character: '持', meaning_ko: '가질', korean_reading: '지',
    onyomi: ['ジ'], kunyomi: ['も.つ', '-も.ち', 'も.てる'],
    jlpt_level: 4, stroke_count: 9, radicals: ['扌', '寺'],
    examples: [
      { word: '持つ', reading: 'もつ', meaning: '가지다' },
    ],
  },
  {
    id: 'k0104', character: '待', meaning_ko: '기다릴', korean_reading: '대',
    onyomi: ['タイ'], kunyomi: ['ま.つ', '-ま.ち'],
    jlpt_level: 4, stroke_count: 9, radicals: ['彳', '寺'],
    examples: [
      { word: '待つ', reading: 'まつ', meaning: '기다리다' },
    ],
  },
  {
    id: 'k0105', character: '走', meaning_ko: '달릴', korean_reading: '주',
    onyomi: ['ソウ'], kunyomi: ['はし.る'],
    jlpt_level: 4, stroke_count: 7, radicals: ['走'],
    examples: [
      { word: '走る', reading: 'はしる', meaning: '달리다' },
    ],
  },
  {
    id: 'k0106', character: '歩', meaning_ko: '걸을', korean_reading: '보',
    onyomi: ['ホ', 'ブ', 'フ'], kunyomi: ['ある.く', 'あゆ.む'],
    jlpt_level: 4, stroke_count: 8, radicals: ['止', '少'],
    examples: [
      { word: '歩く', reading: 'あるく', meaning: '걷다' },
    ],
  },
  {
    id: 'k0107', character: '止', meaning_ko: '그칠', korean_reading: '지',
    onyomi: ['シ'], kunyomi: ['と.まる', '-ど.まり', 'と.める', '-と.める', '-ど.め', 'とど.める', 'とど.まる', 'や.める', 'や.む', '-や.む', 'よ.す', '-さ.す', '-さ.し'],
    jlpt_level: 4, stroke_count: 4, radicals: ['止'],
    examples: [
      { word: '止まる', reading: 'とまる', meaning: '멈추다' },
    ],
  },
  {
    id: 'k0108', character: '使', meaning_ko: '부릴', korean_reading: '사',
    onyomi: ['シ'], kunyomi: ['つか.う', 'つか.い', '-つか.い', '-づか.い'],
    jlpt_level: 4, stroke_count: 8, radicals: ['亻', '吏'],
    examples: [
      { word: '使う', reading: 'つかう', meaning: '사용하다' },
    ],
  },
  {
    id: 'k0109', character: '始', meaning_ko: '비로소', korean_reading: '시',
    onyomi: ['シ'], kunyomi: ['はじ.める', '-はじ.める', 'はじ.まる'],
    jlpt_level: 4, stroke_count: 8, radicals: ['女', '台'],
    examples: [
      { word: '始める', reading: 'はじめる', meaning: '시작하다' },
    ],
  },
  {
    id: 'k0110', character: '終', meaning_ko: '마칠', korean_reading: '종',
    onyomi: ['シュウ'], kunyomi: ['お.わる', '-お.わる', 'おわ.る', 'お.える', 'つい', 'つい.に'],
    jlpt_level: 4, stroke_count: 11, radicals: ['糸', '冬'],
    examples: [
      { word: '終わる', reading: 'おわる', meaning: '끝나다' },
    ],
  },
  {
    id: 'k0111', character: '送', meaning_ko: '보낼', korean_reading: '송',
    onyomi: ['ソウ'], kunyomi: ['おく.る'],
    jlpt_level: 4, stroke_count: 9, radicals: ['辵', '关'],
    examples: [
      { word: '送る', reading: 'おくる', meaning: '보내다' },
    ],
  },
  {
    id: 'k0112', character: '届', meaning_ko: '届', korean_reading: '届',
    onyomi: ['カイ'], kunyomi: ['とど.く', 'とど.ける'],
    jlpt_level: 4, stroke_count: 8, radicals: ['尸', '由'],
    examples: [
      { word: '届く', reading: 'とどく', meaning: '닿다' },
    ],
  },
  {
    id: 'k0114', character: '習', meaning_ko: '익힐', korean_reading: '습',
    onyomi: ['シュウ'], kunyomi: ['なら.う', 'なら.い'],
    jlpt_level: 4, stroke_count: 11, radicals: ['羽', '白'],
    examples: [
      { word: '習う', reading: 'ならう', meaning: '배우다' },
    ],
  },
  {
    id: 'k0115', character: '教', meaning_ko: '가르칠', korean_reading: '교',
    onyomi: ['キョウ'], kunyomi: ['おし.える', 'おそ.わる'],
    jlpt_level: 4, stroke_count: 11, radicals: ['孝', '攵'],
    examples: [
      { word: '教える', reading: 'おしえる', meaning: '가르치다' },
      { word: '教室', reading: 'きょうしつ', meaning: '교실' },
    ],
  },
  {
    id: 'k0116', character: '働', meaning_ko: '일할', korean_reading: '동',
    onyomi: ['ドウ'], kunyomi: ['はたら.く'],
    jlpt_level: 4, stroke_count: 13, radicals: ['亻', '動'],
    examples: [
      { word: '働く', reading: 'はたらく', meaning: '일하다' },
    ],
  },
  {
    id: 'k0117', character: '住', meaning_ko: '살', korean_reading: '주',
    onyomi: ['ジュウ', 'チュウ'], kunyomi: ['す.む', 'す.まう', '-ず.まい'],
    jlpt_level: 4, stroke_count: 7, radicals: ['亻', '主'],
    examples: [
      { word: '住む', reading: 'すむ', meaning: '살다' },
      { word: '住所', reading: 'じゅうしょ', meaning: '주소' },
    ],
  },
  {
    id: 'k0118', character: '死', meaning_ko: '죽을', korean_reading: '사',
    onyomi: ['シ'], kunyomi: ['し.ぬ', 'し.に-'],
    jlpt_level: 4, stroke_count: 6, radicals: ['歹', '匕'],
    examples: [
      { word: '死ぬ', reading: 'しぬ', meaning: '죽다' },
    ],
  },
  {
    id: 'k0119', character: '知', meaning_ko: '알', korean_reading: '지',
    onyomi: ['チ'], kunyomi: ['し.る', 'し.らせる'],
    jlpt_level: 4, stroke_count: 8, radicals: ['矢', '口'],
    examples: [
      { word: '知る', reading: 'しる', meaning: '알다' },
    ],
  },
  {
    id: 'k0120', character: '思', meaning_ko: '생각', korean_reading: '사',
    onyomi: ['シ'], kunyomi: ['おも.う', 'おもえら.く', 'おぼ.す'],
    jlpt_level: 4, stroke_count: 9, radicals: ['田', '心'],
    examples: [
      { word: '思う', reading: 'おもう', meaning: '생각하다' },
    ],
  },
  {
    id: 'k0121', character: '考', meaning_ko: '생각할', korean_reading: '고',
    onyomi: ['コウ'], kunyomi: ['かんが.える', 'かんが.え'],
    jlpt_level: 4, stroke_count: 6, radicals: ['老', '丂'],
    examples: [
      { word: '考える', reading: 'かんがえる', meaning: '생각하다' },
    ],
  },
  {
    id: 'k0122', character: '切', meaning_ko: '끊을', korean_reading: '절',
    onyomi: ['セツ', 'サイ'], kunyomi: ['き.る', '-き.る', 'き.り', '-き.り', '-ぎ.り', 'き.れる', '-き.れる', 'き.れ', '-き.れ', '-ぎ.れ'],
    jlpt_level: 4, stroke_count: 4, radicals: ['刀', '七'],
    examples: [
      { word: '切る', reading: 'きる', meaning: '자르다' },
      { word: '大切', reading: 'たいせつ', meaning: '소중한' },
    ],
  },
  {
    id: 'k0123', character: '売', meaning_ko: '팔', korean_reading: '매',
    onyomi: ['バイ'], kunyomi: ['う.る', 'う.れる'],
    jlpt_level: 4, stroke_count: 7, radicals: ['士', '冖', '儿'],
    examples: [
      { word: '売る', reading: 'うる', meaning: '팔다' },
    ],
  },
  {
    id: 'k0124', character: '貸', meaning_ko: '빌릴', korean_reading: '대',
    onyomi: ['タイ'], kunyomi: ['か.す', 'か.し-', 'かし-'],
    jlpt_level: 4, stroke_count: 12, radicals: ['貝', '代'],
    examples: [
      { word: '貸す', reading: 'かす', meaning: '빌려주다' },
    ],
  },
  {
    id: 'k0125', character: '借', meaning_ko: '빌릴', korean_reading: '차',
    onyomi: ['シャク'], kunyomi: ['か.りる'],
    jlpt_level: 4, stroke_count: 10, radicals: ['亻', '昔'],
    examples: [
      { word: '借りる', reading: 'かりる', meaning: '빌리다' },
    ],
  },

  // Adjectives
  {
    id: 'k0126', character: '多', meaning_ko: '많을', korean_reading: '다',
    onyomi: ['タ'], kunyomi: ['おお.い', 'まさ.に', 'まさ.る'],
    jlpt_level: 4, stroke_count: 6, radicals: ['夕'],
    examples: [
      { word: '多い', reading: 'おおい', meaning: '많다' },
    ],
  },
  {
    id: 'k0127', character: '少', meaning_ko: '적을', korean_reading: '소',
    onyomi: ['ショウ'], kunyomi: ['すく.ない', 'すこ.し'],
    jlpt_level: 4, stroke_count: 4, radicals: ['小'],
    examples: [
      { word: '少ない', reading: 'すくない', meaning: '적다' },
      { word: '少し', reading: 'すこし', meaning: '조금' },
    ],
  },
  {
    id: 'k0128', character: '広', meaning_ko: '넓을', korean_reading: '광',
    onyomi: ['コウ'], kunyomi: ['ひろ.い', 'ひろ.まる', 'ひろ.める', 'ひろ.がる', 'ひろ.げる'],
    jlpt_level: 4, stroke_count: 5, radicals: ['广', '厶'],
    examples: [
      { word: '広い', reading: 'ひろい', meaning: '넓다' },
    ],
  },
  {
    id: 'k0129', character: '狭', meaning_ko: '좁을', korean_reading: '협',
    onyomi: ['キョウ', 'コウ'], kunyomi: ['せま.い', 'せば.める', 'せば.まる', 'さ'],
    jlpt_level: 4, stroke_count: 9, radicals: ['犭', '夹'],
    examples: [
      { word: '狭い', reading: 'せまい', meaning: '좁다' },
    ],
  },
  {
    id: 'k0130', character: '重', meaning_ko: '무거울', korean_reading: '중',
    onyomi: ['ジュウ', 'チョウ'], kunyomi: ['え', 'おも.い', 'おも.り', 'おも.なう', 'かさ.ねる', 'かさ.なる', 'おも'],
    jlpt_level: 4, stroke_count: 9, radicals: ['里'],
    examples: [
      { word: '重い', reading: 'おもい', meaning: '무겁다' },
    ],
  },
  {
    id: 'k0131', character: '軽', meaning_ko: '가벼울', korean_reading: '경',
    onyomi: ['ケイ'], kunyomi: ['かる.い', 'かろ.やか', 'かろ.んじる'],
    jlpt_level: 4, stroke_count: 12, radicals: ['車', '圣'],
    examples: [
      { word: '軽い', reading: 'かるい', meaning: '가볍다' },
    ],
  },
  {
    id: 'k0132', character: '強', meaning_ko: '강할', korean_reading: '강',
    onyomi: ['キョウ', 'ゴウ'], kunyomi: ['つよ.い', 'つよ.まる', 'つよ.める', 'し.いる', 'こわ.い'],
    jlpt_level: 4, stroke_count: 11, radicals: ['弓', '虫'],
    examples: [
      { word: '強い', reading: 'つよい', meaning: '강하다' },
    ],
  },
  {
    id: 'k0133', character: '弱', meaning_ko: '약할', korean_reading: '약',
    onyomi: ['ジャク'], kunyomi: ['よわ.い', 'よわ.る', 'よわ.まる', 'よわ.める'],
    jlpt_level: 4, stroke_count: 10, radicals: ['弓'],
    examples: [
      { word: '弱い', reading: 'よわい', meaning: '약하다' },
    ],
  },
  {
    id: 'k0134', character: '太', meaning_ko: '클', korean_reading: '태',
    onyomi: ['タイ', 'タ'], kunyomi: ['ふと.い', 'ふと.る'],
    jlpt_level: 4, stroke_count: 4, radicals: ['大'],
    examples: [
      { word: '太い', reading: 'ふとい', meaning: '굵다' },
    ],
  },
  {
    id: 'k0135', character: '細', meaning_ko: '가늘', korean_reading: '세',
    onyomi: ['サイ'], kunyomi: ['ほそ.い', 'ほそ.る', 'こま.か', 'こま.かい'],
    jlpt_level: 4, stroke_count: 11, radicals: ['糸', '田'],
    examples: [
      { word: '細い', reading: 'ほそい', meaning: '가늘다' },
    ],
  },
  {
    id: 'k0136', character: '明', meaning_ko: '밝을', korean_reading: '명',
    onyomi: ['メイ', 'ミョウ', 'ミン'], kunyomi: ['あ.かり', 'あか.るい', 'あか.るむ', 'あか.らむ', 'あき.らか', 'あ.ける', '-あ.け', 'あ.く', 'あ.くる', 'あ.かす'],
    jlpt_level: 4, stroke_count: 8, radicals: ['日', '月'],
    examples: [
      { word: '明るい', reading: 'あかるい', meaning: '밝다' },
      { word: '明日', reading: 'あした', meaning: '내일' },
    ],
  },
  {
    id: 'k0137', character: '暗', meaning_ko: '어두울', korean_reading: '암',
    onyomi: ['アン'], kunyomi: ['くら.い', 'くら.む', 'くれ.る'],
    jlpt_level: 4, stroke_count: 13, radicals: ['日', '音'],
    examples: [
      { word: '暗い', reading: 'くらい', meaning: '어둡다' },
    ],
  },
  {
    id: 'k0138', character: '暑', meaning_ko: '더울', korean_reading: '서',
    onyomi: ['ショ'], kunyomi: ['あつ.い'],
    jlpt_level: 4, stroke_count: 12, radicals: ['日', '者'],
    examples: [
      { word: '暑い', reading: 'あつい', meaning: '덥다' },
    ],
  },
  {
    id: 'k0139', character: '寒', meaning_ko: '찰', korean_reading: '한',
    onyomi: ['カン'], kunyomi: ['さむ.い'],
    jlpt_level: 4, stroke_count: 12, radicals: ['宀', '寒'],
    examples: [
      { word: '寒い', reading: 'さむい', meaning: '춥다' },
    ],
  },
  {
    id: 'k0140', character: '暖', meaning_ko: '따뜻할', korean_reading: '난',
    onyomi: ['ダン', 'ノン'], kunyomi: ['あたた.か', 'あたた.かい', 'あたた.まる', 'あたた.める'],
    jlpt_level: 4, stroke_count: 13, radicals: ['日', '爰'],
    examples: [
      { word: '暖かい', reading: 'あたたかい', meaning: '따뜻하다' },
    ],
  },
  {
    id: 'k0141', character: '涼', meaning_ko: '서늘할', korean_reading: '량',
    onyomi: ['リョウ'], kunyomi: ['すず.しい', 'すず.む', 'すず.やか', 'うす.い', 'ひや.す', 'まことに'],
    jlpt_level: 4, stroke_count: 11, radicals: ['氵', '京'],
    examples: [
      { word: '涼しい', reading: 'すずしい', meaning: '시원하다' },
    ],
  },
  {
    id: 'k0142', character: '早', meaning_ko: '이를', korean_reading: '조',
    onyomi: ['ソウ', 'サッ'], kunyomi: ['はや.い', 'はや', 'はや-', 'はや.まる', 'はや.める', 'さ-'],
    jlpt_level: 4, stroke_count: 6, radicals: ['日', '十'],
    examples: [
      { word: '早い', reading: 'はやい', meaning: '이르다, 빠르다' },
    ],
  },
  {
    id: 'k0143', character: '遅', meaning_ko: '늦을', korean_reading: '지',
    onyomi: ['チ'], kunyomi: ['おく.れる', 'おく.らす', 'おそ.い'],
    jlpt_level: 4, stroke_count: 12, radicals: ['辵', '羊'],
    examples: [
      { word: '遅い', reading: 'おそい', meaning: '늦다' },
    ],
  },
  {
    id: 'k0144', character: '速', meaning_ko: '빠를', korean_reading: '속',
    onyomi: ['ソク'], kunyomi: ['はや.い', 'はや-', 'はや.める', 'すみ.やか'],
    jlpt_level: 4, stroke_count: 10, radicals: ['辵', '束'],
    examples: [
      { word: '速い', reading: 'はやい', meaning: '빠르다' },
    ],
  },
  {
    id: 'k0145', character: '遠', meaning_ko: '멀', korean_reading: '원',
    onyomi: ['エン', 'オン'], kunyomi: ['とお.い'],
    jlpt_level: 4, stroke_count: 13, radicals: ['辵', '袁'],
    examples: [
      { word: '遠い', reading: 'とおい', meaning: '멀다' },
    ],
  },
  {
    id: 'k0146', character: '近', meaning_ko: '가까울', korean_reading: '근',
    onyomi: ['キン', 'コン'], kunyomi: ['ちか.い'],
    jlpt_level: 4, stroke_count: 7, radicals: ['辵', '斤'],
    examples: [
      { word: '近い', reading: 'ちかい', meaning: '가깝다' },
    ],
  },
  {
    id: 'k0147', character: '悪', meaning_ko: '나쁠', korean_reading: '악',
    onyomi: ['アク', 'オ'], kunyomi: ['わる.い', 'わる-', 'あ.し', 'にく.い', '-にく.い', 'ああ', 'いずくに', 'いずくんぞ', 'にく.む'],
    jlpt_level: 4, stroke_count: 11, radicals: ['心', '亜'],
    examples: [
      { word: '悪い', reading: 'わるい', meaning: '나쁘다' },
    ],
  },
  {
    id: 'k0148', character: '正', meaning_ko: '바를', korean_reading: '정',
    onyomi: ['セイ', 'ショウ'], kunyomi: ['ただ.しい', 'ただ.す', 'まさ', 'まさ.に'],
    jlpt_level: 4, stroke_count: 5, radicals: ['止'],
    examples: [
      { word: '正しい', reading: 'ただしい', meaning: '올바르다' },
    ],
  },
  {
    id: 'k0149', character: '同', meaning_ko: '같을', korean_reading: '동',
    onyomi: ['ドウ'], kunyomi: ['おな.じ'],
    jlpt_level: 4, stroke_count: 6, radicals: ['冂', '口'],
    examples: [
      { word: '同じ', reading: 'おなじ', meaning: '같은' },
    ],
  },
  {
    id: 'k0150', character: '特', meaning_ko: '특별할', korean_reading: '특',
    onyomi: ['トク'], kunyomi: [],
    jlpt_level: 4, stroke_count: 10, radicals: ['牛', '寺'],
    examples: [
      { word: '特に', reading: 'とくに', meaning: '특히' },
      { word: '特別', reading: 'とくべつ', meaning: '특별' },
    ],
  },

  // Places & Buildings
  {
    id: 'k0151', character: '場', meaning_ko: '마당', korean_reading: '장',
    onyomi: ['ジョウ'], kunyomi: ['ば'],
    jlpt_level: 4, stroke_count: 12, radicals: ['土', '昜'],
    examples: [
      { word: '場所', reading: 'ばしょ', meaning: '장소' },
      { word: '工場', reading: 'こうじょう', meaning: '공장' },
    ],
  },
  {
    id: 'k0152', character: '所', meaning_ko: '바', korean_reading: '소',
    onyomi: ['ショ'], kunyomi: ['ところ', '-ところ', 'どころ', 'とこ'],
    jlpt_level: 4, stroke_count: 8, radicals: ['戸', '斤'],
    examples: [
      { word: '場所', reading: 'ばしょ', meaning: '장소' },
      { word: '住所', reading: 'じゅうしょ', meaning: '주소' },
    ],
  },
  {
    id: 'k0153', character: '室', meaning_ko: '방', korean_reading: '실',
    onyomi: ['シツ'], kunyomi: ['むろ'],
    jlpt_level: 4, stroke_count: 9, radicals: ['宀', '至'],
    examples: [
      { word: '教室', reading: 'きょうしつ', meaning: '교실' },
    ],
  },
  {
    id: 'k0154', character: '屋', meaning_ko: '집', korean_reading: '옥',
    onyomi: ['オク'], kunyomi: ['や'],
    jlpt_level: 4, stroke_count: 9, radicals: ['尸', '至'],
    examples: [
      { word: '部屋', reading: 'へや', meaning: '방' },
      { word: '本屋', reading: 'ほんや', meaning: '서점' },
    ],
  },
  {
    id: 'k0155', character: '部', meaning_ko: '떼', korean_reading: '부',
    onyomi: ['ブ'], kunyomi: ['-べ'],
    jlpt_level: 4, stroke_count: 11, radicals: ['阝', '立', '口'],
    examples: [
      { word: '部屋', reading: 'へや', meaning: '방' },
      { word: '全部', reading: 'ぜんぶ', meaning: '전부' },
    ],
  },
  {
    id: 'k0156', character: '堂', meaning_ko: '집', korean_reading: '당',
    onyomi: ['ドウ'], kunyomi: [],
    jlpt_level: 4, stroke_count: 11, radicals: ['土', '尚'],
    examples: [
      { word: '食堂', reading: 'しょくどう', meaning: '식당' },
    ],
  },
  {
    id: 'k0157', character: '館', meaning_ko: '집', korean_reading: '관',
    onyomi: ['カン'], kunyomi: ['やかた', 'たて'],
    jlpt_level: 4, stroke_count: 16, radicals: ['食', '官'],
    examples: [
      { word: '図書館', reading: 'としょかん', meaning: '도서관' },
      { word: '映画館', reading: 'えいがかん', meaning: '영화관' },
    ],
  },
  {
    id: 'k0158', character: '院', meaning_ko: '집', korean_reading: '원',
    onyomi: ['イン'], kunyomi: [],
    jlpt_level: 4, stroke_count: 10, radicals: ['阝', '完'],
    examples: [
      { word: '病院', reading: 'びょういん', meaning: '병원' },
    ],
  },
  {
    id: 'k0159', character: '病', meaning_ko: '병들', korean_reading: '병',
    onyomi: ['ビョウ', 'ヘイ'], kunyomi: ['や.む', '-や.み', 'やまい'],
    jlpt_level: 4, stroke_count: 10, radicals: ['疒', '丙'],
    examples: [
      { word: '病院', reading: 'びょういん', meaning: '병원' },
      { word: '病気', reading: 'びょうき', meaning: '병' },
    ],
  },
  {
    id: 'k0160', character: '世', meaning_ko: '인간', korean_reading: '세',
    onyomi: ['セイ', 'セ', 'ソウ'], kunyomi: ['よ'],
    jlpt_level: 4, stroke_count: 5, radicals: ['一'],
    examples: [
      { word: '世界', reading: 'せかい', meaning: '세계' },
    ],
  },
  {
    id: 'k0161', character: '界', meaning_ko: '지경', korean_reading: '계',
    onyomi: ['カイ'], kunyomi: [],
    jlpt_level: 4, stroke_count: 9, radicals: ['田', '介'],
    examples: [
      { word: '世界', reading: 'せかい', meaning: '세계' },
    ],
  },
  {
    id: 'k0162', character: '地', meaning_ko: '땅', korean_reading: '지',
    onyomi: ['チ', 'ジ'], kunyomi: [],
    jlpt_level: 4, stroke_count: 6, radicals: ['土', '也'],
    examples: [
      { word: '地下鉄', reading: 'ちかてつ', meaning: '지하철' },
      { word: '地図', reading: 'ちず', meaning: '지도' },
    ],
  },
  {
    id: 'k0163', character: '図', meaning_ko: '그림', korean_reading: '도',
    onyomi: ['ズ', 'ト'], kunyomi: ['はか.る'],
    jlpt_level: 4, stroke_count: 7, radicals: ['囗'],
    examples: [
      { word: '地図', reading: 'ちず', meaning: '지도' },
      { word: '図書館', reading: 'としょかん', meaning: '도서관' },
    ],
  },
  {
    id: 'k0164', character: '町', meaning_ko: '마을', korean_reading: '정',
    onyomi: ['チョウ'], kunyomi: ['まち'],
    jlpt_level: 4, stroke_count: 7, radicals: ['田', '丁'],
    examples: [
      { word: '町', reading: 'まち', meaning: '마을' },
    ],
  },
  {
    id: 'k0165', character: '村', meaning_ko: '마을', korean_reading: '촌',
    onyomi: ['ソン'], kunyomi: ['むら'],
    jlpt_level: 4, stroke_count: 7, radicals: ['木', '寸'],
    examples: [
      { word: '村', reading: 'むら', meaning: '마을' },
    ],
  },
  {
    id: 'k0166', character: '都', meaning_ko: '도읍', korean_reading: '도',
    onyomi: ['ト', 'ツ'], kunyomi: ['みやこ'],
    jlpt_level: 4, stroke_count: 11, radicals: ['者', '阝'],
    examples: [
      { word: '都市', reading: 'とし', meaning: '도시' },
      { word: '京都', reading: 'きょうと', meaning: '교토' },
    ],
  },
  {
    id: 'k0167', character: '市', meaning_ko: '저자', korean_reading: '시',
    onyomi: ['シ'], kunyomi: ['いち'],
    jlpt_level: 4, stroke_count: 5, radicals: ['巾'],
    examples: [
      { word: '市', reading: 'し', meaning: '시' },
      { word: '都市', reading: 'とし', meaning: '도시' },
    ],
  },
  {
    id: 'k0168', character: '区', meaning_ko: '구역', korean_reading: '구',
    onyomi: ['ク'], kunyomi: [],
    jlpt_level: 4, stroke_count: 4, radicals: ['匚'],
    examples: [
      { word: '区', reading: 'く', meaning: '구' },
    ],
  },

  // Time & Period
  {
    id: 'k0169', character: '朝', meaning_ko: '아침', korean_reading: '조',
    onyomi: ['チョウ'], kunyomi: ['あさ'],
    jlpt_level: 4, stroke_count: 12, radicals: ['月', '十', '早'],
    examples: [
      { word: '朝', reading: 'あさ', meaning: '아침' },
      { word: '毎朝', reading: 'まいあさ', meaning: '매일 아침' },
    ],
  },
  {
    id: 'k0170', character: '昼', meaning_ko: '낮', korean_reading: '주',
    onyomi: ['チュウ'], kunyomi: ['ひる'],
    jlpt_level: 4, stroke_count: 9, radicals: ['尺', '旦'],
    examples: [
      { word: '昼', reading: 'ひる', meaning: '낮' },
      { word: '昼ご飯', reading: 'ひるごはん', meaning: '점심' },
    ],
  },
  {
    id: 'k0171', character: '夜', meaning_ko: '밤', korean_reading: '야',
    onyomi: ['ヤ'], kunyomi: ['よ', 'よる'],
    jlpt_level: 4, stroke_count: 8, radicals: ['亠', '亻', '夕'],
    examples: [
      { word: '夜', reading: 'よる', meaning: '밤' },
      { word: '今夜', reading: 'こんや', meaning: '오늘 밤' },
    ],
  },
  {
    id: 'k0172', character: '午', meaning_ko: '낮', korean_reading: '오',
    onyomi: ['ゴ'], kunyomi: [],
    jlpt_level: 4, stroke_count: 4, radicals: ['十', '干'],
    examples: [
      { word: '午前', reading: 'ごぜん', meaning: '오전' },
      { word: '午後', reading: 'ごご', meaning: '오후' },
    ],
  },
  {
    id: 'k0173', character: '春', meaning_ko: '봄', korean_reading: '춘',
    onyomi: ['シュン'], kunyomi: ['はる'],
    jlpt_level: 4, stroke_count: 9, radicals: ['日', '大'],
    examples: [
      { word: '春', reading: 'はる', meaning: '봄' },
    ],
  },
  {
    id: 'k0174', character: '夏', meaning_ko: '여름', korean_reading: '하',
    onyomi: ['カ', 'ゲ'], kunyomi: ['なつ'],
    jlpt_level: 4, stroke_count: 10, radicals: ['一', '自', '夂'],
    examples: [
      { word: '夏', reading: 'なつ', meaning: '여름' },
      { word: '夏休み', reading: 'なつやすみ', meaning: '여름 휴가' },
    ],
  },
  {
    id: 'k0175', character: '秋', meaning_ko: '가을', korean_reading: '추',
    onyomi: ['シュウ'], kunyomi: ['あき'],
    jlpt_level: 4, stroke_count: 9, radicals: ['禾', '火'],
    examples: [
      { word: '秋', reading: 'あき', meaning: '가을' },
    ],
  },
  {
    id: 'k0176', character: '冬', meaning_ko: '겨울', korean_reading: '동',
    onyomi: ['トウ'], kunyomi: ['ふゆ'],
    jlpt_level: 4, stroke_count: 5, radicals: ['夂'],
    examples: [
      { word: '冬', reading: 'ふゆ', meaning: '겨울' },
      { word: '冬休み', reading: 'ふゆやすみ', meaning: '겨울 휴가' },
    ],
  },

  // People & Relationships
  {
    id: 'k0177', character: '親', meaning_ko: '어버이', korean_reading: '친',
    onyomi: ['シン'], kunyomi: ['おや', 'おや-', 'した.しい', 'した.しむ'],
    jlpt_level: 4, stroke_count: 16, radicals: ['立', '木', '見'],
    examples: [
      { word: '親', reading: 'おや', meaning: '부모' },
      { word: '両親', reading: 'りょうしん', meaning: '양친' },
    ],
  },
  {
    id: 'k0178', character: '兄', meaning_ko: '맏', korean_reading: '형',
    onyomi: ['ケイ', 'キョウ'], kunyomi: ['あに'],
    jlpt_level: 4, stroke_count: 5, radicals: ['口', '儿'],
    examples: [
      { word: 'お兄さん', reading: 'おにいさん', meaning: '형(오빠)' },
    ],
  },
  {
    id: 'k0179', character: '弟', meaning_ko: '아우', korean_reading: '제',
    onyomi: ['テイ', 'ダイ', 'デ'], kunyomi: ['おとうと'],
    jlpt_level: 4, stroke_count: 7, radicals: ['弓', '丷', '丿'],
    examples: [
      { word: '弟', reading: 'おとうと', meaning: '남동생' },
    ],
  },
  {
    id: 'k0180', character: '姉', meaning_ko: '손윗누이', korean_reading: '자',
    onyomi: ['シ'], kunyomi: ['あね'],
    jlpt_level: 4, stroke_count: 8, radicals: ['女', '市'],
    examples: [
      { word: 'お姉さん', reading: 'おねえさん', meaning: '언니(누나)' },
    ],
  },
  {
    id: 'k0181', character: '妹', meaning_ko: '손아래누이', korean_reading: '매',
    onyomi: ['マイ'], kunyomi: ['いもうと'],
    jlpt_level: 4, stroke_count: 8, radicals: ['女', '未'],
    examples: [
      { word: '妹', reading: 'いもうと', meaning: '여동생' },
    ],
  },
  {
    id: 'k0182', character: '主', meaning_ko: '주인', korean_reading: '주',
    onyomi: ['シュ', 'ス', 'シュウ'], kunyomi: ['ぬし', 'おも', 'あるじ'],
    jlpt_level: 4, stroke_count: 5, radicals: ['丶', '王'],
    examples: [
      { word: '主人', reading: 'しゅじん', meaning: '주인, 남편' },
    ],
  },
  {
    id: 'k0183', character: '夫', meaning_ko: '지아비', korean_reading: '부',
    onyomi: ['フ', 'フウ'], kunyomi: ['おっと', 'それ'],
    jlpt_level: 4, stroke_count: 4, radicals: ['大'],
    examples: [
      { word: '夫', reading: 'おっと', meaning: '남편' },
    ],
  },
  {
    id: 'k0184', character: '妻', meaning_ko: '아내', korean_reading: '처',
    onyomi: ['サイ'], kunyomi: ['つま'],
    jlpt_level: 4, stroke_count: 8, radicals: ['女', '十', '彐'],
    examples: [
      { word: '妻', reading: 'つま', meaning: '아내' },
    ],
  },
  {
    id: 'k0185', character: '彼', meaning_ko: '저', korean_reading: '피',
    onyomi: ['ヒ'], kunyomi: ['かれ', 'かの'],
    jlpt_level: 4, stroke_count: 8, radicals: ['彳', '皮'],
    examples: [
      { word: '彼', reading: 'かれ', meaning: '그(남자)' },
      { word: '彼女', reading: 'かのじょ', meaning: '그녀' },
    ],
  },

  // Objects & Things
  {
    id: 'k0186', character: '物', meaning_ko: '만물', korean_reading: '물',
    onyomi: ['ブツ', 'モツ'], kunyomi: ['もの', 'もの-'],
    jlpt_level: 4, stroke_count: 8, radicals: ['牛', '勿'],
    examples: [
      { word: '物', reading: 'もの', meaning: '물건' },
      { word: '買い物', reading: 'かいもの', meaning: '쇼핑' },
    ],
  },
  {
    id: 'k0187', character: '品', meaning_ko: '물건', korean_reading: '품',
    onyomi: ['ヒン', 'ホン'], kunyomi: ['しな'],
    jlpt_level: 4, stroke_count: 9, radicals: ['口'],
    examples: [
      { word: '品物', reading: 'しなもの', meaning: '물품' },
      { word: '作品', reading: 'さくひん', meaning: '작품' },
    ],
  },
  {
    id: 'k0188', character: '紙', meaning_ko: '종이', korean_reading: '지',
    onyomi: ['シ'], kunyomi: ['かみ'],
    jlpt_level: 4, stroke_count: 10, radicals: ['糸', '氏'],
    examples: [
      { word: '紙', reading: 'かみ', meaning: '종이' },
    ],
  },
  {
    id: 'k0189', character: '写', meaning_ko: '베낄', korean_reading: '사',
    onyomi: ['シャ'], kunyomi: ['うつ.す', 'うつ.る', 'うつ-', 'うつ.し'],
    jlpt_level: 4, stroke_count: 5, radicals: ['冖', '与'],
    examples: [
      { word: '写真', reading: 'しゃしん', meaning: '사진' },
    ],
  },
  {
    id: 'k0190', character: '真', meaning_ko: '참', korean_reading: '진',
    onyomi: ['シン'], kunyomi: ['ま', 'ま-', 'まこと'],
    jlpt_level: 4, stroke_count: 10, radicals: ['十', '目', '一', '八'],
    examples: [
      { word: '写真', reading: 'しゃしん', meaning: '사진' },
    ],
  },
  {
    id: 'k0191', character: '映', meaning_ko: '비칠', korean_reading: '영',
    onyomi: ['エイ'], kunyomi: ['うつ.る', 'うつ.す', 'は.える', '-ば.え'],
    jlpt_level: 4, stroke_count: 9, radicals: ['日', '央'],
    examples: [
      { word: '映画', reading: 'えいが', meaning: '영화' },
    ],
  },
  {
    id: 'k0192', character: '画', meaning_ko: '그림', korean_reading: '화',
    onyomi: ['ガ', 'カク', 'エ', 'カイ'], kunyomi: ['えが.く', 'かく.する', 'かぎ.る', 'はかりごと', 'はか.る'],
    jlpt_level: 4, stroke_count: 8, radicals: ['田'],
    examples: [
      { word: '映画', reading: 'えいが', meaning: '영화' },
    ],
  },
  {
    id: 'k0193', character: '音', meaning_ko: '소리', korean_reading: '음',
    onyomi: ['オン', 'イン', '-ノン'], kunyomi: ['おと', 'ね'],
    jlpt_level: 4, stroke_count: 9, radicals: ['音'],
    examples: [
      { word: '音', reading: 'おと', meaning: '소리' },
      { word: '音楽', reading: 'おんがく', meaning: '음악' },
    ],
  },
  {
    id: 'k0194', character: '楽', meaning_ko: '즐길', korean_reading: '락',
    onyomi: ['ガク', 'ラク', 'ゴウ'], kunyomi: ['たの.しい', 'たの.しむ', 'この.む'],
    jlpt_level: 4, stroke_count: 13, radicals: ['白', '木'],
    examples: [
      { word: '音楽', reading: 'おんがく', meaning: '음악' },
      { word: '楽しい', reading: 'たのしい', meaning: '즐겁다' },
    ],
  },
  {
    id: 'k0195', character: '歌', meaning_ko: '노래', korean_reading: '가',
    onyomi: ['カ'], kunyomi: ['うた', 'うた.う'],
    jlpt_level: 4, stroke_count: 14, radicals: ['欠', '哥'],
    examples: [
      { word: '歌', reading: 'うた', meaning: '노래' },
      { word: '歌う', reading: 'うたう', meaning: '노래하다' },
    ],
  },
  {
    id: 'k0196', character: '色', meaning_ko: '빛', korean_reading: '색',
    onyomi: ['ショク', 'シキ'], kunyomi: ['いろ'],
    jlpt_level: 4, stroke_count: 6, radicals: ['色'],
    examples: [
      { word: '色', reading: 'いろ', meaning: '색' },
    ],
  },
  {
    id: 'k0197', character: '黒', meaning_ko: '검을', korean_reading: '흑',
    onyomi: ['コク'], kunyomi: ['くろ', 'くろ.ずむ', 'くろ.い'],
    jlpt_level: 4, stroke_count: 11, radicals: ['黒'],
    examples: [
      { word: '黒い', reading: 'くろい', meaning: '검은' },
    ],
  },
  {
    id: 'k0198', character: '青', meaning_ko: '푸를', korean_reading: '청',
    onyomi: ['セイ', 'ショウ'], kunyomi: ['あお', 'あお-', 'あお.い'],
    jlpt_level: 4, stroke_count: 8, radicals: ['青'],
    examples: [
      { word: '青い', reading: 'あおい', meaning: '푸른' },
    ],
  },
  {
    id: 'k0199', character: '赤', meaning_ko: '붉을', korean_reading: '적',
    onyomi: ['セキ', 'シャク'], kunyomi: ['あか', 'あか-', 'あか.い', 'あか.らむ', 'あか.らめる'],
    jlpt_level: 4, stroke_count: 7, radicals: ['赤'],
    examples: [
      { word: '赤い', reading: 'あかい', meaning: '빨간' },
    ],
  },
  {
    id: 'k0200', character: '茶', meaning_ko: '차', korean_reading: '다',
    onyomi: ['チャ', 'サ'], kunyomi: [],
    jlpt_level: 4, stroke_count: 9, radicals: ['艸', '人', '木'],
    examples: [
      { word: 'お茶', reading: 'おちゃ', meaning: '차' },
    ],
  },
];

export default kanjiN4;
