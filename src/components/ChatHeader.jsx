import { motion, useReducedMotion } from 'framer-motion'

export default function ChatHeader({ onReset }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <header className="chat-header">
      <div className="chat-header__identity">
        <div className="chat-header__avatar" aria-hidden="true">
          <img
            src="/stallmitra-icon.png"
            alt=""
            className="chat-header__avatar-img"
          />
        </div>
        <div className="chat-header__text">
          <h1 className="chat-header__title">StallMitra</h1>
          <div className="chat-header__subtitle">
            <span className="chat-header__online-pill">
              <span className="chat-header__pulse-dot" aria-hidden="true" />
              Online
            </span>
            <span className="chat-header__sep" aria-hidden="true">•</span>
            <span className="chat-header__tagline">Aapka stall saathi</span>
          </div>
        </div>
      </div>

      <motion.button
        type="button"
        className="chat-header__reset-btn"
        onClick={onReset}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Reset chat"
        title="Reset chat"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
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
