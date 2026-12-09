import { motion, useReducedMotion } from 'framer-motion'

const GREETING_TEXT =
  "Welcome, Parents! I'm StallMitra, your stall guide for today's event."

export default function WelcomeScreen({ onComplete }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="welcome-screen"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Welcome screen"
    >
      <div className="welcome-screen__center">
        {/* Boutique Concierge Emblem + Aurora + Wordmark */}
        <motion.div
          className="welcome-screen__icon-wrap welcome-aurora"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="welcome-screen__emblem welcome-ring-pulse" aria-hidden="true">
            <img
              src="/stallmitra-icon.png"
              alt="StallMitra logo"
              className="welcome-screen__icon-img"
            />
          </div>
          <div className="welcome-screen__brand">StallMitra</div>
          <div className="welcome-screen__tagline">Aapka stall saathi</div>
        </motion.div>

        {/* Self-drawing thin brass hairline */}
        <motion.div
          className="welcome-screen__rule"
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.35, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />

        {/* Greeting in Cardo Italic Ivory */}
        <motion.h1
          className="welcome-screen__greeting"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {GREETING_TEXT}
        </motion.h1>

        {/* Brass-outlined button: ivory text, fills brass on hover/tap */}
        <motion.button
          type="button"
          className="welcome-screen__skip-btn"
          onClick={onComplete}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        >
          Start Exploring
        </motion.button>
      </div>
    </motion.div>
  )
}
