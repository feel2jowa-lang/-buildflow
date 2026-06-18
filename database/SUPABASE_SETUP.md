# Supabase 데이터베이스 설정 가이드

## 🎯 목표
BuildFlow 애플리케이션을 위한 Supabase 데이터베이스를 완전히 설정합니다.

---

## 📋 Step 1: Supabase 프로젝트 생성

### 1-1. Supabase 계정 생성
1. [https://supabase.com](https://supabase.com)에 접속
2. **Sign Up** 클릭
3. GitHub, Google, 또는 이메일로 가입
4. 계정 설정 완료

### 1-2. 새 프로젝트 생성
1. **New Project** 클릭
2. 프로젝트 정보 입력:
   - **Project Name**: `buildflow` (또는 원하는 이름)
   - **Database Password**: 강력한 비밀번호 설정 (기억해두기!)
   - **Region**: `Asia Pacific (Singapore)` 또는 가까운 지역
3. **Create new project** 클릭
4. 프로젝트가 생성될 때까지 대기 (약 2-3분)

### 1-3. API 키 확인
프로젝트 대시보드 → **Settings** → **API**에서:
- **Project URL** 복사 → `.env.local`의 `NEXT_PUBLIC_SUPABASE_URL`에 붙여넣기
- **anon public** 키 복사 → `.env.local`의 `NEXT_PUBLIC_SUPABASE_ANON_KEY`에 붙여넣기

---

## 🗄️ Step 2: 데이터베이스 스키마 생성

### 2-1. SQL Editor 열기
1. Supabase 대시보드에서 **SQL Editor** 메뉴 클릭
2. **New Query** 클릭
3. 편집 창이 열림

### 2-2. SQL 스크립트 실행

#### 방법 1: schema.sql 파일 사용 (권장)

```bash
# buildflow 폴더에서 schema.sql 파일 열기
# 파일 경로: buildflow/database/schema.sql
```

1. `schema.sql` 파일의 전체 내용 복사
2. Supabase SQL Editor에 붙여넣기
3. **Run** 버튼 클릭 (또는 `Ctrl + Enter`)
4. 다음 메시지 확인:
   ```
   ✓ 10 statements executed successfully
   ```

#### 방법 2: 부분별 실행

혹시 한 번에 실행되지 않으면, 각 테이블별로 나누어 실행합니다:

**1. users 테이블:**
```sql
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'engineer' CHECK (role IN ('admin', 'engineer')),
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON public.users(email);
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
```

**2. projects 테이블:**
```sql
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'planning'
    CHECK (status IN ('planning', 'in_progress', 'reviewing', 'completed', 'on_hold', 'risk')),
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  start_date DATE,
  end_date DATE,
  budget DECIMAL(15, 2),
  priority VARCHAR(50) NOT NULL DEFAULT 'medium'
    CHECK (priority IN ('low', 'medium', 'high')),
  team_lead_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  team_members UUID[] DEFAULT ARRAY[]::UUID[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_projects_team_lead ON public.projects(team_lead_id);
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
```

... (이런 식으로 각 테이블별로 실행)

---

## 🔐 Step 3: Row Level Security (RLS) 정책 설정

### 3-1. RLS 정책 자동 생성
위의 `schema.sql` 스크립트에서 **모든 RLS 정책이 자동으로 생성됩니다.**

### 3-2. 정책 확인
1. Supabase 대시보드 → **Table Editor** 클릭
2. 각 테이블 선택 → **Policies** 탭
3. 생성된 정책 확인:

```
✅ users:
   - "Users can view own data"
   - "Team members can view each other"
   - "Users can update own data"

✅ projects:
   - "Team can view their projects"
   - "Team lead can update project"

✅ tasks:
   - "Team can view tasks"
   - "Assignee can update task"

... (등등)
```

---

## 📁 Step 4: 스토리지 설정 (파일 업로드)

### 4-1. 스토리지 버킷 생성
1. Supabase 대시보드 → **Storage** 클릭
2. **Create a new bucket** 클릭
3. 설정:
   - **Bucket name**: `buildflow-files`
   - **Public bucket**: ✅ 활성화 (파일 공개 접근 필요)
4. **Create bucket** 클릭

### 4-2. 스토리지 구조 (권장)
버킷 내부에 폴더 구조 생성:
```
buildflow-files/
├── projects/          # 프로젝트 파일
│   └── {project_id}/
│       ├── images/
│       ├── documents/
│       └── diagrams/
├── tasks/             # 작업 파일
│   └── {task_id}/
│       ├── images/
│       └── attachments/
└── temp/              # 임시 파일
```

### 4-3. 스토리지 접근 URL
업로드된 파일은 다음 URL로 접근됩니다:
```
https://{supabase-url}/storage/v1/object/public/buildflow-files/{file-path}
```

예시:
```
https://abc123.supabase.co/storage/v1/object/public/buildflow-files/projects/uuid/images/photo.jpg
```

---

## ✅ Step 5: 설정 확인

### 5-1. 테이블 생성 확인
**Table Editor** 메뉴에서 다음 테이블들이 보여야 합니다:
- [ ] `auth.users` (Supabase 제공)
- [ ] `public.users`
- [ ] `public.projects`
- [ ] `public.milestones`
- [ ] `public.tasks`
- [ ] `public.comments`
- [ ] `public.issues`
- [ ] `public.file_uploads`
- [ ] `public.field_logs`
- [ ] `public.notifications`
- [ ] `public.activity_logs`

### 5-2. 인덱스 생성 확인
각 테이블의 **Indexes** 탭에서 인덱스 확인:
- `idx_users_email`
- `idx_projects_team_lead`
- `idx_tasks_project`
- ... (등등)

### 5-3. RLS 활성화 확인
각 테이블의 **Policies** 탭에서 정책이 활성화되어 있는지 확인

### 5-4. 스토리지 확인
**Storage** 메뉴에서 `buildflow-files` 버킷이 보여야 함

---

## 🔧 Step 6: 인증 (Authentication) 설정

### 6-1. 인증 프로바이더 활성화
1. Supabase 대시보드 → **Authentication** → **Providers**
2. 다음 프로바이더를 활성화:
   - [ ] Email (기본, 항상 활성화)
   - [ ] Google (선택)
   - [ ] GitHub (선택)

### 6-2. 이메일 템플릿 설정 (선택)
1. **Authentication** → **Email Templates**
2. Confirm signup, Reset password 등 템플릿 커스터마이징 (선택사항)

### 6-3. URL 설정
1. **Authentication** → **URL Configuration**
2. **Site URL**: `http://localhost:3000` (개발용)
3. **Redirect URLs**: 다음 URL 추가:
   ```
   http://localhost:3000/auth/callback
   http://localhost:3000/dashboard
   ```

---

## 📊 Step 7: 테스트 데이터 입력 (선택)

### 7-1. 테스트 사용자 생성
**Authentication** → **Users** 메뉴에서:
1. **Add user** 클릭
2. 테스트 사용자 정보 입력:
   - Email: `admin@buildflow.com`
   - Password: (강력한 비밀번호)
3. **Create user** 클릭

### 7-2. users 테이블에 입력
SQL Editor에서:
```sql
INSERT INTO public.users (auth_id, email, name, role)
SELECT 
  id,
  email,
  SPLIT_PART(email, '@', 1),
  'admin'
FROM auth.users
WHERE email = 'admin@buildflow.com';
```

---

## 🚀 Step 8: .env.local 업데이트

`.env.local` 파일을 다음과 같이 업데이트합니다:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://abc123.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# App Config
NEXT_PUBLIC_APP_NAME=BuildFlow
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_VERSION=0.1.0

# API Configuration
NEXT_PUBLIC_API_TIMEOUT=30000

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_SENTRY=false
```

---

## 📚 데이터베이스 스키마 개요

### users (사용자)
```
id (UUID)
├── auth_id (UUID) → auth.users.id
├── email (VARCHAR)
├── name (VARCHAR)
├── role (VARCHAR): 'admin' | 'engineer'
├── avatar_url (TEXT)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

### projects (프로젝트)
```
id (UUID)
├── name (VARCHAR)
├── description (TEXT)
├── status: 'planning' | 'in_progress' | 'reviewing' | 'completed' | 'on_hold' | 'risk'
├── progress (INTEGER): 0-100
├── start_date (DATE)
├── end_date (DATE)
├── budget (DECIMAL)
├── priority: 'low' | 'medium' | 'high'
├── team_lead_id (UUID) → users.id
├── team_members (UUID[])
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

### tasks (작업)
```
id (UUID)
├── project_id (UUID) → projects.id
├── milestone_id (UUID) → milestones.id
├── title (VARCHAR)
├── description (TEXT)
├── status: 'assigned' | 'in_progress' | 'review' | 'completed'
├── assignee_id (UUID) → users.id
├── due_date (DATE)
├── priority: 'low' | 'medium' | 'high'
├── progress (INTEGER): 0-100
├── estimated_days (INTEGER)
├── subtasks (JSONB)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

... (기타 테이블)

---

## 🐛 문제 해결

### "Permission denied" 오류
**원인**: RLS 정책이 데이터 접근을 차단
**해결책**: 
1. Supabase 콘솔에서 RLS 정책 확인
2. 정책이 맞는지 검증
3. 사용자가 해당 프로젝트에 속하는지 확인

### "Foreign key constraint failed"
**원인**: 참조하는 레코드가 없음
**해결책**: 부모 테이블에 데이터를 먼저 생성

### 스토리지 파일 접근 불가
**원인**: 버킷이 비공개 상태
**해결책**: Storage → buildflow-files → 설정에서 "Public" 활성화

---

## 📝 다음 단계

✅ Supabase 데이터베이스 설정 완료 후:
1. **Step 3**: Supabase Auth 인증 구현
2. **Step 4**: 프로젝트 관리 API 개발
3. **Step 5**: 실시간 기능 (Realtime subscriptions) 구현

---

**설정이 완료되었다면 개발을 시작할 준비가 된 것입니다! 🎉**
