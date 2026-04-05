import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useState } from 'react'
import { categoriesForType, defaultCategoryForType } from '../data/categories'
import { convertDisplayToUsd, convertUsdToDisplay } from '../lib/exchangeRates'
import { getCategoryEmoji, getTypeEmoji } from '../lib/categoryVisuals'
import { useFinanceStore } from '../store/financeStore'
import type { Transaction, TransactionType } from '../types'

export interface TransactionModalProps {
  open: boolean
  mode: 'add' | 'edit'
  initial: Transaction | null
  onClose: () => void
  onSave: (payload: Omit<Transaction, 'id'>) => void
}

const emptyForm = (): Omit<Transaction, 'id'> => ({
  date: new Date().toISOString().slice(0, 10),
  amount: 0,
  category: defaultCategoryForType('expense'),
  type: 'expense',
  description: '',
})

function deriveForm(
  mode: 'add' | 'edit',
  initial: Transaction | null,
): Omit<Transaction, 'id'> {
  if (mode === 'edit' && initial) {
    return {
      date: initial.date,
      amount: initial.amount,
      category: initial.category,
      type: initial.type,
      description: initial.description,
    }
  }
  return emptyForm()
}

export function TransactionModal({
  open,
  mode,
  initial,
  onClose,
  onSave,
}: TransactionModalProps) {
  const currency = useFinanceStore((s) => s.currency)
  const usdRates = useFinanceStore((s) => s.usdRates)

  const [form, setForm] = useState<Omit<Transaction, 'id'>>(() =>
    deriveForm(mode, initial),
  )

  const categoryList = categoriesForType(form.type)
  const displayAmount = convertUsdToDisplay(form.amount, currency, usdRates)
  const step = currency === 'JPY' ? 1 : 0.01

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center overflow-y-auto overflow-x-hidden p-3 pb-6 sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 z-0 bg-black/45"
            aria-label="Close dialog"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tx-modal-title"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            className="relative z-10 my-auto w-full max-w-md rounded-3xl border border-vault-200 bg-white p-5 shadow-2xl sm:p-6 dark:border-vault-700 dark:bg-vault-900"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p
                  id="tx-modal-title"
                  className="font-display text-lg font-semibold text-vault-950 dark:text-vault-50"
                >
                  {mode === 'add' ? '✨ New ledger line' : '✏️ Edit transaction'}
                </p>
                <p className="mt-1 text-xs text-vault-600 dark:text-vault-400">
                  Simulated admin action — saved in USD; amounts convert by your display currency.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-vault-600 hover:bg-vault-100 dark:text-vault-300 dark:hover:bg-vault-800"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              className="mt-5 space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                const amount = Number(form.amount)
                if (!form.description.trim() || Number.isNaN(amount) || amount <= 0) return
                onSave({ ...form, amount, description: form.description.trim() })
                onClose()
              }}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-vault-700 dark:text-vault-200">
                  Date
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                    className="native-control mt-2 w-full rounded-xl border border-vault-200 bg-white px-4 py-3 text-sm text-vault-950 outline-none ring-vault-400 focus:ring-2 transition duration-200 dark:border-vault-700 dark:bg-vault-950 dark:text-vault-50"
                  />
                </label>
                <label className="block text-xs font-semibold text-vault-700 dark:text-vault-200">
                  Amount ({currency})
                  <input
                    type="number"
                    min={step}
                    step={step}
                    required
                    value={form.amount > 0 ? displayAmount : ''}
                    onChange={(e) => {
                      const raw = e.target.value
                      if (raw === '') {
                        setForm((f) => ({ ...f, amount: 0 }))
                        return
                      }
                      const v = parseFloat(raw)
                      if (Number.isNaN(v)) return
                      setForm((f) => ({
                        ...f,
                        amount: convertDisplayToUsd(v, currency, usdRates),
                      }))
                    }}
                    className="native-control mt-1 w-full rounded-xl border border-vault-200 bg-white px-3 py-2 text-sm text-vault-950 outline-none ring-vault-400 focus:ring-2 dark:border-vault-700 dark:bg-vault-950 dark:text-vault-50"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-vault-700 dark:text-vault-200">
                  Category
                  <select
                    value={form.category}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, category: e.target.value }))
                      e.currentTarget.blur()
                    }}
                    className="native-control mt-2 w-full appearance-auto rounded-xl border border-vault-200 bg-white px-4 py-3 pr-8 text-sm text-vault-950 outline-none ring-vault-400 focus:ring-2 transition duration-200 cursor-pointer dark:border-vault-700 dark:bg-vault-950 dark:text-vault-50 sm:pr-4"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 8px center',
                      backgroundSize: '12px',
                      paddingRight: '28px',
                    }}
                  >
                    {categoryList.map((c) => (
                      <option key={c} value={c}>
                        {getCategoryEmoji(c)} {c}
                      </option>
                    ))}
                  </select>
                </label>
                <fieldset className="text-xs font-semibold text-vault-700 dark:text-vault-200">
                  <legend className="sr-only">Transaction type</legend>
                  <span className="block">Type</span>
                  <div className="mt-2 flex gap-2">
                    {(['expense', 'income'] as TransactionType[]).map((ty) => (
                      <label
                        key={ty}
                        className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium capitalize ${
                          form.type === ty
                            ? 'border-vault-500 bg-vault-50 text-vault-900 dark:border-vault-400 dark:bg-vault-950 dark:text-vault-50'
                            : 'border-vault-200 bg-white text-vault-700 dark:border-vault-700 dark:bg-vault-900 dark:text-vault-200'
                        }`}
                      >
                        <input
                          type="radio"
                          name="type"
                          className="sr-only"
                          checked={form.type === ty}
                          onChange={() =>
                            setForm((f) => {
                              const allowed = categoriesForType(ty)
                              const category = allowed.includes(f.category)
                                ? f.category
                                : defaultCategoryForType(ty)
                              return { ...f, type: ty, category }
                            })
                          }
                        />
                        {getTypeEmoji(ty)} {ty === 'income' ? 'Income' : 'Expense'}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>

              <label className="block text-xs font-semibold text-vault-700 dark:text-vault-200">
                Memo / description
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="native-control mt-2 w-full resize-none rounded-xl border border-vault-200 bg-white px-4 py-3 text-sm text-vault-950 outline-none ring-vault-400 focus:ring-2 transition duration-200 dark:border-vault-700 dark:bg-vault-950 dark:text-vault-50"
                  placeholder="e.g., Quarterly dividend, brunch with mentors…"
                />
              </label>

              <div className="flex flex-wrap justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-vault-200 px-5 py-3 text-sm font-semibold text-vault-800 transition duration-200 hover:bg-vault-50 focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 active:scale-95 dark:border-vault-700 dark:text-vault-100 dark:hover:bg-vault-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-vault-600 to-vault-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-vault-600/25 transition duration-200 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-vault-400 focus:ring-offset-1 active:scale-95"
                >
                  Save
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
