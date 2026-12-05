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
          : {
              opacity: 0,
              y: 12,
              x: isUser ? 10 : -10,
              scale: 0.96,
            }
      }
      animate={{
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.34,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div
        className={`message-bubble ${isUser ? 'message-bubble--user' : 'message-bubble--bot'} ${
          message.card ? 'message-bubble--has-card' : ''
        }`}
      >
        {message.text && <div className="message-bubble__text">{message.text}</div>}

        {message.card?.type === 'stall' ? (
          <StallDetail stall={message.card.stall} items={message.card.items} />
        ) : (
          message.card && <StallCard card={message.card} />
        )}

        <div className="message-bubble__time">{message.timestamp}</div>
      </div>
    </motion.div>
  )
}
