import { motion } from 'framer-motion'

export default function ChatHeader({ onReset }) {
  return (
    <header className="chat-header">
      <div className="chat-header__identity">
        <div className="chat-header__avatar" aria-hidden="true">
          <img
            src="/stallmitra-icon.png"
            alt=""
            className="chat-header__avatar-img"
          />
          <span className="chat-header__status-dot" />
        </div>
        <div className="chat-header__text">
          <h1 className="chat-header__title">StallMitra</h1>
          <div className="chat-header__subtitle">
            <span className="chat-header__online-pill">
              <span className="chat-header__pulse-dot" aria-hidden="true" />
              Online
            </span>
            <span>• Aapka stall saathi</span>
          </div>
        </div>
      </div>

      <motion.button
        type="button"
        className="chat-header__reset-btn"
        onClick={onReset}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: 'spring', stiffness: 450, damping: 24 }}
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
