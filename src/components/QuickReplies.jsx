import { motion } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
}

const pillVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function QuickReplies({ replies, onSelect, disabled }) {
  if (!replies || replies.length === 0) return null

  return (
    <motion.div
      className="quick-replies"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      role="group"
      aria-label="Quick reply options"
    >
      {replies.map((reply, idx) => (
        <motion.button
          key={`${reply.action}-${reply.label}-${idx}`}
          type="button"
          className="quick-reply-pill"
          variants={pillVariants}
          whileHover={disabled ? undefined : { scale: 1.04, y: -2 }}
          whileTap={disabled ? undefined : { scale: 0.93 }}
          transition={{ type: 'spring', stiffness: 450, damping: 22 }}
          onClick={() => onSelect(reply)}
          disabled={disabled}
        >
          {reply.label}
        </motion.button>
      ))}
    </motion.div>
  )
}
