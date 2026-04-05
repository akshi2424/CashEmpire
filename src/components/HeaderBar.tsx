import { motion } from 'framer-motion'
import {
  BookOpen,
  Building2,
  Moon,
  RefreshCw,
  Sparkles,
  Sun,
} from 'lucide-react'
import { CashEmpireLogo } from './CashEmpireLogo'
import { useProductTour } from '../contexts/useProductTour'
import { useFinanceStore } from '../store/financeStore'
import type { CurrencyCode } from '../types'

const CURRENCIES: { value: CurrencyCode; label: string }[] = [
  { value: 'USD', label: 'USD $' },
  { value: 'EUR', label: 'EUR €' },
  { value: 'GBP', label: 'GBP £' },
  { value: 'INR', label: 'INR ₹' },
  { value: 'JPY', label: 'JPY ¥' },
]

export function HeaderBar() {
  const role = useFinanceStore((s) => s.role)
  const theme = useFinanceStore((s) => s.theme)
  const toggleTheme = useFinanceStore((s) => s.toggleTheme)
  const resetDemoData = useFinanceStore((s) => s.resetDemoData)
  const currency = useFinanceStore((s) => s.currency)
  const setCurrency = useFinanceStore((s) => s.setCurrency)
  const ratesLoading = useFinanceStore((s) => s.ratesLoading)
  const { startTour } = useProductTour()

  return (
    <header
      data-tour="navbar"
      className="sticky top-0 z-50 border-b border-vault-200/70 bg-vault-50/80 backdrop-blur-xl dark:border-vault-800/90 dark:bg-vault-950/75"
    >
      <div className="mx-auto flex max-w-6xl min-w-0 flex-wrap items-center justify-between gap-3 px-3 py-3 sm:gap-4 sm:px-5 sm:py-4 md:px-6">
        <div className="flex min-w-0 max-w-full flex-1 basis-[200px] items-center gap-2.5 sm:gap-3 md:flex-none">
          <CashEmpireLogo size="md" animated={true} />
          <div className="min-w-0 text-left">
            <p className="truncate font-display text-base font-extrabold tracking-tight text-vault-950 dark:text-white sm:text-lg md:text-xl">
              CashEmpire
            </p>
            <p className="flex items-center gap-1 text-xs text-vault-600 dark:text-teal-200/80">
              <Sparkles className="size-3.5 text-gold-500" aria-hidden />
              Your money, converted live
            </p>
          </div>
        </div>

        <div
          data-tour="preferences"
          className="flex w-full min-w-0 flex-wrap items-center justify-end gap-2 md:w-auto"
        >
          <button
            type="button"
            className="currency-btn inline-flex items-center gap-1 rounded-full border border-vault-200 bg-white px-2 py-0.5 text-xs font-bold min-h-[30px] sm:min-h-[44px] sm:px-3 text-vault-800 shadow-sm transition duration-200 hover:border-vault-300 hover:bg-vault-50 focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 active:scale-95 dark:border-vault-700 dark:bg-vault-900 dark:text-vault-100 dark:hover:bg-vault-800"
          >
            <select
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value as CurrencyCode)
                e.currentTarget.blur()
              }}
              disabled={ratesLoading}
              className="native-control appearance-auto bg-transparent text-xs font-bold outline-none cursor-pointer min-h-[24px] sm:min-h-[36px]"
              onClick={(e) => e.stopPropagation()}
            >
              {CURRENCIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            {ratesLoading ? (
              <span className="size-1.5 shrink-0 animate-pulse rounded-full bg-teal-500" title="Updating rates" />
            ) : null}
          </button>

          <motion.button
            type="button"
            onClick={() => startTour()}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-vault-200 bg-white px-3 py-2 text-xs font-bold text-vault-800 shadow-sm transition duration-200 hover:border-vault-300 hover:bg-vault-50 focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 active:scale-95 dark:border-vault-700 dark:bg-vault-900 dark:text-vault-100 dark:hover:bg-vault-800 sm:px-4"
            whileTap={{ scale: 0.97 }}
            aria-label="Start product tour"
          >
            <BookOpen className="size-3.5 shrink-0" aria-hidden />
            <span className="hidden sm:inline">Start tour</span>
          </motion.button>
          <motion.button
            type="button"
            onClick={() => resetDemoData()}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-vault-200 bg-white px-3 py-2 text-xs font-bold text-vault-800 shadow-sm transition duration-200 hover:border-vault-300 hover:bg-vault-50 focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 active:scale-95 dark:border-vault-700 dark:bg-vault-900 dark:text-vault-100 dark:hover:bg-vault-800 sm:px-4"
            whileTap={{ scale: 0.97 }}
          >
            <RefreshCw className="size-3.5 shrink-0" aria-hidden />
            <span className="hidden sm:inline">Reset data</span>
          </motion.button>
          <motion.button
            type="button"
            onClick={() => toggleTheme()}
            className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-full border border-vault-200 bg-white text-vault-800 shadow-md transition duration-200 hover:bg-vault-50 focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 active:scale-95 dark:border-vault-700 dark:bg-vault-900 dark:text-vault-100 dark:hover:bg-vault-800"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            whileTap={{ scale: 0.95 }}
          >
            {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </motion.button>
          <motion.div
            layout
            className="flex items-center gap-1.5 rounded-full border border-vault-200 bg-white px-3 py-1.5 text-xs shadow-md dark:border-vault-700 dark:bg-vault-900"
          >
            {role === 'admin' ? (
              <Building2 className="size-3.5 text-vault-500" aria-hidden />
            ) : (
              <span className="text-base" aria-hidden>
                👀
              </span>
            )}
            <span className="font-bold text-vault-800 dark:text-vault-100">
              <span className="text-vault-500 dark:text-teal-300">Role</span>{' '}
              <span className="capitalize">{role}</span>
            </span>
          </motion.div>
        </div>
      </div>
    </header>
  )
}
