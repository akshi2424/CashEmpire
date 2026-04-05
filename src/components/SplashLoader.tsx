import { motion } from 'framer-motion'

export function SplashLoader() {
  return (
    <div className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-vault-950 text-vault-50">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute left-1/4 top-1/4 size-64 rounded-full bg-teal-500/30 blur-[80px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 size-72 rounded-full bg-orange-500/25 blur-[90px]"
          animate={{ scale: [1.15, 1, 1.15], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        />
      </div>
      <motion.div
        className="relative font-display text-5xl"
        animate={{ rotate: [0, 8, -8, 0], y: [0, -4, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      >
        💳
      </motion.div>
      <motion.p
        className="relative mt-6 text-sm font-medium tracking-[0.25em] text-teal-200/90"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        CASH EMPIRE
      </motion.p>
    </div>
  )
}
