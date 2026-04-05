import { Joyride, EVENTS, type EventData } from 'react-joyride'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { productTourSteps } from '../productTour/steps'
import { hasCompletedProductTour, markProductTourComplete } from '../productTour/storage'
import { ProductTourContext } from './productTourContext'

/**
 * Wraps the app so any child can call `useProductTour().startTour()`, and mounts a single Joyride instance.
 * First visit: auto-starts after a short delay so the sticky header and main content exist in the DOM.
 */
export function ProductTourProvider({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(false)

  // First-time visitors only (see `productTour/storage.ts`).
  useEffect(() => {
    if (hasCompletedProductTour()) return
    const id = window.setTimeout(() => setRun(true), 700)
    return () => window.clearTimeout(id)
  }, [])

  const startTour = useCallback(() => {
    setRun(false)
    // Next frame: Joyride restarts cleanly from step 0 when `run` flips true again.
    requestAnimationFrame(() => setRun(true))
  }, [])

  const onEvent = useCallback((data: EventData) => {
    // `tour:end` is emitted when the user finishes the last step or skips the tour.
    if (data.type === EVENTS.TOUR_END) {
      markProductTourComplete()
      setRun(false)
    }
  }, [])

  const contextValue = useMemo(() => ({ startTour }), [startTour])

  return (
    <ProductTourContext.Provider value={contextValue}>
      {children}

      <Joyride
        steps={productTourSteps}
        run={run}
        continuous
        scrollToFirstStep
        onEvent={onEvent}
        locale={{
          back: 'Back',
          close: 'Close',
          last: 'Finish',
          next: 'Next',
          skip: 'Skip',
        }}
        options={{
          arrowColor: '#f8fafc',
          backgroundColor: '#ffffff',
          overlayColor: 'rgba(15, 23, 42, 0.78)',
          primaryColor: '#0d9488',
          spotlightPadding: 8,
          spotlightRadius: 12,
          scrollDuration: 450,
          scrollOffset: 96,
          showProgress: true,
          textColor: '#0f172a',
          width: 'min(100vw - 2rem, 420px)',
          zIndex: 10050,
          targetWaitTimeout: 2500,
          skipBeacon: true,
          buttons: ['back', 'primary', 'skip', 'close'],
        }}
      />
    </ProductTourContext.Provider>
  )
}
