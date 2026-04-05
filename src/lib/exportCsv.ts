import type { Transaction } from '../types'

function escapeCell(v: string): string {
  if (/[",\n]/.test(v)) return `"${v.replace(/"/g, '""')}"`
  return v
}

export function exportTransactionsCsv(rows: Transaction[], filename: string): void {
  const header = ['Date', 'Amount_USD', 'Category', 'Type', 'Description']
  const lines = [
    header.join(','),
    ...rows.map((t) =>
      [
        escapeCell(t.date),
        escapeCell(String(t.amount)),
        escapeCell(t.category),
        escapeCell(t.type),
        escapeCell(t.description),
      ].join(','),
    ),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
