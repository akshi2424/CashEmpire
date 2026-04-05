import { useEffect, useState } from 'react'
import { useFinanceStore } from '../store/financeStore'

export function usePersistHydrated(): boolean {
  const [hydrated, setHydrated] = useState(() => useFinanceStore.persist.hasHydrated())

  useEffect(() => {
    return useFinanceStore.persist.onFinishHydration(() => {
      setHydrated(true)
    })
  }, [])

  return hydrated
}
