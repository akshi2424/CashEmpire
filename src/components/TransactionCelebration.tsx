import { motion } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import {
  currentBalance,
  savingsRate,
  totalExpenses,
  totalIncome,
} from '../lib/analytics'
import { getCategoryEmoji, getTypeEmoji } from '../lib/categoryVisuals'
import { useFormat } from '../lib/format'
import type { Transaction } from '../types'

function CelebrationArt({ isIncome }: { isIncome: boolean }) {
  return (
    <div className="relative mx-auto flex size-36 items-center justify-center md:size-44">
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-br from-teal-400/40 via-orange-300/30 to-violet-400/35 blur-2xl"
        animate={{ scale: [1, 1.15, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        aria-hidden
      />
      <motion.svg
        viewBox="0 0 120 120"
        className="relative z-[1] w-28 drop-shadow-xl md:w-36"
        initial={{ scale: 0.6, rotate: -12 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        role="img"
        aria-hidden
      >
        <defs>
          <linearGradient id="celebVault" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14b8a6" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
        </defs>
        <rect x="28" y="48" width="64" height="52" rx="10" fill="url(#celebVault)" opacity="0.95" />
        <circle cx="60" cy="74" r="18" fill={isIncome ? '#34d399' : '#fb923c'} opacity="0.9" />
        <rect x="52" y="66" width="16" height="16" rx="3" fill="#0c4a3e" />
        <motion.g
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="36" y="36" width="48" height="22" rx="5" fill="#115e59" opacity="0.95" />
        </motion.g>
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={44 + i * 16}
            cy="105"
            r="4"
            fill="#fbbf24"
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: [0.4, 1, 0.4],
              y: [0, -8, 0],
            }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              delay: i * 0.25,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.svg>
      <motion.span
        className="absolute -right-1 -top-1 text-4xl md:text-5xl"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: [0, 12, -8, 0] }}
        transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.1 }}
        aria-hidden
      >
        {isIncome ? '✨' : '🎀'}
      </motion.span>
    </div>
  )
}

/** Deterministic “random” so confetti layout is stable across re-renders (lint-safe). */
function detRand(i: number, salt: number): number {
  const n = Math.sin((i + 1) * salt * 12.9898) * 43758.5453
  return n - Math.floor(n)
}

const CONFETTI_HUES = ['#14b8a6', '#f97316', '#a78bfa', '#fbbf24', '#f43f5e'] as const

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        x: detRand(i, 1.23) * 100,
        delay: detRand(i, 2.17) * 0.4,
        duration: 1.8 + detRand(i, 3.41) * 1.2,
        hue: CONFETTI_HUES[i % CONFETTI_HUES.length]!,
        rotate: detRand(i, 4.67) * 360,
      })),
    [],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-0 size-2 rounded-sm opacity-90"
          style={{
            left: `${p.x}%`,
            background: p.hue,
            rotate: p.rotate,
          }}
          initial={{ y: -12, opacity: 0 }}
          animate={{
            y: [0, 280],
            opacity: [0, 1, 1, 0],
            x: [0, (p.id % 2 === 0 ? 1 : -1) * (20 + (p.id % 5) * 8)],
            rotate: [p.rotate, p.rotate + 180],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            repeatDelay: 2.5,
            ease: 'easeIn',
          }}
        />
      ))}
    </div>
  )
}

export interface TransactionCelebrationProps {
  transaction: Transaction
  onClose: () => void
  allTransactions: Transaction[]
  variant?: 'add' | 'edit'
}

