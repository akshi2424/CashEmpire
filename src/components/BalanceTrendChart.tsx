import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useMemo } from 'react'
import { balanceTrendSeries } from '../lib/analytics'
import { convertUsdToDisplay } from '../lib/exchangeRates'
import { useFormat } from '../lib/format'
import { useFinanceStore } from '../store/financeStore'

export function BalanceTrendChart() {
  const { formatCurrency } = useFormat()
  const transactions = useFinanceStore((s) => s.transactions)
  const theme = useFinanceStore((s) => s.theme)
  const currency = useFinanceStore((s) => s.currency)
  const usdRates = useFinanceStore((s) => s.usdRates)
  const dark = theme === 'dark'

  const data = useMemo(() => balanceTrendSeries(transactions), [transactions])

  const grid = dark ? '#134e4a55' : '#0f766e18'
  const axis = dark ? '#94a3b8' : '#475569'
  const line = dark ? '#5eead4' : '#0d9488'

  if (data.length < 2) {
    return (
      <div className="flex h-[300px] items-center justify-center rounded-2xl border border-dashed border-vault-300 bg-vault-50/50 text-sm text-vault-600 dark:border-vault-700 dark:bg-vault-950/40 dark:text-vault-400">
        📭 Add a few transactions to see your balance story.
      </div>
    )
  }

  return (
    <div className="h-[300px] w-full pt-2">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={grid} strokeDasharray="4 8" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: axis, fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: grid }}
          />
          <YAxis
            tick={{ fill: axis, fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: grid }}
            tickFormatter={(v) => {
              const display = convertUsdToDisplay(Number(v), currency, usdRates)
              return new Intl.NumberFormat('en-US', {
                notation: 'compact',
                maximumFractionDigits: 1,
              }).format(display)
            }}
          />
          <Tooltip
            contentStyle={{
              background: dark ? '#0f172a' : '#fff',
              border: `1px solid ${dark ? '#334155' : '#e2e8f0'}`,
              borderRadius: '12px',
              fontSize: '12px',
            }}
            labelStyle={{ color: axis, fontWeight: 600 }}
            formatter={(value) =>
              [formatCurrency(Number(value ?? 0)), 'Balance'] as [string, string]
            }
          />
          <Line
            type="monotone"
            dataKey="balance"
            stroke={line}
            strokeWidth={3}
            dot={{ r: 3, fill: line, strokeWidth: 0 }}
            activeDot={{ r: 5 }}
            animationDuration={900}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
