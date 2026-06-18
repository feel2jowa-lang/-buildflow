'use client'

interface IssueAlertProps {
  issue: {
    id: string
    title: string
    severity: 'low' | 'medium' | 'high'
    project: string
    deadline: string
  }
}

export function IssueAlert({ issue }: IssueAlertProps) {
  const severityLabel = {
    low: '낮음',
    medium: '중간',
    high: '높음',
  }[issue.severity]

  const severityColor = {
    low: 'bg-success-100 text-success-800 dark:bg-success-900/30 dark:text-success-300',
    medium: 'bg-warning-100 text-warning-800 dark:bg-warning-900/30 dark:text-warning-300',
    high: 'bg-danger-100 text-danger-800 dark:bg-danger-900/30 dark:text-danger-300',
  }[issue.severity]

  const severityIcon = {
    low: '🟢',
    medium: '🟠',
    high: '🔴',
  }[issue.severity]

  return (
    <div className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 border-b border-gray-100 dark:border-gray-700 last:border-0">
      <span className="text-lg flex-shrink-0">{severityIcon}</span>

      <div className="flex-1">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
            {issue.title}
          </h4>
          <span className={`text-xs font-semibold px-2 py-1 rounded whitespace-nowrap ${severityColor}`}>
            {severityLabel}
          </span>
        </div>

        <div className="flex gap-4 mt-1.5 text-xs text-gray-600 dark:text-gray-400">
          <span>프로젝트: {issue.project}</span>
          <span>마감: {issue.deadline}</span>
        </div>
      </div>
    </div>
  )
}
