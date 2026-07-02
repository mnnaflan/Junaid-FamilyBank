import { Link } from 'react-router-dom'
import { BookLock, TrendingUp, TrendingDown } from 'lucide-react'
import { useFundData } from '../useFundData.js'
import MonthlyChart from '../components/MonthlyChart.jsx'
import ContributionsTable from '../components/ContributionsTable.jsx'
import ExpensesTable from '../components/ExpensesTable.jsx'
import GoalProgress from '../components/GoalProgress.jsx'

const currency = (n) =>
  new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(n)

export default function Dashboard() {
  const { members, contributions, expenses, goal, balance, totalContributed, totalSpent, loading, error } =
    useFundData()

  const thisMonthKey = new Date().toISOString().slice(0, 7)
  const paidThisMonth = new Set(
    contributions.filter((c) => c.month?.slice(0, 7) === thisMonthKey).map((c) => c.member_id)
  )
  const unpaidMembers = members.filter((m) => !paidThisMonth.has(m.id))

  return (
    <div className="min-h-screen bg-coverdark py-8 px-4 sm:py-14">
      <div className="max-w-3xl mx-auto">
        {/* Cover strip */}
        <div className="flex items-center justify-between text-paper/70 font-body text-xs tracking-[0.2em] uppercase mb-3 px-2">
          <span>Family Fund</span>
          <Link to="/admin" className="hover:text-gold transition-colors">
            Admin
          </Link>
        </div>

        {/* Passbook page */}
        <div className="perforated-top bg-paper rounded-b-md shadow-2xl overflow-hidden">
          <div className="pt-8 px-6 sm:px-10 pb-10">
            {/* Header */}
            <div className="flex items-start justify-between border-b-2 border-charcoal/20 pb-5 mb-6">
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink leading-tight">
                  Junaid Family Bank
                </h1>
                <p className="font-body text-charcoal/60 text-sm mt-1">Shared passbook · updated live</p>
              </div>
              <BookLock className="text-cover shrink-0 mt-1" size={28} strokeWidth={1.5} />
            </div>

            {loading && <p className="font-body text-charcoal/60">Loading passbook…</p>}
            {error && (
              <p className="font-body text-stamp text-sm mb-4">
                Couldn't load data: {error}. Check your Supabase setup.
              </p>
            )}

            {!loading && !error && (
              <>
                {/* Balance row, styled like a passbook "balance" line */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8">
                  <div>
                    <div className="font-body text-xs uppercase tracking-[0.15em] text-charcoal/50 mb-1">
                      Balance carried forward
                    </div>
                    <div className="font-mono text-4xl sm:text-5xl font-semibold text-ink tabular-nums">
                      {currency(balance)}
                    </div>
                  </div>

                  <div
                    className="stamp-badge relative shrink-0 self-start sm:self-auto w-24 h-24 flex items-center justify-center text-cover font-display text-[11px] font-bold text-center leading-tight whitespace-pre-line"
                  >
                    {balance >= 0 ? 'IN\nHAND' : 'OVER\nSPENT'}
                  </div>
                </div>

                {/* Two-line summary like a passbook credit/debit row */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-ledger bg-paperdark/40 border border-charcoal/10 rounded-sm p-4">
                    <div className="flex items-center gap-2 text-cover font-body text-xs uppercase tracking-wide mb-1">
                      <TrendingUp size={14} /> Total collected
                    </div>
                    <div className="font-mono text-xl font-semibold text-ink tabular-nums">
                      {currency(totalContributed)}
                    </div>
                  </div>
                  <div className="bg-ledger bg-paperdark/40 border border-charcoal/10 rounded-sm p-4">
                    <div className="flex items-center gap-2 text-stamp font-body text-xs uppercase tracking-wide mb-1">
                      <TrendingDown size={14} /> Total spent
                    </div>
                    <div className="font-mono text-xl font-semibold text-ink tabular-nums">
                      {currency(totalSpent)}
                    </div>
                  </div>
                </div>

                {goal && <GoalProgress goal={goal} balance={balance} currency={currency} />}

                <MonthlyChart contributions={contributions} expenses={expenses} />

                {/* {unpaidMembers.length > 0 && (
                  <div className="mb-8 border-l-4 border-gold bg-gold/10 px-4 py-3 rounded-sm">
                    <p className="font-body text-sm text-charcoal">
                      <span className="font-semibold">Not yet paid this month:</span>{' '}
                      {unpaidMembers.map((m) => m.full_name).join(', ')}
                    </p>
                  </div>
                )} */}

                <ContributionsTable contributions={contributions} currency={currency} />
                <ExpensesTable expenses={expenses} currency={currency} />
              </>
            )}
          </div>
        </div>

        {/* <p className="text-center text-paper/40 font-body text-xs mt-6">
          Every entry here is visible to the whole family. Only the admin can add or edit entries.
        </p> */}
      </div>
    </div>
  )
}
