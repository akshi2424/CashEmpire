import type { TransactionType } from '../types'

/** Distinct emoji per ledger category (fallback for custom strings). */
const CATEGORY_EMOJI: Record<string, string> = {
  Salary: '💼',
  Freelance: '🧑‍💻',
  Stocks: '📈',
  Investments: '📈',
  Dining: '🍽️',
  Groceries: '🛒',
  Transport: '🚇',
  Shopping: '🛍️',
  'Bills & rent': '🏠',
  Health: '🏥',
  Entertainment: '🎬',
  Transfers: '🔁',
}

export function getCategoryEmoji(category: string): string {
  return CATEGORY_EMOJI[category] ?? '📁'
}

/** Income vs expense — not the same icon for both. */
export function getTypeEmoji(type: TransactionType): string {
  return type === 'income' ? '💹' : '💸'
}

export function getTypeLabel(type: TransactionType): string {
  return type === 'income' ? 'Income' : 'Expense'
}
