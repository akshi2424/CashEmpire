export function parseDay(iso: string): Date {
  return new Date(`${iso}T12:00:00`)
}

export function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1)
}

export function endOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59, 999)
}

export function subMonths(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth() - n, d.getDate())
}

export function isWithinInterval(
  day: Date,
  interval: { start: Date; end: Date },
): boolean {
  return day >= interval.start && day <= interval.end
}

export function formatMonthYear(d: Date): string {
  return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(d)
}

export function formatChartDay(iso: string): string {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(
    parseDay(iso),
  )
}

/** Inclusive month walk from `start` through `end` (same month allowed). */
export function eachMonthInRange(start: Date, end: Date): Date[] {
  const out: Date[] = []
  let cur = startOfMonth(start)
  const last = startOfMonth(end)
  while (cur <= last) {
    out.push(new Date(cur))
    cur = new Date(cur.getFullYear(), cur.getMonth() + 1, 1)
  }
  return out
}
