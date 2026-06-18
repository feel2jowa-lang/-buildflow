# Step 2: Supabase 데이터베이스 설계 & 테이블 생성 - 완료 체크리스트

## ✅ 이 파일이 생성되었습니다

### 📁 생성된 파일 (4개)

```
database/
├── schema.sql                 # 모든 테이블 생성 SQL 스크립트
├── SUPABASE_SETUP.md         # 상세 설정 가이드 (Step-by-Step)
├── README.md                 # 데이터베이스 정보 및 쿼리 예제
└── (이 파일)
```

### 📋 생성된 코드 (1개)

```
src/lib/types/database.types.ts    # Supabase 데이터베이스 TypeScript 타입
```

---

## 🚀 실행 단계 (5-10분 소요)

### 단계 1️⃣: Supabase 프로젝트 생성 (2분)
- [ ] [https://supabase.com](https://supabase.com) 방문
- [ ] 계정 생성 또는 로그인
- [ ] **New Project** 클릭
- [ ] 프로젝트 정보 입력:
  - **Name**: buildflow
  - **Database Password**: (강력한 비밀번호)
  - **Region**: Asia Pacific (Singapore)
- [ ] **Create new project** 클릭
- [ ] 프로젝트 생성 대기 (약 2-3분)

### 단계 2️⃣: API 키 수집 (1분)
- [ ] Supabase 대시보드 → **Settings** → **API**
- [ ] **Project URL** 복사
- [ ] **anon public** 키 복사
- [ ] `.env.local` 파일에 붙여넣기:
  ```env
  NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
  NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
  ```

### 단계 3️⃣: SQL 스크립트 실행 (2-3분)
- [ ] Supabase 대시보드 → **SQL Editor** 열기
- [ ] **New Query** 클릭
- [ ] `database/schema.sql` 파일 전체 복사
- [ ] SQL Editor에 붙여넣기
- [ ] **Run** 버튼 클릭 (또는 `Ctrl + Enter`)
- [ ] 완료 메시지 확인:
  ```
  ✓ 10 statements executed successfully
  ```

### 단계 4️⃣: 테이블 생성 확인 (1-2분)
- [ ] **Table Editor** 메뉴 클릭
- [ ] 다음 테이블들이 보이는지 확인:
  - [ ] users
  - [ ] projects
  - [ ] milestones
  - [ ] tasks
  - [ ] comments
  - [ ] issues
  - [ ] file_uploads
  - [ ] field_logs
  - [ ] notifications
  - [ ] activity_logs

### 단계 5️⃣: 스토리지 설정 (1-2분)
- [ ] Supabase 대시보드 → **Storage** 메뉴
- [ ] **Create a new bucket** 클릭
- [ ] 설정:
  - [ ] **Bucket name**: buildflow-files
  - [ ] **Public bucket**: ✅ 활성화
- [ ] **Create bucket** 클릭

---

## 📊 생성된 테이블 정보

### 테이블 1: users (사용자)
```sql
- id (UUID, 기본 키)
- auth_id (Supabase Auth 연결)
- email (이메일)
- name (이름)
- role (admin | engineer)
- avatar_url (프로필 사진)
- created_at, updated_at (타임스탬프)
```

### 테이블 2: projects (프로젝트)
```sql
- id, name, description
- status (planning | in_progress | reviewing | completed | on_hold | risk)
- progress (0-100%)
- start_date, end_date
- budget
- priority (low | medium | high)
- team_lead_id, team_members[]
```

### 테이블 3: milestones (마일스톤)
```sql
- id, project_id
- title, description
- progress (0-100%)
- start_date, end_date
- milestone_order
```

### 테이블 4: tasks (작업)
```sql
- id, project_id, milestone_id
- title, description
- status (assigned | in_progress | review | completed)
- assignee_id
- due_date, priority
- progress (0-100%), estimated_days
- subtasks (JSON)
```

### 테이블 5: comments (댓글)
```sql
- id, task_id
- author_id
- content
- mentions[]
```

### 테이블 6: issues (이슈)
```sql
- id, project_id
- title, description
- severity (low | medium | high)
- category (safety | quality | schedule | budget)
- status (open | in_progress | resolved)
- assignee_id
- solution, expected_resolution_date, resolved_date
```

### 테이블 7: file_uploads (파일)
```sql
- id, task_id, project_id
- file_name, file_type (image | document | diagram)
- file_size, file_path
- uploaded_by, uploaded_at
```

### 테이블 8: field_logs (현장 로그)
```sql
- id, task_id, project_id
- logged_by
- progress, remaining_days
- issues[], weather, temperature
- equipment (JSON)
- notes, photo_ids[]
```

### 테이블 9: notifications (알림)
```sql
- id, user_id
- type (mention | assignment | status_change | issue_alert | deadline)
- title, message
- related_id
- read (boolean)
```

### 테이블 10: activity_logs (활동 로그)
```sql
- id, user_id
- action
- resource_type (project | task | issue | comment | file)
- resource_id
- changes (JSON)
```

---

## 🔐 Row Level Security (RLS) 정책

모든 테이블에 RLS가 자동으로 적용되었습니다:

✅ **users**
- Users can view own data
- Team members can view each other
- Users can update own data

✅ **projects**
- Team can view their projects
- Team lead can update project

✅ **tasks**
- Team can view tasks
- Assignee can update task

✅ **issues**
- Team can view issues

✅ **comments**
- Team can view comments

✅ **file_uploads**
- Team can view files

✅ **field_logs**
- Team can view field logs

✅ **notifications**
- Users can view own notifications
- Users can update own notifications

✅ **activity_logs**
- Team can view activity logs

---

## 📈 생성된 인덱스

성능 최적화를 위한 인덱스:

```
✅ idx_users_email
✅ idx_users_auth_id
✅ idx_projects_team_lead
✅ idx_milestones_project
✅ idx_tasks_project
✅ idx_tasks_assignee
✅ idx_tasks_milestone
✅ idx_comments_task
✅ idx_comments_author
✅ idx_issues_project
✅ idx_issues_assignee
✅ idx_file_uploads_task
✅ idx_file_uploads_project
✅ idx_field_logs_project
✅ idx_field_logs_task
✅ idx_notifications_user
✅ idx_activity_logs_user
✅ idx_activity_logs_resource
```

---

## 🔄 자동 업데이트 트리거

`updated_at` 필드가 자동으로 갱신되는 테이블:

```
✅ users
✅ projects
✅ milestones
✅ tasks
✅ comments
✅ issues
```

---

## 📦 스토리지 설정 완료

**Bucket**: `buildflow-files` (공개)

### 파일 URL 형식
```
https://{project-id}.supabase.co/storage/v1/object/public/buildflow-files/{path}
```

### 권장 폴더 구조
```
buildflow-files/
├── projects/
│   └── {project-id}/
│       ├── images/
│       ├── documents/
│       └── diagrams/
├── tasks/
│   └── {task-id}/
│       ├── images/
│       └── attachments/
└── temp/
```

---

## ✨ 데이터 검증

각 테이블의 데이터를 확인하려면 SQL Editor에서:

### 테이블 행 개수 확인
```sql
SELECT 
  'users' as table_name, COUNT(*) as row_count FROM public.users
UNION ALL
SELECT 'projects', COUNT(*) FROM public.projects
UNION ALL
SELECT 'tasks', COUNT(*) FROM public.tasks
-- 등등...
```

### RLS 정책 확인
1. **Table Editor** → 각 테이블 선택
2. **Policies** 탭 확인
3. 정책이 활성화되어 있는지 확인 (✅ 체크마크)

### 인덱스 확인
1. **Table Editor** → 각 테이블 선택
2. **Indexes** 탭 확인
3. 생성된 인덱스 목록 확인

---

## 📝 TypeScript 타입

자동으로 생성된 TypeScript 타입:

```typescript
// database.types.ts에서 import
import type { Database } from '@/lib/types/database.types'

// 사용 예제
type Users = Database['public']['Tables']['users']['Row']
type ProjectInsert = Database['public']['Tables']['projects']['Insert']
type TaskUpdate = Database['public']['Tables']['tasks']['Update']
```

---

## 🎯 다음 단계 (Step 3)

### Step 3: Supabase Auth 구현 (예상 3-4시간)

- [ ] Supabase Auth 설정
- [ ] 회원가입 페이지 구현
- [ ] 로그인 페이지 구현
- [ ] 로그아웃 기능
- [ ] 세션 관리
- [ ] 보호된 라우트 (middleware)

---

## 🐛 트러블슈팅

### "Schema already exists" 오류
**해결**: 다시 실행하면 `IF NOT EXISTS` 때문에 안전합니다.

### "Permission denied" RLS 오류
**확인**:
1. 사용자가 `auth.users`에 등록되어 있는가?
2. RLS 정책이 올바르게 설정되어 있는가?
3. `users` 테이블에 해당 사용자 레코드가 있는가?

### 파일 업로드 불가
**확인**:
1. Storage → buildflow-files 버킷이 **Public**인가?
2. 파일 크기가 10MB 이하인가?
3. 네트워크 연결이 안정적인가?

---

## 📚 유용한 링크

- [Supabase 문서](https://supabase.com/docs)
- [RLS 가이드](https://supabase.com/docs/guides/auth/row-level-security)
- [Storage 가이드](https://supabase.com/docs/guides/storage)
- [PostgreSQL 문서](https://www.postgresql.org/docs/)

---

## ✅ 최종 확인 리스트

- [ ] Supabase 프로젝트 생성 완료
- [ ] API 키를 `.env.local`에 입력
- [ ] SQL 스크립트 실행 완료
- [ ] 10개 테이블이 모두 생성됨
- [ ] RLS 정책이 활성화됨
- [ ] 인덱스가 생성됨
- [ ] Storage 버킷 (buildflow-files) 생성 완료
- [ ] TypeScript 타입 파일 생성됨

---

## 🎉 완료!

**Step 2: Supabase 데이터베이스 설계 & 테이블 생성이 완료되었습니다!**

다음 단계로 진행할 준비가 되었습니다:

```bash
# buildflow 디렉토리에서
npm run dev

# http://localhost:3000에서 앱 실행 확인
```

**Step 3**에서는 Supabase Auth를 구현하여 사용자 인증을 추가합니다.

---

**마지막 업데이트**: 2026년 6월 18일
**다음 예정 날짜**: Step 3 (Supabase Auth 구현)
