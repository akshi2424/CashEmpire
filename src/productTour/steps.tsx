import type { Step } from 'react-joyride'

/**
 * Tour targets use stable `data-tour` attributes on real DOM nodes.
 * Keep selectors as strings so Joyride can re-query after layout/async paint.
 */
export const productTourSteps: Step[] = [
  {
    target: '[data-tour="navbar"]',
    title: 'Main navigation',
    content:
      'This strip stays on screen while you scroll. CashEmpire puts currency (with live FX), tour, reset, theme, and your simulated role here.',
    placement: 'bottom',
  },
  {
    target: '[data-tour="primary-action"]',
    title: 'Primary action',
    content:
      'Export your ledger or add a new transaction when you are in Admin. In viewer mode you will see a hint instead — switch roles in the section below the summary cards.',
    placement: 'bottom',
  },
  {
    target: '[data-tour="ledger-search"]',
    title: 'Search & filters',
    content:
      'Search memos, amounts, or categories, then narrow by category, type, and sort order. Everything here also drives what gets exported to CSV.',
    placement: 'bottom',
  },
  {
    target: '[data-tour="preferences"]',
    title: 'Appearance & role',
    content:
      'Pick display currency — amounts convert from USD in the ledger using live rates (Frankfurter). Toggle theme, see your role, and reset demo data.',
    placement: 'bottom-start',
  },
]
