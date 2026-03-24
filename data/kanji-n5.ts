/**
 * JLPT N5 Kanji Data
 * Source: KanjiDic2 (CC BY-SA 4.0)
 * ~80 kanji for beginners
 */

import type { Kanji } from '../types/kanji';

export const kanjiN5: Kanji[] = [
  // Numbers
  {
    id: 'k0001', character: '一', meaning_ko: '하나, 한', korean_reading: '일',
    onyomi: ['イチ', 'イツ'], kunyomi: ['ひと-', 'ひと.つ'],
    jlpt_level: 5, stroke_count: 1, radicals: ['一'],
    examples: [
      { word: '一人', reading: 'ひとり', meaning: '한 사람' },
      { word: '一つ', reading: 'ひとつ', meaning: '하나' },
    ],
  },
  {
    id: 'k0002', character: '二', meaning_ko: '둘', korean_reading: '이',
    onyomi: ['ニ', 'ジ'], kunyomi: ['ふた', 'ふた.つ'],
    jlpt_level: 5, stroke_count: 2, radicals: ['二'],
    examples: [
      { word: '二人', reading: 'ふたり', meaning: '두 사람' },
      { word: '二つ', reading: 'ふたつ', meaning: '둘' },
    ],
  },
  {
    id: 'k0003', character: '三', meaning_ko: '셋', korean_reading: '삼',
    onyomi: ['サン'], kunyomi: ['み', 'み.つ', 'みっ.つ'],
    jlpt_level: 5, stroke_count: 3, radicals: ['一'],
    examples: [
      { word: '三人', reading: 'さんにん', meaning: '세 사람' },
      { word: '三つ', reading: 'みっつ', meaning: '셋' },
    ],
  },
  {
    id: 'k0004', character: '四', meaning_ko: '넷', korean_reading: '사',
    onyomi: ['シ'], kunyomi: ['よ', 'よ.つ', 'よっ.つ', 'よん'],
    jlpt_level: 5, stroke_count: 5, radicals: ['囗', '八'],
    examples: [
      { word: '四人', reading: 'よにん', meaning: '네 사람' },
      { word: '四つ', reading: 'よっつ', meaning: '넷' },
    ],
  },
  {
    id: 'k0005', character: '五', meaning_ko: '다섯', korean_reading: '오',
    onyomi: ['ゴ'], kunyomi: ['いつ', 'いつ.つ'],
    jlpt_level: 5, stroke_count: 4, radicals: ['二'],
    examples: [
      { word: '五人', reading: 'ごにん', meaning: '다섯 사람' },
      { word: '五つ', reading: 'いつつ', meaning: '다섯' },
    ],
  },
  {
    id: 'k0006', character: '六', meaning_ko: '여섯', korean_reading: '육',
    onyomi: ['ロク'], kunyomi: ['む', 'む.つ', 'むっ.つ', 'むい'],
    jlpt_level: 5, stroke_count: 4, radicals: ['八'],
    examples: [
      { word: '六人', reading: 'ろくにん', meaning: '여섯 사람' },
      { word: '六つ', reading: 'むっつ', meaning: '여섯' },
    ],
  },
  {
    id: 'k0007', character: '七', meaning_ko: '일곱', korean_reading: '칠',
    onyomi: ['シチ'], kunyomi: ['なな', 'なな.つ', 'なの'],
    jlpt_level: 5, stroke_count: 2, radicals: ['一'],
    examples: [
      { word: '七人', reading: 'しちにん', meaning: '일곱 사람' },
      { word: '七つ', reading: 'ななつ', meaning: '일곱' },
    ],
  },
  {
    id: 'k0008', character: '八', meaning_ko: '여덟', korean_reading: '팔',
    onyomi: ['ハチ'], kunyomi: ['や', 'や.つ', 'やっ.つ', 'よう'],
    jlpt_level: 5, stroke_count: 2, radicals: ['八'],
    examples: [
      { word: '八人', reading: 'はちにん', meaning: '여덟 사람' },
      { word: '八つ', reading: 'やっつ', meaning: '여덟' },
    ],
  },
  {
    id: 'k0009', character: '九', meaning_ko: '아홉', korean_reading: '구',
    onyomi: ['キュウ', 'ク'], kunyomi: ['ここの', 'ここの.つ'],
    jlpt_level: 5, stroke_count: 2, radicals: ['乙'],
    examples: [
      { word: '九人', reading: 'きゅうにん', meaning: '아홉 사람' },
      { word: '九つ', reading: 'ここのつ', meaning: '아홉' },
    ],
  },
  {
    id: 'k0010', character: '十', meaning_ko: '열', korean_reading: '십',
    onyomi: ['ジュウ', 'ジッ'], kunyomi: ['とお', 'と'],
    jlpt_level: 5, stroke_count: 2, radicals: ['十'],
    examples: [
      { word: '十人', reading: 'じゅうにん', meaning: '열 사람' },
      { word: '十', reading: 'とお', meaning: '열' },
    ],
  },
  {
    id: 'k0011', character: '百', meaning_ko: '백', korean_reading: '백',
    onyomi: ['ヒャク', 'ビャク'], kunyomi: [],
    jlpt_level: 5, stroke_count: 6, radicals: ['一', '白'],
    examples: [
      { word: '百円', reading: 'ひゃくえん', meaning: '100엔' },
      { word: '三百', reading: 'さんびゃく', meaning: '300' },
    ],
  },
  {
    id: 'k0012', character: '千', meaning_ko: '천', korean_reading: '천',
    onyomi: ['セン'], kunyomi: ['ち'],
    jlpt_level: 5, stroke_count: 3, radicals: ['十'],
    examples: [
      { word: '千円', reading: 'せんえん', meaning: '1000엔' },
      { word: '三千', reading: 'さんぜん', meaning: '3000' },
    ],
  },
  {
    id: 'k0013', character: '万', meaning_ko: '만', korean_reading: '만',
    onyomi: ['マン', 'バン'], kunyomi: ['よろず'],
    jlpt_level: 5, stroke_count: 3, radicals: ['一'],
    examples: [
      { word: '一万', reading: 'いちまん', meaning: '1만' },
      { word: '万円', reading: 'まんえん', meaning: '만 엔' },
    ],
  },
  {
    id: 'k0014', character: '円', meaning_ko: '둥글다', korean_reading: '원',
    onyomi: ['エン'], kunyomi: ['まる.い'],
    jlpt_level: 5, stroke_count: 4, radicals: ['冂'],
    examples: [
      { word: '百円', reading: 'ひゃくえん', meaning: '100엔' },
      { word: '円い', reading: 'まるい', meaning: '둥근' },
    ],
  },

  // Time & Calendar
  {
    id: 'k0015', character: '日', meaning_ko: '날, 해', korean_reading: '일',
    onyomi: ['ニチ', 'ジツ'], kunyomi: ['ひ', '-び', '-か'],
    jlpt_level: 5, stroke_count: 4, radicals: ['日'],
    examples: [
      { word: '日本', reading: 'にほん', meaning: '일본' },
      { word: '今日', reading: 'きょう', meaning: '오늘' },
    ],
  },
  {
    id: 'k0016', character: '月', meaning_ko: '달', korean_reading: '월',
    onyomi: ['ゲツ', 'ガツ'], kunyomi: ['つき'],
    jlpt_level: 5, stroke_count: 4, radicals: ['月'],
    examples: [
      { word: '一月', reading: 'いちがつ', meaning: '1월' },
      { word: '月曜日', reading: 'げつようび', meaning: '월요일' },
    ],
  },
  {
    id: 'k0017', character: '火', meaning_ko: '불', korean_reading: '화',
    onyomi: ['カ'], kunyomi: ['ひ', '-び', 'ほ-'],
    jlpt_level: 5, stroke_count: 4, radicals: ['火'],
    examples: [
      { word: '火曜日', reading: 'かようび', meaning: '화요일' },
      { word: '花火', reading: 'はなび', meaning: '불꽃놀이' },
    ],
  },
  {
    id: 'k0018', character: '水', meaning_ko: '물', korean_reading: '수',
    onyomi: ['スイ'], kunyomi: ['みず'],
    jlpt_level: 5, stroke_count: 4, radicals: ['水'],
    examples: [
      { word: '水曜日', reading: 'すいようび', meaning: '수요일' },
      { word: '水', reading: 'みず', meaning: '물' },
    ],
  },
  {
    id: 'k0019', character: '木', meaning_ko: '나무', korean_reading: '목',
    onyomi: ['モク', 'ボク'], kunyomi: ['き', 'こ-'],
    jlpt_level: 5, stroke_count: 4, radicals: ['木'],
    examples: [
      { word: '木曜日', reading: 'もくようび', meaning: '목요일' },
      { word: '木', reading: 'き', meaning: '나무' },
    ],
  },
  {
    id: 'k0020', character: '金', meaning_ko: '쇠, 돈', korean_reading: '금',
    onyomi: ['キン', 'コン', 'ゴン'], kunyomi: ['かね', 'かな-', '-がね'],
    jlpt_level: 5, stroke_count: 8, radicals: ['金'],
    examples: [
      { word: '金曜日', reading: 'きんようび', meaning: '금요일' },
      { word: 'お金', reading: 'おかね', meaning: '돈' },
    ],
  },
  {
    id: 'k0021', character: '土', meaning_ko: '흙', korean_reading: '토',
    onyomi: ['ド', 'ト'], kunyomi: ['つち'],
    jlpt_level: 5, stroke_count: 3, radicals: ['土'],
    examples: [
      { word: '土曜日', reading: 'どようび', meaning: '토요일' },
      { word: '土', reading: 'つち', meaning: '흙' },
    ],
  },
  {
    id: 'k0022', character: '年', meaning_ko: '해', korean_reading: '년',
    onyomi: ['ネン'], kunyomi: ['とし'],
    jlpt_level: 5, stroke_count: 6, radicals: ['干'],
    examples: [
      { word: '今年', reading: 'ことし', meaning: '올해' },
      { word: '来年', reading: 'らいねん', meaning: '내년' },
    ],
  },
  {
    id: 'k0023', character: '週', meaning_ko: '주', korean_reading: '주',
    onyomi: ['シュウ'], kunyomi: [],
    jlpt_level: 5, stroke_count: 11, radicals: ['辵', '周'],
    examples: [
      { word: '今週', reading: 'こんしゅう', meaning: '이번 주' },
      { word: '来週', reading: 'らいしゅう', meaning: '다음 주' },
    ],
  },
  {
    id: 'k0024', character: '時', meaning_ko: '때', korean_reading: '시',
    onyomi: ['ジ'], kunyomi: ['とき', '-どき'],
    jlpt_level: 5, stroke_count: 10, radicals: ['日', '寸'],
    examples: [
      { word: '時間', reading: 'じかん', meaning: '시간' },
      { word: '何時', reading: 'なんじ', meaning: '몇 시' },
    ],
  },
  {
    id: 'k0025', character: '間', meaning_ko: '사이', korean_reading: '간',
    onyomi: ['カン', 'ケン'], kunyomi: ['あいだ', 'ま'],
    jlpt_level: 5, stroke_count: 12, radicals: ['門', '日'],
    examples: [
      { word: '時間', reading: 'じかん', meaning: '시간' },
      { word: '人間', reading: 'にんげん', meaning: '인간' },
    ],
  },
  {
    id: 'k0026', character: '分', meaning_ko: '나누다', korean_reading: '분',
    onyomi: ['ブン', 'フン', 'ブ'], kunyomi: ['わ.ける', 'わ.かる'],
    jlpt_level: 5, stroke_count: 4, radicals: ['八', '刀'],
    examples: [
      { word: '五分', reading: 'ごふん', meaning: '5분' },
      { word: '自分', reading: 'じぶん', meaning: '자신' },
    ],
  },
  {
    id: 'k0027', character: '半', meaning_ko: '반', korean_reading: '반',
    onyomi: ['ハン'], kunyomi: ['なか.ば'],
    jlpt_level: 5, stroke_count: 5, radicals: ['八', '十'],
    examples: [
      { word: '半分', reading: 'はんぶん', meaning: '절반' },
      { word: '半年', reading: 'はんとし', meaning: '반년' },
    ],
  },
  {
    id: 'k0028', character: '今', meaning_ko: '지금', korean_reading: '금',
    onyomi: ['コン', 'キン'], kunyomi: ['いま'],
    jlpt_level: 5, stroke_count: 4, radicals: ['人', '一'],
    examples: [
      { word: '今日', reading: 'きょう', meaning: '오늘' },
      { word: '今', reading: 'いま', meaning: '지금' },
    ],
  },
  {
    id: 'k0029', character: '何', meaning_ko: '무엇', korean_reading: '하',
    onyomi: ['カ'], kunyomi: ['なに', 'なん'],
    jlpt_level: 5, stroke_count: 7, radicals: ['亻', '可'],
    examples: [
      { word: '何', reading: 'なに', meaning: '무엇' },
      { word: '何人', reading: 'なんにん', meaning: '몇 사람' },
    ],
  },

  // Nature & Position
  {
    id: 'k0030', character: '山', meaning_ko: '뫼', korean_reading: '산',
    onyomi: ['サン', 'セン'], kunyomi: ['やま'],
    jlpt_level: 5, stroke_count: 3, radicals: ['山'],
    examples: [
      { word: '山', reading: 'やま', meaning: '산' },
      { word: '富士山', reading: 'ふじさん', meaning: '후지산' },
    ],
  },
  {
    id: 'k0031', character: '川', meaning_ko: '내', korean_reading: '천',
    onyomi: ['セン'], kunyomi: ['かわ'],
    jlpt_level: 5, stroke_count: 3, radicals: ['川'],
    examples: [
      { word: '川', reading: 'かわ', meaning: '강' },
    ],
  },
  {
    id: 'k0032', character: '田', meaning_ko: '밭', korean_reading: '전',
    onyomi: ['デン'], kunyomi: ['た'],
    jlpt_level: 5, stroke_count: 5, radicals: ['田'],
    examples: [
      { word: '田中', reading: 'たなか', meaning: '다나카(성)' },
    ],
  },
  {
    id: 'k0033', character: '天', meaning_ko: '하늘', korean_reading: '천',
    onyomi: ['テン'], kunyomi: ['あまつ', 'あめ', 'あま-'],
    jlpt_level: 5, stroke_count: 4, radicals: ['一', '大'],
    examples: [
      { word: '天気', reading: 'てんき', meaning: '날씨' },
    ],
  },
  {
    id: 'k0034', character: '気', meaning_ko: '기운', korean_reading: '기',
    onyomi: ['キ', 'ケ'], kunyomi: [],
    jlpt_level: 5, stroke_count: 6, radicals: ['气'],
    examples: [
      { word: '天気', reading: 'てんき', meaning: '날씨' },
      { word: '元気', reading: 'げんき', meaning: '건강한' },
    ],
  },
  {
    id: 'k0035', character: '雨', meaning_ko: '비', korean_reading: '우',
    onyomi: ['ウ'], kunyomi: ['あめ', 'あま-', '-さめ'],
    jlpt_level: 5, stroke_count: 8, radicals: ['雨'],
    examples: [
      { word: '雨', reading: 'あめ', meaning: '비' },
    ],
  },
  {
    id: 'k0036', character: '電', meaning_ko: '번개', korean_reading: '전',
    onyomi: ['デン'], kunyomi: [],
    jlpt_level: 5, stroke_count: 13, radicals: ['雨', '電'],
    examples: [
      { word: '電車', reading: 'でんしゃ', meaning: '전철' },
      { word: '電話', reading: 'でんわ', meaning: '전화' },
    ],
  },
  {
    id: 'k0037', character: '上', meaning_ko: '위', korean_reading: '상',
    onyomi: ['ジョウ', 'ショウ'], kunyomi: ['うえ', '-うえ', 'うわ-', 'かみ', 'あ.げる', 'あ.がる', 'のぼ.る'],
    jlpt_level: 5, stroke_count: 3, radicals: ['一'],
    examples: [
      { word: '上', reading: 'うえ', meaning: '위' },
      { word: '上手', reading: 'じょうず', meaning: '잘하는' },
    ],
  },
  {
    id: 'k0038', character: '下', meaning_ko: '아래', korean_reading: '하',
    onyomi: ['カ', 'ゲ'], kunyomi: ['した', 'しも', 'もと', 'さ.げる', 'さ.がる', 'くだ.る', 'くだ.す', 'お.ろす', 'お.りる'],
    jlpt_level: 5, stroke_count: 3, radicals: ['一'],
    examples: [
      { word: '下', reading: 'した', meaning: '아래' },
      { word: '地下鉄', reading: 'ちかてつ', meaning: '지하철' },
    ],
  },
  {
    id: 'k0039', character: '中', meaning_ko: '가운데', korean_reading: '중',
    onyomi: ['チュウ'], kunyomi: ['なか', 'うち', 'あた.る'],
    jlpt_level: 5, stroke_count: 4, radicals: ['丨', '口'],
    examples: [
      { word: '中', reading: 'なか', meaning: '안, 가운데' },
      { word: '中国', reading: 'ちゅうごく', meaning: '중국' },
    ],
  },
  {
    id: 'k0040', character: '外', meaning_ko: '바깥', korean_reading: '외',
    onyomi: ['ガイ', 'ゲ'], kunyomi: ['そと', 'ほか', 'はず.す', 'はず.れる', 'と-'],
    jlpt_level: 5, stroke_count: 5, radicals: ['夕', '卜'],
    examples: [
      { word: '外', reading: 'そと', meaning: '밖' },
      { word: '外国', reading: 'がいこく', meaning: '외국' },
    ],
  },
  {
    id: 'k0041', character: '左', meaning_ko: '왼', korean_reading: '좌',
    onyomi: ['サ'], kunyomi: ['ひだり'],
    jlpt_level: 5, stroke_count: 5, radicals: ['工', '一'],
    examples: [
      { word: '左', reading: 'ひだり', meaning: '왼쪽' },
    ],
  },
  {
    id: 'k0042', character: '右', meaning_ko: '오른', korean_reading: '우',
    onyomi: ['ウ', 'ユウ'], kunyomi: ['みぎ'],
    jlpt_level: 5, stroke_count: 5, radicals: ['口', '一'],
    examples: [
      { word: '右', reading: 'みぎ', meaning: '오른쪽' },
    ],
  },
  {
    id: 'k0043', character: '前', meaning_ko: '앞', korean_reading: '전',
    onyomi: ['ゼン'], kunyomi: ['まえ', '-まえ'],
    jlpt_level: 5, stroke_count: 9, radicals: ['八', '刂', '月'],
    examples: [
      { word: '前', reading: 'まえ', meaning: '앞' },
      { word: '名前', reading: 'なまえ', meaning: '이름' },
    ],
  },
  {
    id: 'k0044', character: '後', meaning_ko: '뒤', korean_reading: '후',
    onyomi: ['ゴ', 'コウ'], kunyomi: ['のち', 'うし.ろ', 'あと'],
    jlpt_level: 5, stroke_count: 9, radicals: ['彳', '幺', '夂'],
    examples: [
      { word: '後', reading: 'あと', meaning: '뒤, 후' },
      { word: '午後', reading: 'ごご', meaning: '오후' },
    ],
  },
  {
    id: 'k0045', character: '北', meaning_ko: '북녘', korean_reading: '북',
    onyomi: ['ホク'], kunyomi: ['きた'],
    jlpt_level: 5, stroke_count: 5, radicals: ['匕'],
    examples: [
      { word: '北', reading: 'きた', meaning: '북쪽' },
    ],
  },
  {
    id: 'k0046', character: '南', meaning_ko: '남녘', korean_reading: '남',
    onyomi: ['ナン', 'ナ'], kunyomi: ['みなみ'],
    jlpt_level: 5, stroke_count: 9, radicals: ['十', '冂', '干'],
    examples: [
      { word: '南', reading: 'みなみ', meaning: '남쪽' },
    ],
  },
  {
    id: 'k0047', character: '東', meaning_ko: '동녘', korean_reading: '동',
    onyomi: ['トウ'], kunyomi: ['ひがし'],
    jlpt_level: 5, stroke_count: 8, radicals: ['木', '日'],
    examples: [
      { word: '東', reading: 'ひがし', meaning: '동쪽' },
      { word: '東京', reading: 'とうきょう', meaning: '도쿄' },
    ],
  },
  {
    id: 'k0048', character: '西', meaning_ko: '서녘', korean_reading: '서',
    onyomi: ['セイ', 'サイ'], kunyomi: ['にし'],
    jlpt_level: 5, stroke_count: 6, radicals: ['西'],
    examples: [
      { word: '西', reading: 'にし', meaning: '서쪽' },
    ],
  },

  // People & Body
  {
    id: 'k0049', character: '人', meaning_ko: '사람', korean_reading: '인',
    onyomi: ['ジン', 'ニン'], kunyomi: ['ひと', '-り', '-と'],
    jlpt_level: 5, stroke_count: 2, radicals: ['人'],
    examples: [
      { word: '人', reading: 'ひと', meaning: '사람' },
      { word: '日本人', reading: 'にほんじん', meaning: '일본인' },
    ],
  },
  {
    id: 'k0050', character: '男', meaning_ko: '사내', korean_reading: '남',
    onyomi: ['ダン', 'ナン'], kunyomi: ['おとこ', 'お'],
    jlpt_level: 5, stroke_count: 7, radicals: ['田', '力'],
    examples: [
      { word: '男', reading: 'おとこ', meaning: '남자' },
      { word: '男の子', reading: 'おとこのこ', meaning: '남자아이' },
    ],
  },
  {
    id: 'k0051', character: '女', meaning_ko: '계집', korean_reading: '녀',
    onyomi: ['ジョ', 'ニョ', 'ニョウ'], kunyomi: ['おんな', 'め'],
    jlpt_level: 5, stroke_count: 3, radicals: ['女'],
    examples: [
      { word: '女', reading: 'おんな', meaning: '여자' },
      { word: '女の子', reading: 'おんなのこ', meaning: '여자아이' },
    ],
  },
  {
    id: 'k0052', character: '子', meaning_ko: '아들', korean_reading: '자',
    onyomi: ['シ', 'ス', 'ツ'], kunyomi: ['こ', '-こ', 'ね'],
    jlpt_level: 5, stroke_count: 3, radicals: ['子'],
    examples: [
      { word: '子供', reading: 'こども', meaning: '아이' },
      { word: '男の子', reading: 'おとこのこ', meaning: '남자아이' },
    ],
  },
  {
    id: 'k0053', character: '父', meaning_ko: '아비', korean_reading: '부',
    onyomi: ['フ'], kunyomi: ['ちち'],
    jlpt_level: 5, stroke_count: 4, radicals: ['父'],
    examples: [
      { word: '父', reading: 'ちち', meaning: '아버지' },
      { word: 'お父さん', reading: 'おとうさん', meaning: '아버지(존칭)' },
    ],
  },
  {
    id: 'k0054', character: '母', meaning_ko: '어미', korean_reading: '모',
    onyomi: ['ボ'], kunyomi: ['はは', 'も'],
    jlpt_level: 5, stroke_count: 5, radicals: ['母'],
    examples: [
      { word: '母', reading: 'はは', meaning: '어머니' },
      { word: 'お母さん', reading: 'おかあさん', meaning: '어머니(존칭)' },
    ],
  },
  {
    id: 'k0055', character: '友', meaning_ko: '벗', korean_reading: '우',
    onyomi: ['ユウ'], kunyomi: ['とも'],
    jlpt_level: 5, stroke_count: 4, radicals: ['又'],
    examples: [
      { word: '友達', reading: 'ともだち', meaning: '친구' },
    ],
  },
  {
    id: 'k0056', character: '口', meaning_ko: '입', korean_reading: '구',
    onyomi: ['コウ', 'ク'], kunyomi: ['くち'],
    jlpt_level: 5, stroke_count: 3, radicals: ['口'],
    examples: [
      { word: '入口', reading: 'いりぐち', meaning: '입구' },
      { word: '出口', reading: 'でぐち', meaning: '출구' },
    ],
  },
  {
    id: 'k0057', character: '目', meaning_ko: '눈', korean_reading: '목',
    onyomi: ['モク', 'ボク'], kunyomi: ['め', '-め', 'ま-'],
    jlpt_level: 5, stroke_count: 5, radicals: ['目'],
    examples: [
      { word: '目', reading: 'め', meaning: '눈' },
    ],
  },
  {
    id: 'k0058', character: '耳', meaning_ko: '귀', korean_reading: '이',
    onyomi: ['ジ'], kunyomi: ['みみ'],
    jlpt_level: 5, stroke_count: 6, radicals: ['耳'],
    examples: [
      { word: '耳', reading: 'みみ', meaning: '귀' },
    ],
  },
  {
    id: 'k0059', character: '手', meaning_ko: '손', korean_reading: '수',
    onyomi: ['シュ'], kunyomi: ['て', 'て-', '-て', 'た-'],
    jlpt_level: 5, stroke_count: 4, radicals: ['手'],
    examples: [
      { word: '手', reading: 'て', meaning: '손' },
      { word: '上手', reading: 'じょうず', meaning: '잘하는' },
    ],
  },
  {
    id: 'k0060', character: '足', meaning_ko: '발', korean_reading: '족',
    onyomi: ['ソク'], kunyomi: ['あし', 'た.りる', 'た.る', 'た.す'],
    jlpt_level: 5, stroke_count: 7, radicals: ['足'],
    examples: [
      { word: '足', reading: 'あし', meaning: '발' },
    ],
  },

  // Verbs & Actions
  {
    id: 'k0061', character: '出', meaning_ko: '날', korean_reading: '출',
    onyomi: ['シュツ', 'スイ'], kunyomi: ['で.る', '-で', 'だ.す', '-だ.す', 'い.でる', 'い.だす'],
    jlpt_level: 5, stroke_count: 5, radicals: ['凵'],
    examples: [
      { word: '出る', reading: 'でる', meaning: '나가다' },
      { word: '出口', reading: 'でぐち', meaning: '출구' },
    ],
  },
  {
    id: 'k0062', character: '入', meaning_ko: '들', korean_reading: '입',
    onyomi: ['ニュウ'], kunyomi: ['い.る', '-い.る', '-い.り', 'い.れる', '-い.れ', 'はい.る'],
    jlpt_level: 5, stroke_count: 2, radicals: ['入'],
    examples: [
      { word: '入る', reading: 'はいる', meaning: '들어가다' },
      { word: '入口', reading: 'いりぐち', meaning: '입구' },
    ],
  },
  {
    id: 'k0063', character: '見', meaning_ko: '볼', korean_reading: '견',
    onyomi: ['ケン'], kunyomi: ['み.る', 'み.える', 'み.せる'],
    jlpt_level: 5, stroke_count: 7, radicals: ['見'],
    examples: [
      { word: '見る', reading: 'みる', meaning: '보다' },
    ],
  },
  {
    id: 'k0064', character: '聞', meaning_ko: '들을', korean_reading: '문',
    onyomi: ['ブン', 'モン'], kunyomi: ['き.く', 'き.こえる'],
    jlpt_level: 5, stroke_count: 14, radicals: ['門', '耳'],
    examples: [
      { word: '聞く', reading: 'きく', meaning: '듣다' },
      { word: '新聞', reading: 'しんぶん', meaning: '신문' },
    ],
  },
  {
    id: 'k0065', character: '読', meaning_ko: '읽을', korean_reading: '독',
    onyomi: ['ドク', 'トク', 'トウ'], kunyomi: ['よ.む', '-よ.み'],
    jlpt_level: 5, stroke_count: 14, radicals: ['言', '売'],
    examples: [
      { word: '読む', reading: 'よむ', meaning: '읽다' },
    ],
  },
  {
    id: 'k0066', character: '書', meaning_ko: '글', korean_reading: '서',
    onyomi: ['ショ'], kunyomi: ['か.く', '-が.き', '-がき'],
    jlpt_level: 5, stroke_count: 10, radicals: ['聿', '日'],
    examples: [
      { word: '書く', reading: 'かく', meaning: '쓰다' },
      { word: '辞書', reading: 'じしょ', meaning: '사전' },
    ],
  },
  {
    id: 'k0067', character: '話', meaning_ko: '말씀', korean_reading: '화',
    onyomi: ['ワ'], kunyomi: ['はな.す', 'はなし'],
    jlpt_level: 5, stroke_count: 13, radicals: ['言', '舌'],
    examples: [
      { word: '話す', reading: 'はなす', meaning: '말하다' },
      { word: '電話', reading: 'でんわ', meaning: '전화' },
    ],
  },
  {
    id: 'k0068', character: '言', meaning_ko: '말씀', korean_reading: '언',
    onyomi: ['ゲン', 'ゴン'], kunyomi: ['い.う', 'こと'],
    jlpt_level: 5, stroke_count: 7, radicals: ['言'],
    examples: [
      { word: '言う', reading: 'いう', meaning: '말하다' },
    ],
  },
  {
    id: 'k0069', character: '行', meaning_ko: '갈', korean_reading: '행',
    onyomi: ['コウ', 'ギョウ', 'アン'], kunyomi: ['い.く', 'ゆ.く', '-ゆ.き', '-い.き', 'おこな.う'],
    jlpt_level: 5, stroke_count: 6, radicals: ['行'],
    examples: [
      { word: '行く', reading: 'いく', meaning: '가다' },
      { word: '銀行', reading: 'ぎんこう', meaning: '은행' },
    ],
  },
  {
    id: 'k0070', character: '来', meaning_ko: '올', korean_reading: '래',
    onyomi: ['ライ', 'タイ'], kunyomi: ['く.る', 'きた.る', 'きた.す', 'き.たす', 'き.たる'],
    jlpt_level: 5, stroke_count: 7, radicals: ['木'],
    examples: [
      { word: '来る', reading: 'くる', meaning: '오다' },
      { word: '来年', reading: 'らいねん', meaning: '내년' },
    ],
  },
  {
    id: 'k0071', character: '食', meaning_ko: '먹을', korean_reading: '식',
    onyomi: ['ショク', 'ジキ'], kunyomi: ['く.う', 'く.らう', 'た.べる', 'は.む'],
    jlpt_level: 5, stroke_count: 9, radicals: ['食'],
    examples: [
      { word: '食べる', reading: 'たべる', meaning: '먹다' },
      { word: '食事', reading: 'しょくじ', meaning: '식사' },
    ],
  },
  {
    id: 'k0072', character: '飲', meaning_ko: '마실', korean_reading: '음',
    onyomi: ['イン', 'オン'], kunyomi: ['の.む', '-の.み'],
    jlpt_level: 5, stroke_count: 12, radicals: ['食', '欠'],
    examples: [
      { word: '飲む', reading: 'のむ', meaning: '마시다' },
      { word: '飲み物', reading: 'のみもの', meaning: '음료' },
    ],
  },
  {
    id: 'k0073', character: '買', meaning_ko: '살', korean_reading: '매',
    onyomi: ['バイ'], kunyomi: ['か.う'],
    jlpt_level: 5, stroke_count: 12, radicals: ['网', '貝'],
    examples: [
      { word: '買う', reading: 'かう', meaning: '사다' },
      { word: '買い物', reading: 'かいもの', meaning: '쇼핑' },
    ],
  },
  {
    id: 'k0074', character: '立', meaning_ko: '설', korean_reading: '립',
    onyomi: ['リツ', 'リュウ', 'リットル'], kunyomi: ['た.つ', '-た.つ', 'た.ち-', 'た.てる', '-た.てる', 'た.て-', '-た.て', '-だ.て', '-だ.てる'],
    jlpt_level: 5, stroke_count: 5, radicals: ['立'],
    examples: [
      { word: '立つ', reading: 'たつ', meaning: '서다' },
    ],
  },
  {
    id: 'k0075', character: '休', meaning_ko: '쉴', korean_reading: '휴',
    onyomi: ['キュウ'], kunyomi: ['やす.む', 'やす.まる', 'やす.める'],
    jlpt_level: 5, stroke_count: 6, radicals: ['亻', '木'],
    examples: [
      { word: '休む', reading: 'やすむ', meaning: '쉬다' },
      { word: '休み', reading: 'やすみ', meaning: '휴가' },
    ],
  },

  // Places & Objects
  {
    id: 'k0076', character: '国', meaning_ko: '나라', korean_reading: '국',
    onyomi: ['コク'], kunyomi: ['くに'],
    jlpt_level: 5, stroke_count: 8, radicals: ['囗', '玉'],
    examples: [
      { word: '国', reading: 'くに', meaning: '나라' },
      { word: '外国', reading: 'がいこく', meaning: '외국' },
    ],
  },
  {
    id: 'k0077', character: '学', meaning_ko: '배울', korean_reading: '학',
    onyomi: ['ガク'], kunyomi: ['まな.ぶ'],
    jlpt_level: 5, stroke_count: 8, radicals: ['子', '冖'],
    examples: [
      { word: '学校', reading: 'がっこう', meaning: '학교' },
      { word: '学生', reading: 'がくせい', meaning: '학생' },
    ],
  },
  {
    id: 'k0078', character: '校', meaning_ko: '학교', korean_reading: '교',
    onyomi: ['コウ', 'キョウ'], kunyomi: [],
    jlpt_level: 5, stroke_count: 10, radicals: ['木', '交'],
    examples: [
      { word: '学校', reading: 'がっこう', meaning: '학교' },
    ],
  },
  {
    id: 'k0079', character: '生', meaning_ko: '날', korean_reading: '생',
    onyomi: ['セイ', 'ショウ'], kunyomi: ['い.きる', 'い.かす', 'い.ける', 'う.まれる', 'う.む', 'お.う', 'は.える', 'は.やす', 'き', 'なま', '-う'],
    jlpt_level: 5, stroke_count: 5, radicals: ['生'],
    examples: [
      { word: '学生', reading: 'がくせい', meaning: '학생' },
      { word: '先生', reading: 'せんせい', meaning: '선생님' },
    ],
  },
  {
    id: 'k0080', character: '先', meaning_ko: '먼저', korean_reading: '선',
    onyomi: ['セン'], kunyomi: ['さき', 'ま.ず'],
    jlpt_level: 5, stroke_count: 6, radicals: ['儿', '土'],
    examples: [
      { word: '先生', reading: 'せんせい', meaning: '선생님' },
      { word: '先週', reading: 'せんしゅう', meaning: '지난 주' },
    ],
  },
  {
    id: 'k0081', character: '本', meaning_ko: '근본', korean_reading: '본',
    onyomi: ['ホン'], kunyomi: ['もと'],
    jlpt_level: 5, stroke_count: 5, radicals: ['木'],
    examples: [
      { word: '本', reading: 'ほん', meaning: '책' },
      { word: '日本', reading: 'にほん', meaning: '일본' },
    ],
  },
  {
    id: 'k0082', character: '車', meaning_ko: '수레', korean_reading: '차',
    onyomi: ['シャ'], kunyomi: ['くるま'],
    jlpt_level: 5, stroke_count: 7, radicals: ['車'],
    examples: [
      { word: '車', reading: 'くるま', meaning: '차' },
      { word: '電車', reading: 'でんしゃ', meaning: '전철' },
    ],
  },
  {
    id: 'k0083', character: '駅', meaning_ko: '역', korean_reading: '역',
    onyomi: ['エキ'], kunyomi: [],
    jlpt_level: 5, stroke_count: 14, radicals: ['馬', '尸'],
    examples: [
      { word: '駅', reading: 'えき', meaning: '역' },
    ],
  },
  {
    id: 'k0084', character: '道', meaning_ko: '길', korean_reading: '도',
    onyomi: ['ドウ', 'トウ'], kunyomi: ['みち'],
    jlpt_level: 5, stroke_count: 12, radicals: ['辵', '首'],
    examples: [
      { word: '道', reading: 'みち', meaning: '길' },
    ],
  },
  {
    id: 'k0085', character: '店', meaning_ko: '가게', korean_reading: '점',
    onyomi: ['テン'], kunyomi: ['みせ', 'たな'],
    jlpt_level: 5, stroke_count: 8, radicals: ['广', '占'],
    examples: [
      { word: '店', reading: 'みせ', meaning: '가게' },
    ],
  },

  // Size & Adjectives
  {
    id: 'k0086', character: '大', meaning_ko: '클', korean_reading: '대',
    onyomi: ['ダイ', 'タイ'], kunyomi: ['おお-', 'おお.きい', '-おお.いに'],
    jlpt_level: 5, stroke_count: 3, radicals: ['大'],
    examples: [
      { word: '大きい', reading: 'おおきい', meaning: '크다' },
      { word: '大学', reading: 'だいがく', meaning: '대학' },
    ],
  },
  {
    id: 'k0087', character: '小', meaning_ko: '작을', korean_reading: '소',
    onyomi: ['ショウ'], kunyomi: ['ちい.さい', 'こ-', 'お-', 'さ-'],
    jlpt_level: 5, stroke_count: 3, radicals: ['小'],
    examples: [
      { word: '小さい', reading: 'ちいさい', meaning: '작다' },
      { word: '小学校', reading: 'しょうがっこう', meaning: '초등학교' },
    ],
  },
  {
    id: 'k0088', character: '高', meaning_ko: '높을', korean_reading: '고',
    onyomi: ['コウ'], kunyomi: ['たか.い', 'たか', '-だか', 'たか.まる', 'たか.める'],
    jlpt_level: 5, stroke_count: 10, radicals: ['高'],
    examples: [
      { word: '高い', reading: 'たかい', meaning: '높다, 비싸다' },
      { word: '高校', reading: 'こうこう', meaning: '고등학교' },
    ],
  },
  {
    id: 'k0089', character: '安', meaning_ko: '편안할', korean_reading: '안',
    onyomi: ['アン'], kunyomi: ['やす.い', 'やす.まる', 'やす', 'やす.らか'],
    jlpt_level: 5, stroke_count: 6, radicals: ['宀', '女'],
    examples: [
      { word: '安い', reading: 'やすい', meaning: '싸다' },
    ],
  },
  {
    id: 'k0090', character: '新', meaning_ko: '새', korean_reading: '신',
    onyomi: ['シン'], kunyomi: ['あたら.しい', 'あら.た', 'あら-', 'にい-'],
    jlpt_level: 5, stroke_count: 13, radicals: ['立', '木', '斤'],
    examples: [
      { word: '新しい', reading: 'あたらしい', meaning: '새로운' },
      { word: '新聞', reading: 'しんぶん', meaning: '신문' },
    ],
  },
  {
    id: 'k0091', character: '古', meaning_ko: '예', korean_reading: '고',
    onyomi: ['コ'], kunyomi: ['ふる.い', 'ふる-', '-ふる.す'],
    jlpt_level: 5, stroke_count: 5, radicals: ['十', '口'],
    examples: [
      { word: '古い', reading: 'ふるい', meaning: '오래된' },
    ],
  },
  {
    id: 'k0092', character: '長', meaning_ko: '길', korean_reading: '장',
    onyomi: ['チョウ'], kunyomi: ['なが.い', 'おさ'],
    jlpt_level: 5, stroke_count: 8, radicals: ['長'],
    examples: [
      { word: '長い', reading: 'ながい', meaning: '길다' },
      { word: '社長', reading: 'しゃちょう', meaning: '사장' },
    ],
  },
  {
    id: 'k0093', character: '白', meaning_ko: '흴', korean_reading: '백',
    onyomi: ['ハク', 'ビャク'], kunyomi: ['しろ', 'しら-', 'しろ.い'],
    jlpt_level: 5, stroke_count: 5, radicals: ['白'],
    examples: [
      { word: '白い', reading: 'しろい', meaning: '흰' },
    ],
  },
  {
    id: 'k0094', character: '名', meaning_ko: '이름', korean_reading: '명',
    onyomi: ['メイ', 'ミョウ'], kunyomi: ['な', '-な'],
    jlpt_level: 5, stroke_count: 6, radicals: ['夕', '口'],
    examples: [
      { word: '名前', reading: 'なまえ', meaning: '이름' },
      { word: '有名', reading: 'ゆうめい', meaning: '유명한' },
    ],
  },
  {
    id: 'k0095', character: '語', meaning_ko: '말씀', korean_reading: '어',
    onyomi: ['ゴ'], kunyomi: ['かた.る', 'かた.らう'],
    jlpt_level: 5, stroke_count: 14, radicals: ['言', '吾'],
    examples: [
      { word: '日本語', reading: 'にほんご', meaning: '일본어' },
      { word: '英語', reading: 'えいご', meaning: '영어' },
    ],
  },
  {
    id: 'k0096', character: '花', meaning_ko: '꽃', korean_reading: '화',
    onyomi: ['カ', 'ケ'], kunyomi: ['はな'],
    jlpt_level: 5, stroke_count: 7, radicals: ['艸', '化'],
    examples: [
      { word: '花', reading: 'はな', meaning: '꽃' },
    ],
  },
  {
    id: 'k0097', character: '空', meaning_ko: '빌', korean_reading: '공',
    onyomi: ['クウ'], kunyomi: ['そら', 'あ.く', 'あ.き', 'あ.ける', 'から', 'す.く', 'す.かす', 'むな.しい'],
    jlpt_level: 5, stroke_count: 8, radicals: ['穴', '工'],
    examples: [
      { word: '空', reading: 'そら', meaning: '하늘' },
      { word: '空港', reading: 'くうこう', meaning: '공항' },
    ],
  },
  {
    id: 'k0098', character: '会', meaning_ko: '모일', korean_reading: '회',
    onyomi: ['カイ', 'エ'], kunyomi: ['あ.う', 'あ.わせる', 'あつ.まる'],
    jlpt_level: 5, stroke_count: 6, radicals: ['人', '云'],
    examples: [
      { word: '会う', reading: 'あう', meaning: '만나다' },
      { word: '会社', reading: 'かいしゃ', meaning: '회사' },
    ],
  },
  {
    id: 'k0099', character: '社', meaning_ko: '모일', korean_reading: '사',
    onyomi: ['シャ'], kunyomi: ['やしろ'],
    jlpt_level: 5, stroke_count: 7, radicals: ['礻', '土'],
    examples: [
      { word: '会社', reading: 'かいしゃ', meaning: '회사' },
      { word: '神社', reading: 'じんじゃ', meaning: '신사' },
    ],
  },
  {
    id: 'k0100', character: '毎', meaning_ko: '매양', korean_reading: '매',
    onyomi: ['マイ'], kunyomi: ['ごと', '-ごと.に'],
    jlpt_level: 5, stroke_count: 6, radicals: ['母'],
    examples: [
      { word: '毎日', reading: 'まいにち', meaning: '매일' },
      { word: '毎週', reading: 'まいしゅう', meaning: '매주' },
    ],
  },
];

export default kanjiN5;
