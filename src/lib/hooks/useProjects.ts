'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import type { Project } from '@/lib/types'

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchProjects()

    // Realtime subscription
    const subscription = supabase
      .channel('projects')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'projects' },
        () => {
          fetchProjects()
        }
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const { data, error: fetchError } = await supabase
        .from('projects')
        .select('*')
        .order('updated_at', { ascending: false })

      if (fetchError) throw fetchError

      setProjects(data || [])
      setError(null)
    } catch (err: any) {
      console.error('Failed to fetch projects:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const createProject = async (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const { data, error: insertError } = await supabase
        .from('projects')
        .insert([project])
        .select()

      if (insertError) throw insertError

      if (data) {
        setProjects((prev) => [data[0], ...prev])
      }
    } catch (err: any) {
      console.error('Failed to create project:', err)
      setError(err.message)
      throw err
    }
  }

  const updateProject = async (
    id: string,
    updates: Partial<Omit<Project, 'id' | 'createdAt' | 'updatedAt'>>
  ) => {
    try {
      const { data, error: updateError } = await supabase
        .from('projects')
        .update(updates)
        .eq('id', id)
        .select()

      if (updateError) throw updateError

      if (data) {
        setProjects((prev) =>
          prev.map((p) => (p.id === id ? { ...p, ...data[0] } : p))
        )
      }
    } catch (err: any) {
      console.error('Failed to update project:', err)
      setError(err.message)
      throw err
    }
  }

  const deleteProject = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('projects')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError

      setProjects((prev) => prev.filter((p) => p.id !== id))
    } catch (err: any) {
      console.error('Failed to delete project:', err)
      setError(err.message)
      throw err
    }
  }

  return {
    projects,
    loading,
    error,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
  }
}
