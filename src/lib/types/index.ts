// 사용자
export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'engineer'
  avatar?: string
  createdAt: string
  updatedAt: string
}

// 프로젝트
export interface Project {
  id: string
  name: string
  description: string
  status: 'planning' | 'in_progress' | 'reviewing' | 'completed' | 'on_hold' | 'risk'
  progress: number // 0-100
  startDate: string
  endDate: string
  budget?: number
  priority: 'low' | 'medium' | 'high'
  teamLead: string // user ID
  team: string[] // user IDs
  createdAt: string
  updatedAt: string
}

// 마일스톤
export interface Milestone {
  id: string
  projectId: string
  title: string
  description: string
  progress: number // 0-100
  startDate: string
  endDate: string
  order: number
  createdAt: string
  updatedAt: string
}

// 작업
export interface Task {
  id: string
  projectId: string
  milestoneId?: string
  title: string
  description: string
  status: 'assigned' | 'in_progress' | 'review' | 'completed'
  assignee: string // user ID
  dueDate: string
  priority: 'low' | 'medium' | 'high'
  progress: number // 0-100
  estimatedDays: number
  attachments: string[] // file IDs
  subtasks: Subtask[]
  comments: Comment[]
  createdAt: string
  updatedAt: string
}

// 서브태스크
export interface Subtask {
  id: string
  title: string
  completed: boolean
}

// 댓글
export interface Comment {
  id: string
  taskId: string
  authorId: string
  content: string
  mentions: string[] // @username mentions
  createdAt: string
  updatedAt: string
}

// 이슈
export interface Issue {
  id: string
  projectId: string
  title: string
  description: string
  severity: 'low' | 'medium' | 'high'
  category: 'safety' | 'quality' | 'schedule' | 'budget'
  status: 'open' | 'in_progress' | 'resolved'
  assignee: string // user ID
  solution: string
  expectedResolutionDate: string
  resolvedDate?: string
  createdAt: string
  updatedAt: string
}

// 파일
export interface FileUpload {
  id: string
  taskId?: string
  projectId?: string
  fileName: string
  fileType: 'image' | 'document' | 'diagram'
  fileSize: number
  url: string
  uploadedBy: string // user ID
  uploadedAt: string
}

// 현장 로그
export interface FieldLog {
  id: string
  taskId: string
  projectId: string
  loggedBy: string // user ID
  progress: number
  remainingDays: number
  issues: string[]
  weather: 'sunny' | 'cloudy' | 'rainy' | 'snowy'
  temperature?: number
  equipment: {
    crane: 'operating' | 'waiting' | 'broken'
    pumpCar: 'operating' | 'waiting' | 'broken'
    concreteMixer: 'operating' | 'waiting' | 'broken'
  }
  notes: string
  photos: FileUpload[]
  createdAt: string
  updatedAt: string
}

// 알림
export interface Notification {
  id: string
  userId: string
  type: 'mention' | 'assignment' | 'status_change' | 'issue_alert' | 'deadline'
  title: string
  message: string
  relatedId: string // task/project/issue ID
  read: boolean
  createdAt: string
}

// 활동 로그
export interface ActivityLog {
  id: string
  userId: string
  action: string
  resourceType: 'project' | 'task' | 'issue' | 'comment'
  resourceId: string
  changes?: Record<string, unknown>
  createdAt: string
}
