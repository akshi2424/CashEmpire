import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CurrencyCode, Role, SortDir, SortKey, ThemeMode, Transaction, TransactionType } from '../types'
import { CATEGORIES, seedTransactions } from '../data/seed'
import { FALLBACK_USD_RATES, fetchUsdRates as pullUsdRates } from '../lib/exchangeRates'

export interface FinanceState {
  transactions: Transaction[]
  role: Role
  theme: ThemeMode
  currency: CurrencyCode
  /** Units of each currency per 1 USD (from Frankfurter or fallback). */
  usdRates: Record<CurrencyCode, number>
  ratesLoading: boolean
  search: string
  filterCategory: string
  filterType: 'all' | TransactionType
  sortBy: SortKey
  sortDir: SortDir
  setRole: (role: Role) => void
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
  setCurrency: (currency: CurrencyCode) => void
  refreshExchangeRates: () => Promise<void>
  setSearch: (v: string) => void
  setFilterCategory: (v: string) => void
  setFilterType: (v: 'all' | TransactionType) => void
  setSort: (by: SortKey, dir: SortDir) => void
  addTransaction: (t: Omit<Transaction, 'id'>) => void
  updateTransaction: (id: string, patch: Partial<Omit<Transaction, 'id'>>) => void
  resetDemoData: () => void
  applyThemeToDocument: () => void
}

function randomId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `tx-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      transactions: seedTransactions,
      role: 'viewer',
      theme: 'light',
      currency: 'USD',
      usdRates: { ...FALLBACK_USD_RATES },
      ratesLoading: false,
      search: '',
      filterCategory: 'all',
      filterType: 'all',
      sortBy: 'date',
      sortDir: 'desc',

      setRole: (role) => set({ role }),

      setTheme: (theme) => {
        set({ theme })
        queueMicrotask(() => get().applyThemeToDocument())
      },

      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light'
        set({ theme: next })
        queueMicrotask(() => get().applyThemeToDocument())
      },

      setCurrency: (currency) => set({ currency }),

      refreshExchangeRates: async () => {
        set({ ratesLoading: true })
        try {
          const usdRates = await pullUsdRates()
          set({ usdRates, ratesLoading: false })
        } catch {
          set({ usdRates: { ...FALLBACK_USD_RATES }, ratesLoading: false })
        }
      },

      setSearch: (search) => set({ search }),
      setFilterCategory: (filterCategory) => set({ filterCategory }),
      setFilterType: (filterType) => set({ filterType }),
      setSort: (sortBy, sortDir) => set({ sortBy, sortDir }),

      addTransaction: (t) =>
        set((s) => ({
          transactions: [{ ...t, id: randomId() }, ...s.transactions],
        })),

      updateTransaction: (id, patch) =>
        set((s) => ({
          transactions: s.transactions.map((tr) =>
            tr.id === id ? { ...tr, ...patch } : tr,
          ),
        })),

      resetDemoData: () => set({ transactions: [...seedTransactions] }),

      applyThemeToDocument: () => {
        const root = document.documentElement
        if (get().theme === 'dark') root.classList.add('dark')
        else root.classList.remove('dark')
      },
    }),
    {
      name: 'cash-empire-finance',
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        theme: s.theme,
        currency: s.currency,
      }),
      onRehydrateStorage: () => (state) => {
        queueMicrotask(() => state?.applyThemeToDocument())
      },
    },
  ),
)

export const ALL_CATEGORY_FILTER = 'all'

export function categoryOptions(): string[] {
  return [ALL_CATEGORY_FILTER, ...CATEGORIES]
}
