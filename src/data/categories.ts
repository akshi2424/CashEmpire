import type { TransactionType } from '../types'

/** Income-only categories (picker when type = income). */
export const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Stocks'] as const

/** Expense-only categories (picker when type = expense). Everything else lives here. */
export const EXPENSE_CATEGORIES = [
  'Dining',
  'Groceries',
  'Transport',
  'Shopping',
  'Bills & rent',
  'Health',
  'Entertainment',
  'Transfers',
  'Investments',
] as const

/** Full ledger vocabulary (filters, exports, analytics). */
export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES] as const

export type CategoryName = (typeof ALL_CATEGORIES)[number]

export function categoriesForType(type: TransactionType): readonly string[] {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}

export function defaultCategoryForType(type: TransactionType): string {
  return type === 'income' ? INCOME_CATEGORIES[0]! : EXPENSE_CATEGORIES[0]!
}
