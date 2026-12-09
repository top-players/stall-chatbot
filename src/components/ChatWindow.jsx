import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import MessageBubble from './MessageBubble'
import QuickReplies from './QuickReplies'
import TypingIndicator from './TypingIndicator'

export default function ChatWindow({
  messages,
  quickReplies,
  isTyping,
  inputValue,
  onInputChange,
  onSubmit,
  onQuickReplySelect,
  placeholder,
}) {
  const chatEndRef = useRef(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping, quickReplies])

  return (
    <motion.div
      className="chat-view"
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 18 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
    >
      <main className="chat-messages" aria-live="polite">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        <AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>

        {!isTyping && quickReplies.length > 0 && (
          <QuickReplies
            replies={quickReplies}
            onSelect={onQuickReplySelect}
            disabled={isTyping}
          />
        )}

        <div ref={chatEndRef} />
      </main>

      <form className="chat-input-bar" onSubmit={onSubmit}>
        <input
          type="text"
          className="chat-input-bar__field"
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={placeholder || 'Type stall # (e.g. stall 33) or item name...'}
          disabled={isTyping}
          aria-label="Message input"
          enterKeyHint="send"
        />
        <motion.button
          type="submit"
          className={`chat-input-bar__send send-btn-animated ${
            inputValue.trim() && !isTyping ? 'send-btn-animated--ready' : ''
          }`}
          disabled={isTyping || !inputValue.trim()}
          whileHover={isTyping || !inputValue.trim() ? undefined : { scale: 1.07 }}
          whileTap={isTyping || !inputValue.trim() ? undefined : { scale: 0.88 }}
          transition={{ type: 'spring', stiffness: 480, damping: 22 }}
          aria-label="Send message"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </motion.button>
      </form>
    </motion.div>
  )
}
