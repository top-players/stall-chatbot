import { motion, useReducedMotion } from 'framer-motion'
import StallCard from './StallCard'
import StallDetail from './StallDetail'

export default function MessageBubble({ message }) {
  const isUser = message.sender === 'user'
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={`message-row ${isUser ? 'message-row--user' : 'message-row--bot'}`}
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 8, x: isUser ? 12 : -12 }
      }
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        className={`message-bubble ${isUser ? 'message-bubble--user' : 'message-bubble--bot'} ${
          message.card ? 'message-bubble--has-card' : ''
        }`}
      >
        {message.text && <div className="message-bubble__text">{message.text}</div>}

        {message.card?.type === 'stall' ? (
          <StallDetail
            stall={message.card.stall}
            items={message.card.items}
            highlightedItemNumber={message.card.highlightedItemNumber}
          />
        ) : (
          message.card && <StallCard card={message.card} />
        )}

        <div className="message-bubble__time">{message.timestamp}</div>
      </div>
    </motion.div>
  )
}
