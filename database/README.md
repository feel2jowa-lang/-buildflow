# BuildFlow 데이터베이스 설정

이 폴더에는 BuildFlow의 데이터베이스 스키마와 설정 가이드가 포함되어 있습니다.

## 📁 파일 구조

```
database/
├── schema.sql                 # Supabase SQL 스크립트 (모든 테이블)
├── SUPABASE_SETUP.md         # Supabase 설정 가이드 (Step-by-Step)
├── README.md                 # 이 파일
└── migrations/               # 마이그레이션 파일 (추후 추가)
```

## 🚀 빠른 시작

### Step 1: Supabase 프로젝트 생성
1. [https://supabase.com](https://supabase.com)에 접속
2. **New Project** 클릭
3. 프로젝트 설정 완료

### Step 2: SQL 스크립트 실행
1. Supabase 콘솔 → **SQL Editor** 열기
2. `schema.sql` 파일의 전체 내용 복사
3. SQL Editor에 붙여넣기
4. **Run** 클릭

### Step 3: 환경 변수 업데이트
```bash
# .env.local 파일 업데이트
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

## 📊 데이터베이스 테이블

### 1. users (사용자)
- 사용자 정보 저장
- auth.users와 연결
- 역할 기반 접근 제어 (RBAC)

### 2. projects (프로젝트)
- 프로젝트 메타데이터
- 진행률 추적
- 팀 멤버 관리

### 3. milestones (마일스톤)
- 프로젝트 단계별 목표
- 일정 추적

### 4. tasks (작업)
- 개별 업무 항목
- 상태 관리
- 담당자 할당

### 5. comments (댓글)
- 작업 관련 토론
- @멘션 지원

### 6. issues (이슈)
- 문제/리스크 추적
- 심각도/카테고리 분류

### 7. file_uploads (파일)
- 파일 메타데이터
- 저장소 연결

### 8. field_logs (현장 로그)
- 현장 진행 상황 기록
- 기상/장비 상태

### 9. notifications (알림)
- 사용자 알림
- 읽음 상태 추적

### 10. activity_logs (활동 로그)
- 모든 변경사항 기록
- 감사 추적

## 🔐 Row Level Security (RLS)

모든 테이블에 RLS가 활성화되어 있습니다:
- 사용자는 자신의 데이터만 접근 가능
- 팀원은 프로젝트 데이터 접근 가능
- 팀 리더는 관리 권한 보유

## 📦 스토리지 설정

**Bucket**: `buildflow-files`

### 파일 URL 형식
```
https://{supabase-url}/storage/v1/object/public/buildflow-files/{path}
```

### 권장 폴더 구조
```
buildflow-files/
├── projects/{project_id}/
│   ├── images/
│   ├── documents/
│   └── diagrams/
├── tasks/{task_id}/
│   ├── images/
│   └── attachments/
└── temp/
```

## 🔗 외래 키 관계

```
users (기본)
  ├─→ projects (team_lead_id)
  ├─→ tasks (assignee_id)
  ├─→ issues (assignee_id)
  ├─→ comments (author_id)
  ├─→ file_uploads (uploaded_by)
  ├─→ field_logs (logged_by)
  └─→ activity_logs (user_id)

projects
  ├─→ milestones (project_id)
  ├─→ tasks (project_id)
  ├─→ issues (project_id)
  ├─→ file_uploads (project_id)
  └─→ field_logs (project_id)

milestones
  └─→ tasks (milestone_id)

tasks
  ├─→ comments (task_id)
  └─→ field_logs (task_id)
```

## 🏗️ 데이터베이스 인덱스

성능 최적화를 위한 인덱스:
- `idx_users_email` - 사용자 검색
- `idx_projects_team_lead` - 프로젝트 필터링
- `idx_tasks_project` - 작업 조회
- `idx_tasks_assignee` - 담당자별 작업
- `idx_issues_project` - 이슈 필터링
- `idx_field_logs_project` - 로그 조회
- `idx_notifications_user` - 알림 조회
- `idx_activity_logs_user` - 활동 로그

## 🔄 자동 업데이트 트리거

다음 테이블은 `updated_at`이 자동으로 갱신됩니다:
- users
- projects
- milestones
- tasks
- comments
- issues

## 🧪 테스트 데이터 (선택사항)

```sql
-- 테스트 사용자 생성
INSERT INTO public.users (auth_id, email, name, role)
VALUES (
  '550e8400-e29b-41d4-a716-446655440000',
  'test@buildflow.com',
  'Test User',
  'engineer'
);

-- 테스트 프로젝트 생성
INSERT INTO public.projects (name, description, team_lead_id, status, progress)
VALUES (
  'Test Project',
  'Test description',
  (SELECT id FROM public.users LIMIT 1),
  'in_progress',
  50
);
```

## 📝 마이그레이션

새로운 테이블이나 컬럼을 추가할 때:
1. `migrations/` 폴더에 파일 생성
2. SQL 스크립트 작성
3. Supabase에서 실행
4. Git에 커밋

마이그레이션 파일 네이밍:
```
migrations/
├── 001_create_initial_schema.sql
├── 002_add_storage_metadata.sql
└── 003_create_activity_logs.sql
```

## 🔍 자주 하는 쿼리

### 팀원 목록 조회
```sql
SELECT u.* FROM public.users u
JOIN public.projects p ON u.id = ANY(p.team_members)
WHERE p.id = 'project-id';
```

### 마감 임박 작업
```sql
SELECT * FROM public.tasks
WHERE due_date <= CURRENT_DATE + INTERVAL '7 days'
AND status != 'completed'
ORDER BY due_date ASC;
```

### 오픈 이슈 조회
```sql
SELECT * FROM public.issues
WHERE status != 'resolved'
ORDER BY severity DESC, created_at DESC;
```

### 사용자 활동 로그
```sql
SELECT * FROM public.activity_logs
WHERE user_id = 'user-id'
ORDER BY created_at DESC
LIMIT 50;
```

## 🆘 문제 해결

### RLS 정책으로 인한 접근 거부
- 사용자가 프로젝트 팀에 속하는지 확인
- 정책 조건 재검토
- 필요시 정책 수정 (SQL Editor)

### 외래 키 제약 실패
- 부모 테이블의 레코드 먼저 생성
- 참조 ID가 정확한지 확인

### 성능 저하
- 인덱스 생성 상태 확인
- 쿼리 최적화 (EXPLAIN 사용)
- Supabase 대시보드의 성능 메트릭 확인

## 📚 참고 자료

- [Supabase 문서](https://supabase.com/docs)
- [PostgreSQL 공식 문서](https://www.postgresql.org/docs/)
- [RLS 가이드](https://supabase.com/docs/guides/auth/row-level-security)
- [Storage 가이드](https://supabase.com/docs/guides/storage)

---

**다음 단계**: Step 3에서 Supabase Auth를 구현합니다.
