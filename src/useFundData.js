import { useEffect, useState, useCallback } from 'react'
import { supabase } from './supabaseClient.js'

// Single-family MVP: reads the first family row. Extend to multi-family later
// by passing a family_id through context/URL if you add more than one family.
export function useFundData() {
  const [members, setMembers] = useState([])
  const [contributions, setContributions] = useState([])
  const [expenses, setExpenses] = useState([])
  const [goal, setGoal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    try {
      const [membersRes, contribRes, expRes, goalRes] = await Promise.all([
        supabase.from('family_members').select('*').eq('is_active', true).order('full_name'),
        supabase.from('contributions').select('*, family_members(full_name)').order('month', { ascending: false }),
        supabase.from('expenses').select('*, family_members(full_name)').order('spent_at', { ascending: false }),
        supabase.from('goals').select('*').order('created_at', { ascending: false }).limit(1).maybeSingle(),
      ])

      if (membersRes.error) throw membersRes.error
      if (contribRes.error) throw contribRes.error
      if (expRes.error) throw expRes.error

      setMembers(membersRes.data || [])
      setContributions(contribRes.data || [])
      setExpenses(expRes.data || [])
      setGoal(goalRes.data || null)
      setError(null)
    } catch (err) {
      console.error(err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()

    const channel = supabase
      .channel('fund-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'contributions' }, fetchAll)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'expenses' }, fetchAll)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'family_members' }, fetchAll)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'goals' }, fetchAll)
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [fetchAll])

  const totalContributed = contributions.reduce((sum, c) => sum + Number(c.amount), 0)
  const totalSpent = expenses.reduce((sum, e) => sum + Number(e.amount), 0)
  const balance = totalContributed - totalSpent

  return {
    members,
    contributions,
    expenses,
    goal,
    balance,
    totalContributed,
    totalSpent,
    loading,
    error,
    refetch: fetchAll,
  }
}
