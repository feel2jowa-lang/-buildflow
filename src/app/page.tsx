'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // 자동으로 대시보드로 리다이렉트
    router.push('/dashboard')
  }, [router])

  return null
}
