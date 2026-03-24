# Kanjio - 프로젝트 컨텍스트

## PRD
이 프로젝트의 모든 요구사항, 기술 스택, 디자인 가이드라인은 `PRD.md`에 정의되어 있다.
코드를 작성하기 전에 반드시 PRD.md를 읽고 따를 것.

## 핵심 규칙
- **언어**: 코드 주석과 변수명은 영어, UI 텍스트는 한국어
- **기술 스택**: PRD 섹션 3에 명시된 스택만 사용 (React Native Expo, Skia, Reanimated, Supabase, Zustand, Lucide Icons)
- **디자인**: PRD 섹션 9의 디자인 가이드라인을 엄격히 따를 것 (슬레이트+민트 색상, Linear 스타일 UI, 카드형 노드)
- **디자인 레퍼런스**: Linear (전체 UI 패턴) + Obsidian (그래프 UX 패턴)
- **데이터**: KanjiDic2/KanjiVG 오픈 데이터 사용 (CC BY-SA 라이선스, 출처 명시 필요)

## 프로젝트 구조 컨벤션
- Expo Router 기반 파일 시스템 라우팅
- 기능별 폴더 구조 (features/graph, features/review, features/profile)
- 공유 컴포넌트는 components/, 유틸리티는 lib/
- 타입 정의는 types/
- 한자 데이터는 data/
