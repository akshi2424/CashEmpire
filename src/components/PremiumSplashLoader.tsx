import { motion } from 'framer-motion'

/**
 * Premium Loading Screen - Character juggling coins or 3D spinning coin
 * More elegant and premium than the previous loader
 */
export function PremiumSplashLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-gradient-to-br from-vault-950 via-[#031c1b] to-vault-950"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-1/4 top-1/4 size-96 rounded-full bg-teal-500/20 blur-[100px]"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 size-96 rounded-full bg-gold-500/15 blur-[100px]"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Main content container */}
      <motion.div
        className="relative flex flex-col items-center gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* 3D Spinning Coin - Premium Style */}
        <motion.div
          className="relative"
          style={{ perspective: '1200px' }}
        >
          {/* Outer ring/halo */}
          <motion.div
            className="absolute -inset-8 rounded-full border border-gold-400/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />

          {/* Main spinning coin */}
          <motion.div
            className="relative size-28 md:size-36"
            animate={{ rotateY: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            style={{ perspective: '1000px' }}
          >
            {/* Front face - Gold */}
            <div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-gold-300 via-gold-400 to-gold-500 shadow-2xl flex items-center justify-center text-5xl md:text-6xl"
              style={{ backfaceVisibility: 'hidden' }}
            >
              💰
              {/* Shine effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-white/20 to-transparent" />
            </div>

            {/* Back face - Dark gold */}
            <div
              className="absolute inset-0 rounded-full bg-gradient-to-tl from-amber-600 via-amber-500 to-amber-400 shadow-2xl flex items-center justify-center text-5xl md:text-6xl"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
            >
              ⭐
              {/* Shine effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-white/20 to-transparent" />
            </div>
          </motion.div>

          {/* Pulsing glow around coin */}
          <motion.div
            className="absolute -inset-4 rounded-full bg-gold-400/30 blur-xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        {/* Loading text with animation */}
        <div className="relative text-center">
          <motion.h1
            className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="bg-gradient-to-r from-gold-400 via-teal-300 to-teal-400 bg-clip-text text-transparent">
              CashEmpire
            </span>
          </motion.h1>

          <motion.p
            className="mt-3 text-sm md:text-base font-medium tracking-[0.15em] text-teal-200/80"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Initializing Dashboard
          </motion.p>
        </div>

        {/* Animated loading bar */}
        <motion.div
          className="relative w-32 md:w-48 h-1 rounded-full bg-vault-900/80 border border-gold-400/30 overflow-hidden"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {/* Progress fill */}
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-gold-400 via-teal-400 to-gold-400"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: '40%' }}
          />
        </motion.div>

        {/* Floating money icons animation */}
        <div className="relative w-64 h-16 md:w-80 md:h-20">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="absolute text-2xl md:text-3xl"
              animate={{
                y: [0, -40, 0],
                opacity: [0, 1, 0],
                x: [0, Math.sin(i * Math.PI / 2) * 30, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
                ease: 'easeInOut',
              }}
              style={{
                left: `${25 + i * 20}%`,
                top: '50%',
                transform: 'translateY(-50%)',
              }}
            >
              {i % 2 === 0 ? '💵' : '💎'}
            </motion.div>
          ))}
        </div>

        {/* Subtext */}
        <motion.p
          className="text-xs md:text-sm text-vault-400/80"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Crafting your premium finance view...
        </motion.p>
      </motion.div>
    </motion.div>
  )
}
