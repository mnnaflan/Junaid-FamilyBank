import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogOut, Trash2, Plus } from 'lucide-react'
import { supabase } from '../supabaseClient.js'
import { useFundData } from '../useFundData.js'

const CATEGORIES = ['medical', 'event', 'emergency', 'groceries', 'utilities', 'other']

export default function AdminPanel() {
  const { members, contributions, expenses, goal, refetch, loading } = useFundData()
  const [tab, setTab] = useState('contributions')

  const signOut = () => supabase.auth.signOut()

  return (
    <div className="min-h-screen bg-coverdark px-4 py-8 sm:py-12">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6 px-1">
          <Link to="/" className="font-body text-paper/70 text-sm hover:text-gold">
            ← Family view
          </Link>
          <button
            onClick={signOut}
            className="flex items-center gap-1.5 font-body text-sm text-paper/70 hover:text-gold"
          >
            <LogOut size={15} /> Sign out
          </button>
        </div>

        <div className="bg-paper rounded-md shadow-2xl p-6 sm:p-8">
          <h1 className="font-display text-2xl font-semibold text-ink mb-5">Admin panel</h1>

          <div className="flex gap-1 mb-6 border-b border-charcoal/10">
            {['contributions', 'expenses', 'members', 'goal'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`font-body text-sm px-3 py-2 border-b-2 -mb-px transition-colors capitalize ${
                  tab === t ? 'border-cover text-cover font-medium' : 'border-transparent text-charcoal/50'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="font-body text-sm text-charcoal/50">Loading…</p>
          ) : (
            <>
              {tab === 'contributions' && (
                <ContributionsTab members={members} contributions={contributions} refetch={refetch} />
              )}
              {tab === 'expenses' && (
                <ExpensesTab members={members} expenses={expenses} refetch={refetch} />
              )}
              {tab === 'members' && <MembersTab members={members} refetch={refetch} />}
              {tab === 'goal' && <GoalTab goal={goal} refetch={refetch} />}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function FieldLabel({ children }) {
  return (
    <label className="block font-body text-xs uppercase tracking-wide text-charcoal/50 mb-1">
      {children}
    </label>
  )
}

const inputClass =
  'w-full border border-charcoal/20 rounded-sm px-3 py-2 font-body text-sm bg-white focus:border-cover outline-none'

function ContributionsTab({ members, contributions, refetch }) {
  const [memberId, setMemberId] = useState('')
  const [amount, setAmount] = useState('')
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7))
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState(null)

  const add = async (e) => {
    e.preventDefault()
    if (!memberId || !amount) return
    setSaving(true)
    setErr(null)
    const { error } = await supabase.from('contributions').insert({
      member_id: memberId,
      amount: Number(amount),
      month: `${month}-01`,
    })
    setSaving(false)
    if (error) return setErr(error.message)
    setAmount('')
    refetch()
  }

  const remove = async (id) => {
    await supabase.from('contributions').delete().eq('id', id)
    refetch()
  }

  return (
    <div>
      <form onSubmit={add} className="grid grid-cols-2 gap-3 mb-6">
        <div className="col-span-2">
          <FieldLabel>Member</FieldLabel>
          <select value={memberId} onChange={(e) => setMemberId(e.target.value)} className={inputClass} required>
            <option value="">Select member…</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.full_name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel>Amount</FieldLabel>
          <input
            type="number"
            min="0"
            step="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
            required
          />
        </div>
        <div>
          <FieldLabel>Month</FieldLabel>
          <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className={inputClass} required />
        </div>
        {err && <p className="col-span-2 font-body text-sm text-stamp">{err}</p>}
        <button
          type="submit"
          disabled={saving}
          className="col-span-2 flex items-center justify-center gap-1.5 bg-cover text-paper font-body text-sm font-medium py-2.5 rounded-sm hover:bg-coverdark disabled:opacity-50"
        >
          <Plus size={15} /> {saving ? 'Adding…' : 'Add contribution'}
        </button>
      </form>

      <div className="divide-y divide-charcoal/10 border-t border-charcoal/10">
        {contributions.slice(0, 20).map((c) => (
          <div key={c.id} className="flex items-center justify-between py-2 font-body text-sm">
            <span>
              {c.family_members?.full_name} <span className="text-charcoal/40 font-mono text-xs">{c.month?.slice(0, 7)}</span>
            </span>
            <div className="flex items-center gap-3">
              <span className="font-mono">Rs {c.amount}</span>
              <button onClick={() => remove(c.id)} className="text-charcoal/30 hover:text-stamp">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ExpensesTab({ members, expenses, refetch }) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('other')
  const [paidBy, setPaidBy] = useState('')
  const [spentAt, setSpentAt] = useState(new Date().toISOString().slice(0, 10))
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState(null)

  const add = async (e) => {
    e.preventDefault()
    if (!title || !amount) return
    setSaving(true)
    setErr(null)
    const { error } = await supabase.from('expenses').insert({
      title,
      amount: Number(amount),
      category,
      paid_by: paidBy || null,
      spent_at: spentAt,
    })
    setSaving(false)
    if (error) return setErr(error.message)
    setTitle('')
    setAmount('')
    refetch()
  }

  const remove = async (id) => {
    await supabase.from('expenses').delete().eq('id', id)
    refetch()
  }

  return (
    <div>
      <form onSubmit={add} className="grid grid-cols-2 gap-3 mb-6">
        <div className="col-span-2">
          <FieldLabel>Title</FieldLabel>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} required />
        </div>
        <div>
          <FieldLabel>Amount</FieldLabel>
          <input
            type="number"
            min="0"
            step="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
            required
          />
        </div>
        <div>
          <FieldLabel>Category</FieldLabel>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel>Paid by</FieldLabel>
          <select value={paidBy} onChange={(e) => setPaidBy(e.target.value)} className={inputClass}>
            <option value="">—</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.full_name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel>Date</FieldLabel>
          <input type="date" value={spentAt} onChange={(e) => setSpentAt(e.target.value)} className={inputClass} required />
        </div>
        {err && <p className="col-span-2 font-body text-sm text-stamp">{err}</p>}
        <button
          type="submit"
          disabled={saving}
          className="col-span-2 flex items-center justify-center gap-1.5 bg-cover text-paper font-body text-sm font-medium py-2.5 rounded-sm hover:bg-coverdark disabled:opacity-50"
        >
          <Plus size={15} /> {saving ? 'Adding…' : 'Add expense'}
        </button>
      </form>

      <div className="divide-y divide-charcoal/10 border-t border-charcoal/10">
        {expenses.slice(0, 20).map((ex) => (
          <div key={ex.id} className="flex items-center justify-between py-2 font-body text-sm">
            <span>
              {ex.title} <span className="text-charcoal/40 text-xs">{ex.category}</span>
            </span>
            <div className="flex items-center gap-3">
              <span className="font-mono">Rs {ex.amount}</span>
              <button onClick={() => remove(ex.id)} className="text-charcoal/30 hover:text-stamp">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MembersTab({ members, refetch }) {
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)

  const add = async (e) => {
    e.preventDefault()
    if (!name) return
    setSaving(true)
    await supabase.from('family_members').insert({ full_name: name, role: 'viewer' })
    setSaving(false)
    setName('')
    refetch()
  }

  const remove = async (id) => {
    await supabase.from('family_members').update({ is_active: false }).eq('id', id)
    refetch()
  }

  return (
    <div>
      <form onSubmit={add} className="flex gap-2 mb-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className={inputClass}
          required
        />
        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-1.5 bg-cover text-paper font-body text-sm font-medium px-4 rounded-sm hover:bg-coverdark disabled:opacity-50 whitespace-nowrap"
        >
          <Plus size={15} /> Add
        </button>
      </form>

      <div className="divide-y divide-charcoal/10 border-t border-charcoal/10">
        {members.map((m) => (
          <div key={m.id} className="flex items-center justify-between py-2 font-body text-sm">
            <span>{m.full_name}</span>
            <button onClick={() => remove(m.id)} className="text-charcoal/30 hover:text-stamp">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function GoalTab({ goal, refetch }) {
  const [title, setTitle] = useState(goal?.title || '')
  const [target, setTarget] = useState(goal?.target_amount || '')
  const [saving, setSaving] = useState(false)

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    if (goal) {
      await supabase.from('goals').update({ title, target_amount: Number(target) }).eq('id', goal.id)
    } else {
      await supabase.from('goals').insert({ title, target_amount: Number(target) })
    }
    setSaving(false)
    refetch()
  }

  return (
    <form onSubmit={save} className="space-y-4">
      <div>
        <FieldLabel>Goal title</FieldLabel>
        <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} placeholder="e.g. Eid trip fund" />
      </div>
      <div>
        <FieldLabel>Target amount</FieldLabel>
        <input type="number" min="0" value={target} onChange={(e) => setTarget(e.target.value)} className={inputClass} />
      </div>
      <button
        type="submit"
        disabled={saving}
        className="bg-cover text-paper font-body text-sm font-medium px-5 py-2.5 rounded-sm hover:bg-coverdark disabled:opacity-50"
      >
        {saving ? 'Saving…' : 'Save goal'}
      </button>
    </form>
  )
}
