'use client'

interface TeamMember {
  name: string
  tasks: number
  load: 'low' | 'medium' | 'high'
}

export function TeamLoadChart() {
  const teamMembers: TeamMember[] = [
    { name: '박현장', tasks: 5, load: 'high' },
    { name: '김신입', tasks: 2, load: 'low' },
    { name: '정은주', tasks: 1, load: 'low' },
  ]

  const getLoadColor = (load: 'low' | 'medium' | 'high') => {
    return {
      low: 'bg-success-500',
      medium: 'bg-warning-500',
      high: 'bg-danger-500',
    }[load]
  }

  const getLoadLabel = (load: 'low' | 'medium' | 'high') => {
    return {
      low: '적음',
      medium: '보통',
      high: '높음',
    }[load]
  }

  const maxTasks = Math.max(...teamMembers.map((m) => m.tasks), 1)

  return (
    <div className="space-y-4">
      {teamMembers.map((member, index) => (
        <div key={index} className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {member.name}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {member.tasks}개
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                  member.load === 'low'
                    ? 'bg-success-100 text-success-800 dark:bg-success-900/30 dark:text-success-300'
                    : member.load === 'medium'
                      ? 'bg-warning-100 text-warning-800 dark:bg-warning-900/30 dark:text-warning-300'
                      : 'bg-danger-100 text-danger-800 dark:bg-danger-900/30 dark:text-danger-300'
                }`}
              >
                {getLoadLabel(member.load)}
              </span>
            </div>
          </div>

          {/* 막대 차트 */}
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className={`${getLoadColor(member.load)} h-3 rounded-full transition-all duration-500`}
              style={{ width: `${(member.tasks / maxTasks) * 100}%` }}
            ></div>
          </div>
        </div>
      ))}

      {/* 범례 */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-3">
          작업량 기준
        </p>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-success-500"></div>
            <span className="text-xs text-gray-600 dark:text-gray-400">적음 (0-2)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-warning-500"></div>
            <span className="text-xs text-gray-600 dark:text-gray-400">보통 (3-4)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-danger-500"></div>
            <span className="text-xs text-gray-600 dark:text-gray-400">높음 (5+)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
