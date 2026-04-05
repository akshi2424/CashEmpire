import { useMemo } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { spendingByCategory } from '../lib/analytics'
import { getCategoryEmoji } from '../lib/categoryVisuals'
import { useFormat } from '../lib/format'
import { useFinanceStore } from '../store/financeStore'

const PALETTE = [
  '#0d9488',
  '#ea580c',
  '#14b8a6',
  '#f43f5e',
  '#8b5cf6',
  '#f59e0b',
  '#0e7490',
  '#84cc16',
  '#6366f1',
  '#2dd4bf',
]

export function SpendingBreakdownChart() {
  const { formatCurrency } = useFormat()
  const transactions = useFinanceStore((s) => s.transactions)
  const theme = useFinanceStore((s) => s.theme)
  const dark = theme === 'dark'

  const slices = useMemo(() => spendingByCategory(transactions), [transactions])
  const data = slices.map((s) => ({ name: s.category, value: s.value }))

  if (!data.length) {
    return (
      <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-dashed border-vault-300 bg-vault-50/50 px-3 text-center text-sm leading-snug text-vault-600 dark:border-vault-700 dark:bg-vault-950/40 dark:text-vault-400">
        ✨ No expense categories yet — your donut is resting.
      </div>
    )
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-2 pt-1">
      <div className="h-[220px] w-full min-w-0 sm:h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={88}
              paddingAngle={2}
              animationDuration={800}
            >
              {data.map((_, i) => (
                <Cell key={`cell-${i}`} fill={PALETTE[i % PALETTE.length]!} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: dark ? '#0f172a' : '#fff',
                border: `1px solid ${dark ? '#334155' : '#e2e8f0'}`,
                borderRadius: '12px',
                fontSize: '12px',
                maxWidth: 'min(240px, 90vw)',
                wordBreak: 'break-word',
              }}
              formatter={(value) => formatCurrency(Number(value ?? 0))}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="mx-auto grid w-full min-w-0 grid-cols-2 gap-1.5 sm:flex sm:max-w-full sm:flex-wrap sm:justify-center">
        {data.map((d, i) => (
          <li
            key={d.name}
            title={`${d.name}: ${formatCurrency(d.value)}`}
            className="flex min-w-0 max-w-full items-center gap-1.5 rounded-full border border-vault-200/80 bg-white/70 px-2 py-1 text-[10px] font-medium text-vault-700 dark:border-vault-700 dark:bg-vault-950/50 dark:text-vault-300 sm:w-auto sm:max-w-[min(100%,14rem)] sm:text-[11px]"
          >
            <span
              className="size-1.5 shrink-0 rounded-full sm:size-2"
              style={{ background: PALETTE[i % PALETTE.length] }}
              aria-hidden
            />
            <span className="min-w-0 truncate">
              <span aria-hidden>{getCategoryEmoji(d.name)}</span> {d.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
