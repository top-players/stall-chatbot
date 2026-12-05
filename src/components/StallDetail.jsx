import { motion, useReducedMotion } from 'framer-motion'
import { formatPrice } from '../utils/chatbotEngine'

export default function StallDetail({ stall, items = [] }) {
  const shouldReduceMotion = useReducedMotion()

  if (!stall) return null

  return (
    <motion.div
      className="stall-card"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="stall-card__top-badges">
        <span className="stall-card__num-badge">Stall #{stall.stall_number}</span>
        <span className="stall-card__dept-badge">{stall.department_name}</span>
      </div>

      {stall.tagline && <h3 className="stall-card__title">{stall.tagline}</h3>}

      {stall.location && (
        <div className="stall-card__location">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{stall.location}</span>
        </div>
      )}

      {stall.description && <p className="stall-card__desc">{stall.description}</p>}

      <div className="stall-card__section-label">Items &amp; Prices</div>

      {items.length > 0 ? (
        <div className="stall-card__items">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              className="stall-card__item-row"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.26,
                delay: shouldReduceMotion ? 0 : Math.min(idx * 0.045, 0.32),
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="stall-card__item-info">
                <div className="stall-card__item-name">
                  <span>{item.item_name}</span>
                </div>
                {item.short_description && (
                  <div className="stall-card__item-sub">{item.short_description}</div>
                )}
              </div>
              <div className="stall-card__item-right">
                <span
                  className={`status-pill ${
                    item.is_available ? 'status-pill--available' : 'status-pill--soldout'
                  }`}
                >
                  {item.is_available ? 'Available' : 'Sold Out'}
                </span>
                <span className="stall-card__item-price">{formatPrice(item.price)}</span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="stall-card__empty">No items listed for this stall yet.</p>
      )}
    </motion.div>
  )
}
