# BuildFlow - Step 1 설정 완료 가이드

## ✅ Step 1: 프로젝트 초기화 & 환경 설정 완료

다음의 모든 항목이 자동으로 생성되었습니다:

### 📦 생성된 파일 & 폴더

#### 설정 파일
- ✅ `package.json` - 프로젝트 의존성 및 스크립트
- ✅ `tsconfig.json` - TypeScript 설정
- ✅ `next.config.js` - Next.js 설정
- ✅ `tailwind.config.ts` - Tailwind CSS 설정
- ✅ `postcss.config.js` - PostCSS 설정
- ✅ `.eslintrc.json` - ESLint 설정
- ✅ `.env.local` - 환경 변수 (개발용)
- ✅ `.env.example` - 환경 변수 템플릿
- ✅ `.gitignore` - Git 무시 파일

#### 소스 코드
- ✅ `src/app/layout.tsx` - 루트 레이아웃
- ✅ `src/app/page.tsx` - 홈페이지
- ✅ `src/styles/globals.css` - 전역 스타일
- ✅ `src/styles/variables.css` - CSS 변수
- ✅ `src/lib/types/index.ts` - TypeScript 타입 정의
- ✅ `src/lib/supabase.ts` - Supabase 클라이언트
- ✅ `src/lib/utils/helpers.ts` - 유틸리티 함수
- ✅ `src/lib/constants/app.ts` - 상수 정의
- ✅ `src/store/authStore.ts` - 인증 상태 관리
- ✅ `src/store/uiStore.ts` - UI 상태 관리

#### 폴더 구조
- ✅ `src/app/(auth)/` - 인증 페이지 디렉토리
- ✅ `src/app/(dashboard)/` - 대시보드 페이지 디렉토리
- ✅ `src/app/api/` - API 라우트 디렉토리
- ✅ `src/components/` - 컴포넌트 디렉토리
- ✅ `src/lib/hooks/` - Custom Hooks 디렉토리
- ✅ `src/lib/utils/` - 유틸리티 함수 디렉토리
- ✅ `src/lib/constants/` - 상수 디렉토리
- ✅ `src/store/` - Zustand 스토어 디렉토리
- ✅ `public/` - 정적 파일 디렉토리

#### 문서
- ✅ `README.md` - 프로젝트 개요 및 사용법
- ✅ `SETUP.md` - 이 파일

---

## 🚀 다음 단계: 로컬 환경에서 설정하기

### 1단계: buildflow 폴더로 이동

```bash
cd buildflow
```

### 2단계: 의존성 설치

```bash
npm install
```

또는 yarn을 사용하는 경우:

```bash
yarn install
```

**설치 시간**: 약 2-3분 (인터넷 속도에 따라 다름)

### 3단계: 환경 변수 설정