export function TransactionCelebration({
  transaction,
  onClose,
  allTransactions,
  variant = 'add',
}: TransactionCelebrationProps) {
  const { formatCurrency, formatShortDate } = useFormat()

  useEffect(() => {
    const prevHtml = document.documentElement.style.overflow
    const prevBody = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prevHtml
      document.body.style.overflow = prevBody
    }
  }, [])

  const isIncome = transaction.type === 'income'
  const catEmoji = getCategoryEmoji(transaction.category)
  const typeEmoji = getTypeEmoji(transaction.type)

  const stats = useMemo(() => {
    return {
      balance: currentBalance(allTransactions),
      income: totalIncome(allTransactions),
      expenses: totalExpenses(allTransactions),
      saveRate: savingsRate(allTransactions),
    }
  }, [allTransactions])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
      className="fixed inset-0 z-[250] flex items-end justify-center overflow-y-auto overflow-x-hidden bg-black/45 p-3 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
    >
      <motion.button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close"
        onClick={onClose}
      />
      <motion.div
        className="relative z-[1] my-auto w-full max-w-[min(100%,420px)] sm:max-w-md"
        initial={{ y: 48, opacity: 0, scale: 0.92 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 24, opacity: 0, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/50 bg-gradient-to-b from-white via-vault-50/95 to-white shadow-[0_24px_80px_-20px_rgba(4,47,46,0.7)] dark:border-vault-600/70 dark:from-vault-900 dark:via-vault-950 dark:to-vault-900">
          {variant === 'add' ? <Confetti /> : null}
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-vault-700 shadow-md hover:bg-vault-50 dark:bg-vault-800 dark:text-vault-100 dark:hover:bg-vault-700"
            aria-label="Dismiss"
          >
            <X className="size-4" />
          </button>

          <div className="px-5 pb-5 pt-8 md:px-8 md:pb-8">
            <CelebrationArt isIncome={isIncome} />

            <motion.div
              className="mt-2 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <p
                id="celebration-title"
                className="font-display text-2xl font-extrabold text-vault-950 dark:text-white"
              >
                {variant === 'edit'
                  ? isIncome
                    ? 'Income line polished ✨'
                    : 'Spend line updated ✨'
                  : isIncome
                    ? 'Cha-ching! Income secured'
                    : 'Logged — spend noted'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-vault-600 dark:text-vault-300">
                {variant === 'edit'
                  ? 'Your edit is saved — charts, summaries, and insights now reflect the new details.'
                  : isIncome
                    ? 'Fresh funds hit the vault. Your snapshot below just leveled up… tastefully.'
                    : 'Every expense tells a story — this one is now woven into your mosaic & trendline.'}
              </p>
            </motion.div>

            <motion.div
              className="mt-6 rounded-2xl border border-vault-200/80 bg-white/90 p-4 dark:border-vault-700 dark:bg-vault-900/80"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.22, type: 'spring', stiffness: 300, damping: 24 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-vault-100 pb-3 dark:border-vault-800">
                <span className="text-xs font-bold uppercase tracking-wider text-vault-500 dark:text-teal-300/90">
                  {variant === 'edit' ? 'Updated line' : 'New line'}
                </span>
                <span className="text-lg">
                  {catEmoji} {typeEmoji}
                </span>
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-vault-600 dark:text-vault-400">Amount</dt>
                  <dd
                    className={`font-bold tabular-nums ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-orange-600 dark:text-orange-400'}`}
                  >
                    {isIncome ? '+' : '−'}
                    {formatCurrency(transaction.amount)}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-vault-600 dark:text-vault-400">Category</dt>
                  <dd className="font-semibold text-vault-900 dark:text-vault-100">
                    {catEmoji} {transaction.category}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-vault-600 dark:text-vault-400">Date</dt>
                  <dd className="font-medium text-vault-800 dark:text-vault-200">
                    {formatShortDate(transaction.date)}
                  </dd>
                </div>
              </dl>
            </motion.div>

            <motion.div
              className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06 } },
              }}
            >
              {[
                { k: 'Balance', v: formatCurrency(stats.balance), e: '🏛️' },
                { k: 'Income Σ', v: formatCurrency(stats.income), e: '💹' },
                { k: 'Spend Σ', v: formatCurrency(stats.expenses), e: '💸' },
                {
                  k: 'Save %',
                  v: stats.saveRate != null ? `${stats.saveRate.toFixed(1)}%` : '—',
                  e: '🎯',
                },
              ].map((row) => (
                <motion.div
                  key={row.k}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0 },
                  }}
                  className="rounded-xl border border-vault-200/70 bg-white/85 px-2.5 py-2 text-center dark:border-vault-700 dark:bg-vault-900/70"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wide text-vault-500 dark:text-vault-400">
                    {row.e} {row.k}
                  </p>
                  <p className="mt-1 font-display text-sm font-bold tabular-nums text-vault-950 dark:text-white">
                    {row.v}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              type="button"
              onClick={onClose}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-vault-600 via-teal-600 to-vault-800 py-3 text-sm font-bold text-white shadow-lg shadow-teal-600/25"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              <Sparkles className="size-4" aria-hidden />
              Back to desk
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
