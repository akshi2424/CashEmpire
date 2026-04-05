import { motion, AnimatePresence } from 'framer-motion'
import type { ReactNode } from 'react'

interface EnhancedSelectProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  children: ReactNode
  label?: string
  className?: string
  ariaLabel?: string
}

/**
 * Enhanced Select Dropdown with smooth animations and modern styling
 */
export function EnhancedSelect({
  value,
  onChange,
  disabled = false,
  children,
  label,
  className = '',
  ariaLabel,
}: EnhancedSelectProps) {
  return (
    <motion.div
      className={`relative inline-flex items-center ${className}`}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {label && (
        <label className="mr-2 text-xs font-semibold text-vault-700 dark:text-vault-200">
          {label}
        </label>
      )}

      <motion.div
        className="relative inline-block w-full"
        whileHover={!disabled ? { scale: 1.02 } : undefined}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {/* Background glow on hover */}
        <motion.div
          className="absolute -inset-1 rounded-full bg-gradient-to-r from-gold-400/20 via-teal-400/20 to-gold-400/20 blur-md opacity-0"
          initial={{ opacity: 0 }}
          whileHover={!disabled ? { opacity: 1 } : undefined}
          transition={{ duration: 0.2 }}
          aria-hidden
        />

        {/* Native select with custom styling */}
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          aria-label={ariaLabel || label}
          className={`relative flex-1 appearance-none rounded-xl border border-vault-200 bg-white px-3 py-2 pr-8 text-sm font-bold text-vault-950 outline-none ring-vault-400 transition duration-200 focus:ring-2 focus:shadow-lg disabled:opacity-60 dark:border-vault-700 dark:bg-vault-950 dark:text-vault-50 hover:border-vault-300 dark:hover:border-vault-600 ${
            disabled
              ? 'cursor-not-allowed'
              : 'cursor-pointer hover:shadow-md dark:hover:shadow-vault-900/50'
          }`}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 10px center',
            backgroundSize: '12px',
            paddingRight: '32px',
          }}
        >
          {children}
        </select>

        {/* Animated chevron icon */}
        <motion.svg
          className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-vault-600 dark:text-vault-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          animate={{ rotate: disabled ? 0 : [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </motion.svg>
      </motion.div>
    </motion.div>
  )
}

interface EnhancedDropdownProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  trigger: ReactNode
  children: ReactNode
  className?: string
}

/**
 * Enhanced Dropdown Menu with smooth animations
 */
export function EnhancedDropdown({
  isOpen,
  onOpenChange,
  trigger,
  children,
  className = '',
}: EnhancedDropdownProps) {
  return (
    <div className={`relative inline-block ${className}`}>
      <motion.button
        onClick={() => onOpenChange(!isOpen)}
        className="relative flex items-center gap-2 rounded-xl border border-vault-200 bg-white px-3 py-2 text-sm font-bold text-vault-800 shadow-sm transition hover:border-vault-300 hover:bg-vault-50 dark:border-vault-700 dark:bg-vault-900 dark:text-vault-100 dark:hover:bg-vault-800"
        whileTap={{ scale: 0.97 }}
      >
        {trigger}
        <motion.svg
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="size-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </motion.svg>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40"
              onClick={() => onOpenChange(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Dropdown menu */}
            <motion.div
              className="absolute right-0 top-full z-50 mt-2 min-w-max overflow-hidden rounded-lg border border-vault-200/80 bg-white shadow-xl backdrop-blur-sm dark:border-vault-700 dark:bg-vault-900"
              initial={{ opacity: 0, y: -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

interface DropdownItemProps {
  onClick: () => void
  children: ReactNode
  icon?: ReactNode
  isActive?: boolean
}

/**
 * Dropdown Menu Item with hover animation
 */
export function DropdownItem({
  onClick,
  children,
  icon,
  isActive = false,
}: DropdownItemProps) {
  return (
    <motion.button
      onClick={onClick}
      className={`relative flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium outline-none transition ${
        isActive
          ? 'bg-vault-100 text-vault-950 dark:bg-vault-800 dark:text-vault-50'
          : 'text-vault-700 hover:bg-vault-50 dark:text-vault-300 dark:hover:bg-vault-800/50'
      }`}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
    >
      {icon && <span className="flex items-center justify-center">{icon}</span>}
      <span>{children}</span>
      {isActive && (
        <motion.div
          className="absolute right-3 size-2 rounded-full bg-gold-500"
          layoutId="activeIndicator"
          transition={{ duration: 0.2 }}
        />
      )}
    </motion.button>
  )
}
