'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'

interface ProgressCardProps {
  label: string
  value: string
  trend: string
  color: 'blue' | 'green' | 'orange' | 'red'
}

export function ProgressCard({ label, value, trend, color }: ProgressCardProps) {
  const bgColor = {
    blue: 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800',
    green: 'bg-success-50 dark:bg-success-900/20 border-success-200 dark:border-success-800',
    orange: 'bg-warning-50 dark:bg-warning-900/20 border-warning-200 dark:border-warning-800',
    red: 'bg-danger-50 dark:bg-danger-900/20 border-danger-200 dark:border-danger-800',
  }

  const textColor = {
    blue: 'text-primary-600 dark:text-primary-400',
    green: 'text-success-600 dark:text-success-400',
    orange: 'text-warning-600 dark:text-warning-400',
    red: 'text-danger-600 dark:text-danger-400',
  }

  const trendIsPositive = trend.startsWith('+')
  const trendIcon = trendIsPositive ? (
    <TrendingUp className="w-4 h-4" />
  ) : (
    <TrendingDown className="w-4 h-4" />
  )

  return (
    <div
      className={`${bgColor[color]} border rounded-lg p-6 shadow-subtle hover:shadow-medium transition duration-200`}
    >
      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
        {label}
      </p>

      <div className="mt-3 flex items-end justify-between">
        <span className="text-3xl font-bold text-gray-900 dark:text-white">
          {value}
        </span>

        <div className={`flex items-center gap-1 ${textColor[color]} font-semibold`}>
          {trendIcon}
          <span className="text-sm">{trend}</span>
        </div>
      </div>
    </div>
  )
}
