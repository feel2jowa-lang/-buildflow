-- BuildFlow Database Schema
-- Supabase SQL Editor에서 이 스크립트를 실행하세요

-- ============================================
-- 테이블 1: users (사용자)
-- ============================================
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
CREATE INDEX idx_users_auth_id ON public.users(auth_id);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- 사용자는 자신의 정보만 볼 수 있음
CREATE POLICY "Users can view own data" ON public.users
  FOR SELECT USING (auth.uid() = auth_id);

-- 팀원끼리는 정보를 볼 수 있음 (나중에 프로젝트 기준으로 제한 가능)
CREATE POLICY "Team members can view each other" ON public.users
  FOR SELECT USING (true);

-- 사용자는 자신의 정보만 수정 가능
CREATE POLICY "Users can update own data" ON public.users
  FOR UPDATE USING (auth.uid() = auth_id);

-- ============================================
-- 테이블 2: projects (프로젝트)
-- ============================================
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

-- 팀 리더와 팀원은 프로젝트를 볼 수 있음
CREATE POLICY "Team can view their projects" ON public.projects
  FOR SELECT USING (
    auth.uid() = team_lead_id
    OR auth.uid() = ANY(team_members)
  );

-- 팀 리더만 프로젝트 수정 가능
CREATE POLICY "Team lead can update project" ON public.projects
  FOR UPDATE USING (auth.uid() = team_lead_id);

-- ============================================
-- 테이블 3: milestones (마일스톤)
-- ============================================
CREATE TABLE IF NOT EXISTS public.milestones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  start_date DATE,
  end_date DATE,
  milestone_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_milestones_project ON public.milestones(project_id);

ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;

-- 프로젝트 팀원은 마일스톤을 볼 수 있음
CREATE POLICY "Team can view project milestones" ON public.milestones
  FOR SELECT USING (
    project_id IN (
      SELECT id FROM public.projects
      WHERE auth.uid() = team_lead_id OR auth.uid() = ANY(team_members)
    )
  );

