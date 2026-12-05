import { motion, useReducedMotion } from 'framer-motion'

const dotVariants = {
  animate: (i) => ({
    y: [0, -3, 0],
    opacity: [0.35, 1, 0.35],
    transition: {
      duration: 1.2,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: i * 0.18,
    },
  }),
}

export default function TypingIndicator() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="message-row message-row--bot"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      aria-label="StallMitra is typing"
    >
      <div className="typing-bubble">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="typing-bubble__dot"
            custom={i}
            variants={shouldReduceMotion ? undefined : dotVariants}
            animate={shouldReduceMotion ? undefined : 'animate'}
          />
        ))}
      </div>
    </motion.div>
  )
}
