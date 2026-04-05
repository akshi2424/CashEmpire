import { useMemo } from 'react'
import { convertUsdToDisplay } from './exchangeRates'
import { useFinanceStore } from '../store/financeStore'
import type { CurrencyCode } from '../types'

function maxFractionDigits(currency: CurrencyCode, n: number): number {
  if (currency === 'JPY') return 0
  return n % 1 === 0 ? 0 : 2
}

/**
 * Formats ledger amounts: values in the store are USD; display uses `currency` × `usdRates`.
 */
export function useFormat() {
  const currency = useFinanceStore((s) => s.currency)
  const usdRates = useFinanceStore((s) => s.usdRates)

  return useMemo(
    () => ({
      formatCurrency: (amountUsd: number) => {
        const display = convertUsdToDisplay(amountUsd, currency, usdRates)
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency,
          maximumFractionDigits: maxFractionDigits(currency, display),
        }).format(display)
      },

      formatShortDate: (iso: string) => {
        const d = new Date(`${iso}T12:00:00`)
        return new Intl.DateTimeFormat('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }).format(d)
      },
    }),
    [currency, usdRates],
  )
}
