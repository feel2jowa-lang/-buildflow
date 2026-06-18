// 앱 설정
export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'BuildFlow'
export const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION || '0.1.0'
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

// 상태 정의
export const PROJECT_STATUSES = {
  PLANNING: 'planning',
  IN_PROGRESS: 'in_progress',
  REVIEWING: 'reviewing',
  COMPLETED: 'completed',
  ON_HOLD: 'on_hold',
  RISK: 'risk',
} as const

export const TASK_STATUSES = {
  ASSIGNED: 'assigned',
  IN_PROGRESS: 'in_progress',
  REVIEW: 'review',
  COMPLETED: 'completed',
} as const

export const ISSUE_STATUSES = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  RESOLVED: 'resolved',
} as const

// 우선순위
export const PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
} as const

// 심각도
export const SEVERITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
} as const

// 이슈 카테고리
export const ISSUE_CATEGORIES = {
  SAFETY: 'safety',
  QUALITY: 'quality',
  SCHEDULE: 'schedule',
  BUDGET: 'budget',
} as const

// 역할
export const ROLES = {
  ADMIN: 'admin',
  ENGINEER: 'engineer',
} as const

// 기상 상태
export const WEATHER_CONDITIONS = {
  SUNNY: 'sunny',
  CLOUDY: 'cloudy',
  RAINY: 'rainy',
  SNOWY: 'snowy',
} as const

// 장비 상태
export const EQUIPMENT_STATUSES = {
  OPERATING: 'operating',
  WAITING: 'waiting',
  BROKEN: 'broken',
} as const

// 파일 타입
export const FILE_TYPES = {
  IMAGE: 'image',
  DOCUMENT: 'document',
  DIAGRAM: 'diagram',
} as const

// 알림 타입
export const NOTIFICATION_TYPES = {
  MENTION: 'mention',
  ASSIGNMENT: 'assignment',
  STATUS_CHANGE: 'status_change',
  ISSUE_ALERT: 'issue_alert',
  DEADLINE: 'deadline',
} as const

// 페이지 경로
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  PROJECTS: '/projects',
  TASKS: '/tasks',
  ISSUES: '/issues',
  LOGGING: '/logging',
  GALLERY: '/gallery',
  REPORTS: '/reports',
  TEAM: '/team',
  SETTINGS: '/settings',
} as const

// API 타임아웃
export const API_TIMEOUT = process.env.NEXT_PUBLIC_API_TIMEOUT ? parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT) : 30000

// 페이지 크기
export const PAGE_SIZE = 20
export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB

// 색상 맵핑
export const STATUS_COLORS = {
  [PROJECT_STATUSES.PLANNING]: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
  [PROJECT_STATUSES.IN_PROGRESS]: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  [PROJECT_STATUSES.REVIEWING]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  [PROJECT_STATUSES.COMPLETED]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  [PROJECT_STATUSES.ON_HOLD]: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  [PROJECT_STATUSES.RISK]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
} as const

export const PRIORITY_COLORS = {
  [PRIORITIES.LOW]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  [PRIORITIES.MEDIUM]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  [PRIORITIES.HIGH]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
} as const

export const SEVERITY_COLORS = {
  [SEVERITIES.LOW]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  [SEVERITIES.MEDIUM]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  [SEVERITIES.HIGH]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
} as const
