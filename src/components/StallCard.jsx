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
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className="stall-card__item-row"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.24,
        delay: shouldReduceMotion ? 0 : Math.min(animIndex * 0.04, 0.28),
        ease: [0.22, 1, 0.36, 1],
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

const NON_CLICKABLE_STALLS = new Set([4, 8, 9, 10, 14])

export function StallGridCard({ stall, index = 0, onSelect }) {
  const shouldReduceMotion = useReducedMotion()
  const isDisabled = NON_CLICKABLE_STALLS.has(stall.stall_number)

  if (isDisabled) {
    return (
      <motion.div
        className="stall-grid-card stall-grid-card--disabled"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.26,
          delay: shouldReduceMotion ? 0 : Math.min(index * 0.02, 0.3),
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="stall-grid-card__top">
          <span className="stall-grid-card__num" aria-label={`Stall no ${stall.stall_number}`}>
            Stall no {stall.stall_number}
          </span>
        </div>
        <h3 className="stall-grid-card__dept">{stall.department_name}</h3>
        {stall.tagline && <p className="stall-grid-card__tagline">{stall.tagline}</p>}
      </motion.div>
    )
  }

  return (
    <motion.button
      type="button"
      className="stall-grid-card"
      onClick={() => onSelect?.(stall)}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.26,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.02, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
      whileTap={shouldReduceMotion ? undefined : { y: 0 }}
    >
      <div className="stall-grid-card__top">
        <span className="stall-grid-card__num" aria-label={`Stall no ${stall.stall_number}`}>
          Stall no {stall.stall_number}
        </span>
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
  const shouldReduceMotion = useReducedMotion()

  if (!card) return null

  if (card.type === 'items_list') {
    return (
      <motion.div
        className="stall-card"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="stall-card__band">
          <span className="stall-card__band-title">{card.title}</span>
        </div>
        <div className="stall-card__body">
          <div className="stall-card__items">
            {card.items.map((item, idx) => (
              <ItemRow key={item.id} item={item} index={idx} animIndex={idx} showStall />
            ))}
          </div>
        </div>
      </motion.div>
    )
  }

  if (card.type === 'search_results') {
    return (
      <motion.div
        className="stall-card"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="stall-card__band">
          <span className="stall-card__band-title">Directory Results</span>
        </div>
        <div className="stall-card__body">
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
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="stall-card__wine-badge">#{s.stall_number}</span>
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
        </div>
      </motion.div>
    )
  }

  return null
}
