import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Transaction } from '../types'



// Confetti animation (reused from TransactionCelebration)
import { useMemo } from 'react'

const CONFETTI_HUES = ['#14b8a6', '#f97316', '#a78bfa', '#fbbf24', '#f43f5e'] as const
function detRand(i: number, salt: number): number {
  const n = Math.sin((i + 1) * salt * 12.9898) * 43758.5453
  return n - Math.floor(n)
}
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
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] z-10" aria-hidden>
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

export interface TransactionPopupProps {
  open: boolean
  transaction: Transaction | null
  variant: 'add' | 'edit'
  onClose: () => void
}

export function TransactionPopup({ open, transaction, variant, onClose }: TransactionPopupProps) {
  if (!open || !transaction) return null
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center overflow-y-auto overflow-x-hidden p-3 pb-6 sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 z-0 bg-black/50 backdrop-blur-md"
            aria-label="Close popup"
            onClick={onClose}
          />
          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="tx-popup-title"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            className="relative z-10 my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl sm:p-8 p-6 overflow-hidden flex flex-col justify-start"
          >
            {/* Confetti celebration */}
            <Confetti />
            <div className="flex items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-200">
              <div>
                <h3 id="tx-popup-title" className="font-display text-3xl font-bold text-gray-900">
                  {variant === 'add' ? '✨ Success!' : '✨ Updated!'}
                </h3>
                <p className="mt-2 text-sm text-gray-600 font-medium">
                  {variant === 'add'
                    ? 'Transaction successfully added to your ledger'
                    : 'Transaction successfully updated'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-gray-800 hover:bg-gray-100 transition-all duration-200 hover:scale-110"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
            </div>
            {/* Animated checkmark celebration */}
            <motion.div
              className="mx-auto mb-6 flex justify-center relative z-10"
              initial={{ scale: 0.5, rotate: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-2xl">✓</span>
              </div>
            </motion.div>
            {/* Transaction details with clean grid layout */}
            <div className="grid grid-cols-2 gap-4 relative z-10">
              {/* Date Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl p-5 hover:shadow-md transition-all duration-300 group"
              >
                <p className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-2">📅 Date</p>
                <p className="text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors">{transaction.date}</p>
              </motion.div>

              {/* Amount Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5 hover:shadow-md transition-all duration-300 group"
              >
                <p className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2">💰 Amount</p>
                <p className="text-lg font-bold text-gray-900 group-hover:text-amber-700 transition-colors">${transaction.amount.toLocaleString()}</p>
              </motion.div>

              {/* Category Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-5 hover:shadow-md transition-all duration-300 group"
              >
                <p className="text-xs font-bold text-purple-600 uppercase tracking-wide mb-2">🏷️ Category</p>
                <p className="text-lg font-bold text-gray-900 group-hover:text-purple-700 transition-colors">{transaction.category}</p>
              </motion.div>

              {/* Type Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-200 rounded-xl p-5 hover:shadow-md transition-all duration-300 group"
              >
                <p className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-2">🔄 Type</p>
                <p className="text-lg font-bold text-gray-900 group-hover:text-teal-700 transition-colors capitalize">
                  {transaction.type === 'income' ? 'Income' : 'Expense'}
                </p>
              </motion.div>

              {/* Description Card - Full Width */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="col-span-2 bg-gradient-to-br from-gray-50 to-slate-50 border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all duration-300 group"
              >
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">📝 Description</p>
                <p className="text-base text-gray-800 leading-relaxed group-hover:text-gray-900 transition-colors">
                  {transaction.description || 'No description provided'}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
