import type { Transaction } from '../types'
import { OPENING_BALANCE } from '../data/seed'
import {
  eachMonthInRange,
  endOfMonth,
  formatChartDay,
  formatMonthYear,
  isWithinInterval,
  parseDay,
  startOfMonth,
  subMonths,
} from './dates'

export interface BalancePoint {
  label: string
  balance: number
}

export interface CategorySlice {
  category: string
  value: number
}

export function totalIncome(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0)
}

export function totalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0)
}

export function currentBalance(transactions: Transaction[]): number {
  return OPENING_BALANCE + totalIncome(transactions) - totalExpenses(transactions)
}

/** Cumulative balance after each transaction, sampled for chart readability. */
export function balanceTrendSeries(transactions: Transaction[]): BalancePoint[] {
  const sorted = [...transactions].sort(
    (a, b) => parseDay(a.date).getTime() - parseDay(b.date).getTime(),
  )
  let balance = OPENING_BALANCE
  const points: BalancePoint[] = [{ label: 'Opening', balance: OPENING_BALANCE }]
  for (const t of sorted) {
    balance += t.type === 'income' ? t.amount : -t.amount
    points.push({
      label: formatChartDay(t.date),
      balance,
    })
  }
  if (points.length > 14) {
    const step = Math.ceil(points.length / 14)
    const sampled: BalancePoint[] = []
    for (let i = 0; i < points.length; i += step) sampled.push(points[i]!)
    if (sampled[sampled.length - 1] !== points[points.length - 1]) {
      sampled.push(points[points.length - 1]!)
    }
    return sampled
  }
  return points
}

export function spendingByCategory(transactions: Transaction[]): CategorySlice[] {
  const map = new Map<string, number>()
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount)
  }
  return [...map.entries()]
    .map(([category, value]) => ({ category, value }))
    .sort((a, b) => b.value - a.value)
}

export function highestSpendingCategory(
  transactions: Transaction[],
): { category: string; amount: number } | null {
  const slices = spendingByCategory(transactions)
  const top = slices[0]
  if (!top || top.value <= 0) return null
  return { category: top.category, amount: top.value }
}

export function monthExpenseTotals(
  transactions: Transaction[],
  reference: Date = new Date(),
): { label: string; total: number }[] {
  const start = startOfMonth(subMonths(reference, 2))
  const end = endOfMonth(reference)
  const months = eachMonthInRange(start, end)
  return months.map((mStart) => {
    const mEnd = endOfMonth(mStart)
    const total = transactions
      .filter((t) => t.type === 'expense')
      .filter((t) =>
        isWithinInterval(parseDay(t.date), { start: mStart, end: mEnd }),
      )
      .reduce((s, t) => s + t.amount, 0)
    return { label: formatMonthYear(mStart), total }
  })
}

export function monthOverMonthExpenseDelta(transactions: Transaction[]): {
  currentLabel: string
  previousLabel: string
  current: number
  previous: number
  pct: number | null
} | null {
  const ref = new Date()
  const curStart = startOfMonth(ref)
  const curEnd = endOfMonth(ref)
  const prevStart = startOfMonth(subMonths(ref, 1))
  const prevEnd = endOfMonth(subMonths(ref, 1))

  const current = transactions
    .filter((t) => t.type === 'expense')
    .filter((t) => isWithinInterval(parseDay(t.date), { start: curStart, end: curEnd }))
    .reduce((s, t) => s + t.amount, 0)

  const previous = transactions
    .filter((t) => t.type === 'expense')
    .filter((t) =>
      isWithinInterval(parseDay(t.date), { start: prevStart, end: prevEnd }),
    )
    .reduce((s, t) => s + t.amount, 0)

  if (current === 0 && previous === 0) return null

  const pct =
    previous > 0 ? ((current - previous) / previous) * 100 : current > 0 ? 100 : null

  return {
    currentLabel: formatMonthYear(curStart),
    previousLabel: formatMonthYear(prevStart),
    current,
    previous,
    pct,
  }
}

export function savingsRate(transactions: Transaction[]): number | null {
  const inc = totalIncome(transactions)
  const exp = totalExpenses(transactions)
  if (inc <= 0) return null
  return ((inc - exp) / inc) * 100
}
