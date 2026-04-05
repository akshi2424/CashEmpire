export type Role = 'viewer' | 'admin'

export type TransactionType = 'income' | 'expense'

export type ThemeMode = 'light' | 'dark'

/**
 * Display currency. Ledger amounts are always stored in USD; UI converts using `usdRates`.
 */
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY'

/** Every column you can sort the ledger by. */
export type SortKey = 'date' | 'amount' | 'category' | 'type' | 'description'

export type SortDir = 'asc' | 'desc'

export interface Transaction {
  id: string
  date: string
  /** Always stored in USD. */
  amount: number
  category: string
  type: TransactionType
  description: string
}
