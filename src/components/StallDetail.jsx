import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { formatPrice } from '../utils/chatbotEngine'

function parseNestedGroup(shortDescription) {
  if (!shortDescription) return null
  const match = shortDescription.match(/^(?:(.+?)\s*\|\s*)?(Items|Stalls):\s*(.+)$/i)
  if (!match) return null
  const note = match[1] ? match[1].trim() : ''
  const label = match[2].charAt(0).toUpperCase() + match[2].slice(1).toLowerCase()
  const list = match[3]
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  return { note, label, list }
}

export default function StallDetail({ stall, items = [] }) {
  const shouldReduceMotion = useReducedMotion()
  const [openNestedId, setOpenNestedId] = useState(null)

  if (!stall) return null

  return (
    <motion.div
      className="stall-card"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Ink Header Band */}
      <div className="stall-card__band">
        <span className="stall-card__wine-badge">Stall no {stall.stall_number}</span>
        <h3 className="stall-card__band-title">{stall.department_name}</h3>
      </div>

      <div className="stall-card__body">
        {stall.tagline && <div className="stall-card__tagline-text">{stall.tagline}</div>}

        {stall.location && (
          <div className="stall-card__location">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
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
            {items.map((item, idx) => {
              const nestedGroup = parseNestedGroup(item.short_description)
              const isExpanded = openNestedId === item.id

              return (
                <motion.div
                  key={item.id}
                  className="stall-card__item-block"
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.045, 0.3),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="stall-card__item-row">
                    <div className="stall-card__item-info">
                      <div className="stall-card__item-name">{item.item_name}</div>
                      {nestedGroup?.note ? (
                        <div className="stall-card__item-sub">{nestedGroup.note}</div>
                      ) : (
                        !nestedGroup &&
                        item.short_description && (
                          <div className="stall-card__item-sub">{item.short_description}</div>
                        )
                      )}
                    </div>

                    <div className="stall-card__item-right">
                      {nestedGroup ? (
                        <button
                          type="button"
                          className={`stall-card__items-btn ${
                            isExpanded ? 'stall-card__items-btn--open' : ''
                          }`}
                          onClick={() => setOpenNestedId(isExpanded ? null : item.id)}
                          aria-expanded={isExpanded}
                        >
                          <span>{nestedGroup.label}</span>
                          <span aria-hidden="true">{isExpanded ? '▴' : '▾'}</span>
                        </button>
                      ) : (
                        <>
                          <span
                            className={`status-pill ${
                              item.is_available ? 'status-pill--available' : 'status-pill--soldout'
                            }`}
                          >
                            {item.is_available ? 'Available' : 'Sold Out'}
                          </span>
                          <span className="stall-card__item-price">{formatPrice(item.price)}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <AnimatePresence>
                    {nestedGroup && isExpanded && (
                      <motion.div
                        className="stall-card__nested-card"
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="stall-card__nested-title">{nestedGroup.label}</div>
                        <ul className="stall-card__nested-list">
                          {nestedGroup.list.map((subItem, subIdx) => (
                            <li key={subIdx}>{subItem}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>
        ) : (
          <p className="stall-card__empty">No items listed for this stall yet.</p>
        )}
      </div>
    </motion.div>
  )
}
