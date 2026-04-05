import { motion } from 'framer-motion'

/**
 * Elegant financial animation with floating currency symbols and subtle growth indicators
 * Replaces the moving coin - more premium, less distracting
 */
export function FinancialHeroAnimation() {
  // Floating currencies
  const currencies = [
    { symbol: '$', delay: 0, duration: 4 },
    { symbol: '€', delay: 0.3, duration: 4.2 },
    { symbol: '¥', delay: 0.6, duration: 3.8 },
    { symbol: '£', delay: 0.9, duration: 4.1 },
  ]

  return (
    <motion.div
      className="relative mx-auto flex w-full min-w-0 max-w-sm justify-center"
      initial={{ opacity: 0, scale: 0.92, rotateX: 20 }}
      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.05 }}
      style={{ perspective: '1200px' }}
    >
      {/* Ambient glow background */}
      <motion.div
        className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-teal-400/50 via-orange-400/35 to-violet-500/35 opacity-80 blur-xl"
        animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.05, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />

      {/* Main card container */}
      <div className="relative rounded-[1.75rem] border border-gold-400/40 bg-gradient-to-br from-white via-vault-50/95 to-gold-100/50 p-6 shadow-2xl dark:border-gold-500/25 dark:from-vault-900/90 dark:via-vault-950 dark:to-vault-900/80">
        {/* Central growth indicator - upward moving line */}
        <div className="relative mx-auto h-[200px] w-[200px] md:h-[240px] md:w-[240px]">
          {/* Subtle grid background */}
          <svg
            className="absolute inset-0 text-vault-200/30 dark:text-vault-700/30"
            viewBox="0 0 200 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
          >
            {[0, 50, 100, 150, 200].map((i) => (
              <line key={`h-${i}`} x1="0" y1={i} x2="200" y2={i} />
            ))}
            {[0, 50, 100, 150, 200].map((i) => (
              <line key={`v-${i}`} x1={i} y1="0" x2={i} y2="200" />
            ))}
          </svg>

          {/* Animated growth line / graph */}
          <svg
            className="absolute inset-0 overflow-visible"
            viewBox="0 0 200 200"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M 20 160 Q 60 120 100 80 T 180 20"
              stroke="url(#growthGradient)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, ease: 'easeOut' }}
            />
            {/* Animated point indicator on the line */}
            <motion.circle
              cx="180"
              cy="20"
              r="5"
              fill="url(#glowGradient)"
              animate={{
                cx: [20, 100, 180],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />
            <defs>
              <linearGradient id="growthGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ea580c" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#0d9488" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#0d9488" stopOpacity="1" />
              </linearGradient>
              <radialGradient id="glowGradient">
                <stop offset="0%" stopColor="#0d9488" stopOpacity="1" />
                <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>

          {/* Floating currency symbols */}
          {currencies.map((curr, idx) => (
            <motion.div
              key={`${curr.symbol}-${idx}`}
              className="absolute text-2xl font-bold text-vault-600/40 dark:text-gold-500/30"
              animate={{
                y: [100, -60],
                x: [0, Math.cos(idx * Math.PI / 2) * 40],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: curr.duration,
                repeat: Infinity,
                delay: curr.delay,
                ease: 'easeInOut',
              }}
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            >
              {curr.symbol}
            </motion.div>
          ))}

          {/* Center indicator pulse */}
          <motion.div
            className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-400/50 bg-gold-400/10"
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.2, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        {/* Bottom label */}
        <motion.div
          className="mt-4 text-center"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <p className="text-xs font-semibold text-vault-600 dark:text-vault-400">
            Watch your wealth grow
          </p>
          <motion.div
            className="mt-2 flex justify-center gap-1"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="inline-block size-1.5 rounded-full bg-gold-500" />
            <span className="inline-block size-1.5 rounded-full bg-gold-500/60" />
            <span className="inline-block size-1.5 rounded-full bg-gold-500/30" />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}
