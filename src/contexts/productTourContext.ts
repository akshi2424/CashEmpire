import { createContext } from 'react'

/** Context value: manual tour control from any descendant of `ProductTourProvider`. */
export type ProductTourContextValue = {
  startTour: () => void
}

export const ProductTourContext = createContext<ProductTourContextValue | null>(null)
