// Supabase 자동 생성 타입
// 실제로는 Supabase CLI로 생성: supabase gen types --lang=typescript

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          auth_id: string | null
          email: string
          name: string
          role: 'admin' | 'engineer'
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          auth_id?: string | null
          email: string
          name: string
          role?: 'admin' | 'engineer'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          auth_id?: string | null
          email?: string
          name?: string
          role?: 'admin' | 'engineer'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          name: string
          description: string | null
          status: 'planning' | 'in_progress' | 'reviewing' | 'completed' | 'on_hold' | 'risk'
          progress: number
          start_date: string | null
          end_date: string | null
          budget: number | null
          priority: 'low' | 'medium' | 'high'
          team_lead_id: string
          team_members: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          status?: 'planning' | 'in_progress' | 'reviewing' | 'completed' | 'on_hold' | 'risk'
          progress?: number
          start_date?: string | null
          end_date?: string | null
          budget?: number | null
          priority?: 'low' | 'medium' | 'high'
          team_lead_id: string
          team_members?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          status?: 'planning' | 'in_progress' | 'reviewing' | 'completed' | 'on_hold' | 'risk'
          progress?: number
          start_date?: string | null
          end_date?: string | null
          budget?: number | null
          priority?: 'low' | 'medium' | 'high'
          team_lead_id?: string
          team_members?: string[] | null
          created_at?: string
          updated_at?: string
        }
      }
      milestones: {
        Row: {
          id: string
          project_id: string
          title: string
          description: string | null
          progress: number
          start_date: string | null
          end_date: string | null
          milestone_order: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_id: string
          title: string
          description?: string | null
          progress?: number
          start_date?: string | null
          end_date?: string | null
          milestone_order?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          title?: string
          description?: string | null
          progress?: number
          start_date?: string | null
          end_date?: string | null
          milestone_order?: number
          created_at?: string
          updated_at?: string
        }
      }
      tasks: {
        Row: {
          id: string
          project_id: string
          milestone_id: string | null
          title: string
          description: string | null
          status: 'assigned' | 'in_progress' | 'review' | 'completed'
          assignee_id: string
          due_date: string | null
          priority: 'low' | 'medium' | 'high'
          progress: number
          estimated_days: number | null
          subtasks: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_id: string
          milestone_id?: string | null
          title: string
          description?: string | null
          status?: 'assigned' | 'in_progress' | 'review' | 'completed'
          assignee_id: string
          due_date?: string | null
          priority?: 'low' | 'medium' | 'high'
          progress?: number
          estimated_days?: number | null
          subtasks?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          milestone_id?: string | null
          title?: string
          description?: string | null
          status?: 'assigned' | 'in_progress' | 'review' | 'completed'
          assignee_id?: string
          due_date?: string | null
          priority?: 'low' | 'medium' | 'high'
          progress?: number
          estimated_days?: number | null
          subtasks?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          task_id: string
          author_id: string
          content: string
          mentions: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          task_id: string
          author_id: string
          content: string
          mentions?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          task_id?: string
          author_id?: string
          content?: string
          mentions?: string[] | null
          created_at?: string
          updated_at?: string
        }
      }
      issues: {
        Row: {
          id: string
          project_id: string
          title: string
          description: string | null
          severity: 'low' | 'medium' | 'high'
          category: 'safety' | 'quality' | 'schedule' | 'budget'
          status: 'open' | 'in_progress' | 'resolved'
          assignee_id: string
          solution: string | null
          expected_resolution_date: string | null
          resolved_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_id: string
          title: string
          description?: string | null
          severity: 'low' | 'medium' | 'high'
          category: 'safety' | 'quality' | 'schedule' | 'budget'
          status?: 'open' | 'in_progress' | 'resolved'
          assignee_id: string
          solution?: string | null
          expected_resolution_date?: string | null
          resolved_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          title?: string
          description?: string | null
          severity?: 'low' | 'medium' | 'high'
          category?: 'safety' | 'quality' | 'schedule' | 'budget'
          status?: 'open' | 'in_progress' | 'resolved'
          assignee_id?: string
          solution?: string | null
          expected_resolution_date?: string | null
          resolved_date?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      file_uploads: {
        Row: {
          id: string
          task_id: string | null
          project_id: string | null
          file_name: string
          file_type: 'image' | 'document' | 'diagram'
          file_size: number
          file_path: string
          uploaded_by: string
          uploaded_at: string
        }
        Insert: {
          id?: string
          task_id?: string | null
          project_id?: string | null
          file_name: string
          file_type: 'image' | 'document' | 'diagram'
          file_size: number
          file_path: string
          uploaded_by: string
          uploaded_at?: string
        }
        Update: {
          id?: string
          task_id?: string | null
          project_id?: string | null
          file_name?: string
          file_type?: 'image' | 'document' | 'diagram'
          file_size?: number
          file_path?: string
          uploaded_by?: string
          uploaded_at?: string
        }
      }
      field_logs: {
        Row: {
          id: string
          task_id: string
          project_id: string
          logged_by: string
          progress: number
          remaining_days: number | null
          issues: string[] | null
          weather: string | null
          temperature: number | null
          equipment: Json | null
          notes: string | null
          photo_ids: string[] | null
          created_at: string
        }
        Insert: {
          id?: string
          task_id: string
          project_id: string
          logged_by: string
          progress?: number
          remaining_days?: number | null
          issues?: string[] | null
          weather?: string | null
          temperature?: number | null
          equipment?: Json | null
          notes?: string | null
          photo_ids?: string[] | null
          created_at?: string
        }
        Update: {
          id?: string
          task_id?: string
          project_id?: string
          logged_by?: string
          progress?: number
          remaining_days?: number | null
          issues?: string[] | null
          weather?: string | null
          temperature?: number | null
          equipment?: Json | null
          notes?: string | null
          photo_ids?: string[] | null
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          type: 'mention' | 'assignment' | 'status_change' | 'issue_alert' | 'deadline'
          title: string
          message: string | null
          related_id: string | null
          read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: 'mention' | 'assignment' | 'status_change' | 'issue_alert' | 'deadline'
          title: string
          message?: string | null
          related_id?: string | null
          read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: 'mention' | 'assignment' | 'status_change' | 'issue_alert' | 'deadline'
          title?: string
          message?: string | null
          related_id?: string | null
          read?: boolean
          created_at?: string
        }
      }
      activity_logs: {
        Row: {
          id: string
          user_id: string
          action: string
          resource_type: 'project' | 'task' | 'issue' | 'comment' | 'file'
          resource_id: string | null
          changes: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          action: string
          resource_type: 'project' | 'task' | 'issue' | 'comment' | 'file'
          resource_id?: string | null
          changes?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          action?: string
          resource_type?: 'project' | 'task' | 'issue' | 'comment' | 'file'
          resource_id?: string | null
          changes?: Json | null
          created_at?: string
        }
      }
    }
    Views: Record<string, unknown>
    Functions: Record<string, unknown>
    Enums: Record<string, unknown>
  }
}
