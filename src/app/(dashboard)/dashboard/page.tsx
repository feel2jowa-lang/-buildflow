'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'
import { ProgressCard } from '@/components/dashboard/ProgressCard'
import { ProjectCard } from '@/components/dashboard/ProjectCard'
import { IssueAlert } from '@/components/dashboard/IssueAlert'
import { TeamLoadChart } from '@/components/dashboard/TeamLoadChart'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useAuthStore } from '@/store/authStore'
import { useAuth } from '@/lib/hooks/useAuth'
import { AlertCircle, TrendingUp, Download, Folder } from 'lucide-react'

function DashboardContent() {
  const { user } = useAuthStore()
  const { useProjects } = useAuthStore()
  // useAuth hook으로 인증 상태 관리
  useAuth()

  const mockProjects = [
    {
      id: '1',
      name: 'PS파일 자립식 흙막이 공사',
      status: 'in_progress',
      progress: 78,
      endDate: '2026.06.23',
      assignee: '박현장',
      issues: 1,
    },
    {
      id: '2',
      name: 'PC 헤드앙카 안전지주봉',
      status: 'planning',
      progress: 45,
      endDate: '2026.07.15',
      assignee: '김신입',
      issues: 1,
    },
    {
      id: '3',
      name: '기초 보강 공사',
      status: 'reviewing',
      progress: 92,
      endDate: '2026.06.20',
      assignee: '박현장',
      issues: 0,
    },
    {
      id: '4',
      name: '안전시설 설치',
      status: 'in_progress',
      progress: 55,
      endDate: '2026.06.30',
      assignee: '정은주',
      issues: 0,
    },
  ]

  const mockIssues = [
    {
      id: '1',
      title: '인양장비 지연',
      severity: 'high',
      project: 'PS파일',
      deadline: '2026.05.25',
    },
    {
      id: '2',
      title: '기상 악화 예상',
      severity: 'medium',
      project: 'PS파일',
      deadline: '2026.05.24',
    },
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
      {/* 사이드바 */}
      <Sidebar />

      {/* 메인 콘텐츠 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 헤더 */}
        <Header />

        {/* 본문 */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            {/* 페이지 헤더 */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  대시보드
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  안녕하세요, {user?.name}님! 👋
                </p>
              </div>

              {/* 주간 보고서 생성 버튼 */}
              <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition duration-200 shadow-md">
                <Download className="w-4 h-4" />
                주간 보고서 생성
              </button>
            </div>

            {/* 주요 지표 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <ProgressCard label="전체 진행률" value="68%" trend="+8%" color="blue" />
              <ProgressCard
                label="완료된 작업"
                value="12"
                trend="+3"
                color="green"
              />
              <ProgressCard label="진행 중인 작업" value="18" trend="+2" color="orange" />
              <ProgressCard label="오픈 이슈" value="2" trend="-2" color="red" />
            </div>

            {/* 진행 중인 프로젝트 */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Folder className="w-6 h-6 text-primary-600" />
                진행 중인 프로젝트 ({mockProjects.length}개)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockProjects.slice(0, 4).map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>

            {/* 이슈 & 팀 정보 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 마감 임박 */}
              <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-subtle">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-warning-500" />
                  마감 임박
                </h3>
                <div className="space-y-2.5">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    🔴 PS파일: "설계 검수" (마감: 2일)
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    🟠 헤드앙카: "기초 공사 시작" (마감: 5일)
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    🟢 보강공사: "설치 완료" (마감: 7일)
                  </p>
                </div>
              </div>

              {/* 오픈 이슈 */}
              <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-subtle">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-danger-500" />
                  오픈 이슈 ({mockIssues.length}개)
                </h3>
                <div className="space-y-2">
                  {mockIssues.map((issue) => (
                    <IssueAlert key={issue.id} issue={issue} />
                  ))}
                </div>
              </div>

              {/* 팀원별 작업량 */}
              <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-subtle">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  👥 팀원별 작업량
                </h3>
                <TeamLoadChart />
              </div>
            </div>

            {/* 하단 정보 */}
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-lg p-6 border border-primary-200 dark:border-primary-800">
              <h3 className="text-sm font-bold text-primary-900 dark:text-primary-300 mb-2">
                💡 오늘의 팁
              </h3>
              <p className="text-sm text-primary-800 dark:text-primary-200">
                현장에서 빠르게 진행상황을 업데이트하려면 "현장 로깅" 메뉴를 사용하세요.
                30초 안에 진행률과 사진을 업로드할 수 있습니다.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}

      {/* 메인 콘텐츠 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 헤더 */}
        <Header />

        {/* 본문 */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            {/* 페이지 헤더 */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  대시보드
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  안녕하세요, {user?.name}님! 👋
                </p>
              </div>

              {/* 주간 보고서 생성 버튼 */}
              <button className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition duration-200 shadow-md">
                <Download className="w-4 h-4" />
                주간 보고서 생성
              </button>
            </div>

            {/* 주요 지표 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <ProgressCard label="전체 진행률" value="68%" trend="+8%" color="blue" />
              <ProgressCard
                label="완료된 작업"
                value="12"
                trend="+3"
                color="green"
              />
              <ProgressCard label="진행 중인 작업" value="18" trend="+2" color="orange" />
              <ProgressCard label="오픈 이슈" value="2" trend="-2" color="red" />
            </div>

            {/* 진행 중인 프로젝트 */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Folder className="w-6 h-6 text-primary-600" />
                진행 중인 프로젝트 ({mockProjects.length}개)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockProjects.slice(0, 4).map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>

            {/* 이슈 & 팀 정보 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 마감 임박 */}
              <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-subtle">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-warning-500" />
                  마감 임박
                </h3>
                <div className="space-y-2.5">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    🔴 PS파일: "설계 검수" (마감: 2일)
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    🟠 헤드앙카: "기초 공사 시작" (마감: 5일)
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    🟢 보강공사: "설치 완료" (마감: 7일)
                  </p>
                </div>
              </div>

              {/* 오픈 이슈 */}
              <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-subtle">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-danger-500" />
                  오픈 이슈 ({mockIssues.length}개)
                </h3>
                <div className="space-y-2">
                  {mockIssues.map((issue) => (
                    <IssueAlert key={issue.id} issue={issue} />
                  ))}
                </div>
              </div>

              {/* 팀원별 작업량 */}
              <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-subtle">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  👥 팀원별 작업량
                </h3>
                <TeamLoadChart />
              </div>
            </div>

            {/* 하단 정보 */}
            <div className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-lg p-6 border border-primary-200 dark:border-primary-800">
              <h3 className="text-sm font-bold text-primary-900 dark:text-primary-300 mb-2">
                💡 오늘의 팁
              </h3>
              <p className="text-sm text-primary-800 dark:text-primary-200">
                현장에서 빠르게 진행상황을 업데이트하려면 "현장 로깅" 메뉴를 사용하세요.
                30초 안에 진행률과 사진을 업로드할 수 있습니다.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
