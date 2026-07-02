export default function ContributionsTable({ contributions, currency }) {
  return (
    <div className="mb-8">
      <div className="font-body text-xs uppercase tracking-[0.15em] text-charcoal/50 mb-2">
        Contributions
      </div>
      {contributions.length === 0 ? (
        <p className="font-body text-sm text-charcoal/50 italic">No contributions logged yet.</p>
      ) : (
        <div className="divide-y divide-charcoal/10 border-t border-b border-charcoal/10">
          {contributions.slice(0, 12).map((c) => (
            <div key={c.id} className="flex items-center justify-between py-2.5 font-body text-sm">
              <div>
                <span className="text-ink font-medium">{c.family_members?.full_name || 'Member'}</span>
                <span className="text-charcoal/40 ml-2 font-mono text-xs">
                  {c.month?.slice(0, 7)}
                </span>
              </div>
              <span className="font-mono text-cover tabular-nums">+{currency(c.amount)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
