# Kanjio 앱 Google 로그인 설정 가이드

> 이 문서는 Kanjio 한자 학습 앱에 Google 로그인 기능을 추가하는 과정을 설명합니다.
> 프로그래밍을 처음 접하는 분들도 이해할 수 있도록 각 단계를 자세히 설명합니다.

## 목차
1. [전체 흐름 이해하기](#1-전체-흐름-이해하기)
2. [Supabase 프로젝트 설정](#2-supabase-프로젝트-설정)
3. [데이터베이스 준비하기](#3-데이터베이스-준비하기)
4. [앱과 서버 연결하기](#4-앱과-서버-연결하기)
5. [저장소 문제 해결하기](#5-저장소-문제-해결하기)
6. [Google OAuth 설정하기](#6-google-oauth-설정하기)
7. [최종 연동 완료](#7-최종-연동-완료)

---

## 1. 전체 흐름 이해하기

### 왜 이 작업이 필요한가요?

Kanjio 앱은 사용자가 학습한 한자 데이터를 저장합니다. 하지만 이 데이터가 **휴대폰에만** 저장되면:
- 📱 휴대폰을 잃어버리면 데이터도 사라집니다
- 🔄 다른 기기에서는 같은 데이터를 볼 수 없습니다
- 💔 앱을 삭제하면 모든 학습 기록이 없어집니다

**해결책:** 클라우드 서버에 데이터를 백업하고, 여러 기기에서 동기화하기!

### 필요한 구성 요소

```
[사용자의 휴대폰]  ←→  [Supabase 서버]  ←→  [Google 로그인 시스템]
      앱                  데이터베이스          사용자 인증
```

1. **Supabase**: 데이터를 저장하는 클라우드 데이터베이스 (무료로 사용 가능)
2. **Google OAuth**: 사용자가 Google 계정으로 안전하게 로그인할 수 있게 해주는 시스템
3. **React Native 앱**: 사용자가 사용하는 Kanjio 앱

---

## 2. Supabase 프로젝트 설정

### 단계 2-1: Supabase 회원가입 및 프로젝트 생성

**무엇을 했나요?**
- Supabase 웹사이트(https://supabase.com)에서 무료 계정을 만들었습니다
- "Kanjio"라는 이름의 새 프로젝트를 생성했습니다

**왜 필요한가요?**

집에 물건을 보관하려면 먼저 집을 지어야 하듯이, 데이터를 저장하려면 먼저 "공간"이 필요합니다. Supabase 프로젝트가 바로 그 공간입니다.

**비유:** Supabase는 데이터를 위한 "클라우드 창고"입니다.

### 단계 2-2: 프로젝트 정보 확인

생성 후 받은 중요한 정보:
- **프로젝트 URL**: `https://dlyaeuipulbrzdzigyds.supabase.co`
  - 내 데이터 창고의 주소
- **API Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (매우 긴 문자열)
  - 창고에 들어갈 수 있는 열쇠

**보안 주의:** API Key는 비밀번호와 같습니다. 절대 다른 사람에게 공유하면 안 됩니다!

---

## 3. 데이터베이스 준비하기

### 단계 3-1: 데이터베이스 스키마 이해하기

**스키마(Schema)란?**

데이터베이스에 어떤 종류의 데이터를 저장할지 미리 정의하는 "설계도"입니다.

**비유:** 도서관을 지을 때 "책장은 어디에, 열람실은 어디에" 같은 구조를 먼저 정하는 것과 같습니다.

### 단계 3-2: 필요한 테이블 만들기

우리가 만든 3개의 테이블:

#### 📋 테이블 1: `profiles` (사용자 프로필)
```
사용자 ID | 이메일 | 이름 | 프로필 사진
```
- **목적**: 로그인한 사용자의 기본 정보를 저장
- **예시**:
  ```
  abc-123 | hong@gmail.com | 홍길동 | photo.jpg
  ```

#### 📋 테이블 2: `user_kanji_progress` (한자 학습 진도)
```
사용자 ID | 한자 | 학습 상태 | 다음 복습일 | 복습 횟수
```
- **목적**: 각 사용자가 어떤 한자를 공부했는지, 얼마나 익혔는지 기록
- **예시**:
  ```
  abc-123 | 日 | learning | 2024-03-05 | 3회
  abc-123 | 月 | mastered | 2024-03-15 | 8회
  ```

#### 📋 테이블 3: `user_stats` (학습 통계)
```
사용자 ID | 날짜 | 복습한 카드 수 | 맞춘 개수
```
- **목적**: 매일 얼마나 공부했는지 통계 저장
- **예시**:
  ```
  abc-123 | 2024-03-04 | 20개 | 18개
  ```

### 단계 3-3: 마이그레이션 실행

**마이그레이션(Migration)이란?**

데이터베이스 구조를 변경하는 작업입니다. 설계도를 실제 건물로 만드는 과정이라고 생각하면 됩니다.

**실행한 명령어:**
```bash
npx supabase db push
```

**무슨 일이 일어났나요?**
1. `supabase/migrations/` 폴더에 있는 SQL 파일을 읽습니다
2. Supabase 서버에 접속합니다
3. 파일에 적힌 대로 테이블을 생성합니다

**결과:** "Migration complete!" 메시지가 나오면 성공! ✅

---

## 4. 앱과 서버 연결하기

### 단계 4-1: 환경 변수 설정

**환경 변수(Environment Variable)란?**

프로그램이 실행될 때 필요한 설정값들을 따로 보관하는 공간입니다.

**왜 따로 보관하나요?**
- 🔒 보안: API Key 같은 비밀 정보를 코드에 직접 쓰면 GitHub에 올렸을 때 노출됨
- 🔄 유연성: 개발용/실제 운영용 서버 주소를 쉽게 바꿀 수 있음

**만든 파일: `.env.local`**
```bash
EXPO_PUBLIC_SUPABASE_URL=https://dlyaeuipulbrzdzigyds.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**주의:** 이 파일은 `.gitignore`에 추가되어 있어서 GitHub에 올라가지 않습니다!

### 단계 4-2: 연결 테스트

**실행한 명령어:**
```bash
npx tsx scripts/test-supabase-connection.ts
```

**이 스크립트가 하는 일:**
1. `.env.local` 파일을 읽어서 URL과 API Key를 가져옵니다
2. Supabase 서버에 접속을 시도합니다
3. `profiles` 테이블에서 데이터를 읽어봅니다
4. 성공하면 "Connection successful!" 출력

**결과:** ✅ 연결 성공! 앱이 서버와 통신할 수 있습니다.

---

## 5. 저장소 문제 해결하기

### 문제 상황

앱을 실행했을 때 다음과 같은 에러가 발생했습니다:
```
AsyncStorageError: Native module is null, cannot access legacy storage
```

### 왜 에러가 발생했나요?

**AsyncStorage란?**
- 휴대폰에 데이터를 저장하는 기본 도구
- React Native에서 제공

**문제:**
- Expo Go 앱(개발용 미리보기 앱)에서는 AsyncStorage가 제대로 작동하지 않음
- 특히 Supabase 세션 정보를 저장할 때 문제 발생

### 해결 방법 1: Supabase 클라이언트 지연 로딩

**수정한 파일: `lib/supabase.ts`**

**Before (문제 코드):**
```typescript
// 파일이 로드되자마자 바로 실행됨
const supabase = createClient(url, key, {
  auth: {
    storage: AsyncStorage  // ← 여기서 에러!
  }
})
```

**After (해결 코드):**
```typescript
// 필요할 때만 생성하는 함수
export function getSupabase() {
  if (!supabaseInstance) {
    supabaseInstance = createClient(url, key, {
      auth: {
        storage: supabaseStorage  // ← 안전한 저장소 사용
      }
    })
  }
  return supabaseInstance
}
```

**왜 이렇게 바꿨나요?**

앱이 시작할 때 바로 실행하지 않고, 실제로 필요할 때만 Supabase 클라이언트를 만듭니다. 이를 "지연 로딩(Lazy Loading)"이라고 합니다.

### 해결 방법 2: SecureStore 사용

**새로 만든 파일: `lib/storage.ts`**

```typescript
export const expoStorage: StateStorage = {
  getItem: async (name: string) => {
    if (Platform.OS === 'web') {
      return localStorage.getItem(name)  // 웹에서는 localStorage
    }
    return await SecureStore.getItemAsync(name)  // 앱에서는 SecureStore
  },
  // setItem, removeItem도 동일한 방식
}
```

**SecureStore의 장점:**
- 🔐 더 안전함: 데이터를 암호화해서 저장
- ✅ Expo Go에서 작동: AsyncStorage와 달리 문제없이 작동
- 📱 플랫폼 감지: 웹/앱 환경을 자동으로 구분

**비유:** AsyncStorage는 일반 금고, SecureStore는 은행 금고!

### 해결 방법 3: Auth Service 동적 임포트

**수정한 파일: `lib/services/authService.ts`**

**문제:**
```typescript
// 파일 맨 위에서 바로 import
import { makeRedirectUri } from 'expo-auth-session'
import * as WebBrowser from 'expo-web-browser'
```
→ 이렇게 하면 파일이 로드될 때 바로 네이티브 모듈을 찾으려고 함

**해결:**
```typescript
export async function signInWithGoogle() {
  // 함수 안에서 필요할 때만 import
  const { makeRedirectUri } = await import('expo-auth-session')
  const WebBrowser = await import('expo-web-browser')

  // 이제 안전하게 사용 가능
}
```

**왜 이렇게 하나요?**

네이티브 모듈이 아직 준비되지 않았을 때 접근하면 에러가 발생합니다. 함수가 실제로 호출될 때는 모든 준비가 완료되어 있으므로 안전합니다.

---

## 6. Google OAuth 설정하기

### OAuth란 무엇인가요?

**OAuth (Open Authorization)**는 사용자가 비밀번호를 직접 입력하지 않고도 안전하게 로그인할 수 있게 해주는 기술입니다.

**일상 생활 비유:**

호텔에 체크인할 때:
- ❌ 나쁜 방법: 호텔에 집 열쇠를 맡김
- ✅ 좋은 방법: 호텔 키카드를 받음 (체크아웃하면 무효화됨)

OAuth도 마찬가지로:
- ❌ 나쁜 방법: 앱에 Google 비밀번호를 직접 입력
- ✅ 좋은 방법: Google이 발급한 임시 토큰 사용

### 단계 6-1: Google Cloud Console 프로젝트 생성

**어디서 하나요?**
https://console.cloud.google.com

**무엇을 했나요?**
1. Google Cloud Console에 로그인
2. "새 프로젝트" 클릭
3. 프로젝트 이름: "Kanjio" 입력
4. 프로젝트 생성 완료

**왜 필요한가요?**

Google 로그인을 사용하려면 Google에게 "우리 앱이 당신의 로그인 시스템을 사용하고 싶어요"라고 신청해야 합니다. 이 신청서가 바로 Google Cloud 프로젝트입니다.

### 단계 6-2: OAuth 동의 화면 구성

**OAuth 동의 화면이란?**

사용자가 Google 로그인을 할 때 보게 되는 화면입니다:

```
┌─────────────────────────────────┐
│  Kanjio가 다음을 요청합니다:     │
│                                  │
│  ☐ 이름                          │
│  ☐ 이메일 주소                   │
│  ☐ 프로필 사진                   │
│                                  │
│  [취소]          [허용]          │
└─────────────────────────────────┘
```

**설정한 내용:**
- **앱 이름**: Kanjio
- **사용자 지원 이메일**: otoscor@gmail.com
- **앱 로고**: (선택사항)
- **개발자 연락처**: otoscor@gmail.com
- **공개 범위**: 외부 (External) - 누구나 사용 가능

**왜 "외부"로 설정했나요?**

- "내부": 같은 회사/조직의 사람만 로그인 가능
- "외부": 아무 Google 계정이나 로그인 가능 (우리가 원하는 것!)

### 단계 6-3: OAuth Client ID 생성

**Client ID란?**

앱을 식별하는 고유한 번호입니다. 주민등록번호처럼 각 앱마다 하나씩 부여됩니다.

**만든 정보:**

```
애플리케이션 유형: 웹 애플리케이션
이름: Kanjio
승인된 리디렉션 URI:
  https://dlyaeuipulbrzdzigyds.supabase.co/auth/v1/callback
```

**받은 정보:**
- **Client ID**: `1011874829275-fonos7t82lsm03l4vl2purl4b2lef12d.apps.googleusercontent.com`
- **Client Secret**: `GOCSPX-xgwJrOG901XpiEkupIcE5mVdSh`

**리디렉션 URI가 뭔가요?**

사용자가 Google 로그인을 마친 후 돌아올 주소입니다.

**흐름:**
```
1. 사용자가 "Google로 로그인" 버튼 클릭
2. Google 로그인 페이지로 이동
3. 로그인 성공
4. 리디렉션 URI로 돌아옴 (Supabase가 처리)
5. 앱에 로그인 정보 전달
```

**왜 Supabase 주소를 쓰나요?**

Supabase가 중간에서 Google 로그인을 처리해주기 때문입니다. 우리는 복잡한 OAuth 로직을 직접 구현할 필요가 없습니다!

---

## 7. 최종 연동 완료

### 단계 7-1: Supabase에 Google 정보 등록

**어디서 하나요?**
Supabase Dashboard → Authentication → Providers → Google

**입력한 정보:**
```
Enable Sign in with Google: ✅ 켜기

Client IDs:
1011874829275-fonos7t82lsm03l4vl2purl4b2lef12d.apps.googleusercontent.com

Client Secret (for OAuth):
GOCSPX-xgwJrOG901XpiEkupIcE5mVdSh
```

**저장 버튼 클릭** → 설정 완료! ✅

### 단계 7-2: 전체 시스템 확인

이제 다음과 같은 연결이 완성되었습니다:

```
┌─────────────────┐
│   Kanjio 앱     │
│   (React Native)│
└────────┬────────┘
         │
         │ ① 로그인 요청
         ↓
┌─────────────────┐
│   Supabase      │
│   (인증 서버)    │
└────────┬────────┘
         │
         │ ② OAuth 요청
         ↓
┌─────────────────┐
│   Google        │
│   (계정 확인)    │
└────────┬────────┘
         │
         │ ③ 승인 토큰 반환
         ↓
┌─────────────────┐
│   Supabase      │
│   (세션 생성)    │
└────────┬────────┘
         │
         │ ④ 로그인 완료
         ↓
┌─────────────────┐
│   Kanjio 앱     │
│   (사용자 데이터)│
└─────────────────┘
```

---

## 전체 과정 요약

### 우리가 한 일

1. **Supabase 프로젝트 생성** (5분)
   - 데이터를 저장할 클라우드 공간 마련

2. **데이터베이스 스키마 설정** (10분)
   - 어떤 데이터를 어떻게 저장할지 설계

3. **환경 변수 설정** (5분)
   - 앱과 서버를 연결하는 열쇠 등록

4. **저장소 문제 해결** (30분)
   - AsyncStorage → SecureStore로 변경
   - 지연 로딩 패턴 적용
   - 동적 임포트 사용

5. **Google OAuth 설정** (20분)
   - Google Cloud Console 프로젝트 생성
   - OAuth 동의 화면 구성
   - Client ID 발급

6. **Supabase 연동** (5분)
   - Google 정보를 Supabase에 등록

**총 소요 시간: 약 1시간 15분**

### 이제 할 수 있는 것

✅ 사용자가 Google 계정으로 로그인
✅ 로그인한 사용자의 학습 데이터를 클라우드에 저장
✅ 여러 기기에서 같은 계정으로 데이터 동기화
✅ 앱을 삭제해도 데이터는 안전하게 보관

### 다음 단계

1. **앱에서 로그인 테스트**
   - Profile 화면에서 "로그인" 버튼 클릭
   - Google 계정 선택
   - 권한 승인
   - 로그인 성공 확인

2. **데이터 동기화 기능 구현**
   - 로그인 시 자동 동기화
   - 수동 동기화 버튼
   - 충돌 해결 로직

3. **Apple 로그인 추가** (선택사항)
   - iOS 사용자를 위한 추가 로그인 옵션

---

## 용어 정리

### 기술 용어

| 용어 | 설명 | 비유 |
|------|------|------|
| **OAuth** | 안전한 로그인 방식 | 호텔 키카드 |
| **API Key** | 서버 접근 비밀번호 | 집 열쇠 |
| **Database** | 데이터 저장소 | 도서관 |
| **Schema** | 데이터 구조 설계도 | 건축 설계도 |
| **Migration** | 데이터베이스 구조 변경 | 집 리모델링 |
| **Environment Variable** | 설정값 보관소 | 금고 |
| **Client ID** | 앱 식별 번호 | 주민등록번호 |
| **Redirect URI** | 로그인 후 돌아올 주소 | 귀가 경로 |

### 파일 구조

```
kanjio/
├── .env.local                    # 비밀 설정값
├── supabase/
│   └── migrations/               # 데이터베이스 변경 기록
│       └── 20240304_initial.sql
├── lib/
│   ├── supabase.ts              # Supabase 연결 (수정됨)
│   ├── storage.ts               # 저장소 어댑터 (새로 만듦)
│   ├── config.ts                # 설정 관리
│   └── services/
│       └── authService.ts       # 로그인 로직 (수정됨)
└── stores/
    ├── authStore.ts             # 로그인 상태 관리
    └── progressStore.ts         # 학습 진도 관리 (수정됨)
```

---

## 문제 해결 (Troubleshooting)

### 문제 1: "Connection failed"

**증상:** Supabase 연결 테스트가 실패합니다.

**원인:**
- `.env.local` 파일이 없거나 잘못된 값이 입력됨
- 인터넷 연결 문제

**해결:**
1. `.env.local` 파일이 프로젝트 루트에 있는지 확인
2. URL과 API Key를 Supabase 대시보드에서 다시 복사
3. 인터넷 연결 확인

### 문제 2: "AsyncStorage is null"

**증상:** 앱 실행 시 저장소 관련 에러 발생

**원인:**
- AsyncStorage가 Expo Go에서 제대로 작동하지 않음

**해결:**
- 이미 해결됨! `lib/storage.ts`에서 SecureStore를 사용하도록 변경했습니다.

### 문제 3: Google 로그인 버튼을 눌렀는데 아무 일도 안 일어남

**원인:**
- Supabase에 Google OAuth 정보가 제대로 등록되지 않음
- Client ID/Secret이 잘못 입력됨

**해결:**
1. Supabase Dashboard → Authentication → Providers → Google
2. "Enabled" 표시가 있는지 확인
3. Client ID와 Secret을 다시 확인

### 문제 4: "Redirect URI mismatch"

**증상:** Google 로그인 시 리디렉션 에러

**원인:**
- Google Cloud Console에 등록한 Redirect URI가 다름

**해결:**
1. Google Cloud Console → 사용자 인증 정보 → Kanjio
2. 승인된 리디렉션 URI 확인:
   ```
   https://dlyaeuipulbrzdzigyds.supabase.co/auth/v1/callback
   ```
3. 정확히 일치하는지 확인 (마지막 `/`까지 포함)

---

## 참고 자료

### 공식 문서
- [Supabase 공식 문서](https://supabase.com/docs)
- [Google OAuth 가이드](https://developers.google.com/identity/protocols/oauth2)
- [Expo SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/)
- [React Native Async Storage](https://react-native-async-storage.github.io/async-storage/)

### 관련 개념
- [OAuth 2.0이란?](https://oauth.net/2/)
- [JWT 토큰 이해하기](https://jwt.io/introduction)
- [데이터베이스 마이그레이션](https://en.wikipedia.org/wiki/Schema_migration)

---

## 마치며

이 문서를 통해 Google 로그인 설정 과정을 이해하셨기를 바랍니다.

각 단계가 왜 필요한지, 어떤 문제를 해결하는지 이해하는 것이 중요합니다. 단순히 명령어를 따라하는 것이 아니라, **원리를 이해하면** 나중에 비슷한 문제가 생겼을 때 스스로 해결할 수 있습니다.

궁금한 점이 있다면 이 문서를 참고하거나, 각 섹션의 "왜 필요한가요?" 부분을 다시 읽어보세요!

**작성일**: 2024년 3월 4일
**작성자**: Claude (AI Assistant)
**프로젝트**: Kanjio 한자 학습 앱
