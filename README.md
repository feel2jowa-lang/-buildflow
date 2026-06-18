# BuildFlow - KEPCO 토건운영부 현장관리 웹앱

KEPCO 경기본부 토건운영부를 위한 스마트 업무관리 플랫폼입니다.

## 🎯 개요

BuildFlow는 건설 현장 업무를 효율적으로 관리하기 위해 설계된 웹 애플리케이션입니다.

- **실시간 대시보드**: 모든 프로젝트 상태를 한눈에 파악
- **현장 로깅**: 30초 내 현장 진행상황 업로드
- **팀 협업**: @멘션과 실시간 댓글로 효율적인 소통
- **자동 리포트**: 일일/주간/월간 보고서 자동 생성

## 🚀 빠른 시작

### 사전 요구사항

- Node.js 18+ 또는 20+
- npm 또는 yarn
- Supabase 계정

### 설치

1. 프로젝트 디렉토리로 이동:

```bash
cd buildflow
```

2. 의존성 설치:

```bash
npm install
```

3. 환경 변수 설정:

```bash
# .env.local 파일 수정
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. 개발 서버 실행:

```bash
npm run dev
```

5. 브라우저에서 열기:

```
http://localhost:3000
```

## 📁 프로젝트 구조

```
buildflow/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # 인증 페이지
│   │   ├── (dashboard)/        # 대시보드 페이지
│   │   └── api/                # API 라우트
│   ├── components/             # 재사용 컴포넌트
│   │   ├── ui/                 # shadcn/ui 컴포넌트
│   │   ├── layout/             # 레이아웃 컴포넌트
│   │   └── dashboard/          # 대시보드 컴포넌트
│   ├── lib/                    # 유틸리티 함수
│   │   ├── types/              # TypeScript 타입
│   │   ├── hooks/              # Custom Hooks
│   │   ├── utils/              # 헬퍼 함수
│   │   └── constants/          # 상수 정의
│   ├── store/                  # Zustand 상태 관리
│   └── styles/                 # 전역 스타일
├── public/                     # 정적 파일
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🛠️ 기술 스택

### Frontend

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3
- **UI Library**: shadcn/ui
- **Icons**: Lucide React
- **State Management**: Zustand
- **Data Fetching**: React Query (TanStack Query)
- **Drag & Drop**: @dnd-kit
- **Charts**: Recharts
- **Calendar**: React Big Calendar

### Backend

- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Real-time**: Supabase Realtime
- **File Storage**: Supabase Storage

### Deployment

- **Hosting**: Vercel
- **CDN**: Vercel Edge Network

## 📚 개발 로드맵

### Phase 1: MVP (4주) ✅ 현재

- [x] 프로젝트 초기화 & 환경 설정
- [ ] 사용자 인증 (Supabase Auth)
- [ ] 프로젝트 대시보드
- [ ] 개별 프로젝트 상세 페이지
- [ ] Kanban Board (드래그 드롭)
- [ ] 작업 CRUD
- [ ] 담당자 지정 & 실시간 알림
- [ ] 파일 업로드
- [ ] 기본 현장 로깅
- [ ] Vercel 배포

### Phase 2: 현장 특화 (3주)

- [ ] 현장 로깅 고도화
- [ ] 이슈 추적 시스템
- [ ] 오프라인 지원
- [ ] 실시간 협업 (댓글, @멘션)
- [ ] 활동 피드
- [ ] 다크모드

### Phase 3: 보고 & 분석 (3주)

- [ ] 자동 리포트 생성
- [ ] PDF 내보내기
- [ ] Excel 내보내기
- [ ] 고급 필터링

### Phase 4: 팀 관리 & 고도화 (2주)

- [ ] 팀 관리 기능
- [ ] 활동 로그 & 감사 추적
- [ ] 생산성 통계
- [ ] 캘린더 뷰

## 🔧 유용한 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start

# 타입 체크
npm run type-check

# ESLint 실행
npm run lint
```

## 📝 환경 변수

프로젝트 실행을 위해 다음 환경 변수를 설정해야 합니다:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# App Config
NEXT_PUBLIC_APP_NAME=BuildFlow
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_VERSION=0.1.0
```

## 🤝 기여하기

이 프로젝트에 기여하고 싶으신 분은:

1. 이 저장소를 Fork 합니다
2. 기능 브랜치를 만듭니다 (`git checkout -b feature/AmazingFeature`)
3. 변경사항을 커밋합니다 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 Push 합니다 (`git push origin feature/AmazingFeature`)
5. Pull Request를 엽니다

## 📄 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.

## 📧 문의

질문이나 제안이 있으신 경우:

- 📧 Email: buildflow@kepco.com
- 💬 Issues: GitHub Issues로 버그를 보고합니다

---

**개발 시작일**: 2026년 6월 25일  
**현재 단계**: Step 1 - 프로젝트 초기화 & 환경 설정
