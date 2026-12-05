const GREETING_TEXT =
  "Hi! Welcome to today's event. I'm ExpoBot, your stall guide."

export default function WelcomeScreen({ onComplete }) {
  return (
    <div className="welcome-screen" aria-label="Welcome screen">
      <div className="welcome-screen__center">
        <div className="welcome-screen__avatar-wrap">
          <div className="welcome-screen__avatar">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
        </div>

        <h1 className="welcome-screen__greeting">{GREETING_TEXT}</h1>

        <button
          type="button"
          className="welcome-screen__skip-btn"
          onClick={onComplete}
        >
          Start Exploring →
        </button>
      </div>
    </div>
  )
}
