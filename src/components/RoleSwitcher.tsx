import { motion } from 'framer-motion'
import { useFinanceStore } from '../store/financeStore'
import type { Role } from '../types'

const ROLES: { value: Role; label: string; hint: string; emoji: string }[] = [
  {
    value: 'viewer',
    label: 'Viewer',
    hint: 'Read-only — browse dashboards & insights',
    emoji: '🔐',
  },
  {
    value: 'admin',
    label: 'Branch admin',
    hint: 'Add or edit transactions (simulated)',
    emoji: '🖊️',
  },
]

export function RoleSwitcher() {
  const role = useFinanceStore((s) => s.role)
  const setRole = useFinanceStore((s) => s.setRole)

  return (
    <section className="min-w-0 rounded-2xl border border-vault-200 bg-white/90 p-4 shadow-[var(--shadow-card)] sm:p-5 dark:border-vault-800 dark:bg-vault-900/70">
      <div className="flex min-w-0 flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h2 className="font-display text-lg font-semibold text-vault-950 dark:text-vault-50">
            Role playground
          </h2>
          <p className="mt-1 max-w-xl text-sm text-vault-600 dark:text-vault-300">
            Flip between a curious <strong className="font-medium">viewer</strong> and a{' '}
            <strong className="font-medium">branch admin</strong> — front-end simulation only.
          </p>
        </div>
        <div className="flex min-w-0 w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap">
          {ROLES.map((r) => {
            const active = role === r.value
            return (
              <motion.button
                key={r.value}
                type="button"
                onClick={() => setRole(r.value)}
                className={`relative flex min-h-[4.5rem] w-full min-w-0 items-start gap-3 rounded-2xl border px-4 py-3 text-left transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 sm:min-w-[200px] sm:max-w-[280px] sm:flex-1 ${
                  active
                    ? 'border-vault-500 bg-vault-50 ring-2 ring-vault-400/40 focus:ring-vault-400 dark:border-vault-400 dark:bg-vault-950/60 dark:ring-vault-500/30 dark:focus:ring-vault-400'
                    : 'border-vault-200 bg-white hover:border-vault-300 focus:ring-vault-400 dark:border-vault-700 dark:bg-vault-950/40 dark:hover:border-vault-600'
                }`}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                aria-pressed={active}
              >
                <span className="text-2xl leading-none" aria-hidden>
                  {r.emoji}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-vault-950 dark:text-vault-50">
                    {r.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-vault-600 dark:text-vault-400">
                    {r.hint}
                  </span>
                </span>
                {active && (
                  <motion.span
                    layoutId="role-pill"
                    className="absolute -right-1 -top-1 size-3 rounded-full bg-gold-500 shadow-[0_0_0_4px_rgba(255,255,255,0.9)] dark:shadow-[0_0_0_4px_rgba(12,18,34,0.9)]"
                    transition={{ type: 'spring', stiffness: 500, damping: 34 }}
                  />
                )}
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