-- ============================================
-- 테이블 4: tasks (작업)
-- ============================================
CREATE TABLE IF NOT EXISTS public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  milestone_id UUID REFERENCES public.milestones(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'assigned'
    CHECK (status IN ('assigned', 'in_progress', 'review', 'completed')),
  assignee_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  due_date DATE,
  priority VARCHAR(50) NOT NULL DEFAULT 'medium'
    CHECK (priority IN ('low', 'medium', 'high')),
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  estimated_days INTEGER,
  subtasks JSONB DEFAULT '[]'::JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_tasks_project ON public.tasks(project_id);
CREATE INDEX idx_tasks_assignee ON public.tasks(assignee_id);
CREATE INDEX idx_tasks_milestone ON public.tasks(milestone_id);

ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- 프로젝트 팀원과 담당자는 작업을 볼 수 있음
CREATE POLICY "Team can view tasks" ON public.tasks
  FOR SELECT USING (
    project_id IN (
      SELECT id FROM public.projects
      WHERE auth.uid() = team_lead_id OR auth.uid() = ANY(team_members)
    )
    OR assignee_id = auth.uid()
  );

-- 담당자는 작업 수정 가능
CREATE POLICY "Assignee can update task" ON public.tasks
  FOR UPDATE USING (assignee_id = auth.uid() OR
    project_id IN (
      SELECT id FROM public.projects WHERE auth.uid() = team_lead_id
    )
  );

-- ============================================
-- 테이블 5: comments (댓글)
-- ============================================
CREATE TABLE IF NOT EXISTS public.comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  mentions VARCHAR(255)[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_comments_task ON public.comments(task_id);
CREATE INDEX idx_comments_author ON public.comments(author_id);

ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- 팀원은 댓글을 볼 수 있음
CREATE POLICY "Team can view comments" ON public.comments
  FOR SELECT USING (
    task_id IN (
      SELECT id FROM public.tasks
      WHERE project_id IN (
        SELECT id FROM public.projects
        WHERE auth.uid() = team_lead_id OR auth.uid() = ANY(team_members)
      )
    )
  );

-- ============================================
-- 테이블 6: issues (이슈)
-- ============================================
CREATE TABLE IF NOT EXISTS public.issues (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  severity VARCHAR(50) NOT NULL
    CHECK (severity IN ('low', 'medium', 'high')),
  category VARCHAR(50) NOT NULL
    CHECK (category IN ('safety', 'quality', 'schedule', 'budget')),
  status VARCHAR(50) NOT NULL DEFAULT 'open'
    CHECK (status IN ('open', 'in_progress', 'resolved')),
  assignee_id UUID NOT NULL REFERENCES public.users(id) ON DELETE RESTRICT,
  solution TEXT,
  expected_resolution_date DATE,
  resolved_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_issues_project ON public.issues(project_id);
CREATE INDEX idx_issues_assignee ON public.issues(assignee_id);

ALTER TABLE public.issues ENABLE ROW LEVEL SECURITY;

-- 팀원은 이슈를 볼 수 있음
CREATE POLICY "Team can view issues" ON public.issues
  FOR SELECT USING (
    project_id IN (
      SELECT id FROM public.projects
      WHERE auth.uid() = team_lead_id OR auth.uid() = ANY(team_members)
    )
  );

-- ============================================
-- 테이블 7: file_uploads (파일)
-- ============================================
CREATE TABLE IF NOT EXISTS public.file_uploads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID REFERENCES public.tasks(id) ON DELETE CASCADE,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(50) NOT NULL
    CHECK (file_type IN ('image', 'document', 'diagram')),
  file_size INTEGER NOT NULL,
  file_path TEXT NOT NULL,
  uploaded_by UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_file_uploads_task ON public.file_uploads(task_id);
CREATE INDEX idx_file_uploads_project ON public.file_uploads(project_id);

ALTER TABLE public.file_uploads ENABLE ROW LEVEL SECURITY;

-- 팀원은 파일을 볼 수 있음
CREATE POLICY "Team can view files" ON public.file_uploads
  FOR SELECT USING (
    project_id IN (
      SELECT id FROM public.projects
      WHERE auth.uid() = team_lead_id OR auth.uid() = ANY(team_members)
    )
    OR task_id IN (
      SELECT id FROM public.tasks
      WHERE project_id IN (
        SELECT id FROM public.projects
        WHERE auth.uid() = team_lead_id OR auth.uid() = ANY(team_members)
      )
    )
  );

-- ============================================
-- 테이블 8: field_logs (현장 로그)
-- ============================================
CREATE TABLE IF NOT EXISTS public.field_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  logged_by UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  remaining_days INTEGER,
  issues VARCHAR(255)[],
  weather VARCHAR(50),
  temperature INTEGER,
  equipment JSONB,
  notes TEXT,
  photo_ids UUID[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_field_logs_project ON public.field_logs(project_id);
CREATE INDEX idx_field_logs_task ON public.field_logs(task_id);

ALTER TABLE public.field_logs ENABLE ROW LEVEL SECURITY;

-- 팀원은 현장 로그를 볼 수 있음
CREATE POLICY "Team can view field logs" ON public.field_logs
  FOR SELECT USING (
    project_id IN (
      SELECT id FROM public.projects
      WHERE auth.uid() = team_lead_id OR auth.uid() = ANY(team_members)
    )
  );

-- ============================================
-- 테이블 9: notifications (알림)
-- ============================================
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL
    CHECK (type IN ('mention', 'assignment', 'status_change', 'issue_alert', 'deadline')),
  title VARCHAR(255) NOT NULL,
  message TEXT,
  related_id UUID,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_notifications_user ON public.notifications(user_id);

ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- 사용자는 자신의 알림만 볼 수 있음
CREATE POLICY "Users can view own notifications" ON public.notifications
  FOR SELECT USING (user_id = auth.uid());

-- 사용자는 자신의 알림만 수정 가능
CREATE POLICY "Users can update own notifications" ON public.notifications
  FOR UPDATE USING (user_id = auth.uid());

-- ============================================
-- 테이블 10: activity_logs (활동 로그)
-- ============================================
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  action VARCHAR(255) NOT NULL,
  resource_type VARCHAR(50) NOT NULL
    CHECK (resource_type IN ('project', 'task', 'issue', 'comment', 'file')),
  resource_id UUID,
  changes JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_activity_logs_user ON public.activity_logs(user_id);
CREATE INDEX idx_activity_logs_resource ON public.activity_logs(resource_type, resource_id);

ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- 팀원은 프로젝트의 활동 로그를 볼 수 있음
CREATE POLICY "Team can view activity logs" ON public.activity_logs
  FOR SELECT USING (true);

-- ============================================
-- 함수: updated_at 자동 업데이트
-- ============================================
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 트리거 생성
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_milestones_updated_at BEFORE UPDATE ON public.milestones
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_tasks_updated_at BEFORE UPDATE ON public.tasks
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON public.comments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_issues_updated_at BEFORE UPDATE ON public.issues
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
