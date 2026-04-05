import { motion } from 'framer-motion';
import { Lightbulb, TrendingDown, TrendingUp, Zap } from 'lucide-react';
import { useMemo, type ReactNode } from 'react';
import {
  highestSpendingCategory,
  monthExpenseTotals,
  monthOverMonthExpenseDelta,
  spendingByCategory,
} from '../lib/analytics'
import { useFormat } from '../lib/format'
import { useFinanceStore } from '../store/financeStore'

interface InsightCardProps {
  icon: ReactNode
  title: string
  description: string
  metric?: string
  trend?: 'up' | 'down'
  accentColor: string
  delay: number
}

function InsightCard({
  icon,
  title,
  description,
  metric,
  trend,
  accentColor,
  delay,
}: InsightCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`group relative min-w-0 overflow-hidden rounded-2xl border border-vault-200/80 bg-gradient-to-br from-white/95 to-vault-50/80 p-4 shadow-md transition hover:shadow-lg dark:border-vault-800 dark:from-vault-900/80 dark:to-vault-900/50 sm:p-5`}
    >
      {/* Background accent glow */}
      <div
        className={`pointer-events-none absolute -right-8 -top-8 size-32 rounded-full opacity-10 blur-2xl transition group-hover:opacity-20 ${accentColor}`}
        aria-hidden
      />

      {/* Content */}
      <div className="relative flex gap-4">
        {/* Icon */}
        <motion.div
          className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-2xl transition group-hover:scale-110 ${accentColor} bg-opacity-10`}
          whileHover={{ rotate: 6 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          {icon}
        </motion.div>

        {/* Text content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-vault-950 dark:text-vault-50">
                {title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-vault-600 dark:text-vault-400">
                {description}
              </p>
            </div>

            {/* Trend indicator */}
            {trend && (
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`flex shrink-0 items-center justify-center rounded-full p-1 ${
                  trend === 'up'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                {trend === 'up' ? (
                  <TrendingUp className="size-4" />
                ) : (
                  <TrendingDown className="size-4" />
                )}
              </motion.div>
            )}
          </div>

          {/* Metric display */}
          {metric && (
            <motion.div
              className="mt-3 inline-block rounded-lg border border-vault-200/50 bg-white/50 px-3 py-1.5 dark:border-vault-700/50 dark:bg-vault-950/50"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: delay + 0.2 }}
            >
              <span className="text-xs font-semibold text-vault-900 dark:text-vault-50">
                {metric}
              </span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export function InsightsPanel() {
  const { formatCurrency } = useFormat()
  const transactions = useFinanceStore((s) => s.transactions)

  const insights = useMemo(() => {
    const top = highestSpendingCategory(transactions)
    const mom = monthOverMonthExpenseDelta(transactions)
    const recentMonths = monthExpenseTotals(transactions, new Date('2026-03-15'))
    const slice = spendingByCategory(transactions)
    const runnerUp = slice[1]

    const cards: InsightCardProps[] = []

    if (top) {
      const percentage = Math.round((top.amount / (transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0) || 1)) * 100)

      cards.push({
        icon: '🎯',
        title: 'Top Spending Category',
        description: `You spend the most on ${top.category}. This is a key area to monitor for budget optimization.`,
        metric: `${formatCurrency(top.amount)} (${percentage}% of expenses)`,
        accentColor: 'bg-blue-400',
        delay: 0.05,
      })
    }

    if (mom && mom.pct != null) {
      const up = mom.pct > 0
      cards.push({
        icon: '📊',
        title: 'Month-over-Month Trend',
        description: `Comparing ${mom.currentLabel} to ${mom.previousLabel}, your expenses are ${
          up ? 'increasing' : 'decreasing'
        }. Stay on top of spending patterns.`,
        metric: `${up ? '+' : ''}${Math.abs(Math.round(mom.pct))}% change`,
        trend: up ? 'up' : 'down',
        accentColor: up ? 'bg-rose-400' : 'bg-emerald-400',
        delay: 0.1,
      })
    }

    if (recentMonths.length >= 2) {
      const last = recentMonths[recentMonths.length - 1]!
      const prev = recentMonths[recentMonths.length - 2]!
      if (last.total > 0 || prev.total > 0) {
        const avgTotal = (last.total + prev.total) / 2
        cards.push({
          icon: '📈',
          title: 'Recent Monthly Overview',
          description: `${prev.label}: ${formatCurrency(prev.total)} | ${last.label}: ${formatCurrency(
            last.total,
          )}. Average: ${formatCurrency(avgTotal)}`,
          metric: `${recentMonths.length} months tracked`,
          accentColor: 'bg-purple-400',
          delay: 0.15,
        })
      }
    }

    if (runnerUp && top && runnerUp.category !== top.category) {
      cards.push({
        icon: '⚖️',
        title: 'Second Largest Category',
        description: `${runnerUp.category} is your runner-up. Pair with ${top.category} for a two-tier spending strategy.`,
        metric: `${formatCurrency(runnerUp.value)}`,
        accentColor: 'bg-amber-400',
        delay: 0.2,
      })
    }

    if (!cards.length) {
      cards.push({
        icon: '🧭',
        title: 'Insights Coming Soon',
        description:
          'Add more transactions to unlock detailed spending analysis, trends, and personalized recommendations.',
        metric: 'Keep tracking!',
        accentColor: 'bg-teal-400',
        delay: 0.05,
      })
    }

    return cards
  }, [transactions, formatCurrency])

  return (
    <section className="min-w-0 overflow-x-hidden rounded-2xl border border-vault-200 bg-gradient-to-br from-white via-vault-50/80 to-gold-100/40 p-4 shadow-[var(--shadow-card)] sm:p-5 dark:border-vault-800 dark:from-vault-950 dark:via-vault-950 dark:to-vault-900/80">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-vault-200/50 dark:border-vault-800/50">
        <div className="flex items-center gap-2">
          <motion.div
            className="flex size-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm dark:bg-vault-900"
            whileHover={{ scale: 1.1, rotate: 10 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            💡
          </motion.div>
          <div>
            <h2 className="font-display text-lg font-semibold text-vault-950 dark:text-vault-50">
              CashEmpire Insights
            </h2>
            <p className="text-xs text-vault-600 dark:text-vault-400">
              Real-time analysis of your spending patterns
            </p>
          </div>
        </div>
        <motion.div
          className="flex items-center gap-2 rounded-full border border-vault-200/80 bg-white/80 px-3 py-1 text-[11px] font-medium text-vault-700 dark:border-vault-700 dark:bg-vault-900/60 dark:text-vault-200"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Zap className="size-3.5 text-gold-500" aria-hidden />
          Live insights ✓
        </motion.div>
      </div>

      {/* Insights Grid */}
      <div className="mt-5 grid gap-3 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
        {insights.map((insight, i) => (
          <InsightCard key={i} {...insight} />
        ))}
      </div>

      {/* Achievement badges */}
      <div className="mt-5 flex flex-wrap gap-2 border-t border-vault-200/50 pt-4 dark:border-vault-800/50">
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300"
        >
          <TrendingUp className="size-3" aria-hidden />
          Track & Celebrate wins
        </motion.span>
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-800 dark:text-rose-300"
        >
          <TrendingDown className="size-3" aria-hidden />
          Manage spending peaks
        </motion.span>
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-2.5 py-1.5 text-xs font-semibold text-blue-800 dark:text-blue-300"
        >
          <Lightbulb className="size-3" aria-hidden />
          Daily guidance
        </motion.span>
      </div>
    </section>
  )
}
