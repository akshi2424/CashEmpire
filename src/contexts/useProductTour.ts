import { useContext } from 'react'
import { ProductTourContext } from './productTourContext'

export function useProductTour() {
  const ctx = useContext(ProductTourContext)
  if (!ctx) {
    throw new Error('useProductTour must be used within ProductTourProvider')
  }
  return ctx
}
