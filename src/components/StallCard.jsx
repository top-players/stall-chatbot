import { motion, useReducedMotion } from 'framer-motion'
import { formatPrice } from '../utils/chatbotEngine'

function AvailabilityBadge({ available }) {
  return (
    <span className={`status-pill ${available ? 'status-pill--available' : 'status-pill--soldout'}`}>
      {available ? 'Available' : 'Sold Out'}
    </span>
  )
}

function ItemRow({ item, index, animIndex = 0, showStall }) {
  const stall = item.stalls
  return (
    <motion.div
      className="stall-card__item-row"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.26,
        delay: Math.min(animIndex * 0.04, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="stall-card__item-info">
        <div className="stall-card__item-name">
          {typeof index === 'number' && <span className="stall-card__item-index">{index + 1}.</span>}
          <span>{item.item_name}</span>
        </div>
        {item.short_description && (
          <div className="stall-card__item-sub">{item.short_description}</div>
        )}
        {showStall && stall && (
          <div className="stall-card__item-sub">
            Stall #{stall.stall_number} • {stall.department_name}
          </div>
        )}
      </div>
      <div className="stall-card__item-right">
        <AvailabilityBadge available={item.is_available} />
        <span className="stall-card__item-price">{formatPrice(item.price)}</span>
      </div>
    </motion.div>
  )
}

export function StallGridCard({ stall, index = 0, onSelect }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.button
      type="button"
      className="stall-grid-card"
      onClick={() => onSelect?.(stall)}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.28,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.025, 0.35),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.015 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
    >
      <div className="stall-grid-card__top">
        <span className="stall-grid-card__num">Stall #{stall.stall_number}</span>
        <span className="stall-grid-card__arrow" aria-hidden="true">
          →
        </span>
      </div>
      <h3 className="stall-grid-card__dept">{stall.department_name}</h3>
      <p className="stall-grid-card__tagline">
        {stall.tagline || stall.description || 'Tap to view items & prices'}
      </p>
    </motion.button>
  )
}

export default function StallCard({ card }) {
  if (!card) return null

  if (card.type === 'stall') {
    const { stall, items } = card
    return (
      <motion.div
        className="stall-card"
        initial={{ opacity: 0, scale: 0.98 }}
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
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
              <ItemRow key={item.id} item={item} animIndex={idx} />
            ))}
          </div>
        ) : (
          <p className="stall-card__empty">No items listed for this stall yet.</p>
        )}
      </motion.div>
    )
  }

  if (card.type === 'price_list') {
    const { stall, items } = card
    return (
      <motion.div
        className="stall-card"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="stall-card__top-badges">
          <span className="stall-card__num-badge">Price List</span>
          <span className="stall-card__dept-badge">
            Stall #{stall.stall_number} • {stall.department_name}
          </span>
        </div>
        {items.length > 0 ? (
          <div className="stall-card__items">
            {items.map((item, idx) => (
              <ItemRow key={item.id} item={item} index={idx} animIndex={idx} />
            ))}
          </div>
        ) : (
          <p className="stall-card__empty">No items found for this stall.</p>
        )}
      </motion.div>
    )
  }

  if (card.type === 'items_list') {
    return (
      <motion.div
        className="stall-card"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="stall-card__section-label">{card.title}</div>
        <div className="stall-card__items">
          {card.items.map((item, idx) => (
            <ItemRow key={item.id} item={item} index={idx} animIndex={idx} showStall />
          ))}
        </div>
      </motion.div>
    )
  }

  if (card.type === 'search_results') {
    return (
      <motion.div
        className="stall-card"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {card.items.length > 0 && (
          <>
            <div className="stall-card__section-label">Matching Items</div>
            <div className="stall-card__items">
              {card.items.map((item, idx) => (
                <ItemRow key={item.id} item={item} animIndex={idx} showStall />
              ))}
            </div>
          </>
        )}

        {card.stalls.length > 0 && (
          <>
            <div className="stall-card__section-label stall-card__section-label--spaced">
              Matching Stalls
            </div>
            <div className="stall-card__items">
              {card.stalls.map((s, idx) => (
                <motion.div
                  key={s.id}
                  className="stall-card__mini-stall"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.26,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <span className="stall-card__num-badge">#{s.stall_number}</span>
                  <div className="stall-card__mini-stall-text">
                    <strong>{s.department_name}</strong>
                    <span>
                      {s.tagline}
                      {s.location ? ` • ${s.location}` : ''}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </motion.div>
    )
  }

  return null
}
