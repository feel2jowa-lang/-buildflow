'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Folder,
  CheckSquare,
  AlertCircle,
  Smartphone,
  Image,
  BarChart3,
  Users,
  Settings,
} from 'lucide-react'

const menuItems = [
  { href: '/dashboard', label: '대시보드', icon: LayoutDashboard },
  { href: '/projects', label: '프로젝트', icon: Folder },
  { href: '/tasks', label: '작업 관리', icon: CheckSquare },
  { href: '/issues', label: '이슈 추적', icon: AlertCircle },
  { href: '/logging', label: '현장 로깅', icon: Smartphone },
  { href: '/gallery', label: '갤러리', icon: Image },
  { href: '/reports', label: '보고서', icon: BarChart3 },
  { href: '/team', label: '팀 관리', icon: Users },
  { href: '/settings', label: '설정', icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex w-64 flex-col bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 h-full">
      {/* 사이드바 상단 */}
      <div className="px-4 py-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          메뉴
        </h3>
      </div>

      {/* 네비게이션 */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-500 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : ''}`} />
              <span className="text-sm font-medium">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white"></div>
              )}
            </Link>
          )
        })}
      </nav>

      {/* 사이드바 하단 */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-lg p-4">
          <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 mb-2">
            💡 팁
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            현장에서 빠르게 진행상황을 업데이트하세요.
          </p>
        </div>
      </div>
    </aside>
  )
}
