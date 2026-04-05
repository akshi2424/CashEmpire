import { motion } from 'framer-motion'

/** Realistic 3D rotating coin animation */
export function GooglePayCoinHero() {
  return (
    <motion.div
      className="relative mx-auto flex w-full min-w-0 max-w-sm justify-center"
      initial={{ opacity: 0, scale: 0.92, rotateX: 20 }}
      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.05 }}
      style={{ perspective: '1200px' }}
    >
      <motion.div
        className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-teal-400/50 via-orange-400/35 to-violet-500/35 opacity-80 blur-xl"
        animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.05, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />
      <div className="relative rounded-[1.75rem] border border-gold-400/40 bg-gradient-to-br from-white via-vault-50/95 to-gold-100/50 p-6 shadow-2xl dark:border-gold-500/25 dark:from-vault-900/90 dark:via-vault-950 dark:to-vault-900/80">
        <motion.div
          className="relative mx-auto flex h-[160px] w-[160px] items-center justify-center md:h-[200px] md:w-[200px]"
          style={{ perspective: '1000px' }}
          animate={{ rotateY: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        >
          {/* Front face of coin */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 shadow-xl"
            style={{
              backfaceVisibility: 'hidden',
            }}
          >
            <div className="flex flex-col items-center gap-2">
              <motion.div
                className="text-5xl font-bold text-yellow-900 drop-shadow-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💰
              </motion.div>
              <div className="text-center text-xs font-bold text-yellow-900">
                <p>CASH</p>
                <p>EMPIRE</p>
              </div>
            </div>
            {/* Coin edge highlight */}
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-yellow-200/50"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Back face of coin */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center rounded-full bg-gradient-to-tl from-amber-600 via-amber-500 to-amber-400 shadow-xl"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="flex flex-col items-center gap-2">
              <motion.div
                className="text-4xl"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              >
                ⭐
              </motion.div>
              <div className="text-center text-[10px] font-bold text-amber-900">
                <p>DIGITAL</p>
                <p>WALLET</p>
              </div>
            </div>
            {/* Coin edge highlight */}
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-amber-200/50"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          </motion.div>
        </motion.div>

        {/* Tooltip for coin */}
        <motion.div
          className="mt-4 text-center text-xs font-semibold text-vault-600 dark:text-vault-400"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Your wallet, rotating with purpose
        </motion.div>
      </div>
    </motion.div>
  )
}
