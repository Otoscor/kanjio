/**
 * JLPT N3 Kanji Data
 * Source: KanjiDic2 (CC BY-SA 4.0)
 * ~100 kanji (subset for MVP)
 */

import type { Kanji } from '../types/kanji';

export const kanjiN3: Kanji[] = [
  // Verbs - Advanced
  {
    id: 'k0201', character: '受', meaning_ko: '받을', korean_reading: '수',
    onyomi: ['ジュ'], kunyomi: ['う.ける', '-う.け', 'う.かる'],
    jlpt_level: 3, stroke_count: 8, radicals: ['爪', '冖', '又'],
    examples: [
      { word: '受ける', reading: 'うける', meaning: '받다' },
      { word: '受付', reading: 'うけつけ', meaning: '접수' },
    ],
  },
  {
    id: 'k0202', character: '取', meaning_ko: '잡을', korean_reading: '취',
    onyomi: ['シュ'], kunyomi: ['と.る', 'と.り', 'と.り-', 'とり', '-ど.り'],
    jlpt_level: 3, stroke_count: 8, radicals: ['耳', '又'],
    examples: [
      { word: '取る', reading: 'とる', meaning: '잡다' },
    ],
  },
  {
    id: 'k0203', character: '集', meaning_ko: '모을', korean_reading: '집',
    onyomi: ['シュウ'], kunyomi: ['あつ.まる', 'あつ.める', 'つど.う'],
    jlpt_level: 3, stroke_count: 12, radicals: ['隹', '木'],
    examples: [
      { word: '集める', reading: 'あつめる', meaning: '모으다' },
    ],
  },
  {
    id: 'k0204', character: '届', meaning_ko: '届을', korean_reading: '届',
    onyomi: ['カイ'], kunyomi: ['とど.く', 'とど.ける'],
    jlpt_level: 3, stroke_count: 8, radicals: ['尸', '由'],
    examples: [
      { word: '届く', reading: 'とどく', meaning: '届다' },
    ],
  },
  {
    id: 'k0205', character: '回', meaning_ko: '돌', korean_reading: '회',
    onyomi: ['カイ', 'エ'], kunyomi: ['まわ.る', '-まわ.る', '-まわ.り', 'まわ.す', '-まわ.す', 'まわ.し-', '-まわ.し', 'もとお.る', 'か.える'],
    jlpt_level: 3, stroke_count: 6, radicals: ['囗'],
    examples: [
      { word: '回る', reading: 'まわる', meaning: '돌다' },
      { word: '今回', reading: 'こんかい', meaning: '이번' },
    ],
  },
  {
    id: 'k0206', character: '決', meaning_ko: '결정할', korean_reading: '결',
    onyomi: ['ケツ'], kunyomi: ['き.める', '-ぎ.め', 'き.まる', 'さ.く'],
    jlpt_level: 3, stroke_count: 7, radicals: ['氵', '夬'],
    examples: [
      { word: '決める', reading: 'きめる', meaning: '결정하다' },
    ],
  },
  {
    id: 'k0207', character: '定', meaning_ko: '정할', korean_reading: '정',
    onyomi: ['テイ', 'ジョウ'], kunyomi: ['さだ.める', 'さだ.まる', 'さだ.か'],
    jlpt_level: 3, stroke_count: 8, radicals: ['宀', '疋'],
    examples: [
      { word: '決定', reading: 'けってい', meaning: '결정' },
      { word: '予定', reading: 'よてい', meaning: '예정' },
    ],
  },
  {
    id: 'k0208', character: '予', meaning_ko: '미리', korean_reading: '예',
    onyomi: ['ヨ', 'シャ'], kunyomi: ['あらかじ.め'],
    jlpt_level: 3, stroke_count: 4, radicals: ['亅', '了'],
    examples: [
      { word: '予定', reading: 'よてい', meaning: '예정' },
      { word: '予約', reading: 'よやく', meaning: '예약' },
    ],
  },
  {
    id: 'k0209', character: '約', meaning_ko: '맺을', korean_reading: '약',
    onyomi: ['ヤク'], kunyomi: ['つづ.まる', 'つづ.める', 'つづま.やか'],
    jlpt_level: 3, stroke_count: 9, radicals: ['糸', '勺'],
    examples: [
      { word: '予約', reading: 'よやく', meaning: '예약' },
      { word: '約束', reading: 'やくそく', meaning: '약속' },
    ],
  },
  {
    id: 'k0210', character: '束', meaning_ko: '묶을', korean_reading: '속',
    onyomi: ['ソク'], kunyomi: ['たば', 'たば.ねる', 'つか', 'つか.ねる'],
    jlpt_level: 3, stroke_count: 7, radicals: ['木', '口'],
    examples: [
      { word: '約束', reading: 'やくそく', meaning: '약속' },
    ],
  },
  {
    id: 'k0211', character: '触', meaning_ko: '닿을', korean_reading: '촉',
    onyomi: ['ショク'], kunyomi: ['さわ.る', 'ふ.れる'],
    jlpt_level: 3, stroke_count: 13, radicals: ['角', '虫'],
    examples: [
      { word: '触る', reading: 'さわる', meaning: '만지다' },
    ],
  },
  {
    id: 'k0212', character: '選', meaning_ko: '가릴', korean_reading: '선',
    onyomi: ['セン'], kunyomi: ['えら.ぶ'],
    jlpt_level: 3, stroke_count: 15, radicals: ['辵', '巽'],
    examples: [
      { word: '選ぶ', reading: 'えらぶ', meaning: '고르다' },
    ],
  },
  {
    id: 'k0213', character: '配', meaning_ko: '나눌', korean_reading: '배',
    onyomi: ['ハイ'], kunyomi: ['くば.る'],
    jlpt_level: 3, stroke_count: 10, radicals: ['酉', '己'],
    examples: [
      { word: '配る', reading: 'くばる', meaning: '나누다' },
      { word: '心配', reading: 'しんぱい', meaning: '걱정' },
    ],
  },
  {
    id: 'k0214', character: '運', meaning_ko: '옮길', korean_reading: '운',
    onyomi: ['ウン'], kunyomi: ['はこ.ぶ'],
    jlpt_level: 3, stroke_count: 12, radicals: ['辵', '軍'],
    examples: [
      { word: '運ぶ', reading: 'はこぶ', meaning: '나르다' },
      { word: '運動', reading: 'うんどう', meaning: '운동' },
    ],
  },
  {
    id: 'k0215', character: '換', meaning_ko: '바꿀', korean_reading: '환',
    onyomi: ['カン'], kunyomi: ['か.える', '-か.える', 'か.わる'],
    jlpt_level: 3, stroke_count: 12, radicals: ['扌', '奐'],
    examples: [
      { word: '交換', reading: 'こうかん', meaning: '교환' },
    ],
  },
  {
    id: 'k0216', character: '変', meaning_ko: '변할', korean_reading: '변',
    onyomi: ['ヘン'], kunyomi: ['か.わる', 'か.わり', 'か.える'],
    jlpt_level: 3, stroke_count: 9, radicals: ['亠', '言'],
    examples: [
      { word: '変わる', reading: 'かわる', meaning: '변하다' },
      { word: '大変', reading: 'たいへん', meaning: '큰일' },
    ],
  },
  {
    id: 'k0217', character: '置', meaning_ko: '둘', korean_reading: '치',
    onyomi: ['チ'], kunyomi: ['お.く', '-お.き'],
    jlpt_level: 3, stroke_count: 13, radicals: ['网', '直'],
    examples: [
      { word: '置く', reading: 'おく', meaning: '놓다' },
    ],
  },
  {
    id: 'k0218', character: '現', meaning_ko: '나타날', korean_reading: '현',
    onyomi: ['ゲン', 'ケン'], kunyomi: ['あらわ.れる', 'あらわ.す', 'うつつ', 'うつ.つ'],
    jlpt_level: 3, stroke_count: 11, radicals: ['王', '見'],
    examples: [
      { word: '現れる', reading: 'あらわれる', meaning: '나타나다' },
      { word: '現在', reading: 'げんざい', meaning: '현재' },
    ],
  },
  {
    id: 'k0219', character: '落', meaning_ko: '떨어질', korean_reading: '락',
    onyomi: ['ラク'], kunyomi: ['お.ちる', 'お.ち', 'お.とす'],
    jlpt_level: 3, stroke_count: 12, radicals: ['氵', '各'],
    examples: [
      { word: '落ちる', reading: 'おちる', meaning: '떨어지다' },
    ],
  },
  {
    id: 'k0220', character: '揚', meaning_ko: '오를', korean_reading: '양',
    onyomi: ['ヨウ'], kunyomi: ['あ.げる', '-あ.げ', 'あ.がる'],
    jlpt_level: 3, stroke_count: 12, radicals: ['扌', '昜'],
    examples: [
      { word: '揚げる', reading: 'あげる', meaning: '올리다' },
    ],
  },
  {
    id: 'k0221', character: '失', meaning_ko: '잃을', korean_reading: '실',
    onyomi: ['シツ'], kunyomi: ['うしな.う', 'う.せる'],
    jlpt_level: 3, stroke_count: 5, radicals: ['大'],
    examples: [
      { word: '失う', reading: 'うしなう', meaning: '잃다' },
      { word: '失敗', reading: 'しっぱい', meaning: '실패' },
    ],
  },
  {
    id: 'k0222', character: '断', meaning_ko: '끊을', korean_reading: '단',
    onyomi: ['ダン'], kunyomi: ['た.つ', 'ことわ.る', 'さだ.める'],
    jlpt_level: 3, stroke_count: 11, radicals: ['斤', '米'],
    examples: [
      { word: '断る', reading: 'ことわる', meaning: '거절하다' },
    ],
  },
  {
    id: 'k0223', character: '修', meaning_ko: '닦을', korean_reading: '수',
    onyomi: ['シュウ', 'シュ'], kunyomi: ['おさ.める', 'おさ.まる'],
    jlpt_level: 3, stroke_count: 10, radicals: ['亻', '攵', '彡'],
    examples: [
      { word: '修理', reading: 'しゅうり', meaning: '수리' },
    ],
  },
  {
    id: 'k0224', character: '発', meaning_ko: '필', korean_reading: '발',
    onyomi: ['ハツ', 'ホツ'], kunyomi: ['た.つ', 'あば.く', 'おこ.る', 'つか.わす', 'はな.つ'],
    jlpt_level: 3, stroke_count: 9, radicals: ['癶'],
    examples: [
      { word: '発表', reading: 'はっぴょう', meaning: '발표' },
      { word: '出発', reading: 'しゅっぱつ', meaning: '출발' },
    ],
  },
  {
    id: 'k0225', character: '表', meaning_ko: '겉', korean_reading: '표',
    onyomi: ['ヒョウ'], kunyomi: ['おもて', '-おもて', 'あらわ.す', 'あらわ.れる', 'あら.わす'],
    jlpt_level: 3, stroke_count: 8, radicals: ['衣'],
    examples: [
      { word: '発表', reading: 'はっぴょう', meaning: '발표' },
      { word: '表', reading: 'おもて', meaning: '겉, 표면' },
    ],
  },
  {
    id: 'k0226', character: '度', meaning_ko: '법도', korean_reading: '도',
    onyomi: ['ド', 'ト', 'タク'], kunyomi: ['たび', '-た.い'],
    jlpt_level: 3, stroke_count: 9, radicals: ['广', '廿', '又'],
    examples: [
      { word: '今度', reading: 'こんど', meaning: '이번' },
      { word: '一度', reading: 'いちど', meaning: '한 번' },
    ],
  },
  {
    id: 'k0227', character: '経', meaning_ko: '지날', korean_reading: '경',
    onyomi: ['ケイ', 'キョウ'], kunyomi: ['へ.る', 'た.つ', 'たていと', 'はか.る', 'のり'],
    jlpt_level: 3, stroke_count: 11, radicals: ['糸', '圣'],
    examples: [
      { word: '経験', reading: 'けいけん', meaning: '경험' },
    ],
  },
  {
    id: 'k0228', character: '験', meaning_ko: '시험할', korean_reading: '험',
    onyomi: ['ケン', 'ゲン'], kunyomi: ['あかし', 'しるし', 'ため.す', 'ためし'],
    jlpt_level: 3, stroke_count: 18, radicals: ['馬', '僉'],
    examples: [
      { word: '経験', reading: 'けいけん', meaning: '경험' },
      { word: '試験', reading: 'しけん', meaning: '시험' },
    ],
  },
  {
    id: 'k0229', character: '試', meaning_ko: '시험할', korean_reading: '시',
    onyomi: ['シ'], kunyomi: ['こころ.みる', 'ため.す'],
    jlpt_level: 3, stroke_count: 13, radicals: ['言', '式'],
    examples: [
      { word: '試験', reading: 'しけん', meaning: '시험' },
      { word: '試合', reading: 'しあい', meaning: '시합' },
    ],
  },
  {
    id: 'k0230', character: '合', meaning_ko: '합할', korean_reading: '합',
    onyomi: ['ゴウ', 'ガッ', 'カッ'], kunyomi: ['あ.う', '-あ.う', 'あ.い', 'あい-', '-あ.い', '-あい', 'あ.わす', 'あ.わせる', '-あ.わせる'],
    jlpt_level: 3, stroke_count: 6, radicals: ['人', '口'],
    examples: [
      { word: '試合', reading: 'しあい', meaning: '시합' },
      { word: '合う', reading: 'あう', meaning: '맞다' },
    ],
  },
  {
    id: 'k0231', character: '係', meaning_ko: '맡을', korean_reading: '계',
    onyomi: ['ケイ'], kunyomi: ['かか.る', 'かかり', '-がかり', 'かか.わる'],
    jlpt_level: 3, stroke_count: 9, radicals: ['亻', '系'],
    examples: [
      { word: '関係', reading: 'かんけい', meaning: '관계' },
    ],
  },
  {
    id: 'k0232', character: '関', meaning_ko: '관계할', korean_reading: '관',
    onyomi: ['カン'], kunyomi: ['せき', '-ぜき', 'かか.わる', 'からくり', 'かんぬき'],
    jlpt_level: 3, stroke_count: 14, radicals: ['門', '关'],
    examples: [
      { word: '関係', reading: 'かんけい', meaning: '관계' },
      { word: '関心', reading: 'かんしん', meaning: '관심' },
    ],
  },
  {
    id: 'k0233', character: '心', meaning_ko: '마음', korean_reading: '심',
    onyomi: ['シン'], kunyomi: ['こころ', '-ごころ'],
    jlpt_level: 3, stroke_count: 4, radicals: ['心'],
    examples: [
      { word: '心', reading: 'こころ', meaning: '마음' },
      { word: '関心', reading: 'かんしん', meaning: '관심' },
    ],
  },
  {
    id: 'k0234', character: '感', meaning_ko: '느낄', korean_reading: '감',
    onyomi: ['カン'], kunyomi: [],
    jlpt_level: 3, stroke_count: 13, radicals: ['心', '咸'],
    examples: [
      { word: '感じる', reading: 'かんじる', meaning: '느끼다' },
      { word: '感想', reading: 'かんそう', meaning: '감상' },
    ],
  },
  {
    id: 'k0235', character: '想', meaning_ko: '생각', korean_reading: '상',
    onyomi: ['ソウ', 'ソ'], kunyomi: ['おも.う'],
    jlpt_level: 3, stroke_count: 13, radicals: ['心', '相'],
    examples: [
      { word: '感想', reading: 'かんそう', meaning: '감상' },
      { word: '理想', reading: 'りそう', meaning: '이상' },
    ],
  },
  {
    id: 'k0236', character: '理', meaning_ko: '다스릴', korean_reading: '리',
    onyomi: ['リ'], kunyomi: ['ことわり'],
    jlpt_level: 3, stroke_count: 11, radicals: ['王', '里'],
    examples: [
      { word: '理由', reading: 'りゆう', meaning: '이유' },
      { word: '料理', reading: 'りょうり', meaning: '요리' },
    ],
  },
  {
    id: 'k0237', character: '由', meaning_ko: '말미암을', korean_reading: '유',
    onyomi: ['ユ', 'ユウ', 'ユイ'], kunyomi: ['よし', 'よ.る'],
    jlpt_level: 3, stroke_count: 5, radicals: ['田'],
    examples: [
      { word: '理由', reading: 'りゆう', meaning: '이유' },
      { word: '自由', reading: 'じゆう', meaning: '자유' },
    ],
  },
  {
    id: 'k0238', character: '自', meaning_ko: '스스로', korean_reading: '자',
    onyomi: ['ジ', 'シ'], kunyomi: ['みずか.ra', 'おの.ずから', 'おの.ずと'],
    jlpt_level: 3, stroke_count: 6, radicals: ['自'],
    examples: [
      { word: '自分', reading: 'じぶん', meaning: '자신' },
      { word: '自由', reading: 'じゆう', meaning: '자유' },
    ],
  },
  {
    id: 'k0239', character: '然', meaning_ko: '그러할', korean_reading: '연',
    onyomi: ['ゼン', 'ネン'], kunyomi: ['しか', 'しか.り', 'しか.し', 'さ'],
    jlpt_level: 3, stroke_count: 12, radicals: ['灬', '犬'],
    examples: [
      { word: '自然', reading: 'しぜん', meaning: '자연' },
      { word: '全然', reading: 'ぜんぜん', meaning: '전혀' },
    ],
  },
  {
    id: 'k0240', character: '全', meaning_ko: '온전할', korean_reading: '전',
    onyomi: ['ゼン'], kunyomi: ['まった.く', 'すべ.て'],
    jlpt_level: 3, stroke_count: 6, radicals: ['入', '王'],
    examples: [
      { word: '全部', reading: 'ぜんぶ', meaning: '전부' },
      { word: '全然', reading: 'ぜんぜん', meaning: '전혀' },
    ],
  },
  {
    id: 'k0241', character: '完', meaning_ko: '완전할', korean_reading: '완',
    onyomi: ['カン'], kunyomi: [],
    jlpt_level: 3, stroke_count: 7, radicals: ['宀', '元'],
    examples: [
      { word: '完全', reading: 'かんぜん', meaning: '완전' },
    ],
  },
  {
    id: 'k0242', character: '成', meaning_ko: '이룰', korean_reading: '성',
    onyomi: ['セイ', 'ジョウ'], kunyomi: ['な.る', 'な.す', '-な.す'],
    jlpt_level: 3, stroke_count: 6, radicals: ['戈'],
    examples: [
      { word: '完成', reading: 'かんせい', meaning: '완성' },
      { word: '成功', reading: 'せいこう', meaning: '성공' },
    ],
  },
  {
    id: 'k0243', character: '功', meaning_ko: '공', korean_reading: '공',
    onyomi: ['コウ', 'ク'], kunyomi: ['いさお'],
    jlpt_level: 3, stroke_count: 5, radicals: ['工', '力'],
    examples: [
      { word: '成功', reading: 'せいこう', meaning: '성공' },
    ],
  },
  {
    id: 'k0244', character: '敗', meaning_ko: '패할', korean_reading: '패',
    onyomi: ['ハイ'], kunyomi: ['やぶ.れる'],
    jlpt_level: 3, stroke_count: 11, radicals: ['貝', '攵'],
    examples: [
      { word: '失敗', reading: 'しっぱい', meaning: '실패' },
    ],
  },
  {
    id: 'k0245', character: '礼', meaning_ko: '예도', korean_reading: '례',
    onyomi: ['レイ', 'ライ'], kunyomi: [],
    jlpt_level: 3, stroke_count: 5, radicals: ['礻'],
    examples: [
      { word: '失礼', reading: 'しつれい', meaning: '실례' },
    ],
  },
  {
    id: 'k0246', character: '相', meaning_ko: '서로', korean_reading: '상',
    onyomi: ['ソウ', 'ショウ'], kunyomi: ['あい-'],
    jlpt_level: 3, stroke_count: 9, radicals: ['木', '目'],
    examples: [
      { word: '相手', reading: 'あいて', meaning: '상대' },
      { word: '相談', reading: 'そうだん', meaning: '상담' },
    ],
  },
  {
    id: 'k0247', character: '談', meaning_ko: '말씀', korean_reading: '담',
    onyomi: ['ダン'], kunyomi: [],
    jlpt_level: 3, stroke_count: 15, radicals: ['言', '炎'],
    examples: [
      { word: '相談', reading: 'そうだん', meaning: '상담' },
    ],
  },
  {
    id: 'k0248', character: '仕', meaning_ko: '섬길', korean_reading: '사',
    onyomi: ['シ', 'ジ'], kunyomi: ['つか.える'],
    jlpt_level: 3, stroke_count: 5, radicals: ['亻', '士'],
    examples: [
      { word: '仕事', reading: 'しごと', meaning: '일' },
    ],
  },
  {
    id: 'k0249', character: '事', meaning_ko: '일', korean_reading: '사',
    onyomi: ['ジ', 'ズ'], kunyomi: ['こと', 'つか.う', 'つか.える'],
    jlpt_level: 3, stroke_count: 8, radicals: ['亅'],
    examples: [
      { word: '仕事', reading: 'しごと', meaning: '일' },
      { word: '事故', reading: 'じこ', meaning: '사고' },
    ],
  },
  {
    id: 'k0250', character: '故', meaning_ko: '연고', korean_reading: '고',
    onyomi: ['コ'], kunyomi: ['ゆえ', 'ふる.い', 'もと'],
    jlpt_level: 3, stroke_count: 9, radicals: ['古', '攵'],
    examples: [
      { word: '事故', reading: 'じこ', meaning: '사고' },
    ],
  },
  {
    id: 'k0251', character: '問', meaning_ko: '물을', korean_reading: '문',
    onyomi: ['モン'], kunyomi: ['と.う', 'と.い', 'とん'],
    jlpt_level: 3, stroke_count: 11, radicals: ['門', '口'],
    examples: [
      { word: '問題', reading: 'もんだい', meaning: '문제' },
      { word: '質問', reading: 'しつもん', meaning: '질문' },
    ],
  },
  {
    id: 'k0252', character: '題', meaning_ko: '제목', korean_reading: '제',
    onyomi: ['ダイ'], kunyomi: [],
    jlpt_level: 3, stroke_count: 18, radicals: ['是', '頁'],
    examples: [
      { word: '問題', reading: 'もんだい', meaning: '문제' },
      { word: '話題', reading: 'わだい', meaning: '화제' },
    ],
  },
  {
    id: 'k0253', character: '質', meaning_ko: '바탕', korean_reading: '질',
    onyomi: ['シツ', 'シチ', 'チ'], kunyomi: ['たち', 'ただ.す', 'もと', 'わりふ'],
    jlpt_level: 3, stroke_count: 15, radicals: ['斤', '貝'],
    examples: [
      { word: '質問', reading: 'しつもん', meaning: '질문' },
    ],
  },
  {
    id: 'k0254', character: '答', meaning_ko: '대답할', korean_reading: '답',
    onyomi: ['トウ'], kunyomi: ['こた.える', 'こた.え'],
    jlpt_level: 3, stroke_count: 12, radicals: ['竹', '合'],
    examples: [
      { word: '答える', reading: 'こたえる', meaning: '대답하다' },
      { word: '回答', reading: 'かいとう', meaning: '회답' },
    ],
  },
  {
    id: 'k0255', character: '説', meaning_ko: '말씀', korean_reading: '설',
    onyomi: ['セツ', 'ゼイ'], kunyomi: ['と.く'],
    jlpt_level: 3, stroke_count: 14, radicals: ['言', '兑'],
    examples: [
      { word: '説明', reading: 'せつめい', meaning: '설명' },
      { word: '小説', reading: 'しょうせつ', meaning: '소설' },
    ],
  },
  {
    id: 'k0256', character: '意', meaning_ko: '뜻', korean_reading: '의',
    onyomi: ['イ'], kunyomi: [],
    jlpt_level: 3, stroke_count: 13, radicals: ['音', '心'],
    examples: [
      { word: '意味', reading: 'いみ', meaning: '의미' },
      { word: '注意', reading: 'ちゅうい', meaning: '주의' },
    ],
  },
  {
    id: 'k0257', character: '味', meaning_ko: '맛', korean_reading: '미',
    onyomi: ['ミ'], kunyomi: ['あじ', 'あじ.わう'],
    jlpt_level: 3, stroke_count: 8, radicals: ['口', '未'],
    examples: [
      { word: '意味', reading: 'いみ', meaning: '의미' },
      { word: '味', reading: 'あじ', meaning: '맛' },
    ],
  },
  {
    id: 'k0258', character: '注', meaning_ko: '부을', korean_reading: '주',
    onyomi: ['チュウ'], kunyomi: ['そそ.ぐ', 'さ.す', 'つ.ぐ'],
    jlpt_level: 3, stroke_count: 8, radicals: ['氵', '主'],
    examples: [
      { word: '注意', reading: 'ちゅうい', meaning: '주의' },
      { word: '注文', reading: 'ちゅうもん', meaning: '주문' },
    ],
  },
  {
    id: 'k0259', character: '報', meaning_ko: '알릴', korean_reading: '보',
    onyomi: ['ホウ'], kunyomi: ['むく.いる'],
    jlpt_level: 3, stroke_count: 12, radicals: ['土', '幸', '又'],
    examples: [
      { word: '情報', reading: 'じょうほう', meaning: '정보' },
    ],
  },
  {
    id: 'k0260', character: '情', meaning_ko: '뜻', korean_reading: '정',
    onyomi: ['ジョウ', 'セイ'], kunyomi: ['なさ.け'],
    jlpt_level: 3, stroke_count: 11, radicals: ['忄', '青'],
    examples: [
      { word: '情報', reading: 'じょうほう', meaning: '정보' },
    ],
  },
  {
    id: 'k0261', character: '件', meaning_ko: '조건', korean_reading: '건',
    onyomi: ['ケン'], kunyomi: ['くだん'],
    jlpt_level: 3, stroke_count: 6, radicals: ['亻', '牛'],
    examples: [
      { word: '条件', reading: 'じょうけん', meaning: '조건' },
      { word: '事件', reading: 'じけん', meaning: '사건' },
    ],
  },
  {
    id: 'k0262', character: '条', meaning_ko: '가지', korean_reading: '조',
    onyomi: ['ジョウ', 'チョウ', 'デキ'], kunyomi: ['えだ', 'すじ'],
    jlpt_level: 3, stroke_count: 7, radicals: ['木'],
    examples: [
      { word: '条件', reading: 'じょうけん', meaning: '조건' },
    ],
  },
  {
    id: 'k0263', character: '原', meaning_ko: '언덕', korean_reading: '원',
    onyomi: ['ゲン'], kunyomi: ['はら'],
    jlpt_level: 3, stroke_count: 10, radicals: ['厂', '小', '白'],
    examples: [
      { word: '原因', reading: 'げんいん', meaning: '원인' },
    ],
  },
  {
    id: 'k0264', character: '因', meaning_ko: '인할', korean_reading: '인',
    onyomi: ['イン'], kunyomi: ['よ.る', 'ちな.む'],
    jlpt_level: 3, stroke_count: 6, radicals: ['囗', '大'],
    examples: [
      { word: '原因', reading: 'げんいん', meaning: '원인' },
    ],
  },
  {
    id: 'k0265', character: '果', meaning_ko: '열매', korean_reading: '과',
    onyomi: ['カ'], kunyomi: ['は.たす', 'はた.す', '-は.たす', 'は.てる', '-は.てる', 'は.て'],
    jlpt_level: 3, stroke_count: 8, radicals: ['田', '木'],
    examples: [
      { word: '結果', reading: 'けっか', meaning: '결과' },
    ],
  },
  {
    id: 'k0266', character: '結', meaning_ko: '맺을', korean_reading: '결',
    onyomi: ['ケツ', 'ケチ'], kunyomi: ['むす.ぶ', 'ゆ.う', 'ゆ.わえる'],
    jlpt_level: 3, stroke_count: 12, radicals: ['糸', '吉'],
    examples: [
      { word: '結果', reading: 'けっか', meaning: '결과' },
      { word: '結婚', reading: 'けっこん', meaning: '결혼' },
    ],
  },
  {
    id: 'k0267', character: '婚', meaning_ko: '혼인할', korean_reading: '혼',
    onyomi: ['コン'], kunyomi: [],
    jlpt_level: 3, stroke_count: 11, radicals: ['女', '昏'],
    examples: [
      { word: '結婚', reading: 'けっこん', meaning: '결혼' },
    ],
  },
  {
    id: 'k0268', character: '育', meaning_ko: '기를', korean_reading: '육',
    onyomi: ['イク'], kunyomi: ['そだ.つ', 'そだ.ち', 'そだ.てる', 'はぐく.む'],
    jlpt_level: 3, stroke_count: 8, radicals: ['月'],
    examples: [
      { word: '教育', reading: 'きょういく', meaning: '교육' },
    ],
  },
  {
    id: 'k0269', character: '産', meaning_ko: '낳을', korean_reading: '산',
    onyomi: ['サン'], kunyomi: ['う.む', 'う.まれる', 'うぶ-', 'む.す'],
    jlpt_level: 3, stroke_count: 11, radicals: ['亠', '厂', '生'],
    examples: [
      { word: '産業', reading: 'さんぎょう', meaning: '산업' },
    ],
  },
  {
    id: 'k0270', character: '業', meaning_ko: '업', korean_reading: '업',
    onyomi: ['ギョウ', 'ゴウ'], kunyomi: ['わざ'],
    jlpt_level: 3, stroke_count: 13, radicals: ['業'],
    examples: [
      { word: '産業', reading: 'さんぎょう', meaning: '산업' },
      { word: '授業', reading: 'じゅぎょう', meaning: '수업' },
    ],
  },
  {
    id: 'k0271', character: '授', meaning_ko: '줄', korean_reading: '수',
    onyomi: ['ジュ'], kunyomi: ['さず.ける', 'さず.かる'],
    jlpt_level: 3, stroke_count: 11, radicals: ['扌', '受'],
    examples: [
      { word: '授業', reading: 'じゅぎょう', meaning: '수업' },
    ],
  },
  {
    id: 'k0272', character: '卒', meaning_ko: '마칠', korean_reading: '졸',
    onyomi: ['ソツ', 'シュツ'], kunyomi: ['そっ.する', 'お.える', 'お.わる', 'ついに', 'にわか'],
    jlpt_level: 3, stroke_count: 8, radicals: ['十', '亠', '人'],
    examples: [
      { word: '卒業', reading: 'そつぎょう', meaning: '졸업' },
    ],
  },
  {
    id: 'k0273', character: '研', meaning_ko: '갈', korean_reading: '연',
    onyomi: ['ケン'], kunyomi: ['と.ぐ'],
    jlpt_level: 3, stroke_count: 9, radicals: ['石', '开'],
    examples: [
      { word: '研究', reading: 'けんきゅう', meaning: '연구' },
    ],
  },
  {
    id: 'k0274', character: '究', meaning_ko: '연구할', korean_reading: '구',
    onyomi: ['キュウ', 'ク'], kunyomi: ['きわ.める'],
    jlpt_level: 3, stroke_count: 7, radicals: ['穴', '九'],
    examples: [
      { word: '研究', reading: 'けんきゅう', meaning: '연구' },
    ],
  },
  {
    id: 'k0275', character: '科', meaning_ko: '과목', korean_reading: '과',
    onyomi: ['カ'], kunyomi: [],
    jlpt_level: 3, stroke_count: 9, radicals: ['禾', '斗'],
    examples: [
      { word: '科学', reading: 'かがく', meaning: '과학' },
    ],
  },
  {
    id: 'k0276', character: '法', meaning_ko: '법', korean_reading: '법',
    onyomi: ['ホウ', 'ハッ', 'ホッ', 'フラン'], kunyomi: ['のり'],
    jlpt_level: 3, stroke_count: 8, radicals: ['氵', '去'],
    examples: [
      { word: '方法', reading: 'ほうほう', meaning: '방법' },
      { word: '法律', reading: 'ほうりつ', meaning: '법률' },
    ],
  },
  {
    id: 'k0277', character: '律', meaning_ko: '법칙', korean_reading: '률',
    onyomi: ['リツ', 'リチ', 'レツ'], kunyomi: [],
    jlpt_level: 3, stroke_count: 9, radicals: ['彳', '聿'],
    examples: [
      { word: '法律', reading: 'ほうりつ', meaning: '법률' },
    ],
  },
  {
    id: 'k0278', character: '政', meaning_ko: '정사', korean_reading: '정',
    onyomi: ['セイ', 'ショウ'], kunyomi: ['まつりごと', 'まん'],
    jlpt_level: 3, stroke_count: 9, radicals: ['攵', '正'],
    examples: [
      { word: '政治', reading: 'せいじ', meaning: '정치' },
    ],
  },
  {
    id: 'k0279', character: '治', meaning_ko: '다스릴', korean_reading: '치',
    onyomi: ['ジ', 'チ'], kunyomi: ['おさ.める', 'おさ.まる', 'なお.る', 'なお.す'],
    jlpt_level: 3, stroke_count: 8, radicals: ['氵', '台'],
    examples: [
      { word: '政治', reading: 'せいじ', meaning: '정치' },
    ],
  },
  {
    id: 'k0280', character: '際', meaning_ko: '즈음', korean_reading: '제',
    onyomi: ['サイ'], kunyomi: ['きわ', '-ぎわ'],
    jlpt_level: 3, stroke_count: 14, radicals: ['阝', '祭'],
    examples: [
      { word: '国際', reading: 'こくさい', meaning: '국제' },
    ],
  },
  {
    id: 'k0281', character: '交', meaning_ko: '사귈', korean_reading: '교',
    onyomi: ['コウ'], kunyomi: ['まじ.わる', 'まじ.える', 'ま.じる', 'まじ.る', 'ま.ざる', 'ま.ぜる', '-か.う', 'か.わす', 'かわ.す', 'こもごも'],
    jlpt_level: 3, stroke_count: 6, radicals: ['亠', '父'],
    examples: [
      { word: '交通', reading: 'こうつう', meaning: '교통' },
    ],
  },
  {
    id: 'k0282', character: '通', meaning_ko: '통할', korean_reading: '통',
    onyomi: ['ツウ', 'ツ'], kunyomi: ['とお.る', 'とお.り', '-とお.り', '-どお.り', 'とお.す', 'とお.し', '-どお.し', 'かよ.う'],
    jlpt_level: 3, stroke_count: 10, radicals: ['辵', '甬'],
    examples: [
      { word: '交通', reading: 'こうつう', meaning: '교통' },
      { word: '通る', reading: 'とおる', meaning: '통과하다' },
    ],
  },
  {
    id: 'k0283', character: '連', meaning_ko: '이을', korean_reading: '련',
    onyomi: ['レン'], kunyomi: ['つら.なる', 'つら.ねる', 'つ.れる', '-づ.れ'],
    jlpt_level: 3, stroke_count: 10, radicals: ['辵', '車'],
    examples: [
      { word: '連絡', reading: 'れんらく', meaning: '연락' },
    ],
  },
  {
    id: 'k0284', character: '絡', meaning_ko: '얽힐', korean_reading: '락',
    onyomi: ['ラク'], kunyomi: ['から.む', 'から.まる', 'から.める'],
    jlpt_level: 3, stroke_count: 12, radicals: ['糸', '各'],
    examples: [
      { word: '連絡', reading: 'れんらく', meaning: '연락' },
    ],
  },
  {
    id: 'k0285', character: '転', meaning_ko: '구를', korean_reading: '전',
    onyomi: ['テン'], kunyomi: ['ころ.がる', 'ころ.げる', 'ころ.がす', 'ころ.ぶ', 'まろ.ぶ', 'うたた', 'うつ.る', 'くる.めく'],
    jlpt_level: 3, stroke_count: 11, radicals: ['車', '云'],
    examples: [
      { word: '運転', reading: 'うんてん', meaning: '운전' },
    ],
  },
  {
    id: 'k0286', character: '載', meaning_ko: '실을', korean_reading: '재',
    onyomi: ['サイ'], kunyomi: ['の.せる', 'の.る'],
    jlpt_level: 3, stroke_count: 13, radicals: ['車', '𢦏'],
    examples: [
      { word: '記載', reading: 'きさい', meaning: '기재' },
    ],
  },
  {
    id: 'k0287', character: '建', meaning_ko: '세울', korean_reading: '건',
    onyomi: ['ケン', 'コン'], kunyomi: ['た.てる', 'た.て', '-だ.て', 'た.つ'],
    jlpt_level: 3, stroke_count: 9, radicals: ['廴', '聿'],
    examples: [
      { word: '建物', reading: 'たてもの', meaning: '건물' },
    ],
  },
  {
    id: 'k0288', character: '設', meaning_ko: '베풀', korean_reading: '설',
    onyomi: ['セツ'], kunyomi: ['もう.ける'],
    jlpt_level: 3, stroke_count: 11, radicals: ['言', '殳'],
    examples: [
      { word: '設計', reading: 'せっけい', meaning: '설계' },
    ],
  },
  {
    id: 'k0289', character: '計', meaning_ko: '셀', korean_reading: '계',
    onyomi: ['ケイ'], kunyomi: ['はか.る', 'はか.らう'],
    jlpt_level: 3, stroke_count: 9, radicals: ['言', '十'],
    examples: [
      { word: '設計', reading: 'せっけい', meaning: '설계' },
      { word: '計画', reading: 'けいかく', meaning: '계획' },
    ],
  },
  {
    id: 'k0290', character: '役', meaning_ko: '부릴', korean_reading: '역',
    onyomi: ['ヤク', 'エキ'], kunyomi: [],
    jlpt_level: 3, stroke_count: 7, radicals: ['彳', '殳'],
    examples: [
      { word: '役に立つ', reading: 'やくにたつ', meaning: '도움이 되다' },
    ],
  },
  {
    id: 'k0291', character: '必', meaning_ko: '반드시', korean_reading: '필',
    onyomi: ['ヒツ'], kunyomi: ['かなら.ず'],
    jlpt_level: 3, stroke_count: 5, radicals: ['心'],
    examples: [
      { word: '必要', reading: 'ひつよう', meaning: '필요' },
    ],
  },
  {
    id: 'k0292', character: '要', meaning_ko: '요긴할', korean_reading: '요',
    onyomi: ['ヨウ'], kunyomi: ['い.る', 'かなめ'],
    jlpt_level: 3, stroke_count: 9, radicals: ['西', '女'],
    examples: [
      { word: '必要', reading: 'ひつよう', meaning: '필요' },
      { word: '重要', reading: 'じゅうよう', meaning: '중요' },
    ],
  },
  {
    id: 'k0293', character: '請', meaning_ko: '청할', korean_reading: '청',
    onyomi: ['セイ', 'シン', 'ショウ'], kunyomi: ['こ.う', 'う.ける'],
    jlpt_level: 3, stroke_count: 15, radicals: ['言', '青'],
    examples: [
      { word: '申請', reading: 'しんせい', meaning: '신청' },
    ],
  },
  {
    id: 'k0294', character: '求', meaning_ko: '구할', korean_reading: '구',
    onyomi: ['キュウ', 'グ'], kunyomi: ['もと.める'],
    jlpt_level: 3, stroke_count: 7, radicals: ['一', '氺'],
    examples: [
      { word: '求める', reading: 'もとめる', meaning: '구하다' },
      { word: '要求', reading: 'ようきゅう', meaning: '요구' },
    ],
  },
  {
    id: 'k0295', character: '実', meaning_ko: '열매', korean_reading: '실',
    onyomi: ['ジツ', 'シツ'], kunyomi: ['み', 'みの.る', 'まこと', 'みの', 'みち.る'],
    jlpt_level: 3, stroke_count: 8, radicals: ['宀', '貫'],
    examples: [
      { word: '実は', reading: 'じつは', meaning: '실은' },
      { word: '事実', reading: 'じじつ', meaning: '사실' },
    ],
  },
  {
    id: 'k0296', character: '際', meaning_ko: '즈음', korean_reading: '제',
    onyomi: ['サイ'], kunyomi: ['きわ', '-ぎわ'],
    jlpt_level: 3, stroke_count: 14, radicals: ['阝', '祭'],
    examples: [
      { word: '実際', reading: 'じっさい', meaning: '실제' },
    ],
  },
  {
    id: 'k0297', character: '確', meaning_ko: '확실할', korean_reading: '확',
    onyomi: ['カク', 'コウ'], kunyomi: ['たし.か', 'たし.かめる'],
    jlpt_level: 3, stroke_count: 15, radicals: ['石', '隹'],
    examples: [
      { word: '確認', reading: 'かくにん', meaning: '확인' },
    ],
  },
  {
    id: 'k0298', character: '認', meaning_ko: '알', korean_reading: '인',
    onyomi: ['ニン'], kunyomi: ['みと.める', 'したた.める'],
    jlpt_level: 3, stroke_count: 14, radicals: ['言', '忍'],
    examples: [
      { word: '確認', reading: 'かくにん', meaning: '확인' },
    ],
  },
  {
    id: 'k0299', character: '識', meaning_ko: '알', korean_reading: '식',
    onyomi: ['シキ'], kunyomi: ['し.る', 'しる.す'],
    jlpt_level: 3, stroke_count: 19, radicals: ['言', '戠'],
    examples: [
      { word: '知識', reading: 'ちしき', meaning: '지식' },
    ],
  },
  {
    id: 'k0300', character: '知', meaning_ko: '알', korean_reading: '지',
    onyomi: ['チ'], kunyomi: ['し.る', 'し.らせる'],
    jlpt_level: 3, stroke_count: 8, radicals: ['矢', '口'],
    examples: [
      { word: '知る', reading: 'しる', meaning: '알다' },
      { word: '知識', reading: 'ちしき', meaning: '지식' },
    ],
  },
];

export default kanjiN3;
