import { AnimatePresence, motion } from 'framer-motion'
import { Download, Pencil, Plus, Search } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { getCategoryEmoji, getTypeEmoji } from '../lib/categoryVisuals'
import { exportTransactionsCsv } from '../lib/exportCsv'
import { filterAndSortTransactions } from '../lib/filterTransactions'
import { useFormat } from '../lib/format'
import {
  ALL_CATEGORY_FILTER,
  categoryOptions,
  useFinanceStore,
} from '../store/financeStore'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../data/categories'
import type { SortDir, SortKey, Transaction, TransactionType } from '../types'
import { TransactionModal } from './TransactionModal'
import { TransactionPopup } from './TransactionPopup'

function sortDirLabels(sortBy: SortKey): { asc: string; desc: string } {
  switch (sortBy) {
    case 'amount':
      return { asc: 'Lowest', desc: 'Highest' }
    case 'date':
      return { asc: 'Oldest', desc: 'Newest' }
    case 'category':
    case 'description':
    case 'type':
      return { asc: 'A → Z', desc: 'Z → A' }
    default:
      return { asc: 'A → Z', desc: 'Z → A' }
  }
}

export function TransactionsSection() {
  const { formatCurrency, formatShortDate } = useFormat()

  const transactions = useFinanceStore((s) => s.transactions)
  const role = useFinanceStore((s) => s.role)
  const search = useFinanceStore((s) => s.search)
  const filterCategory = useFinanceStore((s) => s.filterCategory)
  const filterType = useFinanceStore((s) => s.filterType)
  const sortBy = useFinanceStore((s) => s.sortBy)
  const sortDir = useFinanceStore((s) => s.sortDir)
  const setSearch = useFinanceStore((s) => s.setSearch)
  const setFilterCategory = useFinanceStore((s) => s.setFilterCategory)
  const setFilterType = useFinanceStore((s) => s.setFilterType)
  const setSort = useFinanceStore((s) => s.setSort)
  const addTransaction = useFinanceStore((s) => s.addTransaction)
  const updateTransaction = useFinanceStore((s) => s.updateTransaction)

  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add')
  const [editing, setEditing] = useState<Transaction | null>(null)
  const [popupTx, setPopupTx] = useState<{
    tx: Transaction
    variant: 'add' | 'edit'
  } | null>(null)

  const filtered = useMemo(
    () =>
      filterAndSortTransactions(
        transactions,
        search,
        filterCategory,
        filterType,
        sortBy,
        sortDir,
      ),
    [transactions, search, filterCategory, filterType, sortBy, sortDir],
  )

  const canEdit = role === 'admin'
  const dirLabel = useMemo(() => sortDirLabels(sortBy), [sortBy])

  const defaultDirForSort = (key: SortKey): SortDir => {
    switch (key) {
      case 'date':
      case 'amount':
        return 'desc'
      case 'category':
      case 'type':
      case 'description':
        return 'asc'
      default:
        return 'desc'
    }
  }

  const onHeaderClick = (key: SortKey) => {
    if (sortBy === key) {
      setSort(key, sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSort(key, defaultDirForSort(key))
    }
  }

  const sortIndicator = (key: SortKey) => {
    if (sortBy !== key) return '↕'
    return sortDir === 'asc' ? '↑' : '↓'
  }

  const categoryOptionsForType = useMemo(() => {
    if (filterType === 'income') return [ALL_CATEGORY_FILTER, ...INCOME_CATEGORIES]
    if (filterType === 'expense') return [ALL_CATEGORY_FILTER, ...EXPENSE_CATEGORIES]
    return categoryOptions()
  }, [filterType])

  useEffect(() => {
    if (filterType === 'all') return
    const validCategoryOptions =
      filterType === 'income' ? [ALL_CATEGORY_FILTER, ...INCOME_CATEGORIES] : [ALL_CATEGORY_FILTER, ...EXPENSE_CATEGORIES]
    if (!validCategoryOptions.includes(filterCategory)) {
      setFilterCategory(ALL_CATEGORY_FILTER)
    }
  }, [filterCategory, filterType, setFilterCategory])

  return (
    <section className="min-w-0 max-w-full rounded-2xl border border-vault-200 bg-white/95 p-4 shadow-[var(--shadow-card)] sm:p-5 dark:border-vault-800 dark:bg-vault-900/80">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-vault-950 dark:text-vault-50">
            Transactions desk 💼
          </h2>
          <p className="mt-1 text-sm text-vault-600 dark:text-vault-400">
            Search, slice, and sort — admins get velvet-rope access to edits.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" data-tour="primary-action">
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() =>
              exportTransactionsCsv(
                filtered,
                `cash-empire-export-${new Date().toISOString().slice(0, 10)}.csv`,
              )
            }
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-vault-200 bg-white px-4 py-2.5 text-sm font-semibold text-vault-800 shadow-sm transition duration-200 hover:border-vault-300 hover:bg-vault-50 focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 active:scale-95 dark:border-vault-700 dark:bg-vault-950 dark:text-vault-100 dark:hover:bg-vault-800 sm:px-5"
          >
            <Download className="size-4 shrink-0" aria-hidden />
            Export CSV
          </motion.button>
          {canEdit ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setModalMode('add')
                setEditing(null)
                setModalOpen(true)
              }}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-4 py-2.5 text-sm font-semibold text-vault-950 shadow-md transition duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-1 active:scale-95 sm:px-5"
            >
              <Plus className="size-4 shrink-0" aria-hidden />
              Add transaction
            </motion.button>
          ) : (
            <p className="inline-flex min-h-12 items-center gap-2 rounded-full border border-dashed border-vault-300 px-4 py-2 text-xs font-medium text-vault-600 dark:border-vault-600 dark:text-vault-400 sm:px-5">
              🔐 Viewer mode — switch role to add lines
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch">
        <label
          data-tour="ledger-search"
          className="relative flex min-h-12 min-w-0 flex-1 basis-[200px] items-center gap-2 rounded-2xl border border-vault-200 bg-vault-50/80 px-3 py-2.5 shadow-sm transition duration-200 focus-within:ring-2 focus-within:ring-vault-400 focus-within:ring-offset-1 dark:border-vault-700 dark:bg-vault-950/60"
        >
          <Search className="size-4 text-vault-500 shrink-0" aria-hidden />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search memo, category, amount…"
            className="w-full flex-1 bg-transparent text-sm text-vault-950 outline-none placeholder:text-vault-400 dark:text-vault-50"
            aria-label="Search transactions"
          />
        </label>
        <select
          value={filterCategory}
          onChange={(e) => {
            setFilterCategory(e.target.value)
            e.currentTarget.blur()
          }}
          className="native-control min-h-12 w-full min-w-0 rounded-2xl border border-vault-200 bg-white px-3 py-2.5 text-sm font-medium text-vault-800 cursor-pointer appearance-auto shadow-sm transition duration-200 focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 dark:border-vault-700 dark:bg-vault-950 dark:text-vault-100 sm:w-auto sm:min-w-[160px]"
          aria-label="Filter by category"
        >
          {categoryOptionsForType.map((c) => (
            <option key={c} value={c}>
              {c === ALL_CATEGORY_FILTER
                ? '📂 All categories'
                : `${getCategoryEmoji(c)} ${c}`}
            </option>
          ))}
        </select>
        <select
          value={filterType}
          onChange={(e) => {
            setFilterType(e.target.value as 'all' | TransactionType)
            e.currentTarget.blur()
          }}
          className="native-control min-h-12 w-full min-w-0 rounded-2xl border border-vault-200 bg-white px-3 py-2.5 text-sm font-medium text-vault-800 cursor-pointer appearance-auto shadow-sm transition duration-200 focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 dark:border-vault-700 dark:bg-vault-950 dark:text-vault-100 sm:w-auto sm:min-w-[148px]"
          aria-label="Filter by type"
        >
          <option value="all">↔️ All types</option>
          <option value="income">{`${getTypeEmoji('income')} Income`}</option>
          <option value="expense">{`${getTypeEmoji('expense')} Expense`}</option>
        </select>
        <div className="flex min-h-12 w-full min-w-0 gap-2 sm:w-auto sm:shrink-0">
          <select
            value={sortBy}
            onChange={(e) => {
              const next = e.target.value as SortKey
              setSort(next, defaultDirForSort(next))
              e.currentTarget.blur()
            }}
            className="native-control min-h-12 min-w-0 flex-1 rounded-2xl border border-vault-200 bg-white px-3 py-2.5 text-sm font-medium text-vault-800 cursor-pointer appearance-auto shadow-sm transition duration-200 focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 dark:border-vault-700 dark:bg-vault-950 dark:text-vault-100 sm:min-w-[148px]"
            aria-label="Sort by column"
          >
            <option value="date">📅 Date</option>
            <option value="amount">💵 Amount</option>
            <option value="category">🏷️ Category (A–Z)</option>
            <option value="type">{`${getTypeEmoji('income')} Type`}</option>
            <option value="description">📝 Description (A–Z)</option>
          </select>
          <select
            value={sortDir}
            onChange={(e) => {
              setSort(sortBy, e.target.value as SortDir)
              e.currentTarget.blur()
            }}
            className="native-control min-h-12 min-w-[8.75rem] shrink-0 rounded-2xl border border-vault-200 bg-white px-3 py-2.5 text-sm font-medium text-vault-800 cursor-pointer appearance-auto shadow-sm transition duration-200 focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 dark:border-vault-700 dark:bg-vault-950 dark:text-vault-100"
            aria-label="Sort direction"
          >
            <option value="asc">{dirLabel.asc}</option>
            <option value="desc">{dirLabel.desc}</option>
          </select>
        </div>
      </div>

      <div className="mt-5 min-w-0 overflow-x-auto overscroll-x-contain rounded-2xl border border-vault-200/80 [-webkit-overflow-scrolling:touch] dark:border-vault-800">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center text-sm text-vault-600 dark:text-vault-400">
            <span className="text-4xl" aria-hidden>
              🏜️
            </span>
            <p className="max-w-md font-medium text-vault-800 dark:text-vault-200">
              Nothing matches this filter — tweak search or reset filters to see your ledger
              again.
            </p>
          </div>
        ) : (
          <table className="w-full min-w-[600px] border-collapse text-left text-sm sm:min-w-[640px] md:min-w-[720px]">
            <thead className="bg-vault-100/90 text-xs font-semibold uppercase tracking-wide text-vault-600 dark:bg-vault-950/80 dark:text-vault-400">
              <tr>
                <th className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onHeaderClick('date')}
                    className="inline-flex items-center gap-1 font-semibold hover:text-vault-900 dark:hover:text-vault-100"
                  >
                    Date {sortIndicator('date')}
                  </button>
                </th>
                <th className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onHeaderClick('description')}
                    className="inline-flex items-center gap-1 font-semibold hover:text-vault-900 dark:hover:text-vault-100"
                  >
                    Details {sortIndicator('description')}
                  </button>
                </th>
                <th className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onHeaderClick('category')}
                    className="inline-flex items-center gap-1 font-semibold hover:text-vault-900 dark:hover:text-vault-100"
                  >
                    Category {sortIndicator('category')}
                  </button>
                </th>
                <th className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onHeaderClick('type')}
                    className="inline-flex items-center gap-1 font-semibold hover:text-vault-900 dark:hover:text-vault-100"
                  >
                    Type {sortIndicator('type')}
                  </button>
                </th>
                <th className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onHeaderClick('amount')}
                    className="inline-flex items-center gap-1 font-semibold hover:text-vault-900 dark:hover:text-vault-100"
                  >
                    Amount {sortIndicator('amount')}
                  </button>
                </th>
                <th className="px-4 py-3 text-right">{canEdit ? 'Actions' : ''}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-vault-100 dark:divide-vault-800">
              {filtered.map((tx, i) => (
                <motion.tr
                  key={tx.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(0.04 * i, 0.4), duration: 0.35 }}
                  className="bg-white/80 hover:bg-vault-50/90 dark:bg-vault-900/40 dark:hover:bg-vault-900/70"
                >
                  <td className="whitespace-nowrap px-4 py-3 text-vault-700 dark:text-vault-200">
                    {formatShortDate(tx.date)}
                  </td>
                  <td className="max-w-[260px] px-4 py-3 text-vault-900 dark:text-vault-50">
                    <span className="line-clamp-2">{tx.description}</span>
                  </td>
                  <td className="px-3 py-3 sm:px-4">
                    <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-vault-100 px-2.5 py-1 text-xs font-semibold text-vault-800 dark:bg-vault-800 dark:text-vault-100">
                      <span className="shrink-0 text-base leading-none" aria-hidden>
                        {getCategoryEmoji(tx.category)}
                      </span>
                      <span className="truncate">{tx.category}</span>
                    </span>
                  </td>
                  <td className="px-3 py-3 sm:px-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                        tx.type === 'income'
                          ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                          : 'bg-orange-500/15 text-orange-900 dark:text-orange-300'
                      }`}
                    >
                      <span className="text-base leading-none" aria-hidden>
                        {getTypeEmoji(tx.type)}
                      </span>
                      {tx.type}
                    </span>
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold tabular-nums ${
                      tx.type === 'income'
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '−'}
                    {formatCurrency(tx.amount)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {canEdit ? (
                      <button
                        type="button"
                        onClick={() => {
                          setModalMode('edit')
                          setEditing(tx)
                          setModalOpen(true)
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-vault-200 px-3 py-1 text-xs font-semibold text-vault-800 hover:bg-vault-50 dark:border-vault-700 dark:text-vault-100 dark:hover:bg-vault-800"
                      >
                        <Pencil className="size-3.5" aria-hidden />
                        Edit
                      </button>
                    ) : null}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <TransactionModal
        key={modalOpen ? `${modalMode}-${editing?.id ?? 'new'}` : 'closed'}
        open={modalOpen}
        mode={modalMode}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSave={(payload) => {
          if (modalMode === 'add') {
            addTransaction(payload)
            const first = useFinanceStore.getState().transactions[0]
            if (first) {
              setPopupTx({ tx: first, variant: 'add' })
            }
          } else if (editing) {
            updateTransaction(editing.id, payload)
            const updated = useFinanceStore
              .getState()
              .transactions.find((tr) => tr.id === editing.id)
            if (updated) {
              setPopupTx({ tx: updated, variant: 'edit' })
            }
          }
        }}
      />

      <AnimatePresence>
      </AnimatePresence>
      <TransactionPopup
        open={!!popupTx}
        transaction={popupTx?.tx ?? null}
        variant={popupTx?.variant ?? 'add'}
        onClose={() => setPopupTx(null)}
      />
    </section>
  )
}
