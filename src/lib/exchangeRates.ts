import type { CurrencyCode } from '../types'

/** All wallet currencies we support in the UI. */
export const SUPPORTED_CURRENCIES: CurrencyCode[] = ['USD', 'EUR', 'GBP', 'INR', 'JPY']

/**
 * Demo fallback: units of each currency per 1 USD (e.g. 1 USD ≈ 0.92 EUR).
 * Replaced when `fetchUsdRates()` succeeds (Frankfurter API).
 */
export const FALLBACK_USD_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 83.12,
  JPY: 149.5,
}

/** Convert a ledger amount stored in USD into the selected display currency. */
export function convertUsdToDisplay(
  usd: number,
  currency: CurrencyCode,
  rates: Record<CurrencyCode, number>,
): number {
  const r = rates[currency] ?? 1
  return usd * r
}

/** Convert a user-entered display amount back to USD for storage. */
export function convertDisplayToUsd(
  display: number,
  currency: CurrencyCode,
  rates: Record<CurrencyCode, number>,
): number {
  const r = rates[currency] ?? 1
  if (r === 0) return display
  return display / r
}

/** Pull latest USD-base rates (free, no API key). */
export async function fetchUsdRates(): Promise<Record<CurrencyCode, number>> {
  try {
    const res = await fetch(
      'https://api.frankfurter.app/latest?from=USD&to=EUR,GBP,INR,JPY',
    )
    if (!res.ok) throw new Error('rates http')
    const data = (await res.json()) as { rates: Record<string, number> }
    return {
      USD: 1,
      EUR: data.rates.EUR ?? FALLBACK_USD_RATES.EUR,
      GBP: data.rates.GBP ?? FALLBACK_USD_RATES.GBP,
      INR: data.rates.INR ?? FALLBACK_USD_RATES.INR,
      JPY: data.rates.JPY ?? FALLBACK_USD_RATES.JPY,
    }
  } catch {
    return { ...FALLBACK_USD_RATES }
  }
}
