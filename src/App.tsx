import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FinancialHeroAnimation } from './components/FinancialHeroAnimation'
import { BalanceTrendChart } from './components/BalanceTrendChart'
import { HeaderBar } from './components/HeaderBar'
import { InsightsPanel } from './components/InsightsPanel'
import { RoleSwitcher } from './components/RoleSwitcher'
import { SpendingBreakdownChart } from './components/SpendingBreakdownChart'
import { PremiumSplashLoader } from './components/PremiumSplashLoader'
import { SummaryCards } from './components/SummaryCards'
import { TransactionsSection } from './components/TransactionsSection'
import { usePersistHydrated } from './hooks/usePersistHydrated'
import { useFinanceStore } from './store/financeStore'

function App() {
  const applyTheme = useFinanceStore((s) => s.applyThemeToDocument)
  const refreshExchangeRates = useFinanceStore((s) => s.refreshExchangeRates)
  const hydrated = usePersistHydrated()
  const [minimumLoaderVisible, setMinimumLoaderVisible] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMinimumLoaderVisible(false)
    }, 2400)
    return () => window.clearTimeout(timer)
  }, [])

  const shouldShowLoader = !hydrated || minimumLoaderVisible

  useEffect(() => {
    applyTheme()
    const unsub = useFinanceStore.persist.onFinishHydration(() => {
      useFinanceStore.getState().applyThemeToDocument()
    })
    return unsub
  }, [applyTheme])

  useEffect(() => {
    if (!hydrated) return
    void refreshExchangeRates()
  }, [hydrated, refreshExchangeRates])

  return (
    <>
      <AnimatePresence mode="wait">
        {shouldShowLoader && (
          <PremiumSplashLoader key="preloader" />
        )}
      </AnimatePresence>

      {!shouldShowLoader && (
        <div className="app-mesh min-h-svh max-w-[100vw] overflow-x-clip vault-grid bg-gradient-to-b from-vault-50 via-vault-50/95 to-vault-100/90 text-vault-950 dark:from-[#031c1b] dark:via-vault-950 dark:to-vault-950 dark:text-vault-100">
          <HeaderBar />

          <motion.main
            className="mx-auto min-w-0 max-w-6xl space-y-10 px-3 py-8 sm:px-5 md:px-6 lg:space-y-12 lg:py-12"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.section
              layout
              className="grid min-w-0 items-center gap-8 rounded-[1.75rem] border border-vault-200/60 bg-white/75 p-5 shadow-[var(--shadow-glow)] backdrop-blur-xl sm:gap-10 sm:rounded-[2rem] sm:p-6 md:grid-cols-[1.05fr_minmax(0,0.95fr)] md:p-10 dark:border-vault-800/80 dark:bg-vault-950/55"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className="min-w-0 text-left">
                <motion.p
                  className="inline-flex items-center gap-2 rounded-full border border-vault-200/90 bg-white/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-vault-600 shadow-sm dark:border-vault-700 dark:bg-vault-900/80 dark:text-teal-300/90"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  ✨ CashEmpire treasury
                </motion.p>
                <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl lg:text-[3.25rem]">
                  <span className="text-gradient-brand">Build your cash empire</span>
                  <br />
                  <span className="text-vault-950 dark:text-white">one line at a time.</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-vault-700 dark:text-vault-300">
                  Summaries, charts, role-based controls, and a transactions desk — with live FX so
                  every amount reflects your chosen currency.
                </p>
                <motion.ul
                  className="mt-8 flex flex-wrap gap-2.5"
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.07 } },
                  }}
                >
                  {[
                    { emoji: '📊', label: 'Balance arc' },
                    { emoji: '🍩', label: 'Spend lens' },
                    { emoji: '🧠', label: 'Insights' },
                    { emoji: '💱', label: 'Live FX' },
                  ].map((chip) => (
                    <motion.li
                      key={chip.label}
                      variants={{
                        hidden: { opacity: 0, y: 12, scale: 0.96 },
                        show: { opacity: 1, y: 0, scale: 1 },
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                      className="inline-flex items-center gap-2 rounded-full border border-vault-200/90 bg-white/95 px-4 py-2 text-xs font-semibold text-vault-800 shadow-md dark:border-vault-700 dark:bg-vault-900/85 dark:text-vault-100"
                    >
                      <span aria-hidden>{chip.emoji}</span>
                      {chip.label}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
              <FinancialHeroAnimation />
            </motion.section>

            <SummaryCards />

            <RoleSwitcher />

            <motion.section
              className="grid min-w-0 gap-8 lg:grid-cols-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="min-w-0 rounded-[1.75rem] border border-vault-200/80 bg-white/90 p-5 shadow-[var(--shadow-card)] backdrop-blur-sm sm:p-6 dark:border-vault-800 dark:bg-vault-900/75"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <div className="mb-3 flex min-w-0 flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-vault-950 sm:text-xl dark:text-vault-50">
                    Balance trend
                  </h2>
                  <span className="text-2xl" aria-hidden>
                    📈
                  </span>
                </div>
                <p className="mb-4 text-sm text-vault-600 dark:text-vault-400">
                  Running total after each line — shown in your display currency.
                </p>
                <div className="min-h-[260px] w-full min-w-0">
                  <BalanceTrendChart />
                </div>
              </motion.div>
              <motion.div
                className="min-w-0 rounded-[1.75rem] border border-vault-200/80 bg-white/90 p-5 shadow-[var(--shadow-card)] backdrop-blur-sm sm:p-6 dark:border-vault-800 dark:bg-vault-900/75"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <div className="mb-3 flex min-w-0 flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-vault-950 sm:text-xl dark:text-vault-50">
                    Spending mosaic
                  </h2>
                  <span className="text-2xl" aria-hidden>
                    🧁
                  </span>
                </div>
                <p className="mb-4 text-sm text-vault-600 dark:text-vault-400">
                  Expense-only donut — category totals convert with FX.
                </p>
                <SpendingBreakdownChart />
              </motion.div>
            </motion.section>

            <InsightsPanel />
            <TransactionsSection />
          </motion.main>
        </div>
      )}
    </>
  )
}

export default App
