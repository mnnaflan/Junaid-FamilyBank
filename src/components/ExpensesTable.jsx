export default function ExpensesTable({ expenses, currency }) {
  return (
    <div>
      <div className="font-body text-xs uppercase tracking-[0.15em] text-charcoal/50 mb-2">
        Expenses
      </div>
      {expenses.length === 0 ? (
        <p className="font-body text-sm text-charcoal/50 italic">No expenses logged yet.</p>
      ) : (
        <div className="divide-y divide-charcoal/10 border-t border-b border-charcoal/10">
          {expenses.slice(0, 12).map((e) => (
            <div key={e.id} className="flex items-center justify-between py-2.5 font-body text-sm">
              <div>
                <span className="text-ink font-medium">{e.title}</span>
                <span className="text-charcoal/40 ml-2 text-xs">
                  {e.category} &middot; paid by {e.family_members?.full_name || '—'}
                </span>
              </div>
              <span className="font-mono text-stamp tabular-nums">-{currency(e.amount)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
