import { motion } from 'framer-motion'

/** Decorative teal & gold vault silhouette — illustration only, no caption. */
export function BankVaultArt() {
  return (
    <div className="relative mx-auto flex h-[168px] w-full max-w-[320px] items-center justify-center md:h-[200px]">
      <motion.div
        className="absolute right-0 top-4 size-24 rounded-full bg-teal-400/25 blur-2xl dark:bg-teal-500/20 md:size-28"
        animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />
      <motion.div
        className="absolute left-0 top-10 size-20 rounded-full bg-orange-400/20 blur-2xl dark:bg-orange-500/15 md:size-24"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />

      <motion.svg
        viewBox="0 0 280 168"
        preserveAspectRatio="xMidYMid meet"
        className="relative z-[1] mx-auto block h-[168px] w-auto max-w-[min(100%,280px)] shrink-0 drop-shadow-lg md:h-[200px]"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        role="img"
        aria-label="Illustrated bank vault facade"
      >
        <defs>
          <linearGradient id="vaultFacadeL" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#5eead4" />
            <stop offset="100%" stopColor="#0d9488" />
          </linearGradient>
          <linearGradient id="vaultFacadeD" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#134e4a" />
            <stop offset="100%" stopColor="#042f2e" />
          </linearGradient>
          <linearGradient id="vaultGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>

        <g className="dark:hidden">
          <rect x="40" y="56" width="200" height="100" rx="10" fill="url(#vaultFacadeL)" opacity="0.96" />
          <rect x="56" y="72" width="168" height="72" rx="8" fill="rgba(4,47,46,0.08)" />
        </g>
        <g className="hidden dark:block">
          <rect x="40" y="56" width="200" height="100" rx="10" fill="url(#vaultFacadeD)" opacity="0.98" />
          <rect x="56" y="72" width="168" height="72" rx="8" fill="rgba(255,255,255,0.06)" />
        </g>

        <circle cx="140" cy="110" r="34" fill="url(#vaultGoldRing)" opacity="0.92" />
        <circle
          cx="140"
          cy="110"
          r="24"
          fill="none"
          stroke="rgba(12,18,34,0.35)"
          strokeWidth="3"
          className="dark:stroke-white/35"
        />
        <rect
          x="126"
          y="98"
          width="28"
          height="24"
          rx="4"
          fill="rgba(12,18,34,0.5)"
          className="dark:fill-white/45"
        />
        <path
          d="M140 98v-12"
          stroke="rgba(12,18,34,0.45)"
          strokeWidth="3"
          strokeLinecap="round"
          className="dark:stroke-white/45"
        />

        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <g className="dark:hidden">
            <rect x="60" y="28" width="160" height="36" rx="6" fill="#0f766e" opacity="0.95" />
          </g>
          <g className="hidden dark:block">
            <rect x="60" y="28" width="160" height="36" rx="6" fill="#115e59" opacity="0.98" />
          </g>
          {[78, 102, 126, 150, 174, 198].map((x) => (
            <rect
              key={x}
              x={x}
              y="36"
              width="18"
              height="22"
              rx="2"
              fill="rgba(255,255,255,0.35)"
              className="dark:fill-white/12"
            />
          ))}
          <motion.circle
            cx="140"
            cy="46"
            r="5"
            fill="#fbbf24"
            animate={{ opacity: [0.75, 1, 0.75], scale: [1, 1.08, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.g>
      </motion.svg>

      <div className="pointer-events-none absolute bottom-1 left-1/2 h-2.5 w-[65%] -translate-x-1/2 rounded-[100%] bg-vault-950/12 blur-md dark:bg-black/35" />
    </div>
  )
}
