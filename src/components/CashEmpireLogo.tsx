import { motion } from 'framer-motion'

/**
 * Premium CashEmpire Logo
 * Features crown vault and currency elements
 * Gold/teal color scheme, modern and minimal
 */
export function CashEmpireLogo({ animated = true, size = 'md' }: { animated?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const sizeMap = {
    sm: { container: 'size-10', crown: 'size-5', shield: 'size-6' },
    md: { container: 'size-12', crown: 'size-6', shield: 'size-7' },
    lg: { container: 'size-16', crown: 'size-8', shield: 'size-10' },
  }

  const sizes = sizeMap[size]

  if (!animated) {
    return (
      <div className={`${sizes.container} relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-vault-500 via-teal-600 to-vault-900 ring-2 ring-gold-400/50 shadow-lg shadow-teal-600/30`}>
        {/* Outer shield/vault shape */}
        <svg
          viewBox="0 0 48 48"
          className={`${sizes.shield} absolute`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Shield */}
          <path d="M 24 4 L 36 8 L 36 24 C 36 36 24 44 24 44 C 24 44 12 36 12 24 L 12 8 Z" className="text-gold-300" />
          {/* Inner circle */}
          <circle cx="24" cy="24" r="10" className="text-gold-400" strokeWidth="1" />
        </svg>

        {/* Crown on top */}
        <svg
          viewBox="0 0 24 24"
          className={`${sizes.crown} absolute top-1 text-gold-300`}
          fill="currentColor"
        >
          {/* Simple crown shape */}
          <path d="M12 2L15 10H23L17 15L19 23L12 19L5 23L7 15L1 10H9Z" />
        </svg>

        {/* Glow effect */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-white/10" />
      </div>
    )
  }

  return (
    <motion.div
      className={`${sizes.container} relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-vault-500 via-teal-600 to-vault-900 ring-2 ring-gold-400/50 shadow-lg shadow-teal-600/30`}
      whileHover={{ scale: 1.06, rotate: -4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
    >
      {/* Outer shield/vault shape */}
      <motion.svg
        viewBox="0 0 48 48"
        className={`${sizes.shield} absolute`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        {/* Shield */}
        <path d="M 24 4 L 36 8 L 36 24 C 36 36 24 44 24 44 C 24 44 12 36 12 24 L 12 8 Z" className="text-gold-300" />
        {/* Inner circle */}
        <circle cx="24" cy="24" r="10" className="text-gold-400" strokeWidth="1" />
      </motion.svg>

      {/* Crown on top */}
      <motion.svg
        viewBox="0 0 24 24"
        className={`${sizes.crown} absolute top-1 text-gold-300`}
        fill="currentColor"
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Simple crown shape */}
        <path d="M12 2L15 10H23L17 15L19 23L12 19L5 23L7 15L1 10H9Z" />
      </motion.svg>

      {/* Pulsing glow effect */}
      <motion.span
        className="pointer-events-none absolute inset-0 rounded-2xl bg-white/20"
        animate={{ opacity: [0.2, 0.55, 0.2] }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
    </motion.div>
  )
}
