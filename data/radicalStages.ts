/**
 * Radical Categories for Graph View Tabs
 * Groups radicals by semantic meaning for intuitive learning
 */

export interface RadicalCategory {
  id: string;
  name: string;      // Tab display name (Korean)
  radicals: string[]; // Radical characters
}

export const radicalCategories: RadicalCategory[] = [
  { id: 'numbers', name: '숫자', radicals: ['一', '二', '八', '十'] },
  { id: 'sky', name: '하늘', radicals: ['日', '月', '雨', '風'] },
  { id: 'earth', name: '땅', radicals: ['山', '川', '土', '石', '田'] },
  { id: 'elements', name: '원소', radicals: ['水', '火', '木', '金'] },
  { id: 'face', name: '얼굴', radicals: ['口', '目', '耳', '首'] },
  { id: 'body', name: '몸', radicals: ['手', '足', '心', '身', '骨'] },
  { id: 'people', name: '사람', radicals: ['人', '女', '子', '父'] },
  { id: 'animals', name: '동물', radicals: ['牛', '犬', '馬', '鳥', '魚'] },
  { id: 'plants', name: '식물', radicals: ['木', '竹', '米', '艸'] },
  { id: 'tools', name: '도구', radicals: ['刀', '弓', '車', '門'] },
  { id: 'colors', name: '색깔', radicals: ['白', '赤', '青', '黒'] },
  { id: 'language', name: '언어', radicals: ['言', '文', '音'] },
];

export default radicalCategories;
