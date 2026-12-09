import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { fetchAllStalls } from '../services/supabaseClient'
import { StallGridCard } from './StallCard'

function SkeletonCard() {
  return (
    <div className="stall-skeleton-card" aria-hidden="true">
      <div className="skeleton-line skeleton-line--sm" />
      <div className="skeleton-line skeleton-line--md" />
      <div className="skeleton-line skeleton-line--lg" />
    </div>
  )
}

export default function StallList({ onSelectStall, onOpenChat }) {
  const [stalls, setStalls] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    let active = true

    async function load() {
      try {
        setLoading(true)
        setError('')
        const data = await fetchAllStalls()
        if (active) setStalls(data)
      } catch (err) {
        console.error('Failed to load stalls:', err)
        if (active) setError('Could not load stalls. Please check your connection.')
      } finally {
        if (active) setLoading(false)
      }
    }

    load()
    return () => {
      active = false
    }
  }, [])

  const filteredStalls = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return stalls

    return stalls.filter((stall) => {
      const numMatch = String(stall.stall_number) === q || `stall ${stall.stall_number}`.includes(q)
      const deptMatch = stall.department_name?.toLowerCase().includes(q)
      const taglineMatch = stall.tagline?.toLowerCase().includes(q)
      const itemMatch =
        Array.isArray(stall.items) &&
        stall.items.some((item) => item.item_name?.toLowerCase().includes(q))

      return numMatch || deptMatch || taglineMatch || itemMatch
    })
  }, [stalls, searchQuery])

  return (
    <motion.section
      className="stall-list-screen"
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Stall directory"
    >
      {/* Bot Intro Prompt */}
      <div className="stall-list__bot-prompt">
        <p>
          Today&apos;s event has {stalls.length || 15} stalls (1–{stalls.length || 15}). Tap any
          stall to explore, or type a stall number (for example: <strong>stall 8</strong>).
        </p>
        {onOpenChat && (
          <motion.button
            type="button"
            className="stall-list__chat-link"
            onClick={onOpenChat}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.93 }}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
          >
            Ask Chatbot →
          </motion.button>
        )}
      </div>

      {/* Search / Filter Box */}
      <div className="stall-list__search-wrap">
        <svg
          className="stall-list__search-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="search"
          className="stall-list__search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by stall #, department, or item..."
          aria-label="Search stalls"
        />
        {searchQuery && (
          <motion.button
            type="button"
            className="stall-list__search-clear"
            onClick={() => setSearchQuery('')}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            aria-label="Clear search"
          >
            ×
          </motion.button>
        )}
      </div>

      {/* Scrollable Grid */}
      <div className="stall-list__scroll">
        {loading ? (
          <div className="stall-list__grid" aria-label="Loading stalls">
            {Array.from({ length: 6 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        ) : error ? (
          <div className="stall-list__empty">{error}</div>
        ) : filteredStalls.length === 0 ? (
          <div className="stall-list__empty">
            No stalls or items matched &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <div className="stall-list__grid">
            {filteredStalls.map((stall, idx) => (
              <StallGridCard
                key={stall.id}
                stall={stall}
                index={idx}
                onSelect={onSelectStall}
              />
            ))}
          </div>
        )}
      </div>
    </motion.section>
  )
}
