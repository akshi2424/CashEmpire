import { motion } from 'framer-motion'
import { ArrowDownLeft, ArrowUpRight, Landmark, Wallet } from 'lucide-react'
import { useMemo } from 'react'
import {
  currentBalance,
  savingsRate,
  totalExpenses,
  totalIncome,
} from '../lib/analytics'
import { useFormat } from '../lib/format'
import { useFinanceStore } from '../store/financeStore'

export function SummaryCards() {
  const { formatCurrency } = useFormat()
  const transactions = useFinanceStore((s) => s.transactions)

  const { balance, income, expenses, savedPct } = useMemo(() => {
    return {
      balance: currentBalance(transactions),
      income: totalIncome(transactions),
      expenses: totalExpenses(transactions),
      savedPct: savingsRate(transactions),
    }
  }, [transactions])

  const items = [
    {
      key: 'balance',
      title: 'Total balance',
      value: formatCurrency(balance),
      sub: 'Opening + all activity (ledger, FX display)',
      icon: Wallet,
      accent: 'from-vault-500 to-vault-800',
      chip: '🏛️',
    },
    {
      key: 'income',
      title: 'Income',
      value: formatCurrency(income),
      sub: 'Payroll, freelance & more',
      icon: ArrowDownLeft,
      accent: 'from-emerald-400 to-emerald-700',
      chip: '💹',
    },
    {
      key: 'expenses',
      title: 'Expenses',
      value: formatCurrency(expenses),
      sub: 'Lifestyle & obligations',
      icon: ArrowUpRight,
      accent: 'from-rose-400 to-rose-700',
      chip: '💸',
    },
    {
      key: 'vault',
      title: 'Savings rate',
      value: savedPct != null ? `${savedPct.toFixed(1)}%` : '—',
      sub: 'Share of income not spent (mock)',
      icon: Landmark,
      accent: 'from-gold-400 to-gold-600',
      chip: '🎯',
    },
  ]

  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((card, i) => (
        <motion.article
          key={card.key}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 * i, duration: 0.45, ease: 'easeOut' }}
          className="group relative min-w-0 overflow-hidden rounded-2xl border border-vault-200 bg-white/95 p-4 shadow-[var(--shadow-card)] sm:p-5 dark:border-vault-800 dark:bg-vault-900/80"
        >
          <div
            className={`pointer-events-none absolute -right-6 -top-10 size-36 rounded-full bg-gradient-to-br ${card.accent} opacity-[0.15] blur-2xl transition group-hover:opacity-[0.22]`}
            aria-hidden
          />
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-vault-500 dark:text-vault-400">
                {card.title}
              </p>
              <p className="mt-2 font-display text-2xl font-bold tabular-nums text-vault-950 dark:text-white">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-vault-600 dark:text-vault-400">{card.sub}</p>
            </div>
            <span
              className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-vault-200/80 bg-white/90 text-lg shadow-sm dark:border-vault-700 dark:bg-vault-950/80"
              aria-hidden
            >
              {card.chip}
            </span>
          </div>
          <card.icon
            className="pointer-events-none absolute -bottom-2 -right-2 size-24 text-vault-200/40 dark:text-vault-700/40"
            strokeWidth={1}
            aria-hidden
          />
        </motion.article>
      ))}
    </div>
  )
}
