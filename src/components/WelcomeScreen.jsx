import { motion, useReducedMotion } from 'framer-motion'

const GREETING_WORDS =
  "Welcome, Parents! I'm StallMitra, your stall guide for today's event.".split(' ')

const wordContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.25,
    },
  },
}

const wordVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function WelcomeScreen({ onComplete }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="welcome-screen"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Welcome screen"
    >
      <div className="welcome-screen__center">
        <motion.div
          className="welcome-screen__icon-wrap"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.img
            src="/stallmitra-icon.png"
            alt="StallMitra logo"
            className="welcome-screen__icon-img"
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, -5, 0] }
            }
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <div className="welcome-screen__brand">
            <span className="welcome-screen__brand-dark">Stall</span>
            <span className="welcome-screen__brand-blue">Mitra</span>
          </div>
          <div className="welcome-screen__tagline">Aapka stall saathi</div>
        </motion.div>

        <motion.h1
          className="welcome-screen__greeting"
          variants={shouldReduceMotion ? undefined : wordContainerVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
        >
          {GREETING_WORDS.map((word, idx) => (
            <motion.span
              key={`${word}-${idx}`}
              className="welcome-screen__word"
              variants={shouldReduceMotion ? undefined : wordVariants}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.button
          type="button"
          className="welcome-screen__skip-btn"
          onClick={onComplete}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            delay: shouldReduceMotion ? 0 : 0.95,
            ease: [0.16, 1, 0.3, 1],
          }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.93 }}
        >
          Start Exploring →
        </motion.button>
      </div>
    </motion.div>
  )
}