`.env.local` 파일을 열고 Supabase 정보로 업데이트합니다:

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Supabase 정보 얻기:**
1. [Supabase](https://supabase.com)에 로그인
2. 새 프로젝트 생성 또는 기존 프로젝트 선택
3. 프로젝트 설정 → API 메뉴에서:
   - Project URL을 `NEXT_PUBLIC_SUPABASE_URL`에 복사
   - anon public key를 `NEXT_PUBLIC_SUPABASE_ANON_KEY`에 복사

### 4단계: 개발 서버 실행

```bash
npm run dev
```

**출력:**
```
> buildflow@0.1.0 dev
> next dev

▲ Next.js 14.0.0
- Local:        http://localhost:3000
- Environments: .env.local

✓ Ready in 1.5s
```

### 5단계: 브라우저에서 열기

```
http://localhost:3000
```

---

## 📋 필수 패키지 확인

설치된 주요 패키지:

| 패키지 | 버전 | 용도 |
|--------|------|------|
| Next.js | ^14.0.0 | React 프레임워크 |
| React | ^18.3.1 | UI 라이브러리 |
| TypeScript | ^5 | 정적 타입 체크 |
| Tailwind CSS | ^3.3.0 | 유틸리티 CSS |
| Supabase | ^2.38.0 | 백엔드 서비스 |
| Zustand | ^4.4.1 | 상태 관리 |
| React Query | ^5.28.0 | 데이터 페칭 |
| Lucide React | ^0.344.0 | 아이콘 라이브러리 |

---

## 🛠️ 유용한 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start

# 타입 체크
npm run type-check

# ESLint 검사
npm run lint
```

---

## 📚 프로젝트 구조 가이드

```
buildflow/
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── (auth)/              # 인증 관련 페이지
│   │   │   ├── login/           # 로그인 페이지
│   │   │   ├── signup/          # 회원가입 페이지
│   │   │   └── invite/          # 초대 페이지
│   │   ├── (dashboard)/         # 대시보드 페이지
│   │   │   ├── dashboard/       # 메인 대시보드
│   │   │   ├── projects/        # 프로젝트 목록/상세
│   │   │   ├── tasks/           # 작업 관리
│   │   │   ├── issues/          # 이슈 추적
│   │   │   ├── logging/         # 현장 로깅
│   │   │   ├── gallery/         # 갤러리
│   │   │   ├── reports/         # 보고서
│   │   │   ├── team/            # 팀 관리
│   │   │   └── settings/        # 설정
│   │   ├── api/                 # API 라우트
│   │   ├── layout.tsx           # 루트 레이아웃
│   │   └── page.tsx             # 홈페이지
│   ├── components/              # 재사용 컴포넌트
│   │   ├── ui/                  # UI 컴포넌트
│   │   ├── layout/              # 레이아웃 컴포넌트
│   │   ├── dashboard/           # 대시보드 컴포넌트
│   │   └── common/              # 공통 컴포넌트
│   ├── lib/                     # 라이브러리 & 유틸리티
│   │   ├── types/               # TypeScript 타입
│   │   ├── hooks/               # Custom Hooks
│   │   ├── utils/               # 헬퍼 함수
│   │   ├── constants/           # 상수
│   │   └── supabase.ts          # Supabase 클라이언트
│   ├── store/                   # Zustand 상태 관리
│   │   ├── authStore.ts         # 인증 상태
│   │   ├── uiStore.ts           # UI 상태
│   │   └── projectStore.ts      # 프로젝트 상태 (추후 추가)
│   └── styles/                  # 전역 스타일
│       ├── globals.css          # 전역 CSS
│       └── variables.css        # CSS 변수
├── public/                      # 정적 파일
├── .env.local                   # 환경 변수
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

---

## 🔑 주요 설정 요약

### TypeScript
- **엄격한 타입 검사** 활성화
- **절대 경로**: `@/*` = `./src/*`

### Tailwind CSS
- **커스텀 색상**: primary, secondary, success, warning, danger, risk
- **다크모드**: class 방식 지원
- **반응형**: mobile-first 설계

### Next.js
- **App Router** 사용 (Pages Router 아님)
- **최적화**: Image, Font 자동 최적화
- **성능**: SWC 기반 컴파일

---

## 🐛 문제 해결

### npm install 실패

**증상**: `npm install` 중 오류 발생

**해결책**:
```bash
# npm 캐시 삭제
npm cache clean --force

# node_modules 삭제
rm -r node_modules package-lock.json

# 다시 설치
npm install
```

### 포트 3000이 이미 사용 중

**증상**: `Error: listen EADDRINUSE: address already in use :::3000`

**해결책**:
```bash
# 다른 포트 사용
npm run dev -- -p 3001
```

### Supabase 연결 실패

**증상**: `Missing Supabase environment variables` 오류

**해결책**:
1. `.env.local` 파일이 존재하는지 확인
2. Supabase URL과 키가 정확히 입력되었는지 확인
3. 파일 저장 후 개발 서버 재시작 (`Ctrl+C` → `npm run dev`)

---

## 📝 다음 단계: Step 2 준비

Step 1 완료 후, 다음은 **Step 2: Supabase 데이터베이스 설정**입니다.

**예상 작업:**
- Supabase에서 테이블 생성 (users, projects, tasks, issues 등)
- Row Level Security (RLS) 정책 설정
- Realtime 구독 설정

---

## ✨ 완료 체크리스트

프로젝트가 실행되려면 다음을 확인하세요:

- [ ] buildflow 폴더로 이동함
- [ ] `npm install` 완료 (node_modules 폴더 생성됨)
- [ ] `.env.local` 파일에 Supabase 정보 입력
- [ ] `npm run dev` 실행
- [ ] 브라우저에서 `http://localhost:3000` 접속
- [ ] 홈페이지가 정상적으로 로드됨

---

**모든 준비가 완료되었습니다! 🎉**

이제 `npm run dev`를 실행하여 개발을 시작할 수 있습니다.

질문이 있으시면 README.md를 참고하세요.
