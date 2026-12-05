import { motion, useReducedMotion } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.04,
    },
  },
}

const pillVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function QuickReplies({ replies, onSelect, disabled }) {
  const shouldReduceMotion = useReducedMotion()

  if (!replies || replies.length === 0) return null

  return (
    <motion.div
      className="quick-replies"
      variants={shouldReduceMotion ? undefined : containerVariants}
      initial={shouldReduceMotion ? false : 'hidden'}
      animate="visible"
      role="group"
      aria-label="Quick reply options"
    >
      {replies.map((reply, idx) => (
        <motion.button
          key={`${reply.action}-${reply.label}-${idx}`}
          type="button"
          className="quick-reply-pill"
          variants={shouldReduceMotion ? undefined : pillVariants}
          whileTap={disabled || shouldReduceMotion ? undefined : { scale: 0.97 }}
          onClick={() => onSelect(reply)}
          disabled={disabled}
        >
          {reply.label}
        </motion.button>
      ))}
    </motion.div>
  )
}
