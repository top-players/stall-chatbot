import { motion } from 'framer-motion'

const dotVariants = {
  animate: (i) => ({
    y: [0, -4, 0],
    opacity: [0.25, 1, 0.25],
    transition: {
      duration: 1.2,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: i * 0.18,
    },
  }),
}

export default function TypingIndicator() {
  return (
    <motion.div
      className="message-row message-row--bot"
      initial={{ opacity: 0, y: 8, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 4, scale: 0.95 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Bot is typing"
    >
      <div className="typing-bubble">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="typing-bubble__dot"
            custom={i}
            variants={dotVariants}
            animate="animate"
          />
        ))}
      </div>
    </motion.div>
  )
}
