import type { SortDir, SortKey, Transaction, TransactionType } from '../types'
import { parseDay } from './dates'

function comparePrimary(a: Transaction, b: Transaction, sortBy: SortKey): number {
  switch (sortBy) {
    case 'date':
      return parseDay(a.date).getTime() - parseDay(b.date).getTime()
    case 'amount':
      return a.amount - b.amount
    case 'category':
      return a.category.localeCompare(b.category, undefined, { sensitivity: 'base' })
    case 'type':
      return a.type.localeCompare(b.type)
    case 'description':
      return a.description.localeCompare(b.description, undefined, { sensitivity: 'base' })
    default:
      return 0
  }
}

/** Stable ordering when primary keys match: newer date, then id. */
function tieBreak(a: Transaction, b: Transaction): number {
  const byDate = parseDay(b.date).getTime() - parseDay(a.date).getTime()
  if (byDate !== 0) return byDate
  return a.id.localeCompare(b.id)
}

export function filterAndSortTransactions(
  transactions: Transaction[],
  search: string,
  filterCategory: string,
  filterType: 'all' | TransactionType,
  sortBy: SortKey,
  sortDir: SortDir,
): Transaction[] {
  const q = search.trim().toLowerCase()

  let list = transactions.filter((t) => {
    if (filterType !== 'all' && t.type !== filterType) return false
    if (filterCategory !== 'all' && t.category !== filterCategory) return false
    if (!q) return true
    return (
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.amount.toString().includes(q)
    )
  })

  list = [...list].sort((a, b) => {
    const primary = comparePrimary(a, b, sortBy)
    if (primary !== 0) {
      return sortDir === 'asc' ? primary : -primary
    }
    return tieBreak(a, b)
  })

  return list
}
