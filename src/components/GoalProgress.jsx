export default function GoalProgress({ goal, balance, currency }) {
  const pct = Math.max(0, Math.min(100, (balance / Number(goal.target_amount)) * 100))

  return (
    <div className="mb-8">
      <div className="flex items-baseline justify-between mb-2">
        <span className="font-body text-xs uppercase tracking-[0.15em] text-charcoal/50">
          Goal &middot; {goal.title}
        </span>
        <span className="font-mono text-sm text-charcoal/70 tabular-nums">
          {currency(balance)} / {currency(goal.target_amount)}
        </span>
      </div>
      <div className="h-3 w-full bg-charcoal/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gold rounded-full transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
