'use client'

import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { supabase } from '@/lib/supabase'
import type { User } from '@/lib/types'

export function useAuth() {
  const { user, setUser, setLoading } = useAuthStore()

  useEffect(() => {
    // 초기 세션 확인
    const initAuth = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession()

        if (session?.user) {
          await loadUserProfile(session.user.id)
        } else {
          setLoading(false)
        }
      } catch (error) {
        console.error('Failed to initialize auth:', error)
        setLoading(false)
      }
    }

    initAuth()

    // 인증 상태 변경 리스너
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        await loadUserProfile(session.user.id)
      } else {
        setUser(null)
        setLoading(false)
      }
    })

    return () => subscription?.unsubscribe()
  }, [setUser, setLoading])

  const loadUserProfile = async (authId: string) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('auth_id', authId)
        .single()

      if (error) {
        // 첫 로그인인 경우 users 테이블에 생성
        const { data: authUser } = await supabase.auth.getUser()
        if (authUser.user) {
          const newUser: User = {
            id: authUser.user.id,
            auth_id: authUser.user.id,
            email: authUser.user.email || '',
            name: authUser.user.user_metadata?.name || authUser.user.email?.split('@')[0] || 'User',
            role: 'engineer',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }

          await supabase.from('users').insert([newUser])
          setUser(newUser)
        }
      } else if (data) {
        setUser(data)
      }

      setLoading(false)
    } catch (error) {
      console.error('Failed to load user profile:', error)
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await supabase.auth.signOut()
      setUser(null)
    } catch (error) {
      console.error('Failed to logout:', error)
    }
  }

  return {
    user,
    isLoading: useAuthStore((state) => state.isLoading),
    logout,
  }
}
