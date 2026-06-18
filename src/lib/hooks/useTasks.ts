'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import type { Task } from '@/lib/types'

export function useTasks(projectId?: string) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchTasks()

    // Realtime subscription
    const subscription = supabase
      .channel('tasks')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks' },
        () => {
          fetchTasks()
        }
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [projectId])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      let query = supabase.from('tasks').select('*')

      if (projectId) {
        query = query.eq('project_id', projectId)
      }

      const { data, error: fetchError } = await query.order('created_at', {
        ascending: false,
      })

      if (fetchError) throw fetchError

      setTasks(data || [])
      setError(null)
    } catch (err: any) {
      console.error('Failed to fetch tasks:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      const { data, error: updateError } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', id)
        .select()

      if (updateError) throw updateError

      if (data) {
        setTasks((prev) =>
          prev.map((t) => (t.id === id ? { ...t, ...data[0] } : t))
        )
      }
    } catch (err: any) {
      console.error('Failed to update task:', err)
      setError(err.message)
      throw err
    }
  }

  const createTask = async (newTask: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const { data, error: insertError } = await supabase
        .from('tasks')
        .insert([newTask])
        .select()

      if (insertError) throw insertError

      if (data) {
        setTasks((prev) => [data[0], ...prev])
      }
    } catch (err: any) {
      console.error('Failed to create task:', err)
      setError(err.message)
      throw err
    }
  }

  const deleteTask = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError

      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch (err: any) {
      console.error('Failed to delete task:', err)
      setError(err.message)
      throw err
    }
  }

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    updateTask,
    createTask,
    deleteTask,
  }
}
