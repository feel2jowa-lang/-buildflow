'use client'

interface ProjectCardProps {
  project: {
    id: string
    name: string
    status: string
    progress: number
    endDate: string
    assignee: string
    issues: number
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  const statusLabel = {
    planning: '계획',
    in_progress: '진행중',
    reviewing: '검수중',
    completed: '완료',
    on_hold: '보류',
    risk: '리스크',
  }[project.status] || project.status

  const statusColor = {
    planning: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    in_progress: 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300',
    reviewing: 'bg-warning-100 text-warning-800 dark:bg-warning-900/30 dark:text-warning-300',
    completed: 'bg-success-100 text-success-800 dark:bg-success-900/30 dark:text-success-300',
    on_hold: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    risk: 'bg-danger-100 text-danger-800 dark:bg-danger-900/30 dark:text-danger-300',
  }[project.status] || 'bg-gray-100 text-gray-800'

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-subtle hover:shadow-medium transition duration-200 cursor-pointer">
      {/* 헤더 */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
            {project.name}
          </h3>
        </div>
        <span
          className={`ml-4 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${statusColor}`}
        >
          {statusLabel}
        </span>
      </div>

      {/* 진행률 */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
            진행률
          </span>
          <span className="text-sm font-bold text-gray-900 dark:text-white">
            {project.progress}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-primary-600 to-secondary-500 h-2.5 rounded-full transition-all duration-500 shadow-subtle"
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
      </div>

      {/* 메타데이터 */}
      <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-500 mb-1">담당자</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {project.assignee}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-500 mb-1">마감일</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {project.endDate}
          </p>
        </div>
      </div>

      {/* 리스크 경고 */}
      {project.issues > 0 && (
        <div className="px-3 py-2 bg-danger-50 dark:bg-danger-900/20 rounded-lg flex items-center gap-2">
          <span className="text-lg">⚠️</span>
          <span className="text-xs font-semibold text-danger-700 dark:text-danger-300">
            {project.issues}개 리스크 발견
          </span>
        </div>
      )}
    </div>
  )
}
