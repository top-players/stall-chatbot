import { motion } from 'framer-motion'

export default function ChatHeader({ onReset }) {
  return (
    <header className="chat-header">
      <div className="chat-header__identity">
        <div className="chat-header__avatar" aria-hidden="true">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span className="chat-header__status-dot" />
        </div>
        <div className="chat-header__text">
          <h1 className="chat-header__title">Stall Info Assistant</h1>
          <div className="chat-header__subtitle">
            <span className="chat-header__online-pill">
              <span className="chat-header__pulse-dot" aria-hidden="true" />
              Online
            </span>
            <span>• Stalls 1–50 Directory</span>
          </div>
        </div>
      </div>

      <motion.button
        type="button"
        className="chat-header__reset-btn"
        onClick={onReset}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Reset chat"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="23 4 23 10 17 10" />
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
        </svg>
        <span>Reset</span>
      </motion.button>
    </header>
  )
}
