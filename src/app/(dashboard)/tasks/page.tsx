'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import { useTasks } from '@/lib/hooks/useTasks'
import { useState } from 'react'
import { Plus, CheckCircle2 } from 'lucide-react'

const statuses = ['assigned', 'in_progress', 'review', 'completed']
const statusLabels = {
  assigned: '할당됨',
  in_progress: '진행 중',
  review: '검토 대기',
  completed: '완료',
}

const statusColors = {
  assigned: 'bg-gray-100 text-gray-800',
  in_progress: 'bg-blue-100 text-blue-800',
  review: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-green-100 text-green-800',
}

function TasksContent() {
  const { tasks, loading } = useTasks()
  const [filter, setFilter] = useState('all')

  const getTasksByStatus = (status: string) => {
    return tasks.filter((task) => task.status === status)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* 헤더 */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  작업 관리
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  총 {tasks.length}개의 작업
                </p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition duration-200 shadow-md">
                <Plus className="w-5 h-5" />
                새 작업
              </button>
            </div>

            {/* Kanban Board */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {statuses.map((status) => (
                <div
                  key={status}
                  className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 min-h-96 flex flex-col"
                >
                  <div className="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="font-bold text-gray-900 dark:text-white text-sm">
                      {statusLabels[status as keyof typeof statusLabels]}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {getTasksByStatus(status).length}개
                    </p>
                  </div>

                  <div className="space-y-3 flex-1">
                    {getTasksByStatus(status).map((task) => (
                      <div
                        key={task.id}
                        className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-md transition cursor-move"
                      >
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-2 line-clamp-2">
                          {task.title}
                        </h4>

                        <div className="flex justify-between items-center text-xs mb-3">
                          <span className="text-gray-600 dark:text-gray-400">
                            {task.assignee || '미할당'}
                          </span>
                          <span>
                            {task.priority === 'high'
                              ? '🔴'
                              : task.priority === 'medium'
                                ? '🟠'
                                : '🟡'}
                          </span>
                        </div>

                        {task.due_date && (
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            마감: {task.due_date}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  {getTasksByStatus(status).length === 0 && (
                    <div className="flex items-center justify-center h-32 text-gray-400 dark:text-gray-500">
                      <p className="text-sm">작업 없음</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default function TasksPage() {
  return (
    <ProtectedRoute>
      <TasksContent />
    </ProtectedRoute>
  )
}
