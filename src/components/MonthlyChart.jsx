import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function MonthlyChart({ contributions, expenses }) {
  const byMonth = {}

  contributions.forEach((c) => {
    const key = c.month?.slice(0, 7)
    if (!key) return
    byMonth[key] = byMonth[key] || { month: key, collected: 0, spent: 0 }
    byMonth[key].collected += Number(c.amount)
  })

  expenses.forEach((e) => {
    const key = e.spent_at?.slice(0, 7)
    if (!key) return
    byMonth[key] = byMonth[key] || { month: key, collected: 0, spent: 0 }
    byMonth[key].spent += Number(e.amount)
  })

  const data = Object.values(byMonth)
    .sort((a, b) => a.month.localeCompare(b.month))
    .slice(-6)

  if (data.length === 0) return null

  return (
    <div className="mb-8">
      <div className="font-body text-xs uppercase tracking-[0.15em] text-charcoal/50 mb-2">
        Last 6 months
      </div>
      <div className="h-48 -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2A262022" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontFamily: 'IBM Plex Mono', fontSize: 11, fill: '#2A2620' }}
              axisLine={{ stroke: '#2A262033' }}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{ fontFamily: 'IBM Plex Mono', fontSize: 12, borderRadius: 4 }}
              formatter={(v) => new Intl.NumberFormat('en-PK').format(v)}
            />
            <Bar dataKey="collected" fill="#16362A" radius={[3, 3, 0, 0]} name="Collected" />
            <Bar dataKey="spent" fill="#A13D3D" radius={[3, 3, 0, 0]} name="Spent" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
