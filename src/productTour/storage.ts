/**
 * localStorage key: once the user completes or skips the Joyride tour,
 * we set this so the tour does not auto-start on the next visit.
 */
export const PRODUCT_TOUR_STORAGE_KEY = 'cash-empire-product-tour-complete'

export function hasCompletedProductTour(): boolean {
  try {
    return localStorage.getItem(PRODUCT_TOUR_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export function markProductTourComplete(): void {
  try {
    localStorage.setItem(PRODUCT_TOUR_STORAGE_KEY, 'true')
  } catch {
    /* private mode / blocked storage */
  }
}
