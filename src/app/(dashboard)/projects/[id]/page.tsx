'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import { useProjects } from '@/lib/hooks/useProjects'
import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { ArrowLeft, Calendar, Users, DollarSign } from 'lucide-react'
import Link from 'next/link'

function ProjectDetailContent() {
  const params = useParams()
  const projectId = params.id as string
  const { projects, loading } = useProjects()
  const [project, setProject] = useState<any>(null)

  useEffect(() => {
    const found = projects.find((p) => p.id === projectId)
    setProject(found)
  }, [projectId, projects])

  if (loading || !project) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  const statusLabel = {
    planning: '계획',
    in_progress: '진행중',
    reviewing: '검수중',
    completed: '완료',
    on_hold: '보류',
    risk: '리스크',
  }[project.status] || project.status

  const statusColor = {
    planning: 'bg-gray-100 text-gray-800',
    in_progress: 'bg-blue-100 text-blue-800',
    reviewing: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-green-100 text-green-800',
    on_hold: 'bg-gray-100 text-gray-800',
    risk: 'bg-red-100 text-red-800',
  }[project.status] || 'bg-gray-100 text-gray-800'

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto p-6 space-y-6">
            {/* 뒤로가기 버튼 */}
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-3 py-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              프로젝트 목록으로
            </Link>

            {/* 헤더 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {project.name}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      {project.description || '설명 없음'}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-full font-semibold text-sm ${statusColor}`}>
                    {statusLabel}
                  </span>
                </div>
              </div>

              {/* 진행률 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    전체 진행률
                  </span>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {project.progress}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary-600 to-secondary-500 h-4 rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* 메타 정보 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold mb-1">
                    팀장
                  </p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {project.team_lead ? '담당자' : '-'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    시작일
                  </p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {project.start_date ? new Date(project.start_date).toLocaleDateString('ko-KR') : '-'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    마감일
                  </p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {project.end_date ? new Date(project.end_date).toLocaleDateString('ko-KR') : '-'}
                  </p>
                </div>
                {project.budget && (
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 uppercase font-semibold mb-1 flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      예산
                    </p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {project.budget.toLocaleString()}원
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* 마일스톤 탭 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                마일스톤
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                마일스톤 기능은 Phase 2에서 구현됩니다.
              </p>
            </div>

            {/* 작업 탭 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                관련 작업
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                작업 목록은 Phase 2에서 구현됩니다.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default function ProjectDetailPage() {
  return (
    <ProtectedRoute>
      <ProjectDetailContent />
    </ProtectedRoute>
  )
}
