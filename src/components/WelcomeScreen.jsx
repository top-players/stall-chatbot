import { motion, useReducedMotion } from 'framer-motion'

const GREETING_WORDS =
  "Hi! Welcome to today's event. I'm ExpoBot, your stall guide.".split(' ')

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
          className="welcome-screen__avatar-wrap"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.65 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="welcome-screen__avatar">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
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
          whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -1 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
        >
          Start Exploring →
        </motion.button>
      </div>
    </motion.div>
  )
}
