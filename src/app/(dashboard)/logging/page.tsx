'use client'

import Header from '@/components/layout/Header'
import Sidebar from '@/components/layout/Sidebar'

export default function LoggingPage() {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">현장 로깅</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">이 페이지는 Step 4에서 구현됩니다.</p>
        </main>
      </div>
    </div>
  )
}
