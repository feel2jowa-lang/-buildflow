'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import { ProjectCard } from '@/components/dashboard/ProjectCard'
import { useProjects } from '@/lib/hooks/useProjects'
import { Plus } from 'lucide-react'
import Link from 'next/link'

function ProjectsContent() {
  const { projects, loading } = useProjects()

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
                  프로젝트
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  총 {projects.length}개의 프로젝트
                </p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition duration-200 shadow-md">
                <Plus className="w-5 h-5" />
                새 프로젝트
              </button>
            </div>

            {/* 프로젝트 그리드 */}
            {projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <Link key={project.id} href={`/projects/${project.id}`}>
                    <ProjectCard
                      project={{
                        id: project.id,
                        name: project.name,
                        status: project.status,
                        progress: project.progress,
                        endDate: project.end_date ? new Date(project.end_date).toLocaleDateString('ko-KR') : '-',
                        assignee: '담당자',
                        issues: 0,
                      }}
                    />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg p-12 text-center border border-gray-200 dark:border-gray-700">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  프로젝트가 없습니다.
                </p>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition">
                  <Plus className="w-4 h-4" />
                  첫 프로젝트 생성
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default function ProjectsPage() {
  return (
    <ProtectedRoute>
      <ProjectsContent />
    </ProtectedRoute>
  )
}
